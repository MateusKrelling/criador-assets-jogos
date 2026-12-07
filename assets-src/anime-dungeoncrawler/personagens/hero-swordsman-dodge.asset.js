export const meta = {
  id: 'hero-swordsman-dodge',
  name: 'Hero Swordsman (Dodge)',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 18,
  frames: 5,
  tags: ['anime', 'hero', 'swordsman', 'dodge', 'dash', 'iframes', 'aincrad'],
  description:
    'Dash evasivo baixo com silhueta alongada, capa esticada pelo vento e afterimages translúcidas azul-gelo (#38bdf8) indicando i-frames.',
};

const PALETTE = {
  outline: '#090d16',
  coatDark: '#111827',
  coatMid: '#1e293b',
  coatHighlight: '#334155',
  liningDark: '#0c4a6e',
  cyanTrim: '#38bdf8',
  cyanGlow: '#22d3ee',
  cyanBright: '#e0f2fe',
  silverLight: '#cbd5e1',
  bladeBase: '#e2e8f0',
  bladeEdge: '#f8fafc',
  bladeShadow: '#94a3b8',
  hairBase: '#0f172a',
  hairHighlight: '#334155',
  skinBase: '#fde6d2',
  skinShadow: '#e6b89c',
  bootDark: '#0b1120',
  bootMid: '#1e293b',
};

