export const meta = {
  id: 'vfx-sword-skill-crimson',
  name: 'Corte Carmesim Pesado (Fúria de Varkul)',
  category: 'vfx',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 20,
  frames: 6,
  tags: ['anime', 'vfx', 'boss', 'varkul', 'crimson', 'slash', 'sword-skill', 'heavy'],
  description:
    'Corte pesado de aura carmesim (128x128, 6 frames, 20fps) com anel de choque e estilhaços luminosos para ataques pesados e Fúria Carmesim do Chefe.',
};

const PALETTE = {
  darkCrimson: '#7f1d1d',
  crimson: '#dc2626',
  ember: '#f97316',
  goldHot: '#fdba74',
  whiteRose: '#fef2f2',
  white: '#ffffff',
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInQuad(t) {
  return t * t;
}

const SHARDS = [
  { angle: -2.05, r0: 26, r1: 54, size: 5.2, delay: 0.05, spin: 2.2, color: PALETTE.whiteRose },
  { angle: -1.55, r0: 30, r1: 58, size: 4.5, delay: 0.08, spin: -1.8, color: PALETTE.ember },
  { angle: -1.05, r0: 32, r1: 60, size: 5.6, delay: 0.12, spin: 2.5, color: PALETTE.whiteRose },
  { angle: -0.52, r0: 34, r1: 61, size: 4.8, delay: 0.16, spin: -2.1, color: PALETTE.crimson },
  { angle: -0.05, r0: 32, r1: 59, size: 5.4, delay: 0.2, spin: 1.9, color: PALETTE.ember },
  { angle: 0.42, r0: 30, r1: 56, size: 4.6, delay: 0.24, spin: -2.4, color: PALETTE.whiteRose },
  { angle: 0.85, r0: 26, r1: 52, size: 4.2, delay: 0.28, spin: 2.0, color: PALETTE.ember },
  { angle: -1.78, r0: 20, r1: 44, size: 3.4, delay: 0.1, spin: -2.6, color: PALETTE.goldHot },
  { angle: -0.78, r0: 22, r1: 46, size: 3.6, delay: 0.18, spin: 2.3, color: PALETTE.white },
  { angle: 0.18, r0: 22, r1: 47, size: 3.8, delay: 0.22, spin: -1.9, color: PALETTE.goldHot },
];

function drawCrescentArc(ctx, cx, cy, startAngle, endAngle, outerR, innerOffset, maxWidth, fillStyle, alpha) {
  const steps = 32;
  if (endAngle - startAngle < 0.05 || alpha <= 0.01) return;

  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const ang = lerp(startAngle, endAngle, u);
    const profile = Math.pow(Math.sin(u * Math.PI), 0.68) * (0.42 + 0.58 * u);
    const thickness = maxWidth * profile;
    const rOut = outerR;
    const rIn = Math.max(6, outerR - thickness - innerOffset * (1 - u) * 0.14);

    outerPts.push([cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut]);
    innerPts.push([cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn]);
  }

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(outerPts[0][0], outerPts[0][1]);
  for (let i = 1; i < outerPts.length; i++) {
    ctx.lineTo(outerPts[i][0], outerPts[i][1]);
  }
  for (let i = innerPts.length - 1; i >= 0; i--) {
    ctx.lineTo(innerPts[i][0], innerPts[i][1]);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawShard(ctx, x, y, rx, ry, rot, fill, alpha) {
  if (rx <= 0.2 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry * 0.85);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawImpactStar(ctx, x, y, radius, alpha) {
  if (radius <= 0.5 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.4);
  glow.addColorStop(0, 'rgba(254, 242, 242, 0.98)');
  glow.addColorStop(0.4, 'rgba(249, 115, 22, 0.75)');
  glow.addColorStop(0.75, 'rgba(220, 38, 38, 0.35)');
  glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.whiteRose;
  const drawSpike = (len, wid) => {
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(wid, 0);
    ctx.lineTo(0, len);
    ctx.lineTo(-wid, 0);
    ctx.closePath();
    ctx.fill();
  };
  drawSpike(radius * 1.6, radius * 0.18);
  ctx.rotate(Math.PI / 2);
  drawSpike(radius * 1.25, radius * 0.15);
  ctx.rotate(Math.PI / 4);
  drawSpike(radius * 0.85, radius * 0.11);

  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const t = typeof state?.t === 'number' ? clamp(state.t, 0, 1) : 0.35;
  const cx = 60;
  const cy = 66;

  const leadProgress = easeOutCubic(clamp(t * 1.4, 0, 1));
  const tailProgress = easeInQuad(clamp((t - 0.12) / 0.88, 0, 1));

  const arcOrigin = -2.42;
  const arcTarget = 0.92;
  const startAngle = lerp(arcOrigin, arcTarget - 0.16, tailProgress);
  const endAngle = lerp(arcOrigin + 1.05, arcTarget, leadProgress);

  const slashAlpha = t < 0.7 ? 1 : lerp(1, 0.14, (t - 0.7) / 0.3);
  const widthScale = t < 0.32 ? lerp(0.78, 1.18, t / 0.32) : lerp(1.18, 0.3, (t - 0.32) / 0.68);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Expanding crimson shockwave ring
  const ringT = easeOutCubic(t);
  const ringR = lerp(18, 57, ringT);
  const ringAlpha = (1 - t * 0.88) * 0.85;
  if (ringAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = ringAlpha;
    ctx.strokeStyle = PALETTE.crimson;
    ctx.lineWidth = lerp(5.5, 1.2, ringT);
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.ember;
    ctx.lineWidth = lerp(2.4, 0.6, ringT);
    ctx.beginPath();
    ctx.arc(cx, cy, ringR * 0.92, -2.2, 1.1);
    ctx.stroke();
    ctx.restore();
  }

  // 2. Wide crimson/ember outer fury aura
  const outerGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 58);
  outerGrad.addColorStop(0, 'rgba(127, 29, 29, 0.06)');
  outerGrad.addColorStop(0.58, 'rgba(220, 38, 38, 0.62)');
  outerGrad.addColorStop(0.84, 'rgba(249, 115, 22, 0.84)');
  outerGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');

  drawCrescentArc(
    ctx,
    cx,
    cy,
    startAngle - 0.1,
    endAngle + 0.05,
    56.5,
    5,
    30 * widthScale,
    outerGrad,
    slashAlpha * 0.82
  );

  // 3. Heavy crimson blade body (#dc2626 -> #f97316 -> #fef2f2)
  const mainGrad = ctx.createLinearGradient(cx - 48, cy - 48, cx + 48, cy + 44);
  mainGrad.addColorStop(0, PALETTE.darkCrimson);
  mainGrad.addColorStop(0.32, PALETTE.crimson);
  mainGrad.addColorStop(0.72, PALETTE.ember);
  mainGrad.addColorStop(1, PALETTE.whiteRose);

  drawCrescentArc(
    ctx,
    cx,
    cy,
    startAngle,
    endAngle,
    53,
    3,
    21 * widthScale,
    mainGrad,
    slashAlpha * 0.98
  );

  // 4. White-rose incandescent core (#fef2f2)
  drawCrescentArc(
    ctx,
    cx,
    cy,
    lerp(startAngle, endAngle, 0.12),
    endAngle,
    51.2,
    0,
    9.2 * widthScale,
    PALETTE.whiteRose,
    slashAlpha * 0.96
  );

  // 5. Inner secondary fiery energy ribbon
  drawCrescentArc(
    ctx,
    cx,
    cy,
    lerp(startAngle, endAngle, 0.06),
    lerp(startAngle, endAngle, 0.88),
    38,
    1.5,
    5.4 * widthScale,
    PALETTE.ember,
    slashAlpha * (1 - t * 0.4) * 0.82
  );

  // 6. Sharp anime edge speed-lines
  ctx.save();
  ctx.globalAlpha = slashAlpha * 0.78;
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 53.8, lerp(startAngle, endAngle, 0.25), endAngle);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.goldHot;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, cy, 43.5, lerp(startAngle, endAngle, 0.1), lerp(startAngle, endAngle, 0.85));
  ctx.stroke();
  ctx.restore();

  // 7. Leading-edge crimson star flare
  if (t < 0.85) {
    const tipX = cx + Math.cos(endAngle) * 50.5;
    const tipY = cy + Math.sin(endAngle) * 50.5;
    const flareScale = Math.sin(clamp(t / 0.85, 0, 1) * Math.PI);
    drawImpactStar(ctx, tipX, tipY, 9.5 + flareScale * 7.5, 0.95 * flareScale + 0.15);
  }

  // 8. Luminous crimson/ember shatters bursting outward
  for (const s of SHARDS) {
    const localT = clamp((t - s.delay) / (1 - s.delay + 0.001), 0, 1);
    if (localT <= 0.01) continue;

    const ease = easeOutCubic(localT);
    const radius = lerp(s.r0, s.r1, ease);
    const ang = s.angle + localT * 0.18;
    const px = cx + Math.cos(ang) * radius;
    const py = cy + Math.sin(ang) * radius;

    const fade = localT < 0.2 ? localT / 0.2 : 1 - (localT - 0.2) / 0.8;
    const size = s.size * lerp(1.1, 0.35, localT);
    const rot = ang + Math.PI / 2 + s.spin * localT * 0.5;

    drawShard(ctx, px, py, size * 0.55, size * 1.45, rot, s.color, fade * 0.96);
  }

  ctx.restore();
}
