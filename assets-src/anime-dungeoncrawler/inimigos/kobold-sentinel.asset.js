export const meta = {
  id: 'kobold-sentinel',
  name: 'Sentinela Kobold',
  category: 'inimigos',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 6,
  tags: ['anime', 'enemy', 'kobold', 'sentinel', 'shield', 'spear', 'floor1'],
  description:
    'Sentinela Kobold estilo anime cel-shaded: pelagem cinza-azulada, elmo parcial de ferro, escudo redondo pesado de ferro à frente e lança curta em guarda firme.',
};

const PALETTE = {
  outline: '#0f172a',
  furDark: '#334155',
  furMid: '#475569',
  furLight: '#64748b',
  snoutLight: '#94a3b8',
  earInner: '#7f1d1d',
  ironDark: '#1e293b',
  ironMid: '#475569',
  ironLight: '#94a3b8',
  ironSpec: '#e2e8f0',
  leatherDark: '#291d18',
  leatherMid: '#452c20',
  woodDark: '#3b2416',
  woodMid: '#6b3a1e',
  eyeGlow: '#f97316',
  eyeCore: '#fef08a',
  fang: '#f8fafc',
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

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;
  const phase = t * Math.PI * 2;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);

  const heaveY = sinP * 1.25;
  const headBob = Math.sin(phase - 0.3) * 0.9;
  const tailSway = Math.sin(phase - 0.5) * 2.6;
  const shieldShift = Math.sin(phase + 0.3) * 0.8;
  const spearThrust = Math.cos(phase) * 1.1;
  const eyePulse = 0.78 + 0.22 * Math.sin(phase * 2);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(32, 58.2, 2, 32, 58.2, 18);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.54)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.26)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(32, 58.2, 17.5, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Bushy Blue-Gray Kobold Tail (behind legs)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23, 42 + heaveY * 0.5);
      ctx.quadraticCurveTo(13, 41 + tailSway * 0.5, 8.5, 34 + tailSway);
      ctx.quadraticCurveTo(13.5, 34 + tailSway * 0.7, 17.5, 38 + tailSway * 0.3);
      ctx.quadraticCurveTo(21, 39.5, 24.5, 45 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // 3. Digitigrade Legs & Iron-Wrapped Shin Guards
  // Back leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24, 41 + heaveY * 0.4);
      ctx.lineTo(19, 49);
      ctx.lineTo(22.5, 56.5);
      ctx.lineTo(28.5, 56.5);
      ctx.lineTo(26, 49);
      ctx.lineTo(29.5, 41 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Front leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 41 + heaveY * 0.4);
      ctx.lineTo(35.5, 48.5);
      ctx.lineTo(34, 56.8);
      ctx.lineTo(41, 56.8);
      ctx.lineTo(40.5, 48.5);
      ctx.lineTo(36.5, 41 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Iron shin wraps
  drawPath(
    ctx,
    () => {
      ctx.rect(34.2, 49.5, 6.2, 5.2);
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1 }
  );

  // 4. Short Spear Held in Guard Stance (behind torso, projecting forward right)
  ctx.save();
  ctx.translate(spearThrust, heaveY * 0.7);
  // Wooden shaft
  drawPath(
    ctx,
    () => {
      ctx.moveTo(10, 38);
      ctx.lineTo(50, 29.5);
      ctx.lineTo(50.5, 32.2);
      ctx.lineTo(10.5, 40.7);
      ctx.closePath();
    },
    { fill: PALETTE.woodMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Spearhead socket & sharp iron blade
  drawPath(
    ctx,
    () => {
      ctx.moveTo(49.5, 28.5);
      ctx.lineTo(60.5, 28.5);
      ctx.lineTo(50.2, 33.4);
      ctx.lineTo(51.8, 30.8);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Metallic gleam along top spear edge
  drawPath(
    ctx,
    () => {
      ctx.moveTo(50.5, 29.3);
      ctx.lineTo(59, 28.9);
    },
    { stroke: PALETTE.ironSpec, lineWidth: 1 }
  );
  ctx.restore();

  // 5. Armored Torso & Iron Pauldron
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21, 26 + heaveY);
      ctx.quadraticCurveTo(30, 22 + heaveY, 39, 27 + heaveY);
      ctx.lineTo(38, 43 + heaveY * 0.5);
      ctx.lineTo(22.5, 43 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.leatherMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Iron chest plate band
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 27.5 + heaveY);
      ctx.lineTo(37.5, 27.5 + heaveY);
      ctx.lineTo(36.5, 36.5 + heaveY);
      ctx.lineTo(23.5, 36.5 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Leather belt & buckle
  drawPath(
    ctx,
    () => {
      ctx.rect(22.5, 38.5 + heaveY * 0.7, 15.2, 3.6);
    },
    { fill: PALETTE.leatherDark, stroke: PALETTE.outline, lineWidth: 1 }
  );
  // Left shoulder iron pauldron
  drawPath(
    ctx,
    () => {
      ctx.moveTo(18, 28 + heaveY);
      ctx.quadraticCurveTo(21, 22.5 + heaveY, 27, 25.5 + heaveY);
      ctx.lineTo(25.5, 32 + heaveY);
      ctx.lineTo(18.5, 32 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // 6. Lupine Kobold Head + Partial Iron Helmet
  // Pointed ears poking out from helm
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 16 + headBob);
      ctx.lineTo(16, 9 + headBob);
      ctx.lineTo(25.5, 13.5 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31.5, 14 + headBob);
      ctx.lineTo(35.5, 7.5 + headBob);
      ctx.lineTo(36, 15.5 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Snout & lupine head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 16 + headBob);
      ctx.lineTo(35, 15.5 + headBob);
      ctx.lineTo(42.5, 19.5 + headBob);
      ctx.lineTo(41.5, 24 + headBob);
      ctx.lineTo(33.5, 25.5 + headBob);
      ctx.lineTo(23.5, 24.5 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Lighter snout bridge & dark nose tip
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34, 17.5 + headBob);
      ctx.lineTo(41.5, 19.8 + headBob);
      ctx.lineTo(40.5, 22.5 + headBob);
      ctx.lineTo(33.5, 21.8 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.snoutLight }
  );
  ctx.fillStyle = PALETTE.outline;
  ctx.beginPath();
  ctx.arc(41.5, 20.5 + headBob, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // Bared fang
  drawPath(
    ctx,
    () => {
      ctx.moveTo(36.5, 23 + headBob);
      ctx.lineTo(38, 25.2 + headBob);
      ctx.lineTo(39.2, 23 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.fang }
  );

  // Fierce glowing amber-orange eye
  ctx.save();
  ctx.globalAlpha = eyePulse;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31, 18.2 + headBob);
      ctx.lineTo(35.2, 19.2 + headBob);
      ctx.lineTo(32.5, 20.6 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.eyeGlow }
  );
  ctx.fillStyle = PALETTE.eyeCore;
  ctx.fillRect(32.5, 18.8 + headBob, 1.2, 0.9);
  ctx.restore();

  // Partial iron helmet dome & nasal guard
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.5, 17.5 + headBob);
      ctx.quadraticCurveTo(23, 10 + headBob, 31.5, 10.5 + headBob);
      ctx.quadraticCurveTo(37, 11.5 + headBob, 38, 17.5 + headBob);
      ctx.lineTo(35.8, 18.2 + headBob);
      ctx.lineTo(35.2, 21 + headBob);
      ctx.lineTo(33.8, 21 + headBob);
      ctx.lineTo(33.5, 17.2 + headBob);
      ctx.lineTo(24.5, 17.5 + headBob);
      ctx.lineTo(24, 22 + headBob);
      ctx.lineTo(21.5, 21 + headBob);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Helm specular highlight band
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.5, 12.8 + headBob);
      ctx.quadraticCurveTo(29.5, 11.2 + headBob, 34.5, 13.2 + headBob);
    },
    { stroke: PALETTE.ironSpec, lineWidth: 1.3 }
  );

  // 7. Heavy Round Iron Shield Held Defensively Forward
  const shX = 39.5 + shieldShift;
  const shY = 36.5 + heaveY * 0.7;

  // Shield outer iron rim
  drawPath(
    ctx,
    () => {
      ctx.ellipse(shX, shY, 10.2, 12.5, -0.08, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironDark, stroke: PALETTE.outline, lineWidth: 1.35 }
  );
  // Shield inner plate
  drawPath(
    ctx,
    () => {
      ctx.ellipse(shX + 0.5, shY, 8.2, 10.3, -0.08, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1 }
  );
  // Cel-shaded bright crescent on upper-right of shield
  drawPath(
    ctx,
    () => {
      ctx.arc(shX + 0.8, shY, 7.6, -1.2, 0.45);
    },
    { stroke: PALETTE.ironLight, lineWidth: 1.6 }
  );
  // Central domed iron boss
  drawPath(
    ctx,
    () => {
      ctx.ellipse(shX + 1.4, shY, 3.2, 3.8, 0, 0, Math.PI * 2);
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  ctx.fillStyle = PALETTE.ironSpec;
  ctx.beginPath();
  ctx.arc(shX + 2.2, shY - 1.1, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Rivets around shield rim
  ctx.fillStyle = PALETTE.ironSpec;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6 + 0.25;
    ctx.beginPath();
    ctx.arc(shX + Math.cos(a) * 8.4, shY + Math.sin(a) * 10.3, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
