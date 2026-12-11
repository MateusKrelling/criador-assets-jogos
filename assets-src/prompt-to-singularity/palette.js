/**
 * Paleta compartilhada e utilitários de Pixel Art para Prompt to Singularity.
 * Combina os 4 estilos de referência:
 * - Quarto retrô aconchegante ao pôr do sol (madeira, âmbar, CRT)
 * - Pack de ícones Sci-Fi isométricos (azul-ardósia, ciano, menta, ouro)
 * - Ponte orbital / Data center futurista (aço escuro, LEDs, planeta ciano)
 * - Megacidade pixel art diurna (céu dithered, torres brancas e aço)
 */

export const PALETTE = {
  // Contornos e sombras profundas
  ink: '#0d111c',
  inkWarm: '#180f14',
  void: '#080b12',

  // Aço e metal sci-fi (ícones & data centers)
  steelDark: '#1b263b',
  steelMid: '#2f4363',
  steelLight: '#526e96',
  steelHi: '#8ba8cc',
  metalWhite: '#dce9f7',

  // Energia, Dados & Ciano
  cyanDark: '#0b5d75',
  cyanMid: '#18b5d4',
  cyanBright: '#4cf3ff',
  cyanGlow: '#c4fcff',

  // Menta / Matrix / Dinheiro
  mintDark: '#0f5c41',
  mintMid: '#19b87a',
  mintBright: '#5ff5b0',
  mintGlow: '#d4ffea',

  // Ouro / Âmbar / Singularidade / Pinos de Chip
  goldDark: '#7a4412',
  goldMid: '#d9831a',
  goldBright: '#f7c548',
  goldGlow: '#fff0a8',

  // Alerta / Calor / LEDs vermelhos
  redDark: '#6e1924',
  redMid: '#d93848',
  redBright: '#ff6b78',

  // Madeira & Quarto Retrô
  woodDark: '#361b12',
  woodMid: '#6b361f',
  woodLight: '#9c542e',
  woodHi: '#c47542',
  wallDark: '#3b1f22',
  wallMid: '#593033',
  wallLight: '#7a4545',

  // Plástico bege retrô (PC Antigo)
  beigeDark: '#6e6456',
  beigeMid: '#a69a86',
  beigeLight: '#d4cab6',
  beigeHi: '#ede6d8',

  // Pôr do sol (Quarto)
  sunsetTop: '#5e2c6b',
  sunsetMid: '#c94c4c',
  sunsetLow: '#f28c38',
  sunsetSun: '#ffe078',

  // Céu Megacidade
  skyTop: '#3e84d6',
  skyMid: '#68aef5',
  skyLow: '#a3d5ff',
  cloud: '#ebf7ff',
  cloudShade: '#b8dbf5',
  cityFar: '#6d8bb5',
  cityMid: '#46648f',
};

export function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

export function drawDither(ctx, x, y, w, h, c1, c2, density = 0.5) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const w0 = Math.floor(w);
  const h0 = Math.floor(h);
  ctx.fillStyle = c1;
  ctx.fillRect(x0, y0, w0, h0);
  ctx.fillStyle = c2;
  for (let py = 0; py < h0; py++) {
    for (let px0 = 0; px0 < w0; px0++) {
      let plot = false;
      if (density >= 0.75) {
        plot = ((px0 + py) & 1) === 0 || (px0 & 1) === 0;
      } else if (density >= 0.5) {
        plot = ((px0 + py) & 1) === 0;
      } else if (density >= 0.25) {
        plot = (px0 & 1) === 0 && (py & 1) === 0;
      } else {
        plot = px0 % 4 === (py % 2) * 2 && py % 2 === 0;
      }
      if (plot) {
        ctx.fillRect(x0 + px0, y0 + py, 1, 1);
      }
    }
  }
}

export function drawPixelBorder(ctx, x, y, w, h, fill, border = PALETTE.ink, highlight = null, shadow = null) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const w0 = Math.floor(w);
  const h0 = Math.floor(h);
  px(ctx, x0, y0, w0, h0, border);
  if (w0 > 2 && h0 > 2) {
    px(ctx, x0 + 1, y0 + 1, w0 - 2, h0 - 2, fill);
    if (highlight) {
      px(ctx, x0 + 1, y0 + 1, w0 - 2, 1, highlight);
      px(ctx, x0 + 1, y0 + 1, 1, h0 - 2, highlight);
    }
    if (shadow) {
      px(ctx, x0 + 1, y0 + h0 - 2, w0 - 2, 1, shadow);
      px(ctx, x0 + w0 - 2, y0 + 1, 1, h0 - 2, shadow);
    }
  }
}

export function drawPixelCircle(ctx, cx, cy, r, fill, outline = null) {
  const r2 = r * r;
  const ro2 = (r + 1) * (r + 1);
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const lim = Math.ceil(r + 1);
  for (let dy = -lim; dy <= lim; dy++) {
    for (let dx = -lim; dx <= lim; dx++) {
      const d2 = dx * dx + dy * dy;
      if (d2 <= r2) {
        px(ctx, x0 + dx, y0 + dy, 1, 1, fill);
      } else if (outline && d2 <= ro2) {
        px(ctx, x0 + dx, y0 + dy, 1, 1, outline);
      }
    }
  }
}

export function drawPixelRing(ctx, cx, cy, rx, ry, color, step = 0.08) {
  ctx.fillStyle = color;
  for (let a = 0; a < Math.PI * 2; a += step) {
    const x = Math.round(cx + Math.cos(a) * rx);
    const y = Math.round(cy + Math.sin(a) * ry);
    ctx.fillRect(x, y, 1, 1);
  }
}

export function drawIsoCard(ctx, cx, cy, hw, hh, depth, topColor, leftColor, rightColor, outline = PALETTE.ink) {
  // Desenha um prisma isométrico pixel-perfect
  for (let y = -hh; y <= hh; y++) {
    const span = Math.round(hw * (1 - Math.abs(y) / hh));
    px(ctx, cx - span - 1, cy + y, span * 2 + 2, 1, outline);
    if (span > 0) {
      px(ctx, cx - span, cy + y, span * 2, 1, topColor);
    }
  }
  // Laterais inferiores
  for (let d = 1; d <= depth; d++) {
    for (let x = -hw; x <= hw; x++) {
      const yBot = Math.round(hh * (1 - Math.abs(x) / hw));
      const isEdge = x === -hw || x === hw || d === depth;
      const col = isEdge ? outline : x < 0 ? leftColor : rightColor;
      px(ctx, cx + x, cy + yBot + d, 1, 1, col);
    }
  }
}
