export const meta = {
  id: 'hero-swordsman-attack',
  name: 'Hero Swordsman (Attack)',
  category: 'personagens',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 6,
  tags: ['anime', 'hero', 'swordsman', 'attack', 'slash', 'aincrad'],
  description:
    'Sequência de corte diagonal anime de alto impacto (96x96): preparação, aceleração explosiva com arco ciano-prateado amplo e follow-through.',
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

function drawPath(ctx, drawFn, { fill, stroke, lineWidth = 1.25 } = {}) {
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

  // Phase curves for 6-frame anime slash:
  // [0.00..0.24]: wind-up coil back
  // [0.24..0.62]: explosive lunge & wide diagonal slash
  // [0.62..1.00]: follow-through settle
  let lungeX = 0;
  let crouchY = 0;
  let torsoLean = 0;
  let swordAngle = -2.35; // raised high behind head/shoulder
  let handOffX = -5;
  let handOffY = -12;
  let slashAlpha = 0;
  let slashProgress = 0;

  if (t < 0.24) {
    const u = helpers.easeInOut(t / 0.24);
    lungeX = helpers.lerp(-2, -5.5, u);
    crouchY = helpers.lerp(0, 1.5, u);
    torsoLean = helpers.lerp(-0.12, -0.26, u);
    swordAngle = helpers.lerp(-2.05, -2.55, u);
    handOffX = helpers.lerp(-2, -7.5, u);
    handOffY = helpers.lerp(-9, -13.5, u);
    slashAlpha = 0;
  } else if (t < 0.62) {
    const u = (t - 0.24) / 0.38;
    const snap = 1 - Math.pow(1 - u, 3);
    lungeX = helpers.lerp(-5.5, 9.5, snap);
    crouchY = helpers.lerp(1.5, 3.8, snap);
    torsoLean = helpers.lerp(-0.26, 0.36, snap);
    swordAngle = helpers.lerp(-2.45, 0.92, snap);
    handOffX = helpers.lerp(-7.5, 11.5, snap);
    handOffY = helpers.lerp(-13.5, 2.0, snap);
    slashAlpha = Math.sin(Math.min(1, u * 1.15) * Math.PI);
    slashProgress = snap;
  } else {
    const u = helpers.easeInOut((t - 0.62) / 0.38);
    lungeX = helpers.lerp(9.5, 6.2, u);
    crouchY = helpers.lerp(3.8, 2.0, u);
    torsoLean = helpers.lerp(0.36, 0.2, u);
    swordAngle = helpers.lerp(0.92, 1.12, u);
    handOffX = helpers.lerp(11.5, 8.8, u);
    handOffY = helpers.lerp(2.0, 4.0, u);
    slashAlpha = (1 - u) * 0.65;
    slashProgress = 1;
  }

  // Center of 96x96 canvas keeps exact same character pixel scale as 64x64 (+16px margin)
  const cx = 46 + lungeX;
  const footY = 74;
  const torsoY = 54 + crouchY;
  const capeWhip = lungeX * 1.15;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground shadow (widens during forward lunge)
  ctx.save();
  const sGrad = ctx.createRadialGradient(cx, footY + 0.5, 2, cx, footY + 0.5, 20);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.54)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.25)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(cx, footY + 0.5, 18.5 + Math.abs(lungeX) * 0.4, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Flowing Coat Tail whipping dramatically behind lunge
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 6, torsoY - 4);
      ctx.bezierCurveTo(cx - 16 - capeWhip * 0.5, torsoY + 4, cx - 22 - capeWhip, torsoY + 12, cx - 27 - capeWhip * 1.1, torsoY + 15);
      ctx.quadraticCurveTo(cx - 14 - capeWhip * 0.4, torsoY + 19, cx - 3, torsoY + 14);
      ctx.lineTo(cx + 1, torsoY + 1);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5, torsoY - 6);
      ctx.bezierCurveTo(cx - 15 - capeWhip * 0.4, torsoY + 1, cx - 21 - capeWhip * 0.9, torsoY + 8, cx - 26 - capeWhip, torsoY + 11.5);
      ctx.quadraticCurveTo(cx - 14 - capeWhip * 0.35, torsoY + 15.5, cx - 3.5, torsoY + 11.8);
      ctx.quadraticCurveTo(cx, torsoY + 5, cx + 1, torsoY - 3);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 24.8 - capeWhip, torsoY + 11.2);
      ctx.quadraticCurveTo(cx - 13.5 - capeWhip * 0.35, torsoY + 14.8, cx - 4.2, torsoY + 11.2);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.15 }
  );
  ctx.restore();

  // 3. Legs in deep lunging combat stance
  ctx.save();
  // Back planted leg (pushing off)
  const bFootX = cx - 12 - Math.max(0, lungeX * 0.45);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5, torsoY + 3);
      ctx.lineTo(bFootX + 2, footY - 8);
      ctx.lineTo(bFootX + 6.5, footY - 8);
      ctx.lineTo(cx - 1, torsoY + 3);
      ctx.closePath();
    },
    { fill: '#0d1424', stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(bFootX + 1.8, footY - 8.5);
      ctx.lineTo(bFootX - 1.5, footY - 0.5);
      ctx.lineTo(bFootX + 6.2, footY - 0.5);
      ctx.lineTo(bFootX + 6.5, footY - 8.5);
      ctx.closePath();
    },
    { fill: PALETTE.bootDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Front bent lunging leg
  const fKneeX = cx + 7.5 + Math.max(0, lungeX * 0.25);
  const fFootX = cx + 6.5 + Math.max(0, lungeX * 0.35);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 0.5, torsoY + 3);
      ctx.lineTo(fKneeX - 2.2, footY - 9);
      ctx.lineTo(fKneeX + 2.4, footY - 9);
      ctx.lineTo(cx + 5.0, torsoY + 3);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(fKneeX - 2.0, footY - 9.2);
      ctx.lineTo(fFootX - 1.5, footY - 0.2);
      ctx.lineTo(fFootX + 6.5, footY - 0.2);
      ctx.quadraticCurveTo(fFootX + 6.8, footY - 2.2, fFootX + 4.0, footY - 2.8);
      ctx.lineTo(fKneeX + 2.4, footY - 9.2);
      ctx.closePath();
    },
    { fill: PALETTE.bootMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  ctx.fillStyle = PALETTE.silverLight;
  ctx.fillRect(fKneeX - 0.8, footY - 7.4, 2.8, 1.3);
  ctx.fillStyle = PALETTE.cyanTrim;
  ctx.fillRect(fKneeX - 0.2, footY - 4.8, 2.0, 0.9);
  ctx.restore();

  // 4. Upper Body (Torso + Head) rotating dynamically with slash torque
  ctx.save();
  ctx.translate(cx, torsoY + 2);
  ctx.rotate(torsoLean);

  // Back arm counterbalancing
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.5, -10.5);
      ctx.quadraticCurveTo(-11.5, -7.0, -12.5, -1.5);
      ctx.lineTo(-9.5, -0.5);
      ctx.quadraticCurveTo(-8.2, -5.0, -4.0, -8.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.arc(-11.2, -0.6, 2.0, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.05 }
  );

  // Coat body
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.2, -11.5);
      ctx.lineTo(6.4, -11.5);
      ctx.lineTo(5.6, 1.4);
      ctx.lineTo(-5.6, 1.4);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.0, -11.0);
      ctx.lineTo(5.8, -11.0);
      ctx.lineTo(5.0, 0.8);
      ctx.lineTo(0.4, 0.8);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.4, -11.4);
      ctx.lineTo(1.2, -5.0);
      ctx.lineTo(4.4, -11.4);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.15 }
  );
  // Diagonal strap & clasp
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -10.6);
      ctx.lineTo(5.4, -1.2);
      ctx.lineTo(4.6, 0.5);
      ctx.lineTo(-5.8, -8.8);
      ctx.closePath();
    },
    { fill: '#0b1120', stroke: PALETTE.outline, lineWidth: 0.85 }
  );
  drawPath(
    ctx,
    () => {
      ctx.rect(-0.8, -7.2, 3.5, 2.4);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.85 }
  );
  ctx.fillStyle = PALETTE.cyanGlow;
  ctx.fillRect(0.4, -6.5, 1.2, 1.0);

  // High collar
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -11.0);
      ctx.lineTo(-6.4, -15.0);
      ctx.lineTo(-2.5, -13.2);
      ctx.lineTo(3.5, -13.2);
      ctx.lineTo(6.6, -14.8);
      ctx.lineTo(5.6, -11.0);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Head
  ctx.save();
  ctx.translate(1.2, -20.8);
  ctx.rotate(-torsoLean * 0.4);

  // Back hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.2, 2.0);
      ctx.lineTo(-11.8, 4.2);
      ctx.lineTo(-8.4, 6.2);
      ctx.lineTo(-10.8, 9.0);
      ctx.lineTo(-4.8, 7.2);
      ctx.lineTo(5.2, 6.6);
      ctx.lineTo(7.4, 2.4);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Face
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.2, -2.5);
      ctx.lineTo(-4.8, 2.6);
      ctx.quadraticCurveTo(-3.0, 6.0, 1.4, 7.0);
      ctx.quadraticCurveTo(5.2, 5.7, 6.1, 2.0);
      ctx.lineTo(6.0, -2.8);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-4.8, -2.2);
      ctx.lineTo(-4.4, 2.5);
      ctx.quadraticCurveTo(-2.6, 5.5, 1.0, 6.3);
      ctx.quadraticCurveTo(-1.4, 4.4, -1.8, 1.2);
      ctx.lineTo(5.4, 0.2);
      ctx.lineTo(5.4, -2.2);
      ctx.closePath();
    },
    { fill: PALETTE.skinShadow }
  );

  // Fierce combat eyes + battle shout expression
  const drawEye = (ex, ey, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(ex + 0.45, ey, w * 0.65, h * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cyanGlow;
    ctx.beginPath();
    ctx.arc(ex + 0.45, ey + h * 0.3, w * 0.46, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 0.1, ey - h * 0.26, 0.65, 0, Math.PI * 2);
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
  drawEye(-0.6, 1.8, 1.8, 1.5);
  drawEye(4.1, 1.75, 1.4, 1.45);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.8, -0.8);
      ctx.lineTo(1.2, 0.35);
      ctx.moveTo(2.7, 0.3);
      ctx.lineTo(5.5, -0.8);
    },
    { stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Open determined shout mouth during strike
  if (t >= 0.2 && t < 0.72) {
    drawPath(
      ctx,
      () => {
        ctx.ellipse(2.0, 4.7, 1.3, 0.85, 0, 0, Math.PI * 2);
      },
      { fill: '#7f1d1d', stroke: PALETTE.outline, lineWidth: 0.7 }
    );
  }

  // Spiky crown hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.8, 1.8);
      ctx.quadraticCurveTo(-8.8, -1.8, -7.6, -5.0);
      ctx.lineTo(-10.8, -6.2);
      ctx.lineTo(-6.6, -7.6);
      ctx.lineTo(-7.2, -10.8);
      ctx.lineTo(-2.8, -9.2);
      ctx.lineTo(-1.0, -12.2);
      ctx.lineTo(2.0, -9.4);
      ctx.lineTo(5.6, -11.0);
      ctx.lineTo(6.0, -7.6);
      ctx.lineTo(8.8, -6.5);
      ctx.quadraticCurveTo(8.3, -2.2, 6.7, 1.5);
      ctx.lineTo(5.4, -0.8);
      ctx.lineTo(3.9, 1.1);
      ctx.lineTo(2.6, -2.0);
      ctx.lineTo(1.0, 1.7);
      ctx.lineTo(-0.4, -2.0);
      ctx.lineTo(-2.4, 1.4);
      ctx.lineTo(-3.6, -1.4);
      ctx.lineTo(-5.4, 3.6);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-5.4, -4.8);
      ctx.quadraticCurveTo(-1.2, -7.6, 4.4, -5.0);
      ctx.lineTo(3.2, -3.7);
      ctx.quadraticCurveTo(-1.0, -5.7, -4.4, -3.7);
      ctx.closePath();
    },
    { fill: PALETTE.hairHighlight }
  );
  ctx.restore(); // end head
  ctx.restore(); // end torso

  // 5. Anime Wide Diagonal Slash Arc (Cyan-Silver Crescent behind & over blade)
  if (slashAlpha > 0.02) {
    ctx.save();
    ctx.translate(cx + 4, torsoY - 4);

    const startA = -2.25;
    const endA = helpers.lerp(-1.2, 1.05, slashProgress);

    // Outer radiant cyan energy sweep
    ctx.save();
    ctx.globalAlpha = slashAlpha * 0.72;
    const arcGrad = ctx.createRadialGradient(0, 0, 16, 0, 0, 44);
    arcGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
    arcGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.75)');
    arcGrad.addColorStop(0.85, 'rgba(224, 242, 254, 0.98)');
    arcGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = arcGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 42, startA, endA, false);
    ctx.arc(-6, 3, 25, endA, startA, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crisp white-silver anime cutting edge crescent
    ctx.save();
    ctx.globalAlpha = slashAlpha * 0.96;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 40, startA + 0.25, endA, false);
    ctx.arc(-4.5, 2.2, 33.5, endA, startA + 0.25, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // High-contrast cel cyan trailing rim line
    ctx.save();
    ctx.globalAlpha = slashAlpha * 0.9;
    ctx.strokeStyle = PALETTE.cyanGlow;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, 0, 41.2, startA + 0.1, endA);
    ctx.stroke();

    // Flying anime diamond sparks along slash arc
    for (let i = 0; i < 5; i++) {
      const spA = helpers.lerp(startA + 0.4, endA, i / 4);
      const r = 34 + (i % 2) * 8;
      const sx = Math.cos(spA) * r;
      const sy = Math.sin(spA) * r;
      const sz = (1.6 + (i % 3) * 0.6) * slashAlpha;
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : PALETTE.cyanTrim;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sz * 1.4);
      ctx.lineTo(sx + sz, sy);
      ctx.lineTo(sx, sy + sz * 1.4);
      ctx.lineTo(sx - sz, sy);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
  }

  // 6. Front Sword Arm & Longsword
  ctx.save();
  const shoulderX = cx + 4.2;
  const shoulderY = torsoY - 9.0;
  const handX = cx + handOffX;
  const handY = torsoY + handOffY;

  // Front sleeve
  drawPath(
    ctx,
    () => {
      ctx.moveTo(shoulderX - 1.5, shoulderY - 1.2);
      ctx.quadraticCurveTo((shoulderX + handX) * 0.5 + 1.5, (shoulderY + handY) * 0.5 - 2.0, handX + 1.2, handY - 1.4);
      ctx.lineTo(handX - 1.6, handY + 1.4);
      ctx.quadraticCurveTo((shoulderX + handX) * 0.5 - 1.0, (shoulderY + handY) * 0.5 + 1.5, shoulderX - 1.8, shoulderY + 2.0);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Longsword
  ctx.save();
  ctx.translate(handX, handY);
  ctx.rotate(swordAngle);

  // Pommel & grip
  drawPath(
    ctx,
    () => {
      ctx.rect(-7.2, -1.25, 7.6, 2.5);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  drawPath(
    ctx,
    () => {
      ctx.arc(-7.6, 0, 1.8, 0, Math.PI * 2);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.0 }
  );

  // Blade (slightly elongated during high-speed swing for anime smear impact)
  const smearScale = t >= 0.24 && t < 0.55 ? 1.16 : 1.0;
  const bladeTip = 26.5 * smearScale;
  const defineBlade = () => {
    ctx.moveTo(2.4, -2.35);
    ctx.lineTo(bladeTip - 4.8, -1.8);
    ctx.lineTo(bladeTip, 0);
    ctx.lineTo(bladeTip - 4.8, 1.8);
    ctx.lineTo(2.4, 2.35);
    ctx.closePath();
  };
  drawPath(ctx, defineBlade, { fill: PALETTE.bladeBase, stroke: PALETTE.outline, lineWidth: 1.2 });

  ctx.save();
  ctx.beginPath();
  defineBlade();
  ctx.clip();
  ctx.fillStyle = PALETTE.bladeShadow;
  ctx.fillRect(2, 0, bladeTip, 3);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(2, -2.6, bladeTip, 1.2);
  ctx.fillStyle = '#475569';
  ctx.fillRect(3.4, -0.35, 16, 0.7);
  ctx.restore();
  drawPath(ctx, defineBlade, { stroke: PALETTE.outline, lineWidth: 1.15 });

  // Crossguard + glowing cyan gem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.2, -5.2);
      ctx.lineTo(3.4, -3.2);
      ctx.lineTo(3.8, 0);
      ctx.lineTo(3.4, 3.2);
      ctx.lineTo(0.2, 5.2);
      ctx.lineTo(1.2, 1.8);
      ctx.lineTo(0.4, 0);
      ctx.lineTo(1.2, -1.8);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(2.1, -1.5);
      ctx.lineTo(3.4, 0);
      ctx.lineTo(2.1, 1.5);
      ctx.lineTo(0.9, 0);
      ctx.closePath();
    },
    { fill: PALETTE.cyanGlow, stroke: PALETTE.outline, lineWidth: 0.7 }
  );

  // Wind-up anticipation flash star at crossguard
  if (t < 0.26) {
    const f = Math.sin((t / 0.26) * Math.PI);
    ctx.strokeStyle = `rgba(224, 242, 254, ${(f * 0.95).toFixed(3)})`;
    ctx.lineWidth = 1.3;
    const fl = 6.5 * f;
    ctx.beginPath();
    ctx.moveTo(2.2 - fl, 0);
    ctx.lineTo(2.2 + fl, 0);
    ctx.moveTo(2.2, -fl);
    ctx.lineTo(2.2, fl);
    ctx.stroke();
  }
  ctx.restore(); // end sword

  // Gloved hand
  drawPath(
    ctx,
    () => {
      ctx.ellipse(handX, handY, 2.2, 2.0, 0.3, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  ctx.restore();

  ctx.restore();
}
