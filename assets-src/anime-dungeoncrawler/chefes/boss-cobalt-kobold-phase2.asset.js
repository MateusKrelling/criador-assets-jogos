export const meta = {
  id: 'boss-cobalt-kobold-phase2',
  name: 'Varkul — Fase 2 (Nodachi Elétrica)',
  category: 'chefes',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  tags: ['anime', 'boss', 'kobold', 'cobalt', 'varkul', 'phase2', 'nodachi', 'lightning'],
  description:
    'Varkul (Fase 2 — Nodachi) em estilo anime SAO (128x128): sem escudo, postura de espadachim ágil empunhando uma longa Lâmina Curva de Cobalto (Nodachi) envolta em aura elétrica azul-ciano (#38bdf8).',
};

const PALETTE = {
  outline: '#090d16',
  furDark: '#1e293b',
  furMid: '#334155',
  furLight: '#475569',
  maneDark: '#1e3a8a',
  maneMid: '#2563eb',
  maneLight: '#60a5fa',
  armorDark: '#1e293b',
  armorMid: '#3b5170',
  armorLight: '#6482a8',
  armorSpec: '#e0f2fe',
  capeDark: '#172554',
  capeMid: '#1d4ed8',
  goldMid: '#d97706',
  goldLight: '#fbbf24',
  bladeDark: '#0c4a6e',
  bladeMid: '#38bdf8',
  bladeEdge: '#e0f2fe',
  auraCyan: '#38bdf8',
  auraBright: '#7dd3fc',
  auraCore: '#ffffff',
  eyeGlow: '#38bdf8',
  eyeCore: '#e0f2fe',
  fang: '#f8fafc',
};

