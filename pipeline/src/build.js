import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import gifenc from 'gifenc';
const { GIFEncoder, quantize, applyPalette } = gifenc;
import JSZip from 'jszip';
import { startStaticServer } from './server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');
const ASSETS_SRC_DIR = path.join(REPO_ROOT, 'assets-src');
const ENGINE_VERSION = '1.0.0';

function parseArgs(argv) {
  const args = {
    outDir: path.join(REPO_ROOT, 'dist-assets'),
    cacheDir: path.join(REPO_ROOT, '.autoasset-cache'),
    timeoutMs: 25000,
    validateOnly: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out-dir' && argv[i + 1]) args.outDir = path.resolve(argv[++i]);
    else if (a === '--cache-dir' && argv[i + 1]) args.cacheDir = path.resolve(argv[++i]);
    else if (a === '--timeout-ms' && argv[i + 1]) args.timeoutMs = Number(argv[++i]) || 25000;
    else if (a === '--validate-only') args.validateOnly = true;
  }
  return args;
}

function sha256(content) {
  return crypto.createHash('sha256').update(content).digest('hex');
}

function encodeGifFromRgbaFrames(rgbaBase64List, width, height, fps) {
  const gif = GIFEncoder();
  const delay = Math.max(20, Math.round(1000 / Math.max(1, fps)));

  for (const b64 of rgbaBase64List) {
    const rgba = new Uint8Array(Buffer.from(b64, 'base64'));
    const palette = quantize(rgba, 256, { format: 'rgba4444' });
    const index = applyPalette(rgba, palette, 'rgba4444');
    const transparentIndex = palette.findIndex((c) => c[3] === 0);

    gif.writeFrame(index, width, height, {
      palette,
      delay,
      transparent: transparentIndex !== -1,
      transparentIndex: transparentIndex !== -1 ? transparentIndex : 0,
      dispose: 2,
    });
  }

  gif.finish();
  return Buffer.from(gif.bytes());
}

function extractErrorLocation(err) {
  const stack = String(err?.stack || err?.message || '');
  const match = stack.match(/assets-src\/([^:\s)]+):(\d+):(\d+)/);
  if (match) {
    return { file: `assets-src/${match[1]}`, line: Number(match[2]), column: Number(match[3]) };
  }
  return { file: null, line: null, column: null };
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function findAssetFiles(dir, baseDir = dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await findAssetFiles(fullPath, baseDir)));
    } else if (entry.isFile() && entry.name.endsWith('.asset.js')) {
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
      results.push(relPath);
    }
  }
  return results.sort();
}

