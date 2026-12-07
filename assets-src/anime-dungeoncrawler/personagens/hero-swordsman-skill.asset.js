export const meta = {
  id: 'hero-swordsman-skill',
  name: 'Hero Swordsman (Sword Skill)',
  category: 'personagens',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 18,
  frames: 8,
  tags: ['anime', 'hero', 'swordsman', 'skill', 'sword-skill', 'aincrad', 'vfx'],
  description:
    'Ativação dramática de Sword Skill (96x96) com aura ciano/dourada envolvendo o corpo, estocada/corte explosivo e rastros geométricos luminosos.',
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
  goldBright: '#fef08a',
  goldMid: '#facc15',
  goldDeep: '#f59e0b',
  silverLight: '#cbd5e1',
  bladeBase: '#e2e8f0',
  bladeEdge: '#ffffff',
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

function drawDiamond(ctx, x, y, rx, ry, fill, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y - ry);
  ctx.lineTo(x + rx, y);
  ctx.lineTo(x, y + ry);
  ctx.lineTo(x - rx, y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;

  // 8-frame Aincrad Sword Skill choreography:
  // [0.00..0.34]: System Lock-On & Aura Charge (cyan/gold rising rings, sword coiled low-back)
  // [0.34..0.72]: Explosive Lunging Thrust/Slash with blazing geometric lance & shockwave rings
  // [0.72..1.00]: Heroic Follow-Through with lingering crystalline shards
  let lungeX = 0;
  let crouchY = 0;
  let torsoLean = 0;
  let swordAngle = -2.4;
  let handOffX = -8;
  let handOffY = -6;
  let chargeIntensity = 0;
  let burstIntensity = 0;

  if (t < 0.34) {
    const u = helpers.easeInOut(t / 0.34);
    lungeX = helpers.lerp(-2, -9.5, u);
    crouchY = helpers.lerp(0, 3.2, u);
    torsoLean = helpers.lerp(0.05, -0.22, u);
    swordAngle = helpers.lerp(0.45, -0.18, u);
    handOffX = helpers.lerp(4, -10.5, u);
    handOffY = helpers.lerp(-2, 0.5, u);
    chargeIntensity = Math.sin(u * Math.PI * 0.85);
    burstIntensity = 0;
  } else if (t < 0.72) {
    const u = (t - 0.34) / 0.38;
    const snap = 1 - Math.pow(1 - u, 3);
    lungeX = helpers.lerp(-9.5, 11.5, snap);
    crouchY = helpers.lerp(3.2, 4.4, snap);
    torsoLean = helpers.lerp(-0.22, 0.44, snap);
    swordAngle = helpers.lerp(-0.18, 0.04, snap);
    handOffX = helpers.lerp(-10.5, 13.5, snap);
    handOffY = helpers.lerp(0.5, -4.2, snap);
    chargeIntensity = (1 - u) * 0.7;
    burstIntensity = Math.sin(Math.min(1, u * 1.1) * Math.PI);
  } else {
    const u = helpers.easeInOut((t - 0.72) / 0.28);
    lungeX = helpers.lerp(11.5, 7.5, u);
    crouchY = helpers.lerp(4.4, 2.4, u);
    torsoLean = helpers.lerp(0.44, 0.26, u);
    swordAngle = helpers.lerp(0.04, 0.22, u);
    handOffX = helpers.lerp(13.5, 10.5, u);
    handOffY = helpers.lerp(-4.2, -2.5, u);
    chargeIntensity = 0;
    burstIntensity = (1 - u) * 0.55;
  }

  const cx = 42 + lungeX;
  const footY = 74;
  const torsoY = 54 + crouchY;
  const capeWhip = lungeX * 1.1 + burstIntensity * 9;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Back Aincrad Sword Skill Aura (Cyan + Gold rising geometric flames behind hero)
  const auraPower = Math.max(chargeIntensity, burstIntensity * 0.85);
  if (auraPower > 0.02) {
    ctx.save();
    const auraGrad = ctx.createRadialGradient(cx, torsoY - 4, 4, cx, torsoY - 4, 34);
    auraGrad.addColorStop(0, `rgba(254, 240, 138, ${(0.36 * auraPower).toFixed(3)})`);
    auraGrad.addColorStop(0.5, `rgba(56, 189, 248, ${(0.42 * auraPower).toFixed(3)})`);
    auraGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.ellipse(cx, torsoY - 4, 30, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ground hexagonal runic activation ring
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.75 * auraPower).toFixed(3)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    const rx = 24 + auraPower * 6;
    const ry = 6.5 + auraPower * 1.8;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + t * 2.4;
      const px = cx + Math.cos(a) * rx;
      const py = footY + Math.sin(a) * ry;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Rising golden-cyan energy ribbons
    for (let i = 0; i < 4; i++) {
      const rxOff = (i - 1.5) * 9.5;
      const rise = ((t * 2 + i * 0.25) % 1) * 32;
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(250, 204, 21, ${(0.75 * auraPower).toFixed(3)})`
          : `rgba(34, 211, 238, ${(0.82 * auraPower).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + rxOff, footY - rise);
      ctx.lineTo(cx + rxOff + (i % 2 === 0 ? -2 : 2), footY - rise - 10);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2. Ground shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(cx, footY + 0.5, 2, cx, footY + 0.5, 20);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.52)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.24)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(cx, footY + 0.5, 19, 4.0, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. Dramatically Billowing Coat Tail
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 6, torsoY - 4);
      ctx.bezierCurveTo(cx - 18 - capeWhip * 0.5, torsoY + 2, cx - 26 - capeWhip, torsoY + 9, cx - 32 - capeWhip * 0.8, torsoY + 12);
      ctx.quadraticCurveTo(cx - 16 - capeWhip * 0.3, torsoY + 18, cx - 3, torsoY + 13);
      ctx.lineTo(cx + 1, torsoY + 1);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5, torsoY - 6);
      ctx.bezierCurveTo(cx - 16 - capeWhip * 0.4, torsoY, cx - 24 - capeWhip * 0.9, torsoY + 6, cx - 30 - capeWhip * 0.7, torsoY + 9);
      ctx.quadraticCurveTo(cx - 14 - capeWhip * 0.3, torsoY + 15, cx - 3.5, torsoY + 11.2);
      ctx.quadraticCurveTo(cx, torsoY + 5, cx + 1, torsoY - 3);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 28.5 - capeWhip * 0.7, torsoY + 8.8);
      ctx.quadraticCurveTo(cx - 14 - capeWhip * 0.3, torsoY + 14.2, cx - 4.2, torsoY + 10.6);
    },
    { stroke: PALETTE.cyanGlow, lineWidth: 1.25 }
  );
  ctx.restore();

  // 4. Deep Lunging Legs
  ctx.save();
  const bFootX = cx - 13.5 - Math.max(0, lungeX * 0.35);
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

  const fKneeX = cx + 8.5 + Math.max(0, lungeX * 0.2);
  const fFootX = cx + 7.2 + Math.max(0, lungeX * 0.25);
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
  ctx.fillStyle = PALETTE.goldMid;
  ctx.fillRect(fKneeX - 0.5, footY - 6.8, 2.4, 1.1);
  ctx.restore();

  // 5. Torso & Head with fierce Sword Skill activation glow
  ctx.save();
  ctx.translate(cx, torsoY + 2);
  ctx.rotate(torsoLean);

  // Coat torso
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.0, -11.5);
      ctx.lineTo(6.4, -11.5);
      ctx.lineTo(5.6, 1.4);
      ctx.lineTo(-5.4, 1.4);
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
    { stroke: PALETTE.cyanGlow, lineWidth: 1.2 }
  );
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
  ctx.translate(1.2, -20.5);
  ctx.rotate(-torsoLean * 0.55);

  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.2, 1.8);
      ctx.lineTo(-12.6, 3.6);
      ctx.lineTo(-8.8, 5.8);
      ctx.lineTo(-11.8, 8.6);
      ctx.lineTo(-4.8, 7.0);
      ctx.lineTo(5.0, 6.4);
      ctx.lineTo(7.0, 2.2);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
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
  // Luminous Sword Skill eyes (bright cyan-gold iris glow)
  const drawSkillEye = (ex, ey, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cyanGlow;
    ctx.beginPath();
    ctx.ellipse(ex + 0.4, ey, w * 0.65, h * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.goldBright;
    ctx.beginPath();
    ctx.arc(ex + 0.4, ey + 0.2, w * 0.32, 0, Math.PI * 2);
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
  drawSkillEye(-0.5, 1.8, 1.85, 1.5);
  drawSkillEye(4.2, 1.75, 1.45, 1.45);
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

  // Spiky crown hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-6.8, 1.8);
      ctx.quadraticCurveTo(-8.8, -1.8, -7.6, -5.0);
      ctx.lineTo(-11.2, -6.2);
      ctx.lineTo(-6.6, -7.6);
      ctx.lineTo(-7.8, -10.8);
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

  // 6. Sword Arm, Charged Blade & Explosive Sword Skill Energy Lance/Trails
  const shoulderX = cx + 4.0;
  const shoulderY = torsoY - 8.5;
  const handX = cx + handOffX;
  const handY = torsoY + handOffY;

  drawPath(
    ctx,
    () => {
      ctx.moveTo(shoulderX - 1.4, shoulderY - 1.2);
      ctx.lineTo(handX + 1.0, handY - 1.4);
      ctx.lineTo(handX - 1.4, handY + 1.4);
      ctx.lineTo(shoulderX - 2.0, shoulderY + 2.0);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  ctx.save();
  ctx.translate(handX, handY);
  ctx.rotate(swordAngle);

  // Charged energy halo wrapping blade
  const bladeGlow = Math.max(chargeIntensity, burstIntensity);
  if (bladeGlow > 0.05) {
    ctx.save();
    ctx.globalAlpha = bladeGlow * 0.85;
    const lanceLen = 28 + burstIntensity * 22;
    const lanceGrad = ctx.createLinearGradient(0, 0, lanceLen, 0);
    lanceGrad.addColorStop(0, 'rgba(250, 204, 21, 0.85)');
    lanceGrad.addColorStop(0.45, 'rgba(34, 211, 238, 0.95)');
    lanceGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = lanceGrad;
    ctx.beginPath();
    ctx.moveTo(2, -4.5 - burstIntensity * 4.5);
    ctx.lineTo(lanceLen, 0);
    ctx.lineTo(2, 4.5 + burstIntensity * 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Grip & Pommel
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

  // Blade
  const defineBlade = () => {
    ctx.moveTo(2.4, -2.35);
    ctx.lineTo(21.5, -1.8);
    ctx.lineTo(26.5, 0);
    ctx.lineTo(21.5, 1.8);
    ctx.lineTo(2.4, 2.35);
    ctx.closePath();
  };
  drawPath(ctx, defineBlade, { fill: PALETTE.bladeBase, stroke: PALETTE.outline, lineWidth: 1.2 });
  ctx.save();
  ctx.beginPath();
  defineBlade();
  ctx.clip();
  ctx.fillStyle = burstIntensity > 0.2 ? PALETTE.cyanBright : PALETTE.bladeEdge;
  ctx.fillRect(2, -2.5, 25, 2.5);
  ctx.fillStyle = chargeIntensity > 0.2 ? PALETTE.goldMid : PALETTE.bladeShadow;
  ctx.fillRect(2, 0, 25, 2.5);
  ctx.restore();
  drawPath(ctx, defineBlade, { stroke: PALETTE.outline, lineWidth: 1.1 });

  // Crossguard + blazing gem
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
    { fill: PALETTE.goldBright, stroke: PALETTE.outline, lineWidth: 0.7 }
  );

  // Explosive geometric shockwave rings & speedlines during thrust burst
  if (burstIntensity > 0.05) {
    ctx.save();
    // Vertical elliptical sonic shockwave ring around blade
    ctx.strokeStyle = `rgba(254, 240, 138, ${(burstIntensity * 0.92).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(14, 0, 4.5, 14.5 * burstIntensity + 4, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(34, 211, 238, ${(burstIntensity * 0.85).toFixed(3)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(24, 0, 3.5, 10.5 * burstIntensity + 2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Bright white-cyan core thrust beam
    ctx.globalAlpha = burstIntensity * 0.9;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(4, -2.2);
    ctx.lineTo(44, 0);
    ctx.lineTo(4, 2.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore(); // end sword

  // Gloved hand
  drawPath(
    ctx,
    () => {
      ctx.ellipse(handX, handY, 2.2, 2.0, 0.2, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // 7. Foreground Geometric Luminous Shards (SAO Aincrad signature diamond trails)
  const shardCount = 6;
  for (let i = 0; i < shardCount; i++) {
    const p = (t + i / shardCount) % 1;
    const sx = cx - 18 + p * 56;
    const sy = torsoY - 14 + Math.sin(i * 2.1 + t * Math.PI * 2) * 14;
    const alpha = Math.sin(p * Math.PI) * (0.45 + auraPower * 0.55);
    if (alpha > 0.05) {
      const col = i % 2 === 0 ? PALETTE.cyanBright : PALETTE.goldMid;
      drawDiamond(ctx, sx, sy, 2.2 + (i % 2) * 1.1, 1.3 + (i % 3) * 0.6, col, alpha);
    }
  }

  ctx.restore();
}
