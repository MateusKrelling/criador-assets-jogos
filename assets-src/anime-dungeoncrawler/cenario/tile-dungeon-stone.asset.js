export const meta = {
  id: 'tile-dungeon-stone',
  name: 'Dungeon Stone Floor Atlas (2x2)',
  category: 'cenario',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: false,
  tags: ['cenario', 'tile', 'dungeon', 'stone', 'catacumbas', 'aincrad', 'atlas'],
  description:
    'Atlas modular 2x2 de piso de pedra antiga azulada das catacumbas com lajes chanfradas, frestas profundas, rachaduras sutis, poeira mineral e toques de musgo azul-esverdeado.',
};

const PALETTE = {
  seamDeep: '#090d16',
  seamMid: '#0f172a',
  stoneDark: '#162032',
  stoneBase: '#1e293b',
  stoneMid: '#273549',
  stoneLight: '#334155',
  stoneRim: '#475569',
  stoneSpec: '#64748b',
  mossDark: '#0b4f4a',
  mossBase: '#0f766e',
  mossLight: '#14b8a6',
  runeTint: 'rgba(56, 189, 248, 0.16)',
  dustLight: 'rgba(148, 163, 184, 0.22)',
  dustDark: 'rgba(9, 13, 22, 0.35)',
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

function drawChamferedRect(ctx, x, y, w, h, cut) {
  const c = Math.min(cut, w * 0.25, h * 0.25);
  ctx.beginPath();
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + w - c, y);
  ctx.lineTo(x + w, y + c);
  ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h);
  ctx.lineTo(x + c, y + h);
  ctx.lineTo(x, y + h - c);
  ctx.lineTo(x, y + c);
  ctx.closePath();
}

