/**
 * Helpers integrados para renderização Canvas 2D (incluindo pixel art por matriz/paleta).
 */

/**
 * Interpolação linear.
 * @param {number} a
 * @param {number} b
 * @param {number} t
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Limita valor entre min e max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Oscilação senoidal perfeita em loop [0, 1] para t em [0, 1).
 * @param {number} t
 * @param {number} [cycles=1]
 * @param {number} [phase=0]
 */
export function sin01(t, cycles = 1, phase = 0) {
  return 0.5 - 0.5 * Math.cos((t * cycles + phase) * Math.PI * 2);
}

/**
 * Curva smoothstep / ease-in-out.
 * @param {number} t
 */
export function easeInOut(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/**
 * Desenha uma matriz de pixel art a partir de um array de strings e uma paleta de cores.
 * Caracteres ausentes ou mapeados para null/'' são tratados como transparentes.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string[]} matrix
 * @param {Record<string, string | null | undefined>} palette
 * @param {{ offsetX?: number, offsetY?: number, scale?: number, flipX?: boolean, flipY?: boolean }} [opts]
 */
export function drawPixelMatrix(ctx, matrix, palette, opts = {}) {
  const { offsetX = 0, offsetY = 0, scale = 1, flipX = false, flipY = false } = opts;
  const rows = matrix.length;

  for (let y = 0; y < rows; y++) {
    const row = matrix[y];
    const cols = row.length;
    const drawY = flipY ? rows - 1 - y : y;

    for (let x = 0; x < cols; x++) {
      const ch = row[x];
      const color = palette[ch];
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

    /** Limpa todo o canvas preservando transparência. */
    clear() {
      ctx.clearRect(0, 0, meta.width, meta.height);
    },

    /** Desenha pixel art a partir de matriz de strings + paleta. */
    drawPixelMatrix(matrix, palette, opts) {
      drawPixelMatrix(ctx, matrix, palette, opts);
    },

    /** Desenha um retângulo preenchido e/ou com borda. */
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

    /** Desenha um círculo preenchido e/ou com borda. */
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

    /** Desenha um polígono a partir de uma lista de pontos `[x, y]`. */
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
        ctx.stroke();
      }
    },

    /** Desenha um retângulo com cantos arredondados. */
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
