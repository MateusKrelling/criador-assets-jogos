export const meta = {
  id: 'tile-valbanna-town',
  name: 'Valbanna Town Cobblestone Atlas (2x2)',
  category: 'cenario',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: false,
  tags: ['cenario', 'tile', 'valbanna', 'town', 'cobblestone', 'grass', 'aincrad', 'atlas'],
  description:
    'Atlas modular 2x2 de paralelepípedos claros ensolarados da Vila de Valbanna (#cbd5e1/#94a3b8 quentes) com juntas suaves, reflexo solar acolhedor e bordas de grama verde-esmeralda.',
};

const PALETTE = {
  mortarBase: '#7c8798',
  mortarWarm: '#8b939f',
  mortarShadow: '#5b6678',
  cobbleLight: '#e2e8f0',
  cobbleSun: '#f1f5f9',
  cobbleWarm: '#d6dce5',
  cobbleBase: '#cbd5e1',
  cobbleMid: '#b0bccb',
  cobbleShade: '#94a3b8',
  cobbleDeep: '#76869b',
  sunRim: '#fef9e7',
  grassDeep: '#065f46',
  grassDark: '#047857',
  grassBase: '#10b981',
  grassMid: '#34d399',
  grassTip: '#6ee7b7',
  petalGold: '#fde68a',
  petalWhite: '#f8fafc',
};

function createRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRoundedCobble(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.35, h * 0.35);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawCobbleStone(ctx, x, y, w, h, tone, rng) {
  ctx.save();
  const r = 3.2;

  // Soft mortar shadow beneath stone
  drawRoundedCobble(ctx, x + 0.6, y + 1.1, w, h, r);
  ctx.fillStyle = 'rgba(51, 65, 85, 0.36)';
  ctx.fill();

  // Main sunlit stone fill
  drawRoundedCobble(ctx, x, y, w, h, r);
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (tone > 0.66) {
    grad.addColorStop(0, PALETTE.cobbleLight);
    grad.addColorStop(0.55, PALETTE.cobbleBase);
    grad.addColorStop(1, PALETTE.cobbleMid);
  } else if (tone < 0.33) {
    grad.addColorStop(0, PALETTE.cobbleWarm);
    grad.addColorStop(0.5, PALETTE.cobbleMid);
    grad.addColorStop(1, PALETTE.cobbleShade);
  } else {
    grad.addColorStop(0, '#dde4ed');
    grad.addColorStop(0.5, PALETTE.cobbleBase);
    grad.addColorStop(1, '#9fb0c4');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Warm sunlight top-left specular bevel
  ctx.beginPath();
  ctx.moveTo(x + 1.1, y + h - r);
  ctx.lineTo(x + 1.1, y + r);
  ctx.quadraticCurveTo(x + 1.1, y + 1.1, x + r, y + 1.1);
  ctx.lineTo(x + w - r, y + 1.1);
  ctx.strokeStyle = tone > 0.5 ? 'rgba(254, 249, 231, 0.78)' : 'rgba(241, 245, 249, 0.62)';
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Soft warm-slate bottom-right edge
  ctx.beginPath();
  ctx.moveTo(x + w - 0.9, y + r);
  ctx.lineTo(x + w - 0.9, y + h - r);
  ctx.quadraticCurveTo(x + w - 0.9, y + h - 0.9, x + w - r, y + h - 0.9);
  ctx.lineTo(x + r, y + h - 0.9);
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.52)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Subtle mineral speckles
  const speckCount = 2 + Math.floor(rng() * 3);
  for (let i = 0; i < speckCount; i++) {
    const sx = x + 2.5 + rng() * Math.max(1, w - 5);
    const sy = y + 2.5 + rng() * Math.max(1, h - 5);
    const sr = 0.55 + rng() * 0.7;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255, 255, 255, 0.35)' : 'rgba(100, 116, 139, 0.25)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCobbleGrid(ctx, ox, oy, tileSize, seed, opts = {}) {
  const rng = createRng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, tileSize, tileSize);
  ctx.clip();

  // Warm sunlit mortar bed
  const bg = ctx.createLinearGradient(ox, oy, ox + tileSize, oy + tileSize);
  bg.addColorStop(0, PALETTE.mortarWarm);
  bg.addColorStop(1, PALETTE.mortarBase);
  ctx.fillStyle = bg;
  ctx.fill();

  const rows = 4;
  const rowH = tileSize / rows;
  const gap = 1.7;

  for (let r = 0; r < rows; r++) {
    const y = oy + r * rowH + gap * 0.5;
    const h = rowH - gap;
    const offset = r % 2 === 1 ? 8 : 0;
    const cols = opts.plaza ? [16, 16, 16, 16] : [18, 14, 17, 15];
    let cx = ox - offset;
    let idx = 0;

    while (cx < ox + tileSize + 2) {
      const wBase = cols[idx % cols.length];
      const tone = rng();
      drawCobbleStone(ctx, cx + gap * 0.5, y, wBase - gap, h, tone, rng);
      cx += wBase;
      idx++;
    }
  }

  // Optional decorative sunlit plaza medallion on tile (1,0)
  if (opts.medallion) {
    const mx = ox + tileSize * 0.5;
    const my = oy + tileSize * 0.5;
    ctx.save();
    ctx.translate(mx, my);

    // Outer stone ring
    ctx.beginPath();
    ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
    ctx.fillStyle = '#d8e0ea';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = PALETTE.mortarShadow;
    ctx.stroke();

    // Inner compass diamond (Valbanna sun crest)
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? 11.5 : 5.2;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const crestGrad = ctx.createLinearGradient(-10, -10, 10, 10);
    crestGrad.addColorStop(0, '#f8fafc');
    crestGrad.addColorStop(1, '#a9b7c8');
    ctx.fillStyle = crestGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fde68a';
    ctx.fill();
    ctx.restore();
  }

  // Warm ambient sun glaze
  const sunGlaze = ctx.createLinearGradient(ox, oy, ox + tileSize, oy + tileSize);
  sunGlaze.addColorStop(0, 'rgba(254, 249, 231, 0.14)');
  sunGlaze.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
  sunGlaze.addColorStop(1, 'rgba(71, 85, 105, 0.08)');
  ctx.fillStyle = sunGlaze;
  ctx.fillRect(ox, oy, tileSize, tileSize);

  ctx.restore();
}