function drawStoneSlab(ctx, x, y, w, h, opts = {}) {
  const {
    cut = 3.2,
    shade = 0,
    rng,
    carved = false,
  } = opts;

  ctx.save();

  // Outer stone slab body
  drawChamferedRect(ctx, x, y, w, h, cut);
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (shade > 0) {
    grad.addColorStop(0, PALETTE.stoneLight);
    grad.addColorStop(0.55, PALETTE.stoneMid);
    grad.addColorStop(1, PALETTE.stoneBase);
  } else if (shade < 0) {
    grad.addColorStop(0, PALETTE.stoneMid);
    grad.addColorStop(0.5, PALETTE.stoneBase);
    grad.addColorStop(1, PALETTE.stoneDark);
  } else {
    grad.addColorStop(0, '#2c3b52');
    grad.addColorStop(0.55, PALETTE.stoneBase);
    grad.addColorStop(1, '#172133');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner bevel plateau for anime cel-shaded crispness
  const inset = 2.4;
  if (w > inset * 3 && h > inset * 3) {
    drawChamferedRect(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, Math.max(1.4, cut - 1));
    const innerGrad = ctx.createLinearGradient(x, y, x, y + h);
    innerGrad.addColorStop(0, shade > 0 ? 'rgba(71, 85, 105, 0.38)' : 'rgba(51, 65, 85, 0.28)');
    innerGrad.addColorStop(1, 'rgba(15, 23, 42, 0.18)');
    ctx.fillStyle = innerGrad;
    ctx.fill();
  }

  // Top-left cool-blue anime highlight bevel
  ctx.beginPath();
  ctx.moveTo(x + 0.8, y + h - cut);
  ctx.lineTo(x + 0.8, y + cut);
  ctx.lineTo(x + cut, y + 0.8);
  ctx.lineTo(x + w - cut, y + 0.8);
  ctx.strokeStyle = shade > 0 ? PALETTE.stoneSpec : PALETTE.stoneRim;
  ctx.lineWidth = 1.15;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Bottom-right deep bevel shadow
  ctx.beginPath();
  ctx.moveTo(x + w - 0.8, y + cut);
  ctx.lineTo(x + w - 0.8, y + h - cut);
  ctx.lineTo(x + w - cut, y + h - 0.8);
  ctx.lineTo(x + cut, y + h - 0.8);
  ctx.strokeStyle = 'rgba(9, 13, 22, 0.72)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Subtle carved geometric groove for ancient Aincrad floor tile
  if (carved && w >= 24 && h >= 24) {
    const gIn = 5.5;
    drawChamferedRect(ctx, x + gIn, y + gIn, w - gIn * 2, h - gIn * 2, 2);
    ctx.strokeStyle = 'rgba(9, 13, 22, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    drawChamferedRect(ctx, x + gIn + 1, y + gIn + 1, w - (gIn + 1) * 2, h - (gIn + 1) * 2, 1.5);
    ctx.strokeStyle = PALETTE.runeTint;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Deterministic mineral dust & micro-pitting clipped to slab
  if (rng) {
    drawChamferedRect(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(1, cut - 0.5));
    ctx.clip();

    const dustCount = Math.max(4, Math.floor((w * h) / 75));
    for (let i = 0; i < dustCount; i++) {
      const dx = x + 2 + rng() * Math.max(1, w - 4);
      const dy = y + 2 + rng() * Math.max(1, h - 4);
      const r = 0.45 + rng() * 0.85;
      ctx.fillStyle = rng() > 0.48 ? PALETTE.dustLight : PALETTE.dustDark;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawCrack(ctx, points) {
  if (points.length < 2) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Subtle highlight edge next to crack
  ctx.beginPath();
  ctx.moveTo(points[0][0] + 0.7, points[0][1] + 0.7);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0] + 0.7, points[i][1] + 0.7);
  }
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Deep crack core
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.strokeStyle = PALETTE.seamDeep;
  ctx.lineWidth = 1.15;
  ctx.stroke();

  ctx.restore();
}

function drawMossCluster(ctx, cx, cy, radius, rng) {
  ctx.save();
  const blobs = 6 + Math.floor(rng() * 5);
  for (let i = 0; i < blobs; i++) {
    const angle = (i / blobs) * Math.PI * 2 + rng() * 0.7;
    const dist = rng() * radius * 0.72;
    const bx = cx + Math.cos(angle) * dist;
    const by = cy + Math.sin(angle) * dist;
    const br = 1.1 + rng() * (radius * 0.38);

    ctx.fillStyle = i % 3 === 0 ? PALETTE.mossDark : PALETTE.mossBase;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();

    if (rng() > 0.55) {
      ctx.fillStyle = PALETTE.mossLight;
      ctx.beginPath();
      ctx.arc(bx - br * 0.25, by - br * 0.25, br * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function renderQuadrant(ctx, qx, qy, variant, rng) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(qx, qy, 64, 64);
  ctx.clip();

  // Deep mortar background
  ctx.fillStyle = PALETTE.seamDeep;
  ctx.fillRect(qx, qy, 64, 64);

  // Faint mortar texture
  ctx.fillStyle = PALETTE.seamMid;
  for (let i = 0; i < 18; i++) {
    const mx = qx + rng() * 64;
    const my = qy + rng() * 64;
    ctx.fillRect(mx, my, 1.5, 1.5);
  }

  const g = 2; // half-seam around tile edges so adjacent tiles merge cleanly

  if (variant === 0) {
    // Variant 0 (Top-Left): Classic balanced 4-slab dungeon flagstones
    drawStoneSlab(ctx, qx + g, qy + g, 34, 28, { shade: 0, rng });
    drawStoneSlab(ctx, qx + g + 36, qy + g, 24, 28, { shade: 1, rng });
    drawStoneSlab(ctx, qx + g, qy + g + 30, 22, 30, { shade: -1, rng });
    drawStoneSlab(ctx, qx + g + 24, qy + g + 30, 36, 30, { shade: 0, rng });

    drawCrack(ctx, [
      [qx + 14, qy + 4],
      [qx + 17, qy + 11],
      [qx + 14, qy + 17],
    ]);
    drawCrack(ctx, [
      [qx + 42, qy + 34],
      [qx + 46, qy + 41],
      [qx + 52, qy + 43],
    ]);
    drawMossCluster(ctx, qx + 37, qy + 31, 3.2, rng);
  } else if (variant === 1) {
    // Variant 1 (Top-Right): Weathered slabs with stronger cracks & corner moss
    drawStoneSlab(ctx, qx + g, qy + g, 26, 34, { shade: 1, rng });
    drawStoneSlab(ctx, qx + g + 28, qy + g, 32, 22, { shade: 0, rng });
    drawStoneSlab(ctx, qx + g + 28, qy + g + 24, 32, 36, { shade: -1, rng });
    drawStoneSlab(ctx, qx + g, qy + g + 36, 26, 24, { shade: 0, rng });

    drawCrack(ctx, [
      [qx + 32, qy + 28],
      [qx + 39, qy + 35],
      [qx + 43, qy + 45],
      [qx + 50, qy + 52],
    ]);
    drawCrack(ctx, [
      [qx + 39, qy + 35],
      [qx + 48, qy + 33],
    ]);
    drawCrack(ctx, [
      [qx + 10, qy + 18],
      [qx + 16, qy + 22],
      [qx + 14, qy + 29],
    ]);

    drawMossCluster(ctx, qx + 29, qy + 25, 4.5, rng);
    drawMossCluster(ctx, qx + 28, qy + 58, 3.4, rng);
  } else if (variant === 2) {
    // Variant 2 (Bottom-Left): Carved ancient Aincrad sanctuary floor tile
    drawStoneSlab(ctx, qx + g, qy + g, 42, 42, { shade: 0, rng, carved: true, cut: 4 });
    drawStoneSlab(ctx, qx + g + 44, qy + g, 16, 24, { shade: 1, rng, cut: 2.5 });
    drawStoneSlab(ctx, qx + g + 44, qy + g + 26, 16, 34, { shade: -1, rng, cut: 2.5 });
    drawStoneSlab(ctx, qx + g, qy + g + 44, 42, 16, { shade: 1, rng, cut: 2.5 });

    // Faint central geometric diamond motif inside large carved slab
    const cx = qx + 23;
    const cy = qy + 23;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx + 8, cy);
    ctx.lineTo(cx, cy + 8);
    ctx.lineTo(cx - 8, cy);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(9, 13, 22, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.runeTint;
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();

    drawCrack(ctx, [
      [qx + 5, qy + 34],
      [qx + 13, qy + 31],
      [qx + 19, qy + 36],
    ]);
    drawMossCluster(ctx, qx + 45, qy + 44, 3.8, rng);
  } else {
    // Variant 3 (Bottom-Right): Mossy catacomb flagstones with chipped corners
    drawStoneSlab(ctx, qx + g, qy + g, 20, 26, { shade: -1, rng });
    drawStoneSlab(ctx, qx + g + 22, qy + g, 38, 26, { shade: 0, rng });
    drawStoneSlab(ctx, qx + g, qy + g + 28, 36, 32, { shade: 1, rng });
    drawStoneSlab(ctx, qx + g + 38, qy + g + 28, 22, 32, { shade: -1, rng });

    drawCrack(ctx, [
      [qx + 26, qy + 6],
      [qx + 33, qy + 13],
      [qx + 41, qy + 11],
    ]);
    drawCrack(ctx, [
      [qx + 19, qy + 56],
      [qx + 23, qy + 47],
      [qx + 29, qy + 43],
    ]);

    drawMossCluster(ctx, qx + 23, qy + 29, 5.2, rng);
    drawMossCluster(ctx, qx + 39, qy + 29, 4.0, rng);
    drawMossCluster(ctx, qx + 6, qy + 29, 3.0, rng);
  }

  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const rng = createRng(104729);
  ctx.save();

  // Render 2x2 modular floor atlas (each tile = 64x64)
  renderQuadrant(ctx, 0, 0, 0, rng);
  renderQuadrant(ctx, 64, 0, 1, rng);
  renderQuadrant(ctx, 0, 64, 2, rng);
  renderQuadrant(ctx, 64, 64, 3, rng);

  ctx.restore();
}
