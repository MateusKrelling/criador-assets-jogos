export const meta = {
  id: 'vfx-cobalt-shockwave',
  name: 'Onda de Choque Cobalto (Varkul)',
  category: 'vfx',
  type: '2d',
  width: 128,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 18,
  frames: 6,
  tags: ['anime', 'vfx', 'boss', 'varkul', 'cobalt', 'shockwave', 'projectile', 'nodachi'],
  description:
    'Onda de choque cortante azul-cobalto/ciano (128x64, 6 frames, 18fps) disparada pela Nodachi de Varkul, com arco de energia afiado, faíscas elétricas e rastro horizontal em loop perfeito.',
};

const PALETTE = {
  deepCobalt: '#1d4ed8',
  cobalt: '#2563eb',
  cyan: '#38bdf8',
  ice: '#e0f2fe',
  white: '#ffffff',
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function drawElectricArc(ctx, x0, y0, x1, y1, jitter, seed, color, width, alpha) {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  const segs = 5;
  for (let i = 1; i < segs; i++) {
    const u = i / segs;
    const bx = x0 + (x1 - x0) * u;
    const by = y0 + (y1 - y0) * u;
    const offset = Math.sin(seed + i * 2.3) * jitter * Math.sin(u * Math.PI);
    ctx.lineTo(bx, by + offset);
  }
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.restore();
}

function drawSparkDiamond(ctx, x, y, rx, ry, color, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const t = typeof state?.t === 'number' ? ((state.t % 1) + 1) % 1 : 0;
  const phase = t * Math.PI * 2;
  const pulse = 0.86 + 0.14 * Math.sin(phase);
  const cy = 32;
  const frontX = 104 + Math.sin(phase) * 2.5;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Horizontal luminous cobalt wake/aura
  const auraGrad = ctx.createLinearGradient(8, cy, frontX + 12, cy);
  auraGrad.addColorStop(0, 'rgba(37, 99, 235, 0)');
  auraGrad.addColorStop(0.35, 'rgba(37, 99, 235, 0.32)');
  auraGrad.addColorStop(0.76, 'rgba(56, 189, 248, 0.65)');
  auraGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');

  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.moveTo(frontX + 12, cy);
  ctx.quadraticCurveTo(frontX - 18, cy - 26 * pulse, 10, cy - 11);
  ctx.quadraticCurveTo(22, cy, 10, cy + 11);
  ctx.quadraticCurveTo(frontX - 18, cy + 26 * pulse, frontX + 12, cy);
  ctx.closePath();
  ctx.fill();

  // 2. Looping horizontal speed-lines (perfectly periodic in t)
  const streaks = [
    { yOff: -14, len: 42, phaseOff: 0.0, width: 1.8, color: PALETTE.cobalt },
    { yOff: -7, len: 54, phaseOff: 0.35, width: 2.2, color: PALETTE.cyan },
    { yOff: 0, len: 62, phaseOff: 0.62, width: 2.6, color: PALETTE.ice },
    { yOff: 8, len: 50, phaseOff: 0.18, width: 2.0, color: PALETTE.cyan },
    { yOff: 15, len: 38, phaseOff: 0.8, width: 1.6, color: PALETTE.cobalt },
  ];

  for (const s of streaks) {
    const u = (t + s.phaseOff) % 1;
    // Moves backward from the shockwave crest toward the tail
    const headX = frontX - 10 - u * 52;
    const tailX = Math.max(4, headX - s.len * (1 - u * 0.4));
    const alpha = Math.sin(u * Math.PI) * 0.85;
    if (alpha <= 0.02 || headX <= tailX) continue;

    const lg = ctx.createLinearGradient(tailX, cy + s.yOff, headX, cy + s.yOff);
    lg.addColorStop(0, 'rgba(37, 99, 235, 0)');
    lg.addColorStop(0.65, s.color);
    lg.addColorStop(1, PALETTE.white);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = lg;
    ctx.lineWidth = s.width;
    ctx.beginPath();
    ctx.moveTo(tailX, cy + s.yOff);
    ctx.lineTo(headX, cy + s.yOff);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Outer cobalt crescent blade-wave
  const outerBladeGrad = ctx.createLinearGradient(frontX - 46, cy, frontX + 10, cy);
  outerBladeGrad.addColorStop(0, PALETTE.deepCobalt);
  outerBladeGrad.addColorStop(0.45, PALETTE.cobalt);
  outerBladeGrad.addColorStop(0.82, PALETTE.cyan);
  outerBladeGrad.addColorStop(1, PALETTE.ice);

  ctx.fillStyle = outerBladeGrad;
  ctx.beginPath();
  ctx.moveTo(frontX + 11, cy);
  ctx.bezierCurveTo(frontX + 4, cy - 16, frontX - 16, cy - 26, frontX - 48, cy - 28);
  ctx.bezierCurveTo(frontX - 24, cy - 15, frontX - 18, cy - 6, frontX - 18, cy);
  ctx.bezierCurveTo(frontX - 18, cy + 6, frontX - 24, cy + 15, frontX - 48, cy + 28);
  ctx.bezierCurveTo(frontX - 16, cy + 26, frontX + 4, cy + 16, frontX + 11, cy);
  ctx.closePath();
  ctx.fill();

  // 4. Mid bright cyan crescent wave
  const midGrad = ctx.createLinearGradient(frontX - 30, cy, frontX + 8, cy);
  midGrad.addColorStop(0, PALETTE.cobalt);
  midGrad.addColorStop(0.55, PALETTE.cyan);
  midGrad.addColorStop(1, PALETTE.ice);

  ctx.fillStyle = midGrad;
  ctx.beginPath();
  ctx.moveTo(frontX + 9, cy);
  ctx.bezierCurveTo(frontX + 2, cy - 13, frontX - 14, cy - 21, frontX - 36, cy - 23);
  ctx.bezierCurveTo(frontX - 17, cy - 12, frontX - 11, cy - 5, frontX - 11, cy);
  ctx.bezierCurveTo(frontX - 11, cy + 5, frontX - 17, cy + 12, frontX - 36, cy + 23);
  ctx.bezierCurveTo(frontX - 14, cy + 21, frontX + 2, cy + 13, frontX + 9, cy);
  ctx.closePath();
  ctx.fill();

  // 5. Razor white-ice leading core
  ctx.fillStyle = PALETTE.ice;
  ctx.beginPath();
  ctx.moveTo(frontX + 8, cy);
  ctx.bezierCurveTo(frontX + 2, cy - 9, frontX - 10, cy - 16, frontX - 24, cy - 18);
  ctx.bezierCurveTo(frontX - 10, cy - 9, frontX - 5, cy - 3, frontX - 5, cy);
  ctx.bezierCurveTo(frontX - 5, cy + 3, frontX - 10, cy + 9, frontX - 24, cy + 18);
  ctx.bezierCurveTo(frontX - 10, cy + 16, frontX + 2, cy + 9, frontX + 8, cy);
  ctx.closePath();
  ctx.fill();

  // Pure white leading rim highlight
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(frontX - 20, cy - 16);
  ctx.quadraticCurveTo(frontX + 6, cy - 7, frontX + 8, cy);
  ctx.quadraticCurveTo(frontX + 6, cy + 7, frontX - 20, cy + 16);
  ctx.stroke();

  // 6. Crackling cobalt/cyan electric arcs along the wave
  drawElectricArc(ctx, frontX - 36, cy - 21, frontX + 2, cy - 5, 4.5, phase, PALETTE.ice, 1.4, 0.92);
  drawElectricArc(ctx, frontX - 34, cy + 21, frontX + 2, cy + 5, 4.5, phase + 2.1, PALETTE.ice, 1.4, 0.92);
  drawElectricArc(ctx, frontX - 58, cy - 9, frontX - 14, cy - 14, 3.8, phase + 4.2, PALETTE.cyan, 1.2, 0.78);
  drawElectricArc(ctx, frontX - 56, cy + 10, frontX - 14, cy + 14, 3.8, phase + 1.0, PALETTE.cyan, 1.2, 0.78);

  // 7. Looping electric sparks trailing off the shockwave
  const sparks = [
    { yBase: -18, phaseOff: 0.05, size: 3.6, color: PALETTE.ice },
    { yBase: -10, phaseOff: 0.42, size: 4.2, color: PALETTE.white },
    { yBase: -3, phaseOff: 0.75, size: 3.2, color: PALETTE.cyan },
    { yBase: 5, phaseOff: 0.22, size: 4.0, color: PALETTE.ice },
    { yBase: 13, phaseOff: 0.58, size: 3.4, color: PALETTE.cyan },
    { yBase: 20, phaseOff: 0.88, size: 3.0, color: PALETTE.white },
  ];

  for (const sp of sparks) {
    const u = (t + sp.phaseOff) % 1;
    const sx = frontX - 6 - u * 84;
    const sy = cy + sp.yBase + Math.sin(u * Math.PI * 2 + sp.phaseOff * 6) * 2.5;
    const alpha = Math.sin(u * Math.PI);
    const scale = 1 - u * 0.45;
    drawSparkDiamond(ctx, sx, sy, sp.size * 1.45 * scale, sp.size * 0.62 * scale, sp.color, alpha);
  }

  // 8. Tip impact flare
  const flareR = 7 + 2.5 * Math.cos(phase);
  const flareGrad = ctx.createRadialGradient(frontX + 7, cy, 0, frontX + 7, cy, flareR * 1.5);
  flareGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  flareGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.65)');
  flareGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = flareGrad;
  ctx.beginPath();
  ctx.arc(frontX + 7, cy, flareR * 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
