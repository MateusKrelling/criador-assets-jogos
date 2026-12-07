export const meta = {
  id: 'npc-blacksmith',
  name: 'Garrick — Ferreiro de Ferroluz',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 8,
  frames: 6,
  tags: ['anime', 'npc', 'blacksmith', 'valbanna', 'forge', 'garrick'],
  description:
    'Garrick, o Ferreiro de Ferroluz em estilo anime cel-shaded: avental de couro pesado, braços musculosos, cabelo ruivo-escuro espetado e martelo batendo suavemente com faísca âmbar na bigorna.',
};

const PALETTE = {
  outline: '#0f172a',
  skinBase: '#f3c6a5',
  skinShadow: '#cf9570',
  skinHighlight: '#ffe1c9',
  hairDark: '#4a1510',
  hairMid: '#7c2418',
  hairHighlight: '#b4432a',
  tunicDark: '#1e293b',
  tunicMid: '#334155',
  tunicLight: '#475569',
  apronDark: '#2c1810',
  apronMid: '#4a2819',
  apronLight: '#6e3d26',
  strapGold: '#b45309',
  ironDark: '#1e293b',
  ironMid: '#475569',
  ironLight: '#94a3b8',
  ironEdge: '#e2e8f0',
  woodDark: '#3b2010',
  woodMid: '#6b3a1e',
  sparkCore: '#fef3c7',
  sparkMid: '#f59e0b',
  sparkGlow: '#ea580c',
  eyeIris: '#d97706',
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

  // Smooth periodic hammer strike curve (peaks at t ~ 0.55)
  const strikeWave = Math.sin(phase - 0.8);
  const hammerAngle = -0.58 + strikeWave * 0.42;
  // Spark bursts right as hammer reaches bottom of stroke (strikeWave near +1)
  const impactIntensity = Math.pow(Math.max(0, strikeWave), 3);
  const breathe = sinP * 0.9;
  const torsoY = breathe;
  const headY = breathe * 0.85;
  const forgeGlow = 0.45 + 0.25 * cosP + impactIntensity * 0.45;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow + warm forge floor reflection
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(32, 58.5, 2, 32, 58.5, 21);
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.58)');
  shadowGrad.addColorStop(0.7, 'rgba(15, 23, 42, 0.24)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(32, 58.5, 20, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm ambient forge glow near anvil
  const glowGrad = ctx.createRadialGradient(47, 45, 1, 47, 45, 16);
  glowGrad.addColorStop(0, `rgba(245, 158, 11, ${0.28 * forgeGlow})`);
  glowGrad.addColorStop(0.6, `rgba(234, 88, 12, ${0.12 * forgeGlow})`);
  glowGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(47, 45, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Heavy Boots & Legs
  // Left leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 44 + torsoY * 0.3);
      ctx.lineTo(17.5, 55.5);
      ctx.lineTo(24.5, 56.5);
      ctx.lineTo(26, 44 + torsoY * 0.3);
      ctx.closePath();
    },
    { fill: PALETTE.tunicDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Left boot cuff
  drawPath(
    ctx,
    () => {
      ctx.moveTo(17, 52.5);
      ctx.lineTo(25, 52.5);
      ctx.lineTo(25.2, 57.2);
      ctx.lineTo(16.2, 57.2);
      ctx.closePath();
    },
    { fill: PALETTE.apronDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Right leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29, 44 + torsoY * 0.3);
      ctx.lineTo(30, 56);
      ctx.lineTo(37, 56);
      ctx.lineTo(35.5, 44 + torsoY * 0.3);
      ctx.closePath();
    },
    { fill: PALETTE.tunicDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Right boot cuff
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29.5, 52.5);
      ctx.lineTo(37.5, 52.5);
      ctx.lineTo(38.2, 57.2);
      ctx.lineTo(29.2, 57.2);
      ctx.closePath();
    },
    { fill: PALETTE.apronDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // 3. Back Arm (left muscular arm holding tongs/bracing)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(18.5, 25 + torsoY);
      ctx.quadraticCurveTo(11.5, 29 + torsoY, 12.5, 36 + torsoY);
      ctx.quadraticCurveTo(13.5, 40.5 + torsoY, 19, 39.5 + torsoY);
      ctx.lineTo(21, 35 + torsoY);
      ctx.lineTo(21.5, 27 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Arm muscle cel-shadow
  drawPath(
    ctx,
    () => {
      ctx.moveTo(13.5, 34 + torsoY);
      ctx.quadraticCurveTo(15, 39 + torsoY, 19, 38.5 + torsoY);
      ctx.lineTo(19.5, 35.5 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.skinShadow }
  );
  // Leather bracer on left wrist
  drawPath(
    ctx,
    () => {
      ctx.rect(14.2, 36.2 + torsoY, 5.2, 3.6);
    },
    { fill: PALETTE.apronMid, stroke: PALETTE.outline, lineWidth: 1 }
  );

  // 4. Broad Torso & Heavy Leather Blacksmith Apron
  // Under-tunic shoulders
  drawPath(
    ctx,
    () => {
      ctx.moveTo(17.5, 24.5 + torsoY);
      ctx.quadraticCurveTo(27.5, 22 + torsoY, 37.5, 25 + torsoY);
      ctx.lineTo(36, 42 + torsoY);
      ctx.lineTo(18.5, 42 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.tunicMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Heavy Leather Apron main panel
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20, 26 + torsoY);
      ctx.lineTo(34.5, 26 + torsoY);
      ctx.lineTo(36.5, 49.5 + torsoY * 0.5);
      ctx.quadraticCurveTo(27.5, 51.5 + torsoY * 0.5, 18, 49.5 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.apronMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Apron cel-shading (left shadow + warm forge rim right)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20.5, 26.5 + torsoY);
      ctx.lineTo(25.5, 26.5 + torsoY);
      ctx.lineTo(24.5, 49.5 + torsoY * 0.5);
      ctx.lineTo(18.8, 49 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.apronDark }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(32, 27 + torsoY);
      ctx.lineTo(34.2, 27 + torsoY);
      ctx.lineTo(35.8, 48.5 + torsoY * 0.5);
      ctx.lineTo(33.2, 48.8 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.apronLight }
  );
  // Apron neck & waist straps + iron rivets
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 36.5 + torsoY);
      ctx.lineTo(35.5, 36.5 + torsoY);
      ctx.lineTo(35.8, 39.2 + torsoY);
      ctx.lineTo(18.8, 39.2 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.apronDark, stroke: PALETTE.outline, lineWidth: 1 }
  );
  // Belt buckle
  drawPath(
    ctx,
    () => {
      ctx.rect(25.5, 36.2 + torsoY, 4, 3.2);
    },
    { fill: PALETTE.strapGold, stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  // Rivets on chest bib
  ctx.fillStyle = PALETTE.ironLight;
  ctx.beginPath();
  ctx.arc(22.2, 28.2 + torsoY, 0.9, 0, Math.PI * 2);
  ctx.arc(32.5, 28.2 + torsoY, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // 5. Small Forge Anvil on right side
  ctx.save();
  // Wooden stump base
  drawPath(
    ctx,
    () => {
      ctx.moveTo(43.5, 49.5);
      ctx.lineTo(54.5, 49.5);
      ctx.lineTo(55.5, 57.5);
      ctx.lineTo(42.5, 57.5);
      ctx.closePath();
    },
    { fill: PALETTE.woodDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(48.5, 50);
      ctx.lineTo(53.5, 50);
      ctx.lineTo(54.2, 57);
      ctx.lineTo(48.5, 57);
      ctx.closePath();
    },
    { fill: PALETTE.woodMid }
  );
  // Iron anvil horn & face
  drawPath(
    ctx,
    () => {
      ctx.moveTo(41, 44.5);
      ctx.lineTo(56.5, 44.5);
      ctx.lineTo(59.5, 46);
      ctx.lineTo(54.5, 47.8);
      ctx.lineTo(53.5, 50.2);
      ctx.lineTo(44.2, 50.2);
      ctx.lineTo(43.8, 47.5);
      ctx.lineTo(41, 46.2);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Anvil metallic top edge highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(42, 45.2);
      ctx.lineTo(56, 45.2);
    },
    { stroke: PALETTE.ironEdge, lineWidth: 1.1 }
  );
  // Glowing hot iron billet resting on anvil
  drawPath(
    ctx,
    () => {
      ctx.rect(45.5, 43.2, 6.5, 1.8);
    },
    { fill: impactIntensity > 0.3 ? PALETTE.sparkCore : PALETTE.sparkGlow, stroke: PALETTE.outline, lineWidth: 0.7 }
  );
  ctx.restore();

  // 6. Head & Expressive Anime Face (Garrick)
  // Neck
  drawPath(
    ctx,
    () => {
      ctx.rect(24.5, 20.5 + headY, 6, 5);
    },
    { fill: PALETTE.skinShadow, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Back hair tufts
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 13 + headY);
      ctx.lineTo(15.5, 18.5 + headY);
      ctx.lineTo(18.5, 22 + headY);
      ctx.lineTo(35.5, 22 + headY);
      ctx.lineTo(38.5, 17 + headY);
      ctx.lineTo(35.5, 12 + headY);
      ctx.closePath();
    },
    { fill: PALETTE.hairDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Face jaw
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20.5, 13.5 + headY);
      ctx.lineTo(34.5, 13.5 + headY);
      ctx.lineTo(34, 20.5 + headY);
      ctx.quadraticCurveTo(28, 24.5 + headY, 21.5, 21 + headY);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Cheek & jaw shadow + short rugged beard/stubble
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.8, 20.2 + headY);
      ctx.quadraticCurveTo(28, 24.2 + headY, 33.8, 20.2 + headY);
      ctx.lineTo(33.2, 21.8 + headY);
      ctx.quadraticCurveTo(28, 25 + headY, 22.5, 21.8 + headY);
      ctx.closePath();
    },
    { fill: PALETTE.hairDark }
  );
  // Anime eyes (focused toward anvil)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(24.5, 16.5 + headY, 3.2, 2.2);
  ctx.fillRect(30.2, 16.5 + headY, 3.0, 2.2);
  ctx.fillStyle = PALETTE.eyeIris;
  ctx.fillRect(25.8, 16.7 + headY, 1.7, 1.9);
  ctx.fillRect(31.2, 16.7 + headY, 1.6, 1.9);
  ctx.fillStyle = PALETTE.outline;
  ctx.fillRect(26.3, 17.1 + headY, 0.9, 1.1);
  ctx.fillRect(31.6, 17.1 + headY, 0.9, 1.1);
  // Determined eyebrows
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24, 15.6 + headY);
      ctx.lineTo(28, 16.2 + headY);
      ctx.moveTo(30, 16.2 + headY);
      ctx.lineTo(33.8, 15.4 + headY);
    },
    { stroke: PALETTE.hairDark, lineWidth: 1.2 }
  );
  // Confident smirk
  drawPath(
    ctx,
    () => {
      ctx.moveTo(26.5, 20.7 + headY);
      ctx.quadraticCurveTo(28.8, 21.4 + headY, 30.5, 20.5 + headY);
    },
    { stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  // Spiky dark auburn anime hair crown & bangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19.5, 15.5 + headY);
      ctx.lineTo(17.5, 10.5 + headY);
      ctx.lineTo(21.5, 10 + headY);
      ctx.lineTo(22.5, 6.2 + headY);
      ctx.lineTo(26.8, 8.8 + headY);
      ctx.lineTo(29.5, 5.8 + headY);
      ctx.lineTo(32.8, 9.2 + headY);
      ctx.lineTo(36.8, 8.5 + headY);
      ctx.lineTo(35.5, 13.5 + headY);
      ctx.lineTo(37.5, 15.5 + headY);
      ctx.lineTo(33.5, 15 + headY);
      ctx.lineTo(30.5, 13 + headY);
      ctx.lineTo(28.5, 15.2 + headY);
      ctx.lineTo(25.2, 13.2 + headY);
      ctx.lineTo(22.5, 15.4 + headY);
      ctx.closePath();
    },
    { fill: PALETTE.hairMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Hair cel-highlight streaks
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 8.5 + headY);
      ctx.lineTo(26.5, 11 + headY);
      ctx.lineTo(29.2, 8.2 + headY);
      ctx.lineTo(32, 11 + headY);
    },
    { stroke: PALETTE.hairHighlight, lineWidth: 1.3 }
  );

  // 7. Right Muscular Arm + Swinging Blacksmith Hammer
  ctx.save();
  ctx.translate(35.5, 27 + torsoY);
  ctx.rotate(hammerAngle);

  // Muscular upper arm & forearm
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2, -2);
      ctx.quadraticCurveTo(5, -3.5, 10.5, 1);
      ctx.quadraticCurveTo(13, 4.5, 10, 6.5);
      ctx.quadraticCurveTo(4, 5.5, -2.5, 3);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Highlight on deltoid/bicep
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0, -1);
      ctx.quadraticCurveTo(4.5, -2, 8, 0.5);
    },
    { stroke: PALETTE.skinHighlight, lineWidth: 1.2 }
  );
  // Wrist bracer
  drawPath(
    ctx,
    () => {
      ctx.rect(6.5, 0.8, 3.8, 4.8);
    },
    { fill: PALETTE.apronMid, stroke: PALETTE.outline, lineWidth: 1 }
  );

  // Hammer handle
  drawPath(
    ctx,
    () => {
      ctx.rect(9.5, -1.5, 2.6, 15.5);
    },
    { fill: PALETTE.woodMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Heavy iron hammer head
  drawPath(
    ctx,
    () => {
      ctx.moveTo(6.2, 11.5);
      ctx.lineTo(15.5, 11.5);
      ctx.lineTo(16.2, 16.5);
      ctx.lineTo(6.2, 16.5);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Metallic bevel highlight on hammer
  drawPath(
    ctx,
    () => {
      ctx.moveTo(7.2, 12.4);
      ctx.lineTo(14.6, 12.4);
    },
    { stroke: PALETTE.ironEdge, lineWidth: 1.1 }
  );
  // Gripping hand
  drawPath(
    ctx,
    () => {
      ctx.arc(10.8, 3.4, 2.4, 0, Math.PI * 2);
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1 }
  );
  ctx.restore();

  // 8. Subtle Amber Forge Sparks (deterministic periodic burst)
  if (impactIntensity > 0.05) {
    ctx.save();
    const sparks = [
      { vx: -7.5, vy: -9.5, r: 1.4 },
      { vx: 5.5, vy: -11.0, r: 1.2 },
      { vx: -2.0, vy: -12.5, r: 1.1 },
      { vx: 8.5, vy: -6.5, r: 1.0 },
      { vx: -9.5, vy: -4.5, r: 0.9 },
    ];
    const progress = 1 - impactIntensity;
    for (const sp of sparks) {
      const sx = 48.5 + sp.vx * (0.35 + progress * 0.85);
      const sy = 43.2 + sp.vy * (0.35 + progress * 0.85) + progress * progress * 4.5;
      ctx.globalAlpha = Math.min(1, impactIntensity * 1.4);
      ctx.fillStyle = PALETTE.sparkMid;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.r * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.sparkCore;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.r * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}
