export const meta = {
  id: 'vfx-sword-slash-cyan',
  name: 'Sword Skill Slash (Cyan)',
  category: 'vfx',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 20,
  frames: 5,
  tags: ['vfx', 'slash', 'sword-skill', 'cyan', 'anime', 'combat', 'aincrad'],
  description:
    'Arco luminoso ciano-branco (#22d3ee / #38bdf8 / #ffffff) de Sword Skill em estilo anime com traço crescente afiado e partículas geométricas hexagonais e losangos.',
};

const PALETTE = {
  white: '#ffffff',
  ice: '#e0f2fe',
  cyanBright: '#22d3ee',
  skyGlow: '#38bdf8',
  deepCyan: '#0284c7',
  coreTint: '#cffafe',
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  const k = 1 - clamp(t, 0, 1);
  return 1 - k * k * k;
}

function easeInQuad(t) {
  const k = clamp(t, 0, 1);
  return k * k;
}

// Deterministic geometric particles (hexagons & diamonds) detaching along the slash arc
const PARTICLES = [
  { angle: -2.05, r0: 26, r1: 42, size: 4.4, shape: 'hex', delay: 0.05, spin: 1.4, color: PALETTE.cyanBright },
  { angle: -1.62, r0: 30, r1: 44, size: 3.6, shape: 'diamond', delay: 0.08, spin: -2.1, color: PALETTE.white },
  { angle: -1.18, r0: 29, r1: 45, size: 5.0, shape: 'hex', delay: 0.12, spin: 1.8, color: PALETTE.skyGlow },
  { angle: -0.78, r0: 32, r1: 46, size: 3.4, shape: 'diamond', delay: 0.16, spin: -1.6, color: PALETTE.ice },
  { angle: -0.35, r0: 31, r1: 45, size: 4.6, shape: 'hex', delay: 0.2, spin: 2.3, color: PALETTE.cyanBright },
  { angle: 0.08, r0: 29, r1: 44, size: 3.8, shape: 'diamond', delay: 0.24, spin: -1.9, color: PALETTE.white },
  { angle: 0.48, r0: 26, r1: 41, size: 4.2, shape: 'hex', delay: 0.28, spin: 1.5, color: PALETTE.skyGlow },
  { angle: -1.42, r0: 21, r1: 35, size: 2.8, shape: 'diamond', delay: 0.15, spin: 2.6, color: PALETTE.white },
  { angle: -0.55, r0: 22, r1: 37, size: 3.0, shape: 'hex', delay: 0.22, spin: -2.2, color: PALETTE.cyanBright },
  { angle: 0.26, r0: 20, r1: 34, size: 2.6, shape: 'diamond', delay: 0.3, spin: 1.9, color: PALETTE.ice },
  { angle: -1.85, r0: 34, r1: 45, size: 2.4, shape: 'diamond', delay: 0.18, spin: -2.5, color: PALETTE.skyGlow },
  { angle: -0.12, r0: 34, r1: 46, size: 2.7, shape: 'hex', delay: 0.26, spin: 2.0, color: PALETTE.white },
];

