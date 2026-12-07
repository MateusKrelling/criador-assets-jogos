import { createFrameState } from './contract.js';
import { create2DHelpers } from './helpers2d.js';

/**
 * Cria um canvas compatível com Browser (HTMLCanvasElement) ou OffscreenCanvas.
 * @param {number} width
 * @param {number} height
 */
export function createCanvas(width, height) {
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(width, height);
  }
  throw new Error('Ambiente sem suporte a Canvas 2D (execute em Browser/Playwright).');
}

/**
 * Renderiza um único frame de um asset 2D em um canvas.
 *
 * @param {ReturnType<import('./contract.js').validateAsset>} asset
 * @param {number} [frameIndex=0]
 * @param {HTMLCanvasElement | OffscreenCanvas} [targetCanvas]
 */
export function render2DFrame(asset, frameIndex = 0, targetCanvas = null) {
  const { meta, render2D } = asset;
  const canvas = targetCanvas ?? createCanvas(meta.width, meta.height);
  if (canvas.width !== meta.width) canvas.width = meta.width;
  if (canvas.height !== meta.height) canvas.height = meta.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(`Falha ao obter contexto 2D para o asset '${meta.id}'.`);
  }

  ctx.save();
  ctx.clearRect(0, 0, meta.width, meta.height);
  ctx.imageSmoothingEnabled = !meta.pixelArt;

  const state = createFrameState(meta, frameIndex);
  const helpers = create2DHelpers(ctx, meta);
  render2D(ctx, helpers, state);

  ctx.restore();
  return canvas;
}

/**
 * Gera uma spritesheet horizontal contendo todos os frames + JSON de metadados.
 *
 * @param {ReturnType<import('./contract.js').validateAsset>} asset
 */
export function render2DSpritesheet(asset) {
  const { meta } = asset;
  const totalFrames = meta.frames;
  const sheetWidth = meta.width * totalFrames;
  const sheetHeight = meta.height;

  const sheetCanvas = createCanvas(sheetWidth, sheetHeight);
  const sheetCtx = sheetCanvas.getContext('2d');
  sheetCtx.imageSmoothingEnabled = !meta.pixelArt;
  sheetCtx.clearRect(0, 0, sheetWidth, sheetHeight);

  const frameCanvas = createCanvas(meta.width, meta.height);
  const framesMeta = [];
  const durationMs = Math.round(1000 / Math.max(1, meta.fps));

  for (let i = 0; i < totalFrames; i++) {
    render2DFrame(asset, i, frameCanvas);
    sheetCtx.drawImage(frameCanvas, i * meta.width, 0);
    framesMeta.push({
      index: i,
      name: `${meta.id}_${String(i).padStart(3, '0')}`,
      x: i * meta.width,
      y: 0,
      w: meta.width,
      h: meta.height,
      durationMs,
    });
  }

  const metadata = {
    id: meta.id,
    name: meta.name,
    image: `${meta.id}.spritesheet.png`,
    size: { w: sheetWidth, h: sheetHeight },
    frameSize: { w: meta.width, h: meta.height },
    fps: meta.fps,
    totalFrames,
    pixelArt: meta.pixelArt,
    frames: framesMeta,
  };

  return { canvas: sheetCanvas, metadata };
}
