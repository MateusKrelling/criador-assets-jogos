export const meta = {
  id: 'hero-swordsman-run',
  name: 'Hero Swordsman (Run)',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 14,
  frames: 8,
  tags: ['anime', 'hero', 'swordsman', 'run', 'aincrad', 'protagonist'],
  description:
    'Corrida ágil do espadachim anime inclinado para frente com sobretudo obsidiana esvoaçante, frisos ciano e espada inclinada para trás em ciclo contínuo.',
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
  silverDark: '#64748b',
  silverMid: '#94a3b8',
  silverLight: '#cbd5e1',
  bladeBase: '#e2e8f0',
  bladeEdge: '#f8fafc',
  bladeShadow: '#94a3b8',
  hairBase: '#0f172a',
  hairMid: '#1e293b',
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

function drawLeg(ctx, hipX, hipY, strideAngle, kneeBend, isFront) {
  const thighLen = 9.2;
  const shinLen = 9.0;
  const kneeX = hipX + Math.sin(strideAngle) * thighLen;
  const kneeY = hipY + Math.cos(strideAngle) * thighLen;
  const shinAngle = strideAngle - kneeBend;
  const footX = kneeX + Math.sin(shinAngle) * shinLen;
  const footY = kneeY + Math.cos(shinAngle) * shinLen;

  // Thigh
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hipX - 2.2, hipY);
      ctx.lineTo(kneeX - 1.9, kneeY);
      ctx.lineTo(kneeX + 2.1, kneeY);
      ctx.lineTo(hipX + 2.4, hipY);
      ctx.closePath();
    },
    { fill: isFront ? PALETTE.coatMid : '#0d1424', stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Boot / shin
  const dx = footX - kneeX;
  const dy = footY - kneeY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const toeX = footX + (dx / len) * 1.4 + 4.4;
  const toeY = footY + (dy / len) * 1.1 + 0.5;

  drawPath(
    ctx,
    () => {
      ctx.moveTo(kneeX - nx * 2.1, kneeY - ny * 2.1);
      ctx.lineTo(footX - nx * 1.9, footY - ny * 1.9);
      ctx.lineTo(toeX, toeY);
      ctx.quadraticCurveTo(toeX + 0.5, toeY - 1.8, footX + nx * 2.0 + 1.8, footY + ny * 1.4 - 1.1);
      ctx.lineTo(kneeX + nx * 2.2, kneeY + ny * 2.2);
      ctx.closePath();
    },
    { fill: isFront ? PALETTE.bootMid : PALETTE.bootDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Boot cuff & cyan accent on front leg
  if (isFront) {
    drawPath(
      ctx,
      () => {
        ctx.moveTo(kneeX - nx * 1.6, kneeY - ny * 1.6 + 1.2);
        ctx.lineTo(kneeX + nx * 1.8, kneeY + ny * 1.8 + 1.2);
      },
      { stroke: PALETTE.silverLight, lineWidth: 1.1 }
    );
    drawPath(
      ctx,
      () => {
        ctx.moveTo(kneeX + dx * 0.45 - nx * 0.5, kneeY + dy * 0.45 - ny * 0.5);
        ctx.lineTo(kneeX + dx * 0.45 + nx * 1.5, kneeY + dy * 0.45 + ny * 1.5);
      },
      { stroke: PALETTE.cyanTrim, lineWidth: 0.95 }
    );
  }
}

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;
  const phase = t * Math.PI * 2;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const sin2P = Math.sin(phase * 2);
  const cos2P = Math.cos(phase * 2);

  // Double-frequency vertical bounce for crisp 2-step run cycle
  const bounceY = -Math.abs(sinP) * 2.6 + 0.9;
  const bodyLean = 0.24 + cos2P * 0.035;
  const capeWaveA = Math.sin(phase - 0.8) * 3.4;
  const capeWaveB = Math.cos(phase * 2 - 0.4) * 2.2;
  const hairWave = Math.sin(phase * 2 - 0.5) * 1.5;

  // Stride angles (opposite phase for front/back legs)
  const rightStride = sinP * 0.78 + 0.08;
  const rightKnee = Math.max(0.18, -cosP * 0.65 + 0.42);
  const leftStride = -sinP * 0.78 + 0.08;
  const leftKnee = Math.max(0.18, cosP * 0.65 + 0.42);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Dynamic ground shadow (stretches and pulses with stride)
  ctx.save();
  const shadowRx = 16.5 + Math.abs(sinP) * 2.5;
  const shadowGrad = ctx.createRadialGradient(32, 58.5, 2, 32, 58.5, shadowRx);
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.52)');
  shadowGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.24)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(32, 58.5, shadowRx, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Subtle speed dust / wind wisps behind heels
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const p = (t + i * 0.333) % 1;
    const wx = 26 - p * 22;
    const wy = 55.5 - p * 4.5 + (i % 2) * 1.6;
    const alpha = Math.sin(p * Math.PI) * 0.55;
    ctx.strokeStyle = i === 1 ? `rgba(56, 189, 248, ${alpha.toFixed(3)})` : `rgba(203, 213, 225, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx - 5.5 - p * 3.5, wy);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Billowing Obsidian Coat Tail & Cape (streaming backward with high velocity)
  ctx.save();
  const capeOriginX = 27.5;
  const capeOriginY = 31.5 + bounceY;

  // Inner cyan lining
  drawPath(
    ctx,
    () => {
      ctx.moveTo(capeOriginX, capeOriginY + 2);
      ctx.bezierCurveTo(
        17,
        capeOriginY + 6 + capeWaveA * 0.4,
        10,
        capeOriginY + 13 + capeWaveB * 0.6,
        3.2,
        capeOriginY + 16.5 + capeWaveA * 0.75
      );
      ctx.quadraticCurveTo(13, capeOriginY + 20.5 + capeWaveB * 0.5, 25.5, capeOriginY + 16.2);
      ctx.lineTo(31, capeOriginY + 6);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Outer flowing obsidian coat back
  drawPath(
    ctx,
    () => {
      ctx.moveTo(capeOriginX + 1.5, capeOriginY);
      ctx.bezierCurveTo(
        18.5,
        capeOriginY + 3 + capeWaveA * 0.3,
        11.5,
        capeOriginY + 8.5 + capeWaveB * 0.5,
        2.6,
        capeOriginY + 12.8 + capeWaveA * 0.7
      );
      ctx.quadraticCurveTo(12.2, capeOriginY + 17.5 + capeWaveB * 0.45, 24.5, capeOriginY + 14.0);
      ctx.quadraticCurveTo(29.5, capeOriginY + 9, 32, capeOriginY + 2);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Cel-shaded fold highlight on streaming coat
  drawPath(
    ctx,
    () => {
      ctx.moveTo(capeOriginX - 1.0, capeOriginY + 2.2);
      ctx.quadraticCurveTo(14.5, capeOriginY + 7 + capeWaveA * 0.4, 7.2, capeOriginY + 12.2 + capeWaveA * 0.55);
      ctx.quadraticCurveTo(15.5, capeOriginY + 12.5 + capeWaveB * 0.3, 22.5, capeOriginY + 8.2);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );

  // Bright cyan trim along whipping hem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(3.8, capeOriginY + 12.6 + capeWaveA * 0.68);
      ctx.quadraticCurveTo(13.2, capeOriginY + 16.6 + capeWaveB * 0.42, 23.8, capeOriginY + 13.4);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.15 }
  );
  ctx.restore();

  // 4. Back Arm (pumping forward-left to counterbalance sword)
  ctx.save();
  const backArmSwing = -sinP * 0.55;
  const bShoulderX = 33.0;
  const bShoulderY = 28.5 + bounceY;
  const bHandX = bShoulderX + Math.sin(backArmSwing + 0.65) * 9.5;
  const bHandY = bShoulderY + Math.cos(backArmSwing + 0.65) * 8.2;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(bShoulderX - 1.5, bShoulderY - 1);
      ctx.quadraticCurveTo((bShoulderX + bHandX) * 0.5 - 1.5, (bShoulderY + bHandY) * 0.5 + 1.8, bHandX - 1.2, bHandY + 1.2);
      ctx.lineTo(bHandX + 1.5, bHandY - 0.8);
      ctx.quadraticCurveTo((bShoulderX + bHandX) * 0.5 + 1.2, (bShoulderY + bHandY) * 0.5 - 0.8, bShoulderX + 1.6, bShoulderY + 1.2);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.arc(bHandX + 0.5, bHandY + 0.2, 1.9, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.05 }
  );
  ctx.restore();

  // 5. Legs (back leg then front leg)
  const hipX = 31.5;
  const hipY = 39.8 + bounceY * 0.75;
  drawLeg(ctx, hipX - 1.6, hipY, leftStride, leftKnee, false);
  drawLeg(ctx, hipX + 1.4, hipY, rightStride, rightKnee, true);

  // 6. Leaning Upper Body & Aincrad Longcoat
  ctx.save();
  ctx.translate(32.5, 38.5 + bounceY);
  ctx.rotate(bodyLean);

  // Front coat flap whipping back
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, 0.5);
      ctx.quadraticCurveTo(-10.5, 5.5 + capeWaveA * 0.2, -14.2, 10.5 + capeWaveB * 0.25);
      ctx.lineTo(-5.5, 9.8);
      ctx.lineTo(-1.2, 1.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-13.2, 9.9 + capeWaveB * 0.25);
      ctx.lineTo(-5.8, 9.2);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.0 }
  );

  // Torso body
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.8, -11.5);
      ctx.lineTo(6.2, -11.5);
      ctx.lineTo(5.2, 1.2);
      ctx.lineTo(-5.2, 1.2);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Cel-shaded front chest highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.2, -11.0);
      ctx.lineTo(5.6, -11.0);
      ctx.lineTo(4.7, 0.6);
      ctx.lineTo(0.5, 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );

  // Cyan V-lapel trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.2, -11.5);
      ctx.lineTo(1.2, -5.2);
      ctx.lineTo(4.2, -11.5);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );

  // Diagonal bandolier & silver clasp
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, -10.5);
      ctx.lineTo(5.0, -1.2);
      ctx.lineTo(4.4, 0.4);
      ctx.lineTo(-5.4, -8.8);
      ctx.closePath();
    },
    { fill: '#0b1120', stroke: PALETTE.outline, lineWidth: 0.85 }
  );
  drawPath(
    ctx,
    () => {
      ctx.rect(-0.8, -7.2, 3.4, 2.3);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.85 }
  );
  ctx.fillStyle = PALETTE.cyanGlow;
  ctx.fillRect(0.3, -6.6, 1.2, 1.0);

  // Belt
  ctx.fillStyle = '#090d16';
  ctx.fillRect(-5.2, -0.4, 10.6, 2.2);
  drawPath(
    ctx,
    () => {
      ctx.rect(-0.4, -0.6, 3.0, 2.5);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.8 }
  );

  // High anime collar
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.0, -11.0);
      ctx.lineTo(-6.2, -15.0);
      ctx.lineTo(-2.4, -13.2);
      ctx.lineTo(3.4, -13.2);
      ctx.lineTo(6.4, -14.8);
      ctx.lineTo(5.4, -11.0);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -14.0);
      ctx.lineTo(-2.6, -12.6);
      ctx.moveTo(5.4, -13.8);
      ctx.lineTo(3.2, -12.6);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 0.9 }
  );

  // Shoulder pauldron
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-7.0, -11.4);
      ctx.quadraticCurveTo(-8.2, -9.8, -6.8, -7.6);
      ctx.lineTo(-3.2, -8.8);
      ctx.lineTo(-3.8, -11.8);
      ctx.closePath();
    },
    { fill: PALETTE.coatHighlight, stroke: PALETTE.outline, lineWidth: 1.05 }
  );

  // 7. Anime Head (forward-focused, hair streaming back)
  ctx.save();
  ctx.translate(1.2, -20.5);
  ctx.rotate(-bodyLean * 0.45);

  // Streaming back hair spikes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.8, 1.5);
      ctx.lineTo(-12.6, 3.0 + hairWave * 0.7);
      ctx.lineTo(-8.8, 5.2 + hairWave * 0.4);
      ctx.lineTo(-12.2, 8.2 + hairWave);
      ctx.lineTo(-5.2, 6.8);
      ctx.lineTo(4.2, 6.2);
      ctx.lineTo(6.2, 1.8);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Neck
  drawPath(
    ctx,
    () => {
      ctx.rect(-2.0, 5.2, 4.0, 3.2);
    },
    { fill: PALETTE.skinShadow, stroke: PALETTE.outline, lineWidth: 0.95 }
  );

  // Face (sharper 3/4 forward profile)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -2.5);
      ctx.lineTo(-4.8, 2.6);
      ctx.quadraticCurveTo(-3.0, 6.0, 1.5, 6.9);
      ctx.quadraticCurveTo(5.2, 5.6, 6.2, 2.0);
      ctx.lineTo(6.0, -2.8);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Cel shadow on cheek
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, -2.2);
      ctx.lineTo(-4.4, 2.5);
      ctx.quadraticCurveTo(-2.6, 5.5, 1.0, 6.3);
      ctx.quadraticCurveTo(-1.4, 4.4, -1.8, 1.2);
      ctx.lineTo(5.5, 0.2);
      ctx.lineTo(5.5, -2.2);
      ctx.closePath();
    },
    { fill: PALETTE.skinShadow }
  );

  // Focused anime eyes looking ahead
  const drawEye = (ex, ey, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(ex + 0.4, ey + 0.05, w * 0.65, h * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cyanTrim;
    ctx.beginPath();
    ctx.arc(ex + 0.4, ey + h * 0.32, w * 0.44, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - w * 0.1, ey - h * 0.28, 0.65, 0, Math.PI * 2);
    ctx.fill();
    drawPath(
      ctx,
      () => {
        ctx.moveTo(ex - w - 0.4, ey - h * 0.55);
        ctx.quadraticCurveTo(ex, ey - h - 0.5, ex + w + 0.4, ey - h * 0.3);
      },
      { stroke: PALETTE.outline, lineWidth: 1.2 }
    );
  };
  drawEye(-0.4, 1.8, 1.8, 1.55);
  drawEye(4.2, 1.75, 1.4, 1.5);

  // Intense furrowed brows
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.6, -0.7);
      ctx.lineTo(1.2, 0.2);
      ctx.moveTo(2.7, 0.15);
      ctx.lineTo(5.5, -0.7);
    },
    { stroke: PALETTE.outline, lineWidth: 1.05 }
  );

  // Swept-back spiky anime hair crown & bangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.6, 1.8);
      ctx.quadraticCurveTo(-8.8, -1.8, -7.8, -5.0);
      ctx.lineTo(-11.8, -5.8 + hairWave * 0.5);
      ctx.lineTo(-7.0, -7.6);
      ctx.lineTo(-9.2, -10.2 + hairWave * 0.4);
      ctx.lineTo(-3.4, -9.0);
      ctx.lineTo(-2.6, -11.8 + hairWave * 0.3);
      ctx.lineTo(1.6, -9.2);
      ctx.lineTo(5.2, -10.6);
      ctx.lineTo(5.8, -7.5);
      ctx.lineTo(8.5, -6.2);
      ctx.quadraticCurveTo(8.2, -2.0, 6.6, 1.4);
      ctx.lineTo(5.5, -0.8);
      ctx.lineTo(4.0, 1.1);
      ctx.lineTo(2.8, -2.0);
      ctx.lineTo(1.2, 1.6);
      ctx.lineTo(-0.2, -2.0);
      ctx.lineTo(-2.2, 1.3);
      ctx.lineTo(-3.4, -1.4);
      ctx.lineTo(-5.2, 3.4);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Hair sheen band
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -4.8);
      ctx.quadraticCurveTo(-1.0, -7.6, 4.4, -5.0);
      ctx.lineTo(3.2, -3.7);
      ctx.quadraticCurveTo(-0.8, -5.7, -4.2, -3.7);
      ctx.closePath();
    },
    { fill: PALETTE.hairHighlight }
  );
  ctx.restore(); // end head

  // 8. Front Arm & Longsword Angled Backward (classic anime sprint grip)
  const handX = -1.8 + sinP * 2.4;
  const handY = -1.6 + cosP * 1.1;

  // Front sleeve reaching down-back
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.2, -10.2);
      ctx.quadraticCurveTo(-5.8, -5.2, handX - 1.4, handY - 0.4);
      ctx.lineTo(handX + 1.6, handY + 0.8);
      ctx.quadraticCurveTo(-1.4, -5.2, -1.2, -9.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(handX - 1.3, handY - 0.6);
      ctx.lineTo(handX + 1.3, handY + 0.5);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.0 }
  );

  // Sword angled sharply backward behind runner
  ctx.save();
  ctx.translate(handX, handY);
  const swordAngle = Math.PI - 0.34 + sin2P * 0.045;
  ctx.rotate(swordAngle);

  // Grip & pommel
  drawPath(
    ctx,
    () => {
      ctx.rect(-6.5, -1.2, 6.8, 2.4);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.05 }
  );
  drawPath(
    ctx,
    () => {
      ctx.arc(-6.9, 0, 1.65, 0, Math.PI * 2);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.95 }
  );

  // Sleek longsword blade
  const defineBlade = () => {
    ctx.moveTo(2.2, -2.1);
    ctx.lineTo(20.0, -1.65);
    ctx.lineTo(24.5, 0);
    ctx.lineTo(20.0, 1.65);
    ctx.lineTo(2.2, 2.1);
    ctx.closePath();
  };
  drawPath(ctx, defineBlade, { fill: PALETTE.bladeBase, stroke: PALETTE.outline, lineWidth: 1.15 });

  ctx.save();
  ctx.beginPath();
  defineBlade();
  ctx.clip();
  ctx.fillStyle = PALETTE.bladeShadow;
  ctx.fillRect(2, 0, 23, 2.5);
  ctx.fillStyle = PALETTE.bladeEdge;
  ctx.fillRect(2, -2.4, 22, 1.0);
  ctx.fillStyle = '#475569';
  ctx.fillRect(3.2, -0.35, 14, 0.65);

  // Metallic sweep glint looping cleanly over state.t
  const glintX = -4 + t * 34;
  const gGrad = ctx.createLinearGradient(glintX - 3.5, -3, glintX + 3.5, 3);
  gGrad.addColorStop(0, 'rgba(255,255,255,0)');
  gGrad.addColorStop(0.5, 'rgba(224,242,254,0.95)');
  gGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gGrad;
  ctx.fillRect(glintX - 3.5, -3, 7, 6);
  ctx.restore();

  drawPath(ctx, defineBlade, { stroke: PALETTE.outline, lineWidth: 1.1 });

  // Crossguard + cyan gem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.2, -4.8);
      ctx.lineTo(3.2, -2.9);
      ctx.lineTo(3.6, 0);
      ctx.lineTo(3.2, 2.9);
      ctx.lineTo(0.2, 4.8);
      ctx.lineTo(1.1, 1.6);
      ctx.lineTo(0.4, 0);
      ctx.lineTo(1.1, -1.6);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(2.0, -1.4);
      ctx.lineTo(3.2, 0);
      ctx.lineTo(2.0, 1.4);
      ctx.lineTo(0.9, 0);
      ctx.closePath();
    },
    { fill: PALETTE.cyanGlow, stroke: PALETTE.outline, lineWidth: 0.65 }
  );
  ctx.restore(); // end sword

  // Gloved right hand over grip
  drawPath(
    ctx,
    () => {
      ctx.ellipse(handX, handY, 2.1, 1.9, 0.2, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  ctx.restore(); // end leaning upper body
  ctx.restore();
}