function drawCrescentArc(ctx, cx, cy, startAngle, endAngle, outerR, innerOffset, maxWidth, fillStyle, alpha) {
  const steps = 28;
  if (endAngle - startAngle < 0.05 || alpha <= 0.01) return;

  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const ang = lerp(startAngle, endAngle, u);
    // Razor-sharp anime crescent profile: sharp leading tip, thick mid-upper sweep, tapered tail
    const profile = Math.pow(Math.sin(u * Math.PI), 0.72) * (0.45 + 0.55 * u);
    const thickness = maxWidth * profile;

    const rOut = outerR;
    const rIn = Math.max(4, outerR - thickness - innerOffset * (1 - u) * 0.15);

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

function drawHexagon(ctx, x, y, r, rot, fill, stroke, alpha) {
  if (r <= 0.2 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
  ctx.restore();
}

function drawDiamond(ctx, x, y, rx, ry, rot, fill, alpha) {
  if (rx <= 0.2 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStarFlare(ctx, x, y, radius, alpha) {
  if (radius <= 0.5 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);

  // Soft radial glow
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.15);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  glow.addColorStop(0.35, 'rgba(34, 211, 238, 0.65)');
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Sharp 4-point anime gleam
  ctx.fillStyle = PALETTE.white;
  const drawSpike = (len, wid) => {
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(wid, 0);
    ctx.lineTo(0, len);
    ctx.lineTo(-wid, 0);
    ctx.closePath();
    ctx.fill();
  };
  drawSpike(radius * 1.35, radius * 0.16);
  ctx.rotate(Math.PI / 2);
  drawSpike(radius * 1.05, radius * 0.14);

  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const t = typeof state?.t === 'number' ? clamp(state.t, 0, 1) : 0.4;
  const cx = 46;
  const cy = 50;

  // Sweep progression: leading edge whips ahead fast, trailing edge catches up cleanly
  const leadProgress = easeOutCubic(clamp(t * 1.35, 0, 1));
  const tailProgress = easeInQuad(clamp((t - 0.14) / 0.86, 0, 1));

  const arcOrigin = -2.35; // Upper-left windup
  const arcTarget = 0.82;  // Lower-right follow-through
  const startAngle = lerp(arcOrigin, arcTarget - 0.18, tailProgress);
  const endAngle = lerp(arcOrigin + 0.95, arcTarget, leadProgress);

  // Overall intensity envelope (punchy mid-frames, clean dissolve at t=1)
  const slashAlpha = t < 0.72 ? 1 : lerp(1, 0.12, (t - 0.72) / 0.28);
  const widthScale = t < 0.35 ? lerp(0.75, 1.12, t / 0.35) : lerp(1.12, 0.26, (t - 0.35) / 0.65);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Wide luminous sky-blue outer aura
  const outerGrad = ctx.createRadialGradient(cx, cy, 14, cx, cy, 44);
  outerGrad.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
  outerGrad.addColorStop(0.62, 'rgba(56, 189, 248, 0.55)');
  outerGrad.addColorStop(0.88, 'rgba(34, 211, 238, 0.82)');
  outerGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');

  drawCrescentArc(
    ctx,
    cx,
    cy,
    startAngle - 0.08,
    endAngle + 0.04,
    43.5,
    4,
    22 * widthScale,
    outerGrad,
    slashAlpha * 0.75
  );

  // 2. Primary cyan Sword Skill blade-wave body (#22d3ee -> #38bdf8)
  const mainGrad = ctx.createLinearGradient(cx - 38, cy - 38, cx + 38, cy + 32);
  mainGrad.addColorStop(0, PALETTE.deepCyan);
  mainGrad.addColorStop(0.35, PALETTE.skyGlow);
  mainGrad.addColorStop(0.72, PALETTE.cyanBright);
  mainGrad.addColorStop(1, PALETTE.ice);

  drawCrescentArc(
    ctx,
    cx,
    cy,
    startAngle,
    endAngle,
    40.5,
    2,
    14.5 * widthScale,
    mainGrad,
    slashAlpha * 0.96
  );

  // 3. White-hot razor inner core (#ffffff)
  drawCrescentArc(
    ctx,
    cx,
    cy,
    lerp(startAngle, endAngle, 0.14),
    endAngle,
    39.2,
    0,
    6.4 * widthScale,
    PALETTE.white,
    slashAlpha * 0.95
  );

  // 4. Secondary crisp energy ribbon (anime double-edge trail)
  const innerTrailAlpha = slashAlpha * (1 - t * 0.45) * 0.78;
  drawCrescentArc(
    ctx,
    cx,
    cy,
    lerp(startAngle, endAngle, 0.06),
    lerp(startAngle, endAngle, 0.88),
    30.5,
    1,
    3.6 * widthScale,
    PALETTE.coreTint,
    innerTrailAlpha
  );

  // 5. Crisp anime speed-lines along the outer edge
  ctx.save();
  ctx.globalAlpha = slashAlpha * 0.72;
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, cy, 41.2, lerp(startAngle, endAngle, 0.32), endAngle);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.cyanBright;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(cx, cy, 34.5, lerp(startAngle, endAngle, 0.12), lerp(startAngle, endAngle, 0.82));
  ctx.stroke();
  ctx.restore();

  // 6. Leading-tip Sword Skill star flare
  if (t < 0.82) {
    const tipX = cx + Math.cos(endAngle) * 38.5;
    const tipY = cy + Math.sin(endAngle) * 38.5;
    const flareScale = Math.sin(clamp(t / 0.82, 0, 1) * Math.PI);
    drawStarFlare(ctx, tipX, tipY, 7.5 + flareScale * 5.5, 0.95 * flareScale + 0.15);
  }

  // 7. Geometric hexagonal & diamond energy particles
  for (const p of PARTICLES) {
    const localT = clamp((t - p.delay) / (1 - p.delay + 0.001), 0, 1);
    if (localT <= 0.01) continue;

    const ease = easeOutCubic(localT);
    const radius = lerp(p.r0, p.r1, ease);
    const ang = p.angle + localT * 0.16;
    const px = cx + Math.cos(ang) * radius;
    const py = cy + Math.sin(ang) * radius;

    const fade = localT < 0.25 ? localT / 0.25 : 1 - (localT - 0.25) / 0.75;
    const size = p.size * lerp(1.05, 0.42, localT);
    const rot = p.spin * localT * Math.PI;

    if (p.shape === 'hex') {
      drawHexagon(ctx, px, py, size, rot, p.color, PALETTE.white, fade * 0.9);
    } else {
      drawDiamond(ctx, px, py, size * 0.65, size * 1.25, ang + Math.PI / 2, p.color, fade * 0.95);
    }
  }

  ctx.restore();
}
