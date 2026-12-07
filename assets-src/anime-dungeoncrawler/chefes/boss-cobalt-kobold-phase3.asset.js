export const meta = {
  id: 'boss-cobalt-kobold-phase3',
  name: 'Varkul — Fase 3 (Fúria Carmesim)',
  category: 'chefes',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 14,
  frames: 8,
  tags: ['anime', 'boss', 'kobold', 'cobalt', 'varkul', 'phase3', 'crimson', 'berserk'],
  description:
    'Varkul (Fase 3 — Fúria Carmesim) em estilo anime SAO (128x128): armadura rachada irradiando energia carmesim (#ef4444/#f97316), olhos vermelhos flamejantes, Nodachi incandescente e partículas de fúria subindo em loop perfeito.',
};

const PALETTE = {
  outline: '#090d16',
  furDark: '#18181b',
  furMid: '#27272a',
  furLight: '#3f3f46',
  maneDark: '#1e1b4b',
  maneMid: '#312e81',
  maneRim: '#ef4444',
  armorDark: '#18181b',
  armorMid: '#2e3b52',
  armorLight: '#475569',
  capeDark: '#450a0a',
  capeMid: '#991b1b',
  crimson: '#ef4444',
  orange: '#f97316',
  amber: '#fbbf24',
  whiteHot: '#fef9c3',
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

  // Violent berserk tremor & crimson heat pulse
  const heaveY = sinP * 2.6;
  const tremorX = sin2P * 0.9;
  const headBob = Math.sin(phase - 0.25) * 1.9;
  const maneWhip = Math.sin(phase - 0.35) * 6.0;
  const capeWhip = Math.cos(phase - 0.65) * 6.5;
  const furyPulse = 0.72 + 0.28 * cosP;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Blazing Crimson Fury Aura Behind Boss & Ground Scorch
  ctx.save();
  const auraGrad = ctx.createRadialGradient(64, 72, 10, 64, 72, 58);
  auraGrad.addColorStop(0, `rgba(239, 68, 68, ${0.42 * furyPulse})`);
  auraGrad.addColorStop(0.55, `rgba(249, 115, 22, ${0.22 * furyPulse})`);
  auraGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(64, 72, 58, 0, Math.PI * 2);
  ctx.fill();

  const sGrad = ctx.createRadialGradient(62, 117, 6, 62, 117, 48);
  sGrad.addColorStop(0, 'rgba(9, 13, 22, 0.75)');
  sGrad.addColorStop(0.55, `rgba(239, 68, 68, ${0.38 * furyPulse})`);
  sGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(62, 117, 48, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(tremorX, 0);

  // 2. Burning Tattered Cape Whipping Violently
  drawPath(
    ctx,
    () => {
      ctx.moveTo(46, 48 + heaveY);
      ctx.bezierCurveTo(
        24 + capeWhip * 0.5,
        56,
        12 + capeWhip,
        72,
        5 + capeWhip * 0.8,
        92
      );
      ctx.lineTo(20 + capeWhip * 0.5, 88);
      ctx.lineTo(28 + capeWhip * 0.3, 100);
      ctx.lineTo(48, 92);
      ctx.lineTo(66, 58 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.capeDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 50 + heaveY);
      ctx.quadraticCurveTo(22 + capeWhip * 0.5, 65, 11 + capeWhip * 0.8, 86);
    },
    { stroke: PALETTE.crimson, lineWidth: 2 }
  );

  // 3. Berserk Wide Stance Legs with Glowing Cracks
  // Back leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(44, 78 + heaveY * 0.4);
      ctx.lineTo(27, 96);
      ctx.lineTo(23, 115);
      ctx.lineTo(41, 115);
      ctx.lineTo(43, 97);
      ctx.lineTo(56, 80 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(26, 94);
      ctx.lineTo(43, 95);
      ctx.lineTo(42, 115.5);
      ctx.lineTo(22, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // Front leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(64, 78 + heaveY * 0.4);
      ctx.lineTo(80, 94);
      ctx.lineTo(82, 115);
      ctx.lineTo(100, 115);
      ctx.lineTo(95, 93);
      ctx.lineTo(78, 76 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(79, 93);
      ctx.lineTo(96, 93);
      ctx.lineTo(101, 115.5);
      ctx.lineTo(81, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // Glowing lava cracks on greaves
  drawPath(
    ctx,
    () => {
      ctx.moveTo(30, 98);
      ctx.lineTo(35, 105);
      ctx.lineTo(31, 112);
      ctx.moveTo(88, 97);
      ctx.lineTo(92, 105);
      ctx.lineTo(87, 112);
    },
    { stroke: PALETTE.orange, lineWidth: 1.7 }
  );

  // 4. Cracked Armor Torso Radiating Crimson/Orange Molten Energy
  drawPath(
    ctx,
    () => {
      ctx.moveTo(39, 47 + heaveY);
      ctx.quadraticCurveTo(64, 37 + heaveY, 87, 48 + heaveY);
      ctx.lineTo(79, 82 + heaveY * 0.5);
      ctx.lineTo(43, 82 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(43, 49 + heaveY);
      ctx.lineTo(83, 49 + heaveY);
      ctx.lineTo(76, 73 + heaveY * 0.6);
      ctx.lineTo(49, 73 + heaveY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Shattered chest core & jagged glowing crimson fissures
  drawPath(
    ctx,
    () => {
      ctx.moveTo(64, 52 + heaveY);
      ctx.lineTo(70, 60 + heaveY);
      ctx.lineTo(64, 68 + heaveY);
      ctx.lineTo(58, 60 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.whiteHot, stroke: PALETTE.crimson, lineWidth: 2.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(58, 59 + heaveY);
      ctx.lineTo(49, 55 + heaveY);
      ctx.lineTo(45, 62 + heaveY);
      ctx.moveTo(70, 59 + heaveY);
      ctx.lineTo(78, 54 + heaveY);
      ctx.lineTo(81, 63 + heaveY);
      ctx.moveTo(64, 68 + heaveY);
      ctx.lineTo(61, 77 + heaveY * 0.6);
    },
    { stroke: PALETTE.crimson, lineWidth: 2.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(58, 59 + heaveY);
      ctx.lineTo(49, 55 + heaveY);
      ctx.moveTo(70, 59 + heaveY);
      ctx.lineTo(78, 54 + heaveY);
    },
    { stroke: PALETTE.amber, lineWidth: 1.1 }
  );

  // Cracked pauldrons with fiery rim glow
  drawPath(
    ctx,
    () => {
      ctx.moveTo(30, 55 + heaveY);
      ctx.quadraticCurveTo(35, 39 + heaveY, 51, 45 + heaveY);
      ctx.lineTo(48, 60 + heaveY);
      ctx.lineTo(31, 60 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(76, 45 + heaveY);
      ctx.quadraticCurveTo(93, 40 + heaveY, 97, 56 + heaveY);
      ctx.lineTo(92, 61 + heaveY);
      ctx.lineTo(77, 60 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(37, 45 + heaveY);
      ctx.lineTo(41, 56 + heaveY);
      ctx.moveTo(86, 46 + heaveY);
      ctx.lineTo(82, 57 + heaveY);
    },
    { stroke: PALETTE.orange, lineWidth: 1.8 }
  );

  // 5. Wild Cobalt-Crimson Mane & Flaming-Eyed Berserk Head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(44, 44 + headBob);
      ctx.lineTo(27 + maneWhip * 0.6, 32 + headBob);
      ctx.lineTo(41, 28 + headBob);
      ctx.lineTo(32 + maneWhip * 0.5, 14 + headBob);
      ctx.lineTo(50, 20 + headBob);
      ctx.lineTo(59, 7 + headBob);
      ctx.lineTo(69, 19 + headBob);
      ctx.lineTo(85 + maneWhip * 0.4, 12 + headBob);
      ctx.lineTo(85, 27 + headBob);
      ctx.lineTo(98 + maneWhip * 0.5, 33 + headBob);
      ctx.lineTo(83, 47 + heaveY);
      ctx.lineTo(44, 48 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.maneMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Fiery crimson rim highlights in mane
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 23 + headBob);
      ctx.lineTo(59, 11 + headBob);
      ctx.lineTo(70, 22 + headBob);
      ctx.moveTo(32 + maneWhip * 0.5, 32 + headBob);
      ctx.lineTo(46, 30 + headBob);
      ctx.moveTo(82, 26 + headBob);
      ctx.lineTo(94 + maneWhip * 0.4, 33 + headBob);
    },
    { stroke: PALETTE.maneRim, lineWidth: 2.3 }
  );

  // Roaring Lupine Head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(50, 28 + headBob);
      ctx.lineTo(79, 28 + headBob);
      ctx.lineTo(87, 37 + headBob);
      ctx.lineTo(80, 48 + headBob);
      ctx.lineTo(65, 51 + headBob);
      ctx.lineTo(50, 46 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Roaring fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(60, 43 + headBob);
      ctx.lineTo(62.5, 48 + headBob);
      ctx.lineTo(64.5, 43.5 + headBob);
      ctx.moveTo(71, 43.5 + headBob);
      ctx.lineTo(73.5, 48 + headBob);
      ctx.lineTo(75.5, 43 + headBob);
    },
    { fill: PALETTE.fang }
  );
  // Shattered crown
  drawPath(
    ctx,
    () => {
      ctx.moveTo(49, 30 + headBob);
      ctx.lineTo(47, 20 + headBob);
      ctx.lineTo(56, 25 + headBob);
      ctx.lineTo(62, 15 + headBob);
      ctx.lineTo(67, 23 + headBob);
      ctx.lineTo(74, 19 + headBob);
      ctx.lineTo(79, 29 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.6 }
  );

  // Flaming Red Eyes with Anime Flame Trails
  drawPath(
    ctx,
    () => {
      ctx.moveTo(56, 34 + headBob);
      ctx.quadraticCurveTo(46, 30 + headBob, 38 + maneWhip * 0.4, 24 + headBob);
      ctx.quadraticCurveTo(49, 34 + headBob, 58, 37 + headBob);
      ctx.closePath();
      ctx.moveTo(76, 34 + headBob);
      ctx.quadraticCurveTo(86, 29 + headBob, 94 + maneWhip * 0.3, 22 + headBob);
      ctx.quadraticCurveTo(83, 34 + headBob, 74, 37 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.crimson }
  );
  ctx.fillStyle = PALETTE.whiteHot;
  ctx.fillRect(58, 34.8 + headBob, 3.2, 2.0);
  ctx.fillRect(72, 34.8 + headBob, 3.2, 2.0);

  // 6. Incandescent Molten Nodachi (Red-Hot Blade)
  ctx.save();
  ctx.translate(64, 68 + heaveY * 0.7);
  ctx.rotate(sin2P * 0.03);

  // Blazing heat halo around Nodachi
  ctx.save();
  ctx.strokeStyle = `rgba(239, 68, 68, ${0.52 * furyPulse})`;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-10, -2);
  ctx.quadraticCurveTo(22, -16, 58, -44);
  ctx.stroke();
  ctx.strokeStyle = `rgba(249, 115, 22, ${0.72 * furyPulse})`;
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.restore();

  // Hilt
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
  // Tsuba
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-9, 3, 3.4, 7.8, -0.45, 0, Math.PI * 2);
    },
    { fill: PALETTE.orange, stroke: PALETTE.outline, lineWidth: 1.4 }
  );

  // Incandescent Nodachi Blade
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-8, 1);
      ctx.quadraticCurveTo(22, -12, 59, -46);
      ctx.lineTo(54, -36);
      ctx.quadraticCurveTo(22, -5, -6, 6);
      ctx.closePath();
    },
    { fill: PALETTE.crimson, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // White-hot glowing cutting edge
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6, 4.5);
      ctx.quadraticCurveTo(22, -7, 57, -42);
    },
    { stroke: PALETTE.whiteHot, lineWidth: 2.6 }
  );

  // Armored gauntlets gripping hilt
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-26, 12, 6, 5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(-14, 6, 6, 5, -0.4, 0, Math.PI * 2);
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  ctx.restore();
  ctx.restore(); // end tremorX

  // 7. Rising Crimson Fury Ember Particles (Perfect Seamless Loop over t in [0, 1))
  ctx.save();
  const embers = [
    { x0: 24, yStart: 112, rise: 68, sway: 5, phaseOff: 0.0, r: 2.4 },
    { x0: 42, yStart: 116, rise: 78, sway: -6, phaseOff: 0.17, r: 2.0 },
    { x0: 58, yStart: 110, rise: 82, sway: 4, phaseOff: 0.33, r: 2.6 },
    { x0: 76, yStart: 115, rise: 74, sway: -5, phaseOff: 0.5, r: 2.2 },
    { x0: 94, yStart: 108, rise: 72, sway: 6, phaseOff: 0.67, r: 2.4 },
    { x0: 108, yStart: 98, rise: 64, sway: -4, phaseOff: 0.83, r: 1.9 },
    { x0: 34, yStart: 96, rise: 58, sway: 4, phaseOff: 0.42, r: 1.8 },
    { x0: 84, yStart: 92, rise: 62, sway: -5, phaseOff: 0.74, r: 2.1 },
  ];
  for (const em of embers) {
    const p = (t + em.phaseOff) % 1;
    const alpha = Math.sin(p * Math.PI);
    const ex = em.x0 + Math.sin(p * Math.PI * 2) * em.sway;
    const ey = em.yStart - p * em.rise;
    ctx.globalAlpha = alpha * 0.9;
    ctx.fillStyle = PALETTE.crimson;
    ctx.beginPath();
    ctx.arc(ex, ey, em.r * 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.amber;
    ctx.beginPath();
    ctx.arc(ex, ey, em.r * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}
