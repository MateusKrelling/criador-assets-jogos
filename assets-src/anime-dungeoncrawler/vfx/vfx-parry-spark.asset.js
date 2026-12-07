export const meta = {
  id: 'vfx-parry-spark',
  name: 'Perfect Parry Spark',
  category: 'vfx',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 24,
  frames: 6,
  tags: ['vfx', 'parry', 'spark', 'gold', 'impact', 'combat', 'anime'],
  description:
    'Explosão estrelada dourado-branca (#fef08a / #f59e0b / #ffffff) com raios metálicos radiais, anel de choque e faíscas para feedback de Parry Perfeito.',
};

const PALETTE = {
  white: '#ffffff',
  goldBright: '#fef08a',
  amber: '#f59e0b',
  amberDeep: '#d97706',
  warmGlow: '#fde047',
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutQuart(t) {
  const k = 1 - clamp(t, 0, 1);
  return 1 - k * k * k * k;
}

function easeOutCubic(t) {
  const k = 1 - clamp(t, 0, 1);
  return 1 - k * k * k;
}

// Deterministic metallic radial rays
const RAYS = [
  { angle: 0.0, len: 42, wid: 4.2, primary: true },
  { angle: Math.PI * 0.5, len: 42, wid: 4.2, primary: true },
  { angle: Math.PI, len: 42, wid: 4.2, primary: true },
  { angle: Math.PI * 1.5, len: 42, wid: 4.2, primary: true },
  { angle: Math.PI * 0.25, len: 30, wid: 2.7, primary: false },
  { angle: Math.PI * 0.75, len: 30, wid: 2.7, primary: false },
  { angle: Math.PI * 1.25, len: 30, wid: 2.7, primary: false },
  { angle: Math.PI * 1.75, len: 30, wid: 2.7, primary: false },
];

// Deterministic flying metallic sparks
const SPARKS = [
  { angle: 0.22, r0: 8, r1: 44, len: 9.5, delay: 0.0, color: PALETTE.white },
  { angle: 0.68, r0: 10, r1: 41, len: 7.5, delay: 0.06, color: PALETTE.goldBright },
  { angle: 1.15, r0: 7, r1: 45, len: 10.0, delay: 0.03, color: PALETTE.amber },
  { angle: 1.78, r0: 9, r1: 42, len: 8.0, delay: 0.08, color: PALETTE.white },
  { angle: 2.28, r0: 8, r1: 43, len: 9.0, delay: 0.04, color: PALETTE.goldBright },
  { angle: 2.86, r0: 11, r1: 44, len: 7.2, delay: 0.1, color: PALETTE.amber },
  { angle: 3.42, r0: 8, r1: 45, len: 9.8, delay: 0.02, color: PALETTE.white },
  { angle: 3.96, r0: 10, r1: 40, len: 7.6, delay: 0.09, color: PALETTE.goldBright },
  { angle: 4.52, r0: 7, r1: 44, len: 9.2, delay: 0.05, color: PALETTE.amber },
  { angle: 5.08, r0: 9, r1: 43, len: 8.4, delay: 0.07, color: PALETTE.white },
  { angle: 5.65, r0: 8, r1: 42, len: 8.8, delay: 0.03, color: PALETTE.goldBright },
  { angle: 6.04, r0: 10, r1: 39, len: 6.8, delay: 0.12, color: PALETTE.amber },
];

function drawStarSpike(ctx, cx, cy, angle, length, halfWidth, fill, alpha) {
  if (length <= 0.5 || halfWidth <= 0.1 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, -halfWidth);
  ctx.lineTo(length, 0);
  ctx.lineTo(0, halfWidth);
  ctx.lineTo(-halfWidth * 0.8, 0);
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

  const t = typeof state?.t === 'number' ? clamp(state.t, 0, 1) : 0.3;
  const cx = 48;
  const cy = 48;

  const burstEase = easeOutQuart(t);
  const ringEase = easeOutCubic(t);
  const fadeOut = t < 0.55 ? 1 : lerp(1, 0.08, (t - 0.55) / 0.45);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Radiant golden-amber halo glow
  const haloR = lerp(22, 42, burstEase);
  const haloAlpha = lerp(0.85, 0.0, clamp(t * 1.15, 0, 1));
  if (haloAlpha > 0.01) {
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, haloR);
    halo.addColorStop(0, `rgba(255, 255, 255, ${haloAlpha})`);
    halo.addColorStop(0.32, `rgba(254, 240, 138, ${haloAlpha * 0.85})`);
    halo.addColorStop(0.68, `rgba(245, 158, 11, ${haloAlpha * 0.45})`);
    halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Expanding shockwave ring (solid early, breaks into crisp dashed energy arcs late)
  const outerRingR = lerp(11, 41.5, ringEase);
  const outerRingW = lerp(4.4, 0.9, t);
  const ringAlpha = lerp(0.95, 0.1, t);

  ctx.save();
  ctx.globalAlpha = ringAlpha;
  ctx.strokeStyle = PALETTE.amber;
  ctx.lineWidth = outerRingW + 1.4;
  if (t > 0.62) {
    ctx.setLineDash([10, 7, 4, 8]);
  }
  ctx.beginPath();
  ctx.arc(cx, cy, outerRingR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.goldBright;
  ctx.lineWidth = outerRingW;
  ctx.beginPath();
  ctx.arc(cx, cy, outerRingR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Secondary inner parry resonance ring
  if (t < 0.78) {
    const innerR = lerp(6, 27, easeOutCubic(clamp(t * 1.25, 0, 1)));
    ctx.save();
    ctx.globalAlpha = lerp(0.9, 0.0, t / 0.78);
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = lerp(2.6, 0.6, t / 0.78);
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Radial metallic starburst rays (rotating subtly for anime clash dynamism)
  const starRot = lerp(-0.12, 0.22, burstEase);
  const rayLengthScale = t < 0.22 ? lerp(0.55, 1.05, t / 0.22) : lerp(1.05, 0.28, (t - 0.22) / 0.78);
  const rayWidthScale = lerp(1.15, 0.22, t);
  const rayAlpha = t < 0.68 ? 1 : lerp(1, 0.05, (t - 0.68) / 0.32);

  for (const ray of RAYS) {
    const ang = ray.angle + starRot;
    const len = ray.len * rayLengthScale;
    const wid = ray.wid * rayWidthScale;
    // Outer amber metallic gleam
    drawStarSpike(ctx, cx, cy, ang, len * 1.05, wid * 1.35, PALETTE.amber, rayAlpha * 0.75);
    // Mid gold body
    drawStarSpike(ctx, cx, cy, ang, len * 0.94, wid * 0.9, PALETTE.goldBright, rayAlpha * 0.92);
    // Inner white razor highlight
    drawStarSpike(ctx, cx, cy, ang, len * 0.78, wid * 0.45, PALETTE.white, rayAlpha);
  }

  // 4. Blinding central parry core flash
  if (t < 0.65) {
    const coreScale = 1 - t / 0.65;
    const coreR = lerp(11.5, 2.5, t / 0.65);
    ctx.save();
    ctx.globalAlpha = coreScale;
    ctx.fillStyle = PALETTE.goldBright;
    ctx.beginPath();
    ctx.arc(cx, cy, coreR * 1.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.white;
    ctx.beginPath();
    ctx.arc(cx, cy, coreR * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 5. High-velocity metallic sparks & diamond shards radiating outward
  for (const s of SPARKS) {
    const lt = clamp((t - s.delay) / (1 - s.delay + 0.001), 0, 1);
    if (lt <= 0.01) continue;

    const e = easeOutCubic(lt);
    const headR = lerp(s.r0, s.r1, e);
    const streakLen = s.len * lerp(1.15, 0.25, lt);
    const tailR = Math.max(2, headR - streakLen);

    const x1 = cx + Math.cos(s.angle) * tailR;
    const y1 = cy + Math.sin(s.angle) * tailR;
    const x2 = cx + Math.cos(s.angle) * headR;
    const y2 = cy + Math.sin(s.angle) * headR;

    const alpha = fadeOut * (1 - lt * 0.65);

    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = lerp(2.2, 0.85, lt);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Bright diamond tip on spark head
    ctx.translate(x2, y2);
    ctx.rotate(s.angle);
    ctx.fillStyle = PALETTE.white;
    const tipSize = lerp(2.2, 0.8, lt);
    ctx.beginPath();
    ctx.moveTo(tipSize, 0);
    ctx.lineTo(0, tipSize * 0.55);
    ctx.lineTo(-tipSize * 0.8, 0);
    ctx.lineTo(0, -tipSize * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}