function parseFolderInfo(relPath, meta) {
  const dirPart = path.posix.dirname(relPath);
  const folder = dirPart === '.' ? '' : dirPart;
  const parts = folder ? folder.split('/') : [];
  const project = parts[0] || meta?.project || 'geral';
  const subfolder = parts.length > 1 ? parts.slice(1).join('/') : (meta?.category || 'uncategorized');
  return { folder, project, subfolder };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const startedAt = new Date().toISOString();

  await fs.mkdir(opts.outDir, { recursive: true });
  await fs.mkdir(path.join(opts.outDir, 'assets'), { recursive: true });
  await fs.mkdir(opts.cacheDir, { recursive: true });

  const assetFiles = await findAssetFiles(ASSETS_SRC_DIR);

  const { port, close: closeServer } = await startStaticServer(REPO_ROOT);
  const sandboxUrl = `http://127.0.0.1:${port}/pipeline/src/sandbox.html`;

  const browser = await chromium.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
    ],
  });

  const catalogItems = [];
  const reportResults = [];
  let cachedCount = 0;
  let renderedCount = 0;
  let failedCount = 0;

  try {
    for (const fileName of assetFiles) {
      const t0 = Date.now();
      const absPath = path.join(ASSETS_SRC_DIR, ...fileName.split('/'));
      const sourceCode = await fs.readFile(absPath, 'utf-8');
      const hash = sha256(`${ENGINE_VERSION}:${fileName}:${sourceCode}`);
      const cacheEntryDir = path.join(opts.cacheDir, hash);
      const cacheMetaPath = path.join(cacheEntryDir, 'entry.json');

      // Verifica cache por hash
      let usedCache = false;
      try {
        const cachedJson = JSON.parse(await fs.readFile(cacheMetaPath, 'utf-8'));
        const assetOutDir = path.join(opts.outDir, 'assets', cachedJson.meta.id);
        if (!opts.validateOnly) {
          await copyDir(path.join(cacheEntryDir, 'files'), assetOutDir);
        }
        catalogItems.push(cachedJson);
        reportResults.push({
          file: `assets-src/${fileName}`,
          id: cachedJson.meta.id,
          status: 'cached',
          hash,
          durationMs: Date.now() - t0,
        });
        cachedCount++;
        usedCache = true;
        console.log(`[CACHE] ${fileName} -> ${cachedJson.meta.id}`);
      } catch {
        // Cache miss
      }

      if (usedCache) continue;

      // Renderização isolada com timeout por script
      const context = await browser.newContext();
      const page = await context.newPage();

      try {
        await page.goto(sandboxUrl, { waitUntil: 'domcontentloaded', timeout: opts.timeoutMs });
        const encodedRel = fileName.split('/').map(encodeURIComponent).join('/');
        const assetUrl = `http://127.0.0.1:${port}/assets-src/${encodedRel}?v=${hash.slice(0, 8)}`;

        const renderPromise = page.evaluate(
          async ({ url, name }) => window.__renderAsset(url, name),
          { url: assetUrl, name: fileName }
        );

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`Timeout após ${opts.timeoutMs}ms (possível loop infinito).`)), opts.timeoutMs)
        );

        const rendered = await Promise.race([renderPromise, timeoutPromise]);
        const { meta, stats, files, gifFrames, gifSize } = rendered;

        const assetCacheFilesDir = path.join(cacheEntryDir, 'files');
        await fs.mkdir(assetCacheFilesDir, { recursive: true });

        const exportedFiles = {};
        const zip = new JSZip();

        for (const [name, content] of Object.entries(files)) {
          const isText = name.endsWith('.json') || name.endsWith('.svg') || name.endsWith('.obj');
          const buf = isText ? Buffer.from(content, 'utf-8') : Buffer.from(content, 'base64');
          await fs.writeFile(path.join(assetCacheFilesDir, name), buf);
          exportedFiles[name] = `assets/${meta.id}/${name}`;
          if (name !== 'thumbnail.png') {
            zip.file(name, buf);
          }
        }

        // Gera GIF animado se houver frames
        if (meta.animated && Array.isArray(gifFrames) && gifFrames.length > 1) {
          const gifW = meta.type === '3d' ? gifSize : meta.width;
          const gifH = meta.type === '3d' ? gifSize : meta.height;
          const gifBuf = encodeGifFromRgbaFrames(gifFrames, gifW, gifH, meta.fps);
          const gifName = `${meta.id}.gif`;
          await fs.writeFile(path.join(assetCacheFilesDir, gifName), gifBuf);
          exportedFiles[gifName] = `assets/${meta.id}/${gifName}`;
          zip.file(gifName, gifBuf);
        }

        // Gera pacote .zip completo para assets animados (ou 2D/SVG com múltiplos arquivos)
        if (meta.animated) {
          const zipBuf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
          const zipName = `${meta.id}.zip`;
          await fs.writeFile(path.join(assetCacheFilesDir, zipName), zipBuf);
          exportedFiles[zipName] = `assets/${meta.id}/${zipName}`;
        }

        const folderInfo = parseFolderInfo(fileName, meta);

        const catalogEntry = {
          meta,
          sourceFile: `assets-src/${fileName}`,
          folder: folderInfo.folder,
          project: folderInfo.project,
          subfolder: folderInfo.subfolder,
          hash,
          updatedAt: new Date().toISOString(),
          thumbnail: exportedFiles['thumbnail.png'],
          files: exportedFiles,
          stats,
        };

        await fs.writeFile(cacheMetaPath, JSON.stringify(catalogEntry, null, 2));

        if (!opts.validateOnly) {
          await copyDir(assetCacheFilesDir, path.join(opts.outDir, 'assets', meta.id));
        }

        catalogItems.push(catalogEntry);
        reportResults.push({
          file: `assets-src/${fileName}`,
          id: meta.id,
          status: 'success',
          hash,
          durationMs: Date.now() - t0,
        });
        renderedCount++;
        console.log(`[OK]    ${fileName} -> ${meta.id} (${Date.now() - t0}ms)`);
      } catch (err) {
        failedCount++;
        const loc = extractErrorLocation(err);
        reportResults.push({
          file: `assets-src/${fileName}`,
          id: null,
          status: 'error',
          hash,
          durationMs: Date.now() - t0,
          error: {
            message: err?.message || String(err),
            line: loc.line,
            column: loc.column,
          },
        });
        console.error(`[FAIL]  ${fileName}: ${err?.message || err}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    await closeServer();
  }

  const catalog = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    total: catalogItems.length,
    assets: catalogItems,
  };

  const buildReport = {
    schemaVersion: 1,
    startedAt,
    finishedAt: new Date().toISOString(),
    summary: {
      total: assetFiles.length,
      rendered: renderedCount,
      cached: cachedCount,
      failed: failedCount,
    },
    results: reportResults,
  };

  await fs.writeFile(path.join(opts.outDir, 'catalog.json'), JSON.stringify(catalog, null, 2));
  await fs.writeFile(path.join(opts.outDir, 'build-report.json'), JSON.stringify(buildReport, null, 2));

  console.log(
    `\nPipeline finalizado: ${renderedCount} renderizados, ${cachedCount} do cache, ${failedCount} erros.`
  );

  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Erro fatal no pipeline:', err);
  process.exit(1);
});
