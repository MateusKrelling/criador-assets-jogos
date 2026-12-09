import { createRig2D } from './rig2d.js';

/**
 * Helpers integrados para renderização Canvas 2D:
 * - Pixel Art avançado (matriz/paleta com auto-outline, hue-shifting, dithering)
 * - Ilustração 2D estilo Cult of the Lamb (drawInkShape cel-shaded, sombras suaves, curvas)
 * - Rigging 2D hierárquico (createRig2D)
 */

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function sin01(t, cycles = 1, phase = 0) {
  return 0.5 - 0.5 * Math.cos((t * cycles + phase) * Math.PI * 2);
}

export function easeInOut(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/**
 * Converte hex (#rrggbb) para HSL, aplica hue-shifting e retorna uma paleta sombreada
 * pronta para pixel art profissional (sombras mais frias, luzes mais quentes).
 *
 * @param {string} baseHex
 * @returns {{ outline: string, dark: string, mid: string, light: string, highlight: string }}
 */
export function createShadedPalette(baseHex) {
  const hex = baseHex.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }

  const hslToHex = (hh, ss, ll) => {
    const hNorm = ((hh % 1) + 1) % 1;
    const sCl = clamp(ss, 0, 1);
    const lCl = clamp(ll, 0, 1);
    const q = lCl < 0.5 ? lCl * (1 + sCl) : lCl + sCl - lCl * sCl;
    const p = 2 * lCl - q;
    const hue2rgb = (t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    const to2 = (v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0');
    return `#${to2(hue2rgb(hNorm + 1 / 3))}${to2(hue2rgb(hNorm))}${to2(hue2rgb(hNorm - 1 / 3))}`;
  };

  return {
    outline: hslToHex(h - 0.06, Math.min(1, s + 0.12), Math.max(0.08, l - 0.34)),
    dark: hslToHex(h - 0.035, Math.min(1, s + 0.08), Math.max(0.16, l - 0.18)),
    mid: baseHex,
    light: hslToHex(h + 0.03, Math.max(0.1, s - 0.04), Math.min(0.84, l + 0.15)),
    highlight: hslToHex(h + 0.055, Math.max(0.08, s - 0.12), Math.min(0.95, l + 0.3)),
  };
}

/**
 * Desenha uma matriz de pixel art a partir de um array de strings e uma paleta de cores.
 * Suporta auto-outline ('4way' ou '8way') para contornos limpos sem precisar desenhar manualmente.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string[]} matrix
 * @param {Record<string, string | null | undefined>} palette
 * @param {{
 *   offsetX?: number,
 *   offsetY?: number,
 *   scale?: number,
 *   flipX?: boolean,
 *   flipY?: boolean,
 *   outline?: string | null,
 *   outlineMode?: '4way' | '8way'
 * }} [opts]
 */
export function drawPixelMatrix(ctx, matrix, palette, opts = {}) {
  const {
    offsetX = 0,
    offsetY = 0,
    scale = 1,
    flipX = false,
    flipY = false,
    outline = null,
    outlineMode = '4way',
  } = opts;
  const rows = matrix.length;
  const cols = rows > 0 ? Math.max(...matrix.map((r) => r.length)) : 0;

  const isFilled = (x, y) => {
    if (y < 0 || y >= rows) return false;
    const row = matrix[y];
    if (x < 0 || x >= row.length) return false;
    return Boolean(palette[row[x]]);
  };

  // Passo opcional de auto-outline
  if (outline) {
    const dirs =
      outlineMode === '8way'
        ? [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]
        : [[-1, 0], [1, 0], [0, -1], [0, 1]];

    ctx.fillStyle = outline;
    for (let y = -1; y <= rows; y++) {
      for (let x = -1; x <= cols; x++) {
        if (isFilled(x, y)) continue;
        const touches = dirs.some(([dx, dy]) => isFilled(x + dx, y + dy));
        if (!touches) continue;
        const drawX = flipX ? cols - 1 - x : x;
        const drawY = flipY ? rows - 1 - y : y;
        ctx.fillRect(
          Math.round(offsetX + drawX * scale),
          Math.round(offsetY + drawY * scale),
          Math.ceil(scale),
          Math.ceil(scale)
        );
      }
    }
  }

  for (let y = 0; y < rows; y++) {
    const row = matrix[y];
    const drawY = flipY ? rows - 1 - y : y;

    for (let x = 0; x < row.length; x++) {
      const color = palette[row[x]];
      if (!color) continue;

      const drawX = flipX ? cols - 1 - x : x;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(offsetX + drawX * scale),
        Math.round(offsetY + drawY * scale),
        Math.ceil(scale),
        Math.ceil(scale)
      );
    }
  }
}

/**
 * Cria o objeto de helpers injetado em `render2D(ctx, helpers, state)`.
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ width: number, height: number, pixelArt: boolean }} meta
 */
export function create2DHelpers(ctx, meta) {
  return {
    lerp,
    clamp,
    sin01,
    easeInOut,
    createShadedPalette,
    createRig2D,

    clear() {
      ctx.clearRect(0, 0, meta.width, meta.height);
    },

    drawPixelMatrix(matrix, palette, opts) {
      drawPixelMatrix(ctx, matrix, palette, opts);
    },

    /** Desenha um retângulo com padrão de dithering (checkerboard) para texturas pixel art. */
    drawDitherRect(x, y, w, h, colorA, colorB, pixelSize = 1) {
      for (let py = 0; py < h; py += pixelSize) {
        for (let px = 0; px < w; px += pixelSize) {
          const isEven = ((Math.floor(px / pixelSize) + Math.floor(py / pixelSize)) % 2) === 0;
          ctx.fillStyle = isEven ? colorA : colorB;
          ctx.fillRect(x + px, y + py, Math.min(pixelSize, w - px), Math.min(pixelSize, h - py));
        }
      }
    },

    /**
     * Desenha uma forma 2D estilizada (estilo Cult of the Lamb / cel-shaded):
     * preenchimento base + sombra interna clipada + brilho especular + contorno estilo tinta.
     *
     * @param {(ctx: CanvasRenderingContext2D) => void} buildPath
     * @param {{
     *   fill: string,
     *   shadowColor?: string,
     *   shadowOffsetX?: number,
     *   shadowOffsetY?: number,
     *   highlightColor?: string,
     *   highlightOffsetX?: number,
     *   highlightOffsetY?: number,
     *   stroke?: string,
     *   lineWidth?: number
     * }} opts
     */
    drawInkShape(
      buildPath,
      {
        fill,
        shadowColor = 'rgba(15, 23, 42, 0.22)',
        shadowOffsetX = 4,
        shadowOffsetY = 5,
        highlightColor = 'rgba(255, 255, 255, 0.28)',
        highlightOffsetX = -3,
        highlightOffsetY = -4,
        stroke = '#141118',
        lineWidth = 5,
      } = {}
    ) {
      ctx.save();
      ctx.beginPath();
      buildPath(ctx);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }

      // Sombra e brilho internos clipados à própria silhueta
      ctx.save();
      ctx.clip();
      if (shadowColor) {
        ctx.save();
        ctx.translate(shadowOffsetX, shadowOffsetY);
        ctx.beginPath();
        buildPath(ctx);
        ctx.fillStyle = shadowColor;
        ctx.fill();
        ctx.restore();
      }
      if (highlightColor) {
        ctx.save();
        ctx.translate(highlightOffsetX, highlightOffsetY);
        ctx.beginPath();
        buildPath(ctx);
        ctx.fillStyle = highlightColor;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      if (stroke && lineWidth > 0) {
        ctx.beginPath();
        buildPath(ctx);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.restore();
    },

    /** Desenha uma sombra de contato elíptica suave no chão. */
    drawSoftShadow(cx, cy, rx, ry, opacity = 0.28) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10, 10, 18, ${opacity})`;
      ctx.fill();
      ctx.restore();
    },

    drawRect(x, y, w, h, { fill, stroke, lineWidth = 1 } = {}) {
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fillRect(x, y, w, h);
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.strokeRect(x, y, w, h);
      }
    },

    drawCircle(cx, cy, r, { fill, stroke, lineWidth = 1 } = {}) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    },

    drawPolygon(points, { fill, stroke, lineWidth = 1, close = true } = {}) {
      if (!points || points.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      if (close) ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    },

    drawRoundedRect(x, y, w, h, radius = 4, { fill, stroke, lineWidth = 1 } = {}) {
      const r = Math.min(radius, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    },
  };
}
