import { createFrameState } from './contract.js';
import { createCanvas } from './renderer2d.js';

/**
 * Garante que a string SVG retornada pelo script tenha xmlns, width, height e viewBox.
 * @param {string} rawSvg
 * @param {number} width
 * @param {number} height
 */
function normalizeSvgString(rawSvg, width, height) {
  const trimmed = String(rawSvg ?? '').trim();
  if (!trimmed.startsWith('<svg')) {
    throw new Error("renderSVG(state) deve retornar uma string começando com '<svg'.");
  }

  let svg = trimmed;
  if (!/xmlns=/.test(svg)) {
    svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (!/viewBox=/.test(svg)) {
    svg = svg.replace('<svg', `<svg viewBox="0 0 ${width} ${height}"`);
  }
  if (!/\bwidth=/.test(svg.slice(0, svg.indexOf('>')))) {
    svg = svg.replace('<svg', `<svg width="${width}"`);
  }
  if (!/\bheight=/.test(svg.slice(0, svg.indexOf('>')))) {
    svg = svg.replace('<svg', `<svg height="${height}"`);
  }
  return svg;
}

/**
 * Renderiza um frame de um asset SVG como string XML normalizada.
 *
 * @param {ReturnType<import('./contract.js').validateAsset>} asset
 * @param {number} [frameIndex=0]
 * @returns {string}
 */
export function renderSVGFrame(asset, frameIndex = 0) {
  const state = createFrameState(asset.meta, frameIndex);
  const raw = asset.renderSVG(state);
  return normalizeSvgString(raw, asset.meta.width, asset.meta.height);
}

/**
 * Rasteriza uma string SVG em um Canvas 2D (para exportação PNG, thumbnail ou spritesheet).
 *
 * @param {string} svgString
 * @param {number} width
 * @param {number} height
 * @returns {Promise<HTMLCanvasElement>}
 */
export function svgToCanvas(svgString, width, height) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      try {
        const canvas = createCanvas(width, height);
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        resolve(canvas);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(new Error(`Falha ao rasterizar SVG: ${err?.message ?? 'erro desconhecido'}`));
    };

    img.src = url;
  });
}
