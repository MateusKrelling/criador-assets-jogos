/**
 * Paleta compartilhada e motor de Pixel Art Isométrica para Prompt to Singularity.
 * Compatível com todos os assets existentes + primitives isométricas 2:1,
 * dithering Bayer 4x4, iluminação neon e mobiliário/arquitetura cyberpunk.
 */

export const PALETTE = {
  // Contornos e sombras profundas
  ink: '#070a12',
  inkWarm: '#140c14',
  void: '#05070d',

  // Aço e metal sci-fi (cyberpunk escuro)
  steelAbyss: '#0c1220',
  steelDark: '#162033',
  steelMid: '#24344f',
  steelLight: '#3c5478',
  steelHi: '#6b8ab3',
  metalWhite: '#d6e6f7',

  // Teal/Indigo retrô (parede listrada & piso xadrez)
  tealAbyss: '#091821',
  tealDark: '#0f2c38',
  tealMid: '#184654',
  tealLight: '#286675',

  // Roxo/Magenta neon & madeira retrô
  magentaDark: '#4a153b',
  magentaMid: '#9c276e',
  magentaBright: '#eb54a3',
  magentaGlow: '#ff9ed4',
  purpleDark: '#1c1433',
  purpleMid: '#372461',
  purpleLight: '#6842a8',

  // Energia, Dados & Ciano
  cyanDark: '#084c61',
  cyanMid: '#14a3c7',
  cyanBright: '#47f0ff',
  cyanGlow: '#c9fdff',

  // Menta / Matrix / Dinheiro
  mintDark: '#0d4d37',
  mintMid: '#15a66e',
  mintBright: '#52f2a6',
  mintGlow: '#d1ffe8',

  // Ouro / Âmbar / CRT Quente / Singularidade
  goldDark: '#6b3610',
  goldMid: '#cc7418',
  goldBright: '#f7bc40',
  goldGlow: '#fff0b0',

  // Alerta / Calor / LEDs vermelhos
  redDark: '#5c121e',
  redMid: '#cc293d',
  redBright: '#ff596c',

  // Madeira & Quarto Retrô
  woodDark: '#2e1612',
  woodMid: '#5c2c20',
  woodLight: '#8a4530',
  woodHi: '#b86848',
  wallDark: '#3b1f22',
  wallMid: '#593033',
  wallLight: '#7a4545',

  // Plástico bege retrô (PC Antigo)
  beigeDark: '#595047',
  beigeMid: '#8f8373',
  beigeLight: '#c4b8a3',
  beigeHi: '#e8e0cf',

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

const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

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
  const thresh = Math.floor(density * 16);
  for (let py = 0; py < h0; py++) {
    const row = BAYER4[(y0 + py) & 3];
    for (let px0 = 0; px0 < w0; px0++) {
      if (row[(x0 + px0) & 3] < thresh) {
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

export function drawPixelRing(ctx, cx, cy, rx, ry, color, step = 0.06) {
  ctx.fillStyle = color;
  for (let a = 0; a < Math.PI * 2; a += step) {
    const x = Math.round(cx + Math.cos(a) * rx);
    const y = Math.round(cy + Math.sin(a) * ry);
    ctx.fillRect(x, y, 1, 1);
  }
}

export function drawIsoCard(ctx, cx, cy, hw, hh, depth, topColor, leftColor, rightColor, outline = PALETTE.ink) {
  for (let y = -hh; y <= hh; y++) {
    const span = Math.round(hw * (1 - Math.abs(y) / hh));
    px(ctx, cx - span - 1, cy + y, span * 2 + 2, 1, outline);
    if (span > 0) {
      px(ctx, cx - span, cy + y, span * 2, 1, topColor);
    }
  }
  for (let d = 1; d <= depth; d++) {
    for (let x = -hw; x <= hw; x++) {
      const yBot = Math.round(hh * (1 - Math.abs(x) / hw));
      const isEdge = x === -hw || x === hw || d === depth;
      const col = isEdge ? outline : x < 0 ? leftColor : rightColor;
      px(ctx, cx + x, cy + yBot + d, 1, 1, col);
    }
  }
}

/* ============================================================================
 * ISOMETRIC 2:1 PIXEL ART ENGINE (zero anti-aliasing, integer scanline fill)
 * ========================================================================== */

/** 2:1 isometric projection: gx goes down-right, gy goes down-left, gz goes up */
export function iso(gx, gy, gz, ox, oy) {
  return [Math.round(ox + (gx - gy) * 2), Math.round(oy + (gx + gy) - gz)];
}

/** Crisp 1px Bresenham pixel line */
export function pixelLine(ctx, x0, y0, x1, y1, color) {
  ctx.fillStyle = color;
  let ax = Math.round(x0);
  let ay = Math.round(y0);
  const bx = Math.round(x1);
  const by = Math.round(y1);
  const dx = Math.abs(bx - ax);
  const dy = Math.abs(by - ay);
  const sx = ax < bx ? 1 : -1;
  const sy = ay < by ? 1 : -1;
  let err = dx - dy;
  for (let guard = 0; guard < 1500; guard++) {
    ctx.fillRect(ax, ay, 1, 1);
    if (ax === bx && ay === by) break;
    const e2 = err * 2;
    if (e2 > -dy) {
      err -= dy;
      ax += sx;
    }
    if (e2 < dx) {
      err += dx;
      ay += sy;
    }
  }
}

/** Crisp scanline polygon rasterizer (optional Bayer dither color2) */
export function fillPoly(ctx, pts, color, ditherColor = null, density = 0.25) {
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [, y] of pts) {
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  minY = Math.floor(minY);
  maxY = Math.ceil(maxY);
  const n = pts.length;
  const thresh = Math.floor(density * 16);

  for (let y = minY; y <= maxY; y++) {
    const xs = [];
    for (let i = 0; i < n; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % n];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
        xs.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1));
      }
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i += 2) {
      const xStart = Math.round(xs[i]);
      const xEnd = Math.round(xs[i + 1]);
      if (xEnd < xStart) continue;
      ctx.fillStyle = color;
      ctx.fillRect(xStart, y, xEnd - xStart + 1, 1);
      if (ditherColor) {
        ctx.fillStyle = ditherColor;
        const row = BAYER4[y & 3];
        for (let x = xStart; x <= xEnd; x++) {
          if (row[x & 3] < thresh) ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }
}

/** Ordered 4x4 Bayer radial dither glow (CRT halos, lamps, neon pools) */
export function bayerGlow(ctx, cx, cy, rx, ry, color, maxDensity = 0.65) {
  const x0 = Math.floor(cx - rx);
  const x1 = Math.ceil(cx + rx);
  const y0 = Math.floor(cy - ry);
  const y1 = Math.ceil(cy + ry);
  ctx.fillStyle = color;
  for (let y = y0; y <= y1; y++) {
    const dy = (y - cy) / ry;
    const dy2 = dy * dy;
    const row = BAYER4[y & 3];
    for (let x = x0; x <= x1; x++) {
      const dx = (x - cx) / rx;
      const dist = Math.sqrt(dx * dx + dy2);
      if (dist >= 1) continue;
      const falloff = (1 - dist) * (1 - dist) * maxDensity;
      if (row[x & 3] < falloff * 16) {
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}

/**
 * Draws a crisp 3D isometric box with top, left (gy+d), right (gx+w) faces,
 * 1px ink outline, and optional top bevel highlight.
 */
export function isoBox(ctx, ox, oy, gx, gy, gz, w, d, h, c) {
  const outline = c.outline ?? PALETTE.ink;
  const p000 = iso(gx, gy, gz, ox, oy);
  const p100 = iso(gx + w, gy, gz, ox, oy);
  const p010 = iso(gx, gy + d, gz, ox, oy);
  const p110 = iso(gx + w, gy + d, gz, ox, oy);
  const p001 = iso(gx, gy, gz + h, ox, oy);
  const p101 = iso(gx + w, gy, gz + h, ox, oy);
  const p011 = iso(gx, gy + d, gz + h, ox, oy);
  const p111 = iso(gx + w, gy + d, gz + h, ox, oy);

  // Left-front face (facing gy+d: p010, p110, p111, p011)
  fillPoly(ctx, [p010, p110, p111, p011], c.left, c.leftDither ?? null, c.ditherDensity ?? 0.25);
  // Right-front face (facing gx+w: p100, p110, p111, p101)
  fillPoly(ctx, [p100, p110, p111, p101], c.right, c.rightDither ?? null, c.ditherDensity ?? 0.25);
  // Top face (p001, p101, p111, p011)
  fillPoly(ctx, [p001, p101, p111, p011], c.top, c.topDither ?? null, c.ditherDensity ?? 0.2);

  // Top bevel highlight
  if (c.hi) {
    pixelLine(ctx, p001[0], p001[1] + 1, p101[0], p101[1] + 1, c.hi);
    pixelLine(ctx, p001[0], p001[1] + 1, p011[0], p011[1] + 1, c.hi);
  }

  // Crisp silhouette & crease outlines
  if (outline) {
    pixelLine(ctx, p001[0], p001[1], p101[0], p101[1], outline);
    pixelLine(ctx, p001[0], p001[1], p011[0], p011[1], outline);
    pixelLine(ctx, p101[0], p101[1], p111[0], p111[1], outline);
    pixelLine(ctx, p011[0], p011[1], p111[0], p111[1], outline);
    pixelLine(ctx, p011[0], p011[1], p010[0], p010[1], outline);
    pixelLine(ctx, p101[0], p101[1], p100[0], p100[1], outline);
    pixelLine(ctx, p111[0], p111[1], p110[0], p110[1], outline);
    pixelLine(ctx, p010[0], p010[1], p110[0], p110[1], outline);
    pixelLine(ctx, p100[0], p100[1], p110[0], p110[1], outline);
  }

  return { p000, p100, p010, p110, p001, p101, p011, p111 };
}

/** Draws an isometric glowing screen quad on the left-facing or right-facing plane */
export function isoScreen(ctx, ox, oy, gx, gy, gz, w, h, facing, bgColor, fgColor, glowColor = null, frame = 0) {
  let pts;
  if (facing === 'left') {
    pts = [
      iso(gx, gy, gz, ox, oy),
      iso(gx + w, gy, gz, ox, oy),
      iso(gx + w, gy, gz + h, ox, oy),
      iso(gx, gy, gz + h, ox, oy),
    ];
  } else {
    pts = [
      iso(gx, gy, gz, ox, oy),
      iso(gx, gy + w, gz, ox, oy),
      iso(gx, gy + w, gz + h, ox, oy),
      iso(gx, gy, gz + h, ox, oy),
    ];
  }
  fillPoly(ctx, pts, bgColor);
  // Scanlines / code bars
  for (let i = 2; i < h - 1; i += 3) {
    const barW = Math.max(2, Math.floor(((i * 7 + frame * 3) % (w - 2)) + 1));
    const pA = facing === 'left'
      ? iso(gx + 1, gy, gz + h - i, ox, oy)
      : iso(gx, gy + 1, gz + h - i, ox, oy);
    const pB = facing === 'left'
      ? iso(gx + 1 + barW, gy, gz + h - i, ox, oy)
      : iso(gx, gy + 1 + barW, gz + h - i, ox, oy);
    pixelLine(ctx, pA[0], pA[1], pB[0], pB[1], i % 6 === 2 && glowColor ? glowColor : fgColor);
  }
  pixelLine(ctx, pts[0][0], pts[0][1], pts[1][0], pts[1][1], PALETTE.ink);
  pixelLine(ctx, pts[1][0], pts[1][1], pts[2][0], pts[2][1], PALETTE.ink);
  pixelLine(ctx, pts[2][0], pts[2][1], pts[3][0], pts[3][1], PALETTE.ink);
  pixelLine(ctx, pts[3][0], pts[3][1], pts[0][0], pts[0][1], PALETTE.ink);
}

/** Draws a checkered isometric floor */
export function isoCheckerFloor(ctx, ox, oy, cols, rows, tileSize, c1, c2, border = PALETTE.ink) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const gx = c * tileSize;
      const gy = r * tileSize;
      const pts = [
        iso(gx, gy, 0, ox, oy),
        iso(gx + tileSize, gy, 0, ox, oy),
        iso(gx + tileSize, gy + tileSize, 0, ox, oy),
        iso(gx, gy + tileSize, 0, ox, oy),
      ];
      fillPoly(ctx, pts, (r + c) % 2 === 0 ? c1 : c2);
    }
  }
  // Outer border
  const a = iso(0, 0, 0, ox, oy);
  const b = iso(cols * tileSize, 0, 0, ox, oy);
  const d = iso(0, rows * tileSize, 0, ox, oy);
  const e = iso(cols * tileSize, rows * tileSize, 0, ox, oy);
  pixelLine(ctx, a[0], a[1], b[0], b[1], border);
  pixelLine(ctx, a[0], a[1], d[0], d[1], border);
  pixelLine(ctx, b[0], b[1], e[0], e[1], border);
  pixelLine(ctx, d[0], d[1], e[0], e[1], border);
}

/** Draws a detailed isometric server rack with blinking LEDs */
export function isoServerRack(ctx, ox, oy, gx, gy, gz, w, d, h, frame, ledA = PALETTE.cyanBright, ledB = PALETTE.mintBright) {
  isoBox(ctx, ox, oy, gx, gy, gz, w, d, h, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.steelLight,
  });
  // Horizontal server blades + blinking LEDs on left-front face
  for (let z = 3; z < h - 2; z += 4) {
    const p1 = iso(gx + 1, gy + d, gz + z, ox, oy);
    const p2 = iso(gx + w - 1, gy + d, gz + z, ox, oy);
    pixelLine(ctx, p1[0], p1[1], p2[0], p2[1], PALETTE.ink);
    const ledPos = iso(gx + w - 2, gy + d, gz + z + 1, ox, oy);
    const on = ((z + frame) % 3) !== 0;
    px(ctx, ledPos[0], ledPos[1], 2, 1, on ? (z % 8 === 3 ? ledA : ledB) : PALETTE.steelMid);
  }
}

/** Draws a tiny isometric pixel worker seated at a desk */
export function isoWorker(ctx, ox, oy, gx, gy, gz, shirtColor, frame) {
  // Chair base + back
  isoBox(ctx, ox, oy, gx, gy, gz, 5, 5, 5, {
    top: PALETTE.steelLight,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
  });
  // Torso
  isoBox(ctx, ox, oy, gx + 1, gy + 1, gz + 5, 4, 4, 6, {
    top: shirtColor,
    left: shirtColor,
    right: PALETTE.steelDark,
  });
  // Head (slight bob)
  const bob = frame % 4 < 2 ? 0 : 1;
  isoBox(ctx, ox, oy, gx + 1, gy + 1, gz + 11 + bob, 4, 4, 4, {
    top: '#f0c4a0',
    left: '#d49a74',
    right: '#9c6648',
  });
  // Hair
  isoBox(ctx, ox, oy, gx + 1, gy + 1, gz + 14 + bob, 4, 4, 2, {
    top: '#261b18',
    left: '#1a1210',
    right: '#120c0a',
  });
}

/** Draws a glowing isometric hologram cube with wireframe edges and Bayer halo */
export function isoHologramCube(ctx, ox, oy, gx, gy, gz, size, frame, color = PALETTE.cyanBright) {
  const floatZ = gz + Math.round(Math.sin((frame / 8) * Math.PI * 2) * 2);
  const center = iso(gx + size / 2, gy + size / 2, floatZ + size / 2, ox, oy);
  bayerGlow(ctx, center[0], center[1], size * 2.2, size * 1.8, PALETTE.cyanMid, 0.45);
  const p000 = iso(gx, gy, floatZ, ox, oy);
  const p100 = iso(gx + size, gy, floatZ, ox, oy);
  const p010 = iso(gx, gy + size, floatZ, ox, oy);
  const p110 = iso(gx + size, gy + size, floatZ, ox, oy);
  const p001 = iso(gx, gy, floatZ + size, ox, oy);
  const p101 = iso(gx + size, gy, floatZ + size, ox, oy);
  const p011 = iso(gx, gy + size, floatZ + size, ox, oy);
  const p111 = iso(gx + size, gy + size, floatZ + size, ox, oy);

  // Translucent dithered faces
  fillPoly(ctx, [p001, p101, p111, p011], PALETTE.cyanDark, color, 0.35);
  fillPoly(ctx, [p010, p110, p111, p011], PALETTE.cyanDark, color, 0.2);

  // Bright wireframe
  const edges = [
    [p000, p100], [p000, p010], [p100, p110], [p010, p110],
    [p001, p101], [p001, p011], [p101, p111], [p011, p111],
    [p000, p001], [p100, p101], [p010, p011], [p110, p111],
  ];
  for (const [a, b] of edges) {
    pixelLine(ctx, a[0], a[1], b[0], b[1], color);
  }
}
