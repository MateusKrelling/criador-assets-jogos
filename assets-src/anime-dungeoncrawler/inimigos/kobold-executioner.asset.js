export const meta = {
  id: 'kobold-executioner',
  name: 'Carrasco Kobold de Ferro (Elite)',
  category: 'inimigos',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 6,
  tags: ['anime', 'enemy', 'elite', 'kobold', 'executioner', 'greataxe', 'floor1'],
  description:
    'Elite Carrasco Kobold de Ferro em estilo anime cel-shaded (96x96): porte imponente, ombreiras metálicas com espinhos, capa rasgada carmesim e machado gigante de duas mãos em postura ameaçadora.',
};

const PALETTE = {
  outline: '#0f172a',
  furDark: '#1e293b',
  furMid: '#334155',
  furLight: '#475569',
  snoutMid: '#64748b',
  ironDark: '#1e293b',
  ironMid: '#475569',
  ironLight: '#94a3b8',
  ironEdge: '#e2e8f0',
  capeDark: '#450a0a',
  capeMid: '#991b1b',
  capeLight: '#dc2626',
  leatherDark: '#261813',
  leatherMid: '#45281e',
  woodDark: '#2b180e',
  woodMid: '#52301b',
  eyeGlow: '#ef4444',
  eyeCore: '#fef08a',
  fang: '#f8fafc',
};