function drawGrassEdge(ctx, ox, oy, tileSize, mode, seed) {
  const rng = createRng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, tileSize, tileSize);
  ctx.clip();

  // mode 'top-edge' -> emerald grass strip along top edge
  // mode 'corner' -> emerald grass wrapping top + left corner
  const drawBladeCluster = (bx, by, scale) => {
    ctx.save();
    ctx.translate(bx, by);
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 1.8 * scale, 2.2 * scale);
      ctx.quadraticCurveTo(
        i * 2.5 * scale,
        -2.2 * scale,
        i * 3.4 * scale + (rng() - 0.5) * 1.5,
        -5.0 * scale
      );
      ctx.strokeStyle = i === 0 ? PALETTE.grassTip : PALETTE.grassMid;
      ctx.lineWidth = 1.2 * scale;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  };

  if (mode === 'top-edge') {
    // Organic scalloped grass border along top
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + tileSize, oy);
    ctx.lineTo(ox + tileSize, oy + 17);
    for (let x = tileSize; x >= 0; x -= 8) {
      const wave = 15 + Math.sin(x * 0.28 + 0.5) * 3.5 + (rng() - 0.5) * 2.2;
      ctx.lineTo(ox + x, oy + wave);
    }
    ctx.closePath();

    const gGrad = ctx.createLinearGradient(ox, oy, ox, oy + 22);
    gGrad.addColorStop(0, PALETTE.grassBase);
    gGrad.addColorStop(0.65, PALETTE.grassDark);
    gGrad.addColorStop(1, PALETTE.grassDeep);
    ctx.fillStyle = gGrad;
    ctx.fill();

    // Soft cast shadow onto cobbles
    ctx.strokeStyle = 'rgba(6, 78, 59, 0.32)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Highlight blades & tiny sunlit wildflowers
    for (let i = 0; i < 8; i++) {
      drawBladeCluster(ox + 5 + i * 7.8, oy + 10 + (i % 2) * 3, 0.85);
    }
    for (let i = 0; i < 4; i++) {
      const fx = ox + 10 + i * 14 + rng() * 4;
      const fy = oy + 5 + rng() * 7;
      ctx.fillStyle = i % 2 === 0 ? PALETTE.petalGold : PALETTE.petalWhite;
      ctx.beginPath();
      ctx.arc(fx, fy, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mode === 'corner') {
    // Lush emerald grass on top and left borders curving smoothly
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + tileSize, oy);
    ctx.lineTo(ox + tileSize, oy + 15);
    ctx.quadraticCurveTo(ox + 26, oy + 16, ox + 19, oy + 26);
    ctx.quadraticCurveTo(ox + 15, oy + 42, ox + 16, oy + tileSize);
    ctx.lineTo(ox, oy + tileSize);
    ctx.closePath();

    const gGrad = ctx.createRadialGradient(ox + 6, oy + 6, 4, ox + 16, oy + 16, 54);
    gGrad.addColorStop(0, PALETTE.grassMid);
    gGrad.addColorStop(0.45, PALETTE.grassBase);
    gGrad.addColorStop(0.85, PALETTE.grassDark);
    gGrad.addColorStop(1, PALETTE.grassDeep);
    ctx.fillStyle = gGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(6, 78, 59, 0.34)';
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Grass tufts along the curve
    const tufts = [
      [10, 10],
      [22, 9],
      [38, 10],
      [53, 9],
      [10, 24],
      [9, 40],
      [10, 54],
    ];
    for (const [tx, ty] of tufts) {
      drawBladeCluster(ox + tx, oy + ty, 0.85);
    }

    // Small sunny petals
    const petals = [
      [14, 15, PALETTE.petalGold],
      [33, 7, PALETTE.petalWhite],
      [7, 33, PALETTE.petalGold],
      [48, 11, PALETTE.petalGold],
    ];
    for (const [px, py, col] of petals) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(ox + px, oy + py, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const half = Math.floor(Math.min(w, h) / 2);

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Tile (0,0): Standard sunlit Valbanna cobblestone
  drawCobbleGrid(ctx, 0, 0, half, 1011, { plaza: false, medallion: false });

  // Tile (1,0): Plaza ceremonial cobblestone with Valbanna sun medallion
  drawCobbleGrid(ctx, half, 0, half, 2022, { plaza: true, medallion: true });

  // Tile (0,1): Cobblestone with emerald grass top edge
  drawCobbleGrid(ctx, 0, half, half, 3033, { plaza: false, medallion: false });
  drawGrassEdge(ctx, 0, half, half, 'top-edge', 4044);

  // Tile (1,1): Cobblestone with emerald grass lush corner border
  drawCobbleGrid(ctx, half, half, half, 5055, { plaza: false, medallion: false });
  drawGrassEdge(ctx, half, half, half, 'corner', 6066);

  ctx.restore();
}