function drawPath(ctx, drawFn, { fill, stroke, lineWidth = 1.8 } = {}) {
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

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;
  const phase = t * Math.PI * 2;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const sin2P = Math.sin(phase * 2);

  // Agile crouched swordsman breathing & electric static energy
  const crouchY = sinP * 2.2;
  const headBob = Math.sin(phase - 0.25) * 1.6;
  const maneWhip = Math.sin(phase - 0.4) * 5.2;
  const capeWhip = Math.cos(phase - 0.7) * 5.5;
  const bladeVibe = sin2P * 0.025;
  const auraPulse = 0.7 + 0.3 * Math.sin(phase * 2);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Electric Ground Aura & Shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(62, 117, 6, 62, 117, 48);
  sGrad.addColorStop(0, 'rgba(9, 13, 22, 0.7)');
  sGrad.addColorStop(0.55, `rgba(56, 189, 248, ${0.32 * auraPulse})`);
  sGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(62, 117, 46, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Whipping Cobalt Cape (swept hard to the left in agile stance)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(46, 48 + crouchY);
      ctx.bezierCurveTo(
        26 + capeWhip * 0.4,
        58,
        14 + capeWhip,
        74,
        6 + capeWhip * 0.8,
        92
      );
      ctx.lineTo(22 + capeWhip * 0.5, 90);
      ctx.lineTo(29 + capeWhip * 0.3, 100);
      ctx.lineTo(48, 92);
      ctx.lineTo(66, 58 + crouchY);
      ctx.closePath();
    },
    { fill: PALETTE.capeDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 50 + crouchY);
      ctx.quadraticCurveTo(25 + capeWhip * 0.5, 65, 13 + capeWhip * 0.8, 86);
    },
    { stroke: PALETTE.auraCyan, lineWidth: 1.6 }
  );

  // 3. Agile Wide Swordsman Stance Legs
  // Back leg (left, braced)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(44, 78 + crouchY * 0.4);
      ctx.lineTo(28, 96);
      ctx.lineTo(24, 115);
      ctx.lineTo(41, 115);
      ctx.lineTo(43, 97);
      ctx.lineTo(56, 80 + crouchY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(27, 94);
      ctx.lineTo(43, 95);
      ctx.lineTo(42, 115.5);
      ctx.lineTo(23, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );

  // Front leg (right, lunging forward)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(64, 78 + crouchY * 0.4);
      ctx.lineTo(80, 94);
      ctx.lineTo(82, 115);
      ctx.lineTo(99, 115);
      ctx.lineTo(94, 93);
      ctx.lineTo(78, 76 + crouchY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(79, 93);
      ctx.lineTo(95, 93);
      ctx.lineTo(100, 115.5);
      ctx.lineTo(81, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );

  // 4. Forward-Leaning Armored Torso
  drawPath(
    ctx,
    () => {
      ctx.moveTo(40, 48 + crouchY);
      ctx.quadraticCurveTo(64, 38 + crouchY, 86, 49 + crouchY);
      ctx.lineTo(78, 82 + crouchY * 0.5);
      ctx.lineTo(44, 82 + crouchY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(44, 50 + crouchY);
      ctx.lineTo(82, 50 + crouchY);
      ctx.lineTo(75, 72 + crouchY * 0.6);
      ctx.lineTo(50, 72 + crouchY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Electric cobalt chest core
  drawPath(
    ctx,
    () => {
      ctx.moveTo(64, 54 + crouchY);
      ctx.lineTo(69, 60 + crouchY);
      ctx.lineTo(64, 66 + crouchY);
      ctx.lineTo(59, 60 + crouchY);
      ctx.closePath();
    },
    { fill: PALETTE.auraCore, stroke: PALETTE.auraCyan, lineWidth: 2 }
  );
  // Pauldrons (sleeker, angled forward)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 55 + crouchY);
      ctx.quadraticCurveTo(36, 40 + crouchY, 51, 46 + crouchY);
      ctx.lineTo(48, 60 + crouchY);
      ctx.lineTo(32, 60 + crouchY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(76, 46 + crouchY);
      ctx.quadraticCurveTo(92, 41 + crouchY, 96, 56 + crouchY);
      ctx.lineTo(91, 61 + crouchY);
      ctx.lineTo(77, 60 + crouchY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.8 }
  );

  // 5. Wild Static-Charged Cobalt Mane & Fierce Head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 44 + headBob);
      ctx.lineTo(30 + maneWhip * 0.6, 34 + headBob);
      ctx.lineTo(42, 29 + headBob);
      ctx.lineTo(34 + maneWhip * 0.4, 17 + headBob);
      ctx.lineTo(51, 21 + headBob);
      ctx.lineTo(59, 10 + headBob);
      ctx.lineTo(69, 20 + headBob);
      ctx.lineTo(83 + maneWhip * 0.3, 15 + headBob);
      ctx.lineTo(84, 28 + headBob);
      ctx.lineTo(95 + maneWhip * 0.4, 34 + headBob);
      ctx.lineTo(82, 47 + crouchY);
      ctx.lineTo(44, 48 + crouchY);
      ctx.closePath();
    },
    { fill: PALETTE.maneMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Electric rim streaks in mane
  drawPath(
    ctx,
    () => {
      ctx.moveTo(46, 25 + headBob);
      ctx.lineTo(59, 15 + headBob);
      ctx.lineTo(69, 24 + headBob);
      ctx.moveTo(35 + maneWhip * 0.5, 34 + headBob);
      ctx.lineTo(47, 32 + headBob);
    },
    { stroke: PALETTE.auraBright, lineWidth: 2 }
  );

  // Lupine Head angled in focused combat gaze
  drawPath(
    ctx,
    () => {
      ctx.moveTo(50, 29 + headBob);
      ctx.lineTo(79, 29 + headBob);
      ctx.lineTo(86, 38 + headBob);
      ctx.lineTo(79, 47 + headBob);
      ctx.lineTo(65, 50 + headBob);
      ctx.lineTo(51, 46 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Broken iron crown
  drawPath(
    ctx,
    () => {
      ctx.moveTo(49, 31 + headBob);
      ctx.lineTo(47, 21 + headBob);
      ctx.lineTo(56, 26 + headBob);
      ctx.lineTo(62, 16 + headBob);
      ctx.lineTo(67, 24 + headBob);
      ctx.lineTo(74, 20 + headBob);
      ctx.lineTo(79, 30 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Glowing electric cyan eyes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(56, 34 + headBob);
      ctx.lineTo(63, 36 + headBob);
      ctx.lineTo(58, 38 + headBob);
      ctx.closePath();
      ctx.moveTo(78, 34 + headBob);
      ctx.lineTo(71, 36 + headBob);
      ctx.lineTo(76, 38 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.eyeGlow }
  );
  ctx.fillStyle = PALETTE.eyeCore;
  ctx.fillRect(59, 35.3 + headBob, 2, 1.4);
  ctx.fillRect(73, 35.3 + headBob, 2, 1.4);

  // 6. Long Curved Cobalt Nodachi + Electric Cyan Aura (#38bdf8)
  ctx.save();
  ctx.translate(64, 68 + crouchY * 0.7);
  ctx.rotate(bladeVibe);

  // Outer electric glow halo around blade
  ctx.save();
  ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 * auraPulse})`;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-10, -2);
  ctx.quadraticCurveTo(22, -16, 56, -42);
  ctx.stroke();
  ctx.strokeStyle = `rgba(125, 211, 252, ${0.65 * auraPulse})`;
  ctx.lineWidth = 5.5;
  ctx.stroke();
  ctx.restore();

  // Long wrapped Nodachi tsuka (hilt) held two-handed
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-36, 14);
      ctx.lineTo(-10, 1);
      ctx.lineTo(-8, 6);
      ctx.lineTo(-34, 19);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Gold tsuba (handguard)
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-9, 3, 3.2, 7.5, -0.45, 0, Math.PI * 2);
    },
    { fill: PALETTE.goldMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );

  // Curved Cobalt Nodachi Blade (long graceful arc sweeping upper-right)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-8, 1);
      ctx.quadraticCurveTo(22, -12, 58, -45);
      ctx.lineTo(54, -36);
      ctx.quadraticCurveTo(22, -5, -6, 6);
      ctx.closePath();
    },
    { fill: PALETTE.bladeDark, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // Gleaming cyan-white razor hamon edge
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6, 4.5);
      ctx.quadraticCurveTo(22, -7, 56, -41);
    },
    { stroke: PALETTE.bladeEdge, lineWidth: 2.2 }
  );

  // Two armored gauntlets gripping Nodachi hilt
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-26, 12, 6, 5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(-14, 6, 6, 5, -0.4, 0, Math.PI * 2);
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.6 }
  );

  // Deterministic Crackling Electric Arcs Along Blade (perfect loop)
  ctx.save();
  ctx.strokeStyle = PALETTE.auraCore;
  ctx.lineWidth = 1.6;
  const arcOffset = Math.sin(phase * 2) * 3.5;
  ctx.beginPath();
  ctx.moveTo(2, -4);
  ctx.lineTo(10, -13 + arcOffset);
  ctx.lineTo(18, -9 - arcOffset * 0.6);
  ctx.lineTo(28, -22 + arcOffset * 0.8);
  ctx.lineTo(38, -20 - arcOffset);
  ctx.lineTo(51, -38);
  ctx.stroke();

  // Secondary cyan lightning spark orbiting body
  ctx.strokeStyle = PALETTE.auraCyan;
  ctx.lineWidth = 1.4;
  const sparkA = phase;
  const sx1 = Math.cos(sparkA) * 36;
  const sy1 = Math.sin(sparkA) * 20 - 12;
  ctx.beginPath();
  ctx.moveTo(sx1 - 6, sy1 + 4);
  ctx.lineTo(sx1, sy1 - 3);
  ctx.lineTo(sx1 + 6, sy1 + 2);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
  ctx.restore();
}
