export const meta = {
  id: 'boss-cobalt-kobold-lord',
  name: 'Varkul — Senhor Kobold de Cobalto (Fase 1)',
  category: 'chefes',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 8,
  tags: ['anime', 'boss', 'kobold', 'cobalt', 'varkul', 'phase1', 'floor1', 'aincrad'],
  description:
    'Varkul, Senhor Kobold de Cobalto (Fase 1) em estilo anime SAO (128x128): crina azul-cobalto, coroa/elmo quebrado de ferro, armadura de placas azul-aço, grande machado de cobalto e escudo torre pesado.',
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
  armorSpec: '#cbd5e1',
  cobaltGlow: '#38bdf8',
  cobaltDeep: '#1d4ed8',
  capeDark: '#172554',
  capeMid: '#1e40af',
  goldDark: '#92400e',
  goldMid: '#d97706',
  goldLight: '#fbbf24',
  woodDark: '#2c1810',
  woodMid: '#4a2819',
  eyeGlow: '#f59e0b',
  eyeCore: '#fef08a',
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

  const heaveY = sinP * 2.8;
  const headBob = Math.sin(phase - 0.3) * 2.0;
  const maneWaveA = Math.sin(phase - 0.5) * 4.2;
  const maneWaveB = Math.cos(phase - 0.9) * 3.0;
  const axeLift = Math.sin(phase + 0.4) * 2.2;
  const shieldShift = Math.sin(phase - 0.2) * 1.4;
  const glowPulse = 0.72 + 0.28 * cosP;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Monumental Ground Shadow & Cobalt Boss Presence Aura
  ctx.save();
  const sGrad = ctx.createRadialGradient(64, 117, 6, 64, 117, 46);
  sGrad.addColorStop(0, 'rgba(9, 13, 22, 0.68)');
  sGrad.addColorStop(0.65, 'rgba(29, 78, 216, 0.22)');
  sGrad.addColorStop(1, 'rgba(9, 13, 22, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(64, 117, 45, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Royal Tattered Cobalt Cape & Wild Back Mane
  drawPath(
    ctx,
    () => {
      ctx.moveTo(36, 44 + heaveY);
      ctx.bezierCurveTo(
        22 + maneWaveA * 0.5,
        66,
        18 + maneWaveA,
        88,
        16 + maneWaveB,
        108
      );
      ctx.lineTo(30 + maneWaveA * 0.4, 102);
      ctx.lineTo(40 + maneWaveB * 0.3, 110);
      ctx.lineTo(58, 104);
      ctx.lineTo(76, 110);
      ctx.lineTo(94 + maneWaveA * 0.4, 105);
      ctx.quadraticCurveTo(96, 74, 88, 44 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.capeDark, stroke: PALETTE.outline, lineWidth: 2 }
  );

  // 3. Massive Digitigrade Boss Legs & Steel-Blue Plate Greaves
  // Left leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(41, 78 + heaveY * 0.4);
      ctx.lineTo(33, 95);
      ctx.lineTo(35, 115);
      ctx.lineTo(52, 115);
      ctx.lineTo(49, 95);
      ctx.lineTo(56, 78 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Left steel greave
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34, 93);
      ctx.lineTo(51, 93);
      ctx.lineTo(53, 115.5);
      ctx.lineTo(32, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Right leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(67, 78 + heaveY * 0.4);
      ctx.lineTo(75, 95);
      ctx.lineTo(73, 115);
      ctx.lineTo(90, 115);
      ctx.lineTo(89, 95);
      ctx.lineTo(81, 78 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Right steel greave
  drawPath(
    ctx,
    () => {
      ctx.moveTo(74, 93);
      ctx.lineTo(90, 93);
      ctx.lineTo(92, 115.5);
      ctx.lineTo(72, 115.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Knee guards & specular edges
  drawPath(
    ctx,
    () => {
      ctx.moveTo(37, 92);
      ctx.lineTo(43, 87);
      ctx.lineTo(49, 92);
      ctx.lineTo(43, 98);
      ctx.closePath();
      ctx.moveTo(76, 92);
      ctx.lineTo(82, 87);
      ctx.lineTo(88, 92);
      ctx.lineTo(82, 98);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.5 }
  );

  // 4. Right Arm & Great Cobalt Battleaxe (left side of sprite from viewer POV)
  ctx.save();
  ctx.translate(27, 56 + heaveY + axeLift * 0.4);
  // Long battleaxe haft
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4, -34);
      ctx.lineTo(2, -34);
      ctx.lineTo(-2, 46);
      ctx.lineTo(-8, 46);
      ctx.closePath();
    },
    { fill: PALETTE.woodMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Massive Cobalt Axe Head (upper blade)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2, -30);
      ctx.quadraticCurveTo(-22, -46, -24, -22);
      ctx.quadraticCurveTo(-22, -2, -3, -10);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 2 }
  );
  // Glowing cobalt-steel razor edge
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-20, -35);
      ctx.quadraticCurveTo(-25, -21, -18, -8);
      ctx.lineTo(-14, -11);
      ctx.quadraticCurveTo(-19, -21, -16, -32);
      ctx.closePath();
    },
    { fill: PALETTE.cobaltGlow }
  );
  // Opposite spike on axe
  drawPath(
    ctx,
    () => {
      ctx.moveTo(1, -24);
      ctx.lineTo(12, -20);
      ctx.lineTo(1, -15);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Armored arm & gauntlet gripping haft
  drawPath(
    ctx,
    () => {
      ctx.moveTo(10, -8);
      ctx.quadraticCurveTo(-2, -2, -5, 10);
      ctx.lineTo(4, 15);
      ctx.quadraticCurveTo(10, 8, 16, 2);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-3, 12, 6.5, 6, 0, 0, Math.PI * 2);
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  ctx.restore();

  // 5. Monumental Steel-Blue Plate Torso & Cobalt Pauldrons
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34, 42 + heaveY);
      ctx.quadraticCurveTo(62, 32 + heaveY, 88, 42 + heaveY);
      ctx.lineTo(82, 80 + heaveY * 0.5);
      ctx.lineTo(40, 80 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 2 }
  );
  // Layered steel-blue cuirass
  drawPath(
    ctx,
    () => {
      ctx.moveTo(38, 45 + heaveY);
      ctx.lineTo(84, 45 + heaveY);
      ctx.lineTo(79, 68 + heaveY * 0.7);
      ctx.lineTo(61, 75 + heaveY * 0.7);
      ctx.lineTo(43, 68 + heaveY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Chest specular plate & gold royal trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(42, 47 + heaveY);
      ctx.lineTo(80, 47 + heaveY);
      ctx.lineTo(76, 58 + heaveY * 0.8);
      ctx.lineTo(46, 58 + heaveY * 0.8);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.3 }
  );
  // Cobalt core gem on chestplate
  drawPath(
    ctx,
    () => {
      ctx.moveTo(61, 51 + heaveY);
      ctx.lineTo(66, 57 + heaveY);
      ctx.lineTo(61, 63 + heaveY);
      ctx.lineTo(56, 57 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.cobaltGlow, stroke: PALETTE.goldMid, lineWidth: 1.5 }
  );
  // Armored faulds / waist plates
  drawPath(
    ctx,
    () => {
      ctx.moveTo(40, 74 + heaveY * 0.6);
      ctx.lineTo(82, 74 + heaveY * 0.6);
      ctx.lineTo(85, 86 + heaveY * 0.5);
      ctx.lineTo(61, 92 + heaveY * 0.5);
      ctx.lineTo(37, 86 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.capeMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );

  // Monumental Pauldrons
  // Left pauldron
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 50 + heaveY);
      ctx.quadraticCurveTo(26, 33 + heaveY, 44, 40 + heaveY);
      ctx.lineTo(42, 56 + heaveY);
      ctx.lineTo(24, 57 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Right pauldron
  drawPath(
    ctx,
    () => {
      ctx.moveTo(78, 40 + heaveY);
      ctx.quadraticCurveTo(96, 33 + heaveY, 102, 50 + heaveY);
      ctx.lineTo(98, 57 + heaveY);
      ctx.lineTo(80, 56 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.9 }
  );

  // 6. Wild Cobalt-Blue Mane, Lupine Boss Head & Broken Iron Crown
  // Flowing spiky cobalt mane framing neck and shoulders
  drawPath(
    ctx,
    () => {
      ctx.moveTo(36, 40 + headBob);
      ctx.lineTo(26 + maneWaveA * 0.4, 30 + headBob);
      ctx.lineTo(37, 26 + headBob);
      ctx.lineTo(34 + maneWaveB * 0.3, 15 + headBob);
      ctx.lineTo(47, 19 + headBob);
      ctx.lineTo(56, 8 + headBob);
      ctx.lineTo(66, 17 + headBob);
      ctx.lineTo(78 + maneWaveA * 0.3, 12 + headBob);
      ctx.lineTo(80, 24 + headBob);
      ctx.lineTo(93 + maneWaveB * 0.4, 28 + headBob);
      ctx.lineTo(85, 38 + headBob);
      ctx.lineTo(90 + maneWaveA * 0.4, 48 + heaveY);
      ctx.lineTo(76, 46 + heaveY);
      ctx.lineTo(45, 46 + heaveY);
      ctx.lineTo(30 + maneWaveB * 0.4, 47 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.maneMid, stroke: PALETTE.outline, lineWidth: 1.9 }
  );
  // Cobalt mane cel-highlights
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 22 + headBob);
      ctx.lineTo(56, 13 + headBob);
      ctx.lineTo(66, 21 + headBob);
      ctx.moveTo(36, 34 + headBob);
      ctx.lineTo(43, 28 + headBob);
      ctx.moveTo(77, 27 + headBob);
      ctx.lineTo(86, 33 + headBob);
    },
    { stroke: PALETTE.maneLight, lineWidth: 2.2 }
  );

  // Fierce Lupine Boss Face & Snout
  drawPath(
    ctx,
    () => {
      ctx.moveTo(46, 25 + headBob);
      ctx.lineTo(75, 25 + headBob);
      ctx.lineTo(81, 35 + headBob);
      ctx.lineTo(75, 44 + headBob);
      ctx.lineTo(61, 47 + headBob);
      ctx.lineTo(47, 43 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.8 }
  );
  // Snout bridge & bared fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(56, 33 + headBob);
      ctx.lineTo(73, 33 + headBob);
      ctx.lineTo(76, 40 + headBob);
      ctx.lineTo(61, 43 + headBob);
      ctx.lineTo(53, 39 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furLight }
  );
  // Fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(56, 41 + headBob);
      ctx.lineTo(58.5, 45.5 + headBob);
      ctx.lineTo(60.5, 41.5 + headBob);
      ctx.moveTo(67, 41.5 + headBob);
      ctx.lineTo(69.5, 45.5 + headBob);
      ctx.lineTo(71.5, 41 + headBob);
    },
    { fill: PALETTE.fang }
  );
  // Glowing golden-amber boss eyes
  ctx.save();
  ctx.globalAlpha = glowPulse;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(51, 30 + headBob);
      ctx.lineTo(58, 32 + headBob);
      ctx.lineTo(53, 34 + headBob);
      ctx.closePath();
      ctx.moveTo(74, 30 + headBob);
      ctx.lineTo(67, 32 + headBob);
      ctx.lineTo(72, 34 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.eyeGlow }
  );
  ctx.fillStyle = PALETTE.eyeCore;
  ctx.fillRect(54, 31.3 + headBob, 2, 1.4);
  ctx.fillRect(69, 31.3 + headBob, 2, 1.4);
  ctx.restore();

  // Broken Iron Crown / Partial War Helm
  drawPath(
    ctx,
    () => {
      ctx.moveTo(45, 27 + headBob);
      ctx.lineTo(43, 17 + headBob);
      ctx.lineTo(52, 22 + headBob);
      ctx.lineTo(58, 12 + headBob);
      ctx.lineTo(63, 19 + headBob);
      // Broken jagged right prong
      ctx.lineTo(69, 15 + headBob);
      ctx.lineTo(71, 21 + headBob);
      ctx.lineTo(78, 19 + headBob);
      ctx.lineTo(76, 27 + headBob);
      ctx.quadraticCurveTo(61, 25 + headBob, 45, 27 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.armorLight, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // Gold crown band trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(46, 25.5 + headBob);
      ctx.quadraticCurveTo(61, 23.5 + headBob, 75, 25.5 + headBob);
    },
    { stroke: PALETTE.goldLight, lineWidth: 2 }
  );

  // 7. Massive Iron Tower Shield (Left Hand — Right Side of Sprite)
  const shX = 95 + shieldShift;
  const shY = 74 + heaveY * 0.65;

  drawPath(
    ctx,
    () => {
      ctx.moveTo(shX - 16, shY - 29);
      ctx.lineTo(shX + 16, shY - 26);
      ctx.lineTo(shX + 18, shY + 18);
      ctx.lineTo(shX, shY + 34);
      ctx.lineTo(shX - 18, shY + 18);
      ctx.closePath();
    },
    { fill: PALETTE.armorDark, stroke: PALETTE.outline, lineWidth: 2.2 }
  );
  // Inner recessed shield plate
  drawPath(
    ctx,
    () => {
      ctx.moveTo(shX - 12, shY - 24);
      ctx.lineTo(shX + 12, shY - 22);
      ctx.lineTo(shX + 13.5, shY + 15);
      ctx.lineTo(shX, shY + 28);
      ctx.lineTo(shX - 13.5, shY + 15);
      ctx.closePath();
    },
    { fill: PALETTE.armorMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  // Cobalt & gold emblem crest on tower shield
  drawPath(
    ctx,
    () => {
      ctx.moveTo(shX, shY - 15);
      ctx.lineTo(shX + 8.5, shY - 1);
      ctx.lineTo(shX, shY + 15);
      ctx.lineTo(shX - 8.5, shY - 1);
      ctx.closePath();
    },
    { fill: PALETTE.cobaltDeep, stroke: PALETTE.goldMid, lineWidth: 1.6 }
  );
  // Shield metallic bevel highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(shX - 13, shY - 25);
      ctx.lineTo(shX + 13, shY - 23);
    },
    { stroke: PALETTE.armorSpec, lineWidth: 1.8 }
  );

  ctx.restore();
}