function drawPath(ctx, drawFn, { fill, stroke, lineWidth = 1.2 } = {}) {
  ctx.beginPath();
  drawFn();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function drawDashSilhouette(ctx, ox, oy, alpha, tint) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(ox, oy);
  ctx.fillStyle = tint;
  ctx.beginPath();
  // Elongated low aerodynamic dash silhouette (head -> hunched back -> whipping coat -> stretched legs)
  ctx.moveTo(14, -4);
  ctx.quadraticCurveTo(18, -10, 12, -14);
  ctx.lineTo(3, -13);
  ctx.lineTo(-10, -7);
  ctx.lineTo(-22, -2);
  ctx.lineTo(-14, 3);
  ctx.lineTo(-18, 9);
  ctx.lineTo(-6, 8);
  ctx.lineTo(4, 12);
  ctx.lineTo(12, 11);
  ctx.lineTo(9, 4);
  ctx.quadraticCurveTo(15, 1, 14, -4);
  ctx.closePath();
  ctx.fill();

  // Luminous rim edge on afterimage
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;
  const dashArc = Math.sin(t * Math.PI); // 0 -> 1 -> 0 peak velocity in middle frames
  const shiftX = helpers.lerp(-4, 6, helpers.easeInOut(t));
  const cx = 36 + shiftX;
  const cy = 41 + dashArc * 2.2;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ice-blue (#38bdf8) translucent i-frame afterimages trailing behind
  const ghostSpacing = 8.5 + dashArc * 4.5;
  drawDashSilhouette(ctx, cx - ghostSpacing * 1.9, cy + 0.6, 0.18 + dashArc * 0.14, '#0284c7');
  drawDashSilhouette(ctx, cx - ghostSpacing, cy + 0.3, 0.32 + dashArc * 0.22, '#38bdf8');

  // 2. High-velocity horizontal ice-blue wind streaks
  ctx.save();
  const streaks = [
    { y: 26, len: 24, phase: 0.0 },
    { y: 35, len: 30, phase: 0.35 },
    { y: 44, len: 26, phase: 0.7 },
    { y: 53, len: 20, phase: 0.15 },
  ];
  for (const s of streaks) {
    const p = (t + s.phase) % 1;
    const sx = cx - 4 - p * 18;
    const alpha = (0.28 + dashArc * 0.5) * Math.sin(p * Math.PI);
    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(sx, s.y);
    ctx.lineTo(sx - s.len, s.y);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Elongated ground shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(cx - 2, 58.2, 2, cx - 2, 58.2, 20);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.48)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.22)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(cx - 2, 58.2, 19.5, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Whipped horizontal obsidian coat streaming behind
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 2, cy - 6);
      ctx.bezierCurveTo(cx - 14, cy - 5, cx - 22, cy - 1, cx - 31, cy + 1 - dashArc * 2);
      ctx.quadraticCurveTo(cx - 20, cy + 7, cx - 6, cy + 6);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 1, cy - 7.5);
      ctx.bezierCurveTo(cx - 13, cy - 7, cx - 22, cy - 3.5, cx - 30, cy - 1.5 - dashArc * 2);
      ctx.quadraticCurveTo(cx - 18, cy + 4, cx - 5, cy + 3.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 28.5, cy - 1.4 - dashArc * 2);
      ctx.quadraticCurveTo(cx - 17, cy + 3.2, cx - 6, cy + 2.8);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.2 }
  );
  ctx.restore();

  // 5. Low crouching/gliding legs
  ctx.save();
  // Trailing stretched back leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5, cy + 2);
      ctx.lineTo(cx - 17, cy + 12);
      ctx.lineTo(cx - 12, cy + 14.5);
      ctx.lineTo(cx - 1, cy + 5);
      ctx.closePath();
    },
    { fill: '#0d1424', stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 16.5, cy + 11.5);
      ctx.lineTo(cx - 21.5, cy + 15.8);
      ctx.lineTo(cx - 15.2, cy + 16.5);
      ctx.lineTo(cx - 12.0, cy + 14.2);
      ctx.closePath();
    },
    { fill: PALETTE.bootDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Leading bent front leg (skimming low)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 1, cy + 1.5);
      ctx.lineTo(cx + 9.5, cy + 7.5);
      ctx.lineTo(cx + 5.5, cy + 11.0);
      ctx.lineTo(cx - 2.5, cy + 5.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 9.0, cy + 7.4);
      ctx.lineTo(cx + 5.0, cy + 15.5);
      ctx.lineTo(cx + 12.2, cy + 15.5);
      ctx.quadraticCurveTo(cx + 12.5, cy + 13.8, cx + 10.2, cy + 13.0);
      ctx.lineTo(cx + 11.2, cy + 8.5);
      ctx.closePath();
    },
    { fill: PALETTE.bootMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  ctx.fillStyle = PALETTE.cyanTrim;
  ctx.fillRect(cx + 7.2, cy + 10.2, 2.0, 0.9);
  ctx.restore();

  // 6. Deeply Forward-Leaning Aerodynamic Torso & Head
  ctx.save();
  ctx.translate(cx + 2, cy + 1);
  ctx.rotate(0.62 + dashArc * 0.12);

  // Torso coat
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.8, -11.0);
      ctx.lineTo(5.8, -11.0);
      ctx.lineTo(5.0, 1.5);
      ctx.lineTo(-5.0, 1.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.0, -10.5);
      ctx.lineTo(5.2, -10.5);
      ctx.lineTo(4.5, 0.8);
      ctx.lineTo(0.2, 0.8);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.0, -10.8);
      ctx.lineTo(1.2, -5.0);
      ctx.lineTo(4.0, -10.8);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );

  // High collar
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, -10.8);
      ctx.lineTo(-6.0, -14.5);
      ctx.lineTo(5.8, -14.5);
      ctx.lineTo(5.0, -10.8);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  // Head angled sharply forward into dash
  ctx.save();
  ctx.translate(1.2, -19.5);
  ctx.rotate(-0.48);

  // Hair whipped horizontally back
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, 1.2);
      ctx.lineTo(-14.2, 1.8);
      ctx.lineTo(-9.5, 4.2);
      ctx.lineTo(-13.8, 6.8);
      ctx.lineTo(-4.5, 6.2);
      ctx.lineTo(4.8, 5.4);
      ctx.lineTo(6.2, 1.2);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Face
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, -2.4);
      ctx.lineTo(-4.4, 2.5);
      ctx.quadraticCurveTo(-2.6, 5.8, 1.6, 6.6);
      ctx.quadraticCurveTo(5.2, 5.4, 6.0, 1.8);
      ctx.lineTo(5.8, -2.6);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Sharp narrowed anime eyes glowing slightly cyan during i-frames
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-1.2, 1.1, 3.0, 1.8);
  ctx.fillRect(3.2, 1.1, 2.2, 1.7);
  ctx.fillStyle = PALETTE.cyanGlow;
  ctx.fillRect(0.2, 1.3, 1.3, 1.5);
  ctx.fillRect(4.0, 1.3, 1.1, 1.4);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-1.8, 0.8);
      ctx.lineTo(2.2, 1.1);
      ctx.moveTo(3.0, 1.05);
      ctx.lineTo(5.6, 0.7);
    },
    { stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Spiky crown swept back
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.2, 1.6);
      ctx.lineTo(-12.2, -3.4);
      ctx.lineTo(-7.2, -6.2);
      ctx.lineTo(-10.6, -9.2);
      ctx.lineTo(-3.6, -8.4);
      ctx.lineTo(-1.8, -11.2);
      ctx.lineTo(2.4, -8.8);
      ctx.lineTo(6.2, -9.6);
      ctx.lineTo(7.4, -5.8);
      ctx.quadraticCurveTo(7.8, -1.8, 6.2, 1.4);
      ctx.lineTo(4.6, -1.2);
      ctx.lineTo(2.8, 1.2);
      ctx.lineTo(1.2, -1.8);
      ctx.lineTo(-0.8, 1.2);
      ctx.lineTo(-3.2, -1.4);
      ctx.lineTo(-5.0, 3.2);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.0, -4.4);
      ctx.quadraticCurveTo(-0.8, -7.0, 4.2, -4.6);
      ctx.lineTo(3.0, -3.5);
      ctx.quadraticCurveTo(-0.8, -5.2, -4.0, -3.4);
      ctx.closePath();
    },
    { fill: PALETTE.hairHighlight }
  );
  ctx.restore(); // end head
  ctx.restore(); // end torso

  // 7. Sword tucked low and trailing horizontally behind dash
  ctx.save();
  ctx.translate(cx - 1.5, cy + 2.5);
  ctx.rotate(Math.PI - 0.1);
  drawPath(
    ctx,
    () => {
      ctx.rect(-6.0, -1.1, 6.2, 2.2);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.0 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(2.0, -2.0);
      ctx.lineTo(19.5, -1.5);
      ctx.lineTo(24.0, 0);
      ctx.lineTo(19.5, 1.5);
      ctx.lineTo(2.0, 2.0);
      ctx.closePath();
    },
    { fill: PALETTE.bladeBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  ctx.fillStyle = PALETTE.bladeEdge;
  ctx.fillRect(2.5, -1.7, 17, 0.9);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.2, -4.4);
      ctx.lineTo(3.2, -2.6);
      ctx.lineTo(3.5, 0);
      ctx.lineTo(3.2, 2.6);
      ctx.lineTo(0.2, 4.4);
      ctx.lineTo(1.0, 0);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.05 }
  );
  ctx.restore();

  // 8. Ice-blue i-frame rim aura shimmer around leading edge
  ctx.save();
  ctx.globalAlpha = 0.35 + dashArc * 0.45;
  ctx.strokeStyle = PALETTE.cyanBright;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx + 6, cy - 2, 16.5, -0.85, 0.85);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}