function drawPath(ctx, drawFn, { fill, stroke, lineWidth = 1.5 } = {}) {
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

  const heaveY = sinP * 2.1;
  const headBob = Math.sin(phase - 0.3) * 1.5;
  const capeWaveA = Math.sin(phase - 0.4) * 3.8;
  const capeWaveB = Math.cos(phase - 0.8) * 2.8;
  const axeSway = Math.sin(phase + 0.35) * 0.045;
  const eyePulse = 0.78 + 0.22 * Math.sin(phase * 2);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(47, 87.5, 4, 47, 87.5, 29);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.6)');
  sGrad.addColorStop(0.68, 'rgba(15, 23, 42, 0.28)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(47, 87.5, 28, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Tattered Crimson Cape Billowing Behind
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 35 + heaveY);
      ctx.bezierCurveTo(
        18 + capeWaveA * 0.5,
        50,
        12 + capeWaveA,
        66,
        9 + capeWaveB,
        80
      );
      // Tattered jagged hem
      ctx.lineTo(18 + capeWaveA * 0.6, 75);
      ctx.lineTo(23 + capeWaveB * 0.5, 83);
      ctx.lineTo(34 + capeWaveA * 0.3, 77);
      ctx.lineTo(44, 82);
      ctx.lineTo(54 + capeWaveB * 0.3, 76);
      ctx.lineTo(63 + capeWaveA * 0.4, 80);
      ctx.quadraticCurveTo(64, 58, 59, 36 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.capeDark, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Outer crimson cape cel-layer
  drawPath(
    ctx,
    () => {
      ctx.moveTo(32, 35 + heaveY);
      ctx.quadraticCurveTo(20 + capeWaveA * 0.5, 52, 14 + capeWaveA * 0.8, 74);
      ctx.lineTo(24 + capeWaveB * 0.4, 71);
      ctx.lineTo(29 + capeWaveA * 0.3, 76);
      ctx.lineTo(39, 71);
      ctx.lineTo(46, 39 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.capeMid, stroke: PALETTE.outline, lineWidth: 1.3 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29, 39 + heaveY);
      ctx.quadraticCurveTo(21 + capeWaveA * 0.5, 54, 17 + capeWaveA * 0.7, 70);
    },
    { stroke: PALETTE.capeLight, lineWidth: 1.8 }
  );

  // 3. Heavy Digitigrade Legs & Spiked Iron Greaves
  // Left leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(33, 60 + heaveY * 0.4);
      ctx.lineTo(26, 72);
      ctx.lineTo(28, 86);
      ctx.lineTo(39, 86);
      ctx.lineTo(37, 72);
      ctx.lineTo(43, 60 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Left iron greave
  drawPath(
    ctx,
    () => {
      ctx.moveTo(27.5, 72);
      ctx.lineTo(38.5, 72);
      ctx.lineTo(39.5, 86.2);
      ctx.lineTo(26.5, 86.2);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );

  // Right leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(48, 60 + heaveY * 0.4);
      ctx.lineTo(54, 72);
      ctx.lineTo(53, 86);
      ctx.lineTo(65, 86);
      ctx.lineTo(64, 72);
      ctx.lineTo(57, 60 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Right iron greave
  drawPath(
    ctx,
    () => {
      ctx.moveTo(53.5, 72);
      ctx.lineTo(64.5, 72);
      ctx.lineTo(66, 86.2);
      ctx.lineTo(52.5, 86.2);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  // Greave metallic highlights
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 74);
      ctx.lineTo(30.5, 84);
      ctx.moveTo(57.5, 74);
      ctx.lineTo(58, 84);
    },
    { stroke: PALETTE.ironEdge, lineWidth: 1.6 }
  );

  // 4. Broad Hulking Torso & Iron Executioner Harness
  drawPath(
    ctx,
    () => {
      ctx.moveTo(26, 36 + heaveY);
      ctx.quadraticCurveTo(46, 29 + heaveY, 64, 36 + heaveY);
      ctx.lineTo(60, 62 + heaveY * 0.5);
      ctx.lineTo(31, 62 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Heavy iron breastplate
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29, 37 + heaveY);
      ctx.lineTo(61, 37 + heaveY);
      ctx.lineTo(57, 56 + heaveY * 0.7);
      ctx.lineTo(45, 60 + heaveY * 0.7);
      ctx.lineTo(33, 56 + heaveY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.ironDark, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Upper steel plate bevel
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 38.5 + heaveY);
      ctx.lineTo(59, 38.5 + heaveY);
      ctx.lineTo(56, 48 + heaveY);
      ctx.lineTo(34, 48 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Crimson waist sash & iron tassets
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 56 + heaveY * 0.6);
      ctx.lineTo(59, 56 + heaveY * 0.6);
      ctx.lineTo(61, 65 + heaveY * 0.5);
      ctx.lineTo(45, 69 + heaveY * 0.5);
      ctx.lineTo(29, 65 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.capeMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );

  // 5. Massive Spiked Iron Pauldrons
  // Left pauldron + 2 spikes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 36 + heaveY);
      ctx.lineTo(13, 25 + heaveY);
      ctx.lineTo(24, 30 + heaveY);
      ctx.lineTo(26, 20 + heaveY);
      ctx.lineTo(32, 29 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(17, 42 + heaveY);
      ctx.quadraticCurveTo(21, 29 + heaveY, 35, 34 + heaveY);
      ctx.lineTo(33, 47 + heaveY);
      ctx.lineTo(18, 46 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.5 }
  );

  // Right pauldron + 2 spikes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(60, 29 + heaveY);
      ctx.lineTo(66, 20 + heaveY);
      ctx.lineTo(68, 30 + heaveY);
      ctx.lineTo(78, 25 + heaveY);
      ctx.lineTo(72, 36 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(57, 34 + heaveY);
      ctx.quadraticCurveTo(69, 29 + heaveY, 74, 42 + heaveY);
      ctx.lineTo(72, 47 + heaveY);
      ctx.lineTo(58, 47 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.5 }
  );

  // 6. Fierce Scarred Kobold Head & Iron Jaw/Brow Plate
  // Pointed ears
  drawPath(
    ctx,
    () => {
      ctx.moveTo(35, 22 + headBob);
      ctx.lineTo(26, 10 + headBob);
      ctx.lineTo(40, 17 + headBob);
      ctx.closePath();
      ctx.moveTo(50, 17 + headBob);
      ctx.lineTo(59, 9 + headBob);
      ctx.lineTo(56, 23 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  // Head & snarling lupine snout
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34, 20 + headBob);
      ctx.lineTo(54, 19 + headBob);
      ctx.lineTo(62, 26 + headBob);
      ctx.lineTo(59, 34 + headBob);
      ctx.lineTo(48, 37 + headBob);
      ctx.lineTo(35, 34 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Snout ridge & fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(49, 24 + headBob);
      ctx.lineTo(60, 26.5 + headBob);
      ctx.lineTo(58, 31 + headBob);
      ctx.lineTo(48, 30 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.snoutMid }
  );
  // Lower jaw fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(50, 33 + headBob);
      ctx.lineTo(52, 29.5 + headBob);
      ctx.lineTo(53.5, 33.5 + headBob);
      ctx.moveTo(55, 33 + headBob);
      ctx.lineTo(56.8, 29.8 + headBob);
      ctx.lineTo(58, 33 + headBob);
    },
    { fill: PALETTE.fang }
  );
  // Iron executioner brow guard
  drawPath(
    ctx,
    () => {
      ctx.moveTo(33, 21 + headBob);
      ctx.quadraticCurveTo(44, 14 + headBob, 56, 20 + headBob);
      ctx.lineTo(55, 24 + headBob);
      ctx.quadraticCurveTo(45, 20 + headBob, 34, 24 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.4 }
  );
  // Glowing crimson eyes
  ctx.save();
  ctx.globalAlpha = eyePulse;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(44, 24.5 + headBob);
      ctx.lineTo(50.5, 25.8 + headBob);
      ctx.lineTo(46.5, 28 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.eyeGlow }
  );
  ctx.fillStyle = PALETTE.eyeCore;
  ctx.fillRect(46.5, 25.4 + headBob, 1.8, 1.3);
  ctx.restore();

  // 7. Massive Two-Handed Iron Greataxe + Muscular Arms
  ctx.save();
  ctx.translate(48, 52 + heaveY * 0.75);
  ctx.rotate(axeSway);

  // Heavy wooden/iron-bound long shaft angled diagonally across body
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-28, 12);
      ctx.lineTo(29, -31);
      ctx.lineTo(32, -27);
      ctx.lineTo(-25, 16);
      ctx.closePath();
    },
    { fill: PALETTE.woodMid, stroke: PALETTE.outline, lineWidth: 1.6 }
  );
  // Pommel cap
  drawPath(
    ctx,
    () => {
      ctx.arc(-27, 14.5, 3.6, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.3 }
  );

  // Giant double-edged executioner axe head (upper right)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(15, -23);
      ctx.quadraticCurveTo(26, -42, 41, -39);
      ctx.quadraticCurveTo(44, -22, 34, -8);
      ctx.quadraticCurveTo(24, -14, 15, -23);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.7 }
  );
  // Bright razor bevel along giant axe blade
  drawPath(
    ctx,
    () => {
      ctx.moveTo(36, -37.5);
      ctx.quadraticCurveTo(42.5, -23, 33, -10.5);
      ctx.lineTo(30.5, -13);
      ctx.quadraticCurveTo(37.5, -23, 33, -35);
      ctx.closePath();
    },
    { fill: PALETTE.ironEdge }
  );
  // Back spike on axe head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(18, -26);
      ctx.lineTo(10, -34);
      ctx.lineTo(22, -31);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.4 }
  );

  // Left & Right Armored Gauntlets gripping the greataxe shaft
  // Left hand (lower grip)
  drawPath(
    ctx,
    () => {
      ctx.ellipse(-12, 3, 5.5, 4.8, -0.5, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  // Right hand (upper grip)
  drawPath(
    ctx,
    () => {
      ctx.ellipse(9, -12, 5.8, 5, -0.5, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.5 }
  );
  ctx.restore();

  ctx.restore();
}
