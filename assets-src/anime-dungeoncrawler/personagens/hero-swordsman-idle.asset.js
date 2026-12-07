// AutoAsset Studio — anime-dungeoncrawler (hero-swordsman-idle)
export const meta = {
  id: 'hero-swordsman-idle',
  name: 'Hero Swordsman (Idle)',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 8,
  tags: ['anime', 'hero', 'swordsman', 'idle', 'aincrad', 'protagonist'],
  description:
    'Protagonista espadachim estilo anime (Aincrad) em postura idle animada com sobretudo escuro, detalhes ciano luminosos, capa fluida e lâmina longa.',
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
  skinHighlight: '#fff6ee',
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
  const phase = t * Math.PI * 2;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const sin2P = Math.sin(phase * 2);

  // Subtle combat breathing & cloth dynamics (perfect loop over [0, 1))
  const breathe = sinP * 1.4;
  const torsoY = breathe;
  const headY = breathe * 0.9;
  const capeSwayA = sinP * 2.4;
  const capeSwayB = cosP * 1.9;
  const hairSway = Math.sin(phase - 0.6) * 1.1;
  const swordBob = Math.sin(phase - 0.35) * 0.9;
  const glowPulse = 0.72 + 0.28 * Math.sin(phase + 0.5);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(30, 58.5, 2, 30, 58.5, 16);
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.52)');
  shadowGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.28)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(30, 58.5, 15.5 - breathe * 0.25, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Back flowing coat tail / cape (behind legs, swaying left)
  ctx.save();
  // Inner cyan-tinted lining peeking at bottom edge
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23, 33 + torsoY);
      ctx.quadraticCurveTo(16 + capeSwayA * 0.6, 44, 11 + capeSwayA, 53.5 + capeSwayB * 0.4);
      ctx.quadraticCurveTo(21 + capeSwayB * 0.5, 55.5, 31 + capeSwayA * 0.35, 52.5);
      ctx.lineTo(34, 38 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Outer obsidian coat back panel
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 31 + torsoY);
      ctx.bezierCurveTo(
        18 + capeSwayA * 0.4,
        39,
        14 + capeSwayA * 0.85,
        46,
        10.5 + capeSwayA,
        51.8 + capeSwayB * 0.35
      );
      ctx.quadraticCurveTo(19 + capeSwayB * 0.45, 53.2, 28.5 + capeSwayA * 0.3, 50.8);
      ctx.quadraticCurveTo(32, 44, 33, 34 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Subtle cel-shaded fold highlight on flowing coat
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 34 + torsoY);
      ctx.quadraticCurveTo(17 + capeSwayA * 0.55, 43, 14.5 + capeSwayA * 0.8, 49.5 + capeSwayB * 0.25);
      ctx.quadraticCurveTo(18.5 + capeSwayA * 0.5, 47.5, 22, 41 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );

  // Luminous cyan trim along flowing hem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(11.6 + capeSwayA, 51.3 + capeSwayB * 0.35);
      ctx.quadraticCurveTo(19.5 + capeSwayB * 0.45, 52.6, 27.8 + capeSwayA * 0.3, 50.3);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );
  ctx.restore();

  // 3. Back arm (left arm in balanced combat guard)
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 29 + torsoY);
      ctx.quadraticCurveTo(19.5, 33 + torsoY, 18.2, 38.2 + torsoY * 0.85);
      ctx.lineTo(21.2, 39.2 + torsoY * 0.85);
      ctx.quadraticCurveTo(22.8, 35 + torsoY, 25.2, 31.5 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Left gloved hand
  drawPath(
    ctx,
    () => {
      ctx.arc(19.3, 39.6 + torsoY * 0.85, 2.0, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  ctx.restore();

  // 4. Legs & Combat Boots
  ctx.save();
  // Back leg (left)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(25.2, 41 + torsoY * 0.4);
      ctx.lineTo(23.2, 49.5);
      ctx.lineTo(27.2, 49.5);
      ctx.lineTo(28.8, 41 + torsoY * 0.4);
      ctx.closePath();
    },
    { fill: '#0d1424', stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Back boot
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.0, 49.0);
      ctx.lineTo(21.8, 56.5);
      ctx.lineTo(20.6, 58.2);
      ctx.lineTo(27.6, 58.2);
      ctx.lineTo(27.2, 49.0);
      ctx.closePath();
    },
    { fill: PALETTE.bootDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Back boot cuff highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.2, 50.2);
      ctx.lineTo(26.8, 50.2);
    },
    { stroke: PALETTE.silverDark, lineWidth: 1.1 }
  );

  // Front leg (right, planted forward)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(30.8, 41 + torsoY * 0.4);
      ctx.lineTo(32.5, 49.5);
      ctx.lineTo(36.8, 49.5);
      ctx.lineTo(35.0, 41 + torsoY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Front boot
  drawPath(
    ctx,
    () => {
      ctx.moveTo(32.4, 49.0);
      ctx.lineTo(33.2, 57.8);
      ctx.lineTo(40.2, 57.8);
      ctx.quadraticCurveTo(40.4, 56.2, 38.2, 55.6);
      ctx.lineTo(37.0, 49.0);
      ctx.closePath();
    },
    { fill: PALETTE.bootMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Front boot shin armor / highlight & silver buckle
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34.5, 49.8);
      ctx.lineTo(35.3, 56.5);
      ctx.lineTo(37.2, 56.5);
      ctx.lineTo(36.5, 49.8);
      ctx.closePath();
    },
    { fill: PALETTE.coatHighlight }
  );
  ctx.fillStyle = PALETTE.silverLight;
  ctx.fillRect(33.6, 51.0, 2.6, 1.3);
  ctx.fillStyle = PALETTE.cyanTrim;
  ctx.fillRect(34.2, 53.6, 1.8, 0.9);
  ctx.restore();

  // 5. Torso & Aincrad Longcoat
  ctx.save();
  // Front coat skirt flaps (split in center, swaying gently)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.5, 39.5 + torsoY * 0.6);
      ctx.quadraticCurveTo(21.5 + capeSwayA * 0.3, 46, 20.2 + capeSwayA * 0.55, 51.5 + capeSwayB * 0.2);
      ctx.lineTo(27.2 + capeSwayA * 0.25, 50.5);
      ctx.lineTo(29.2, 40.5 + torsoY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Cyan hem on front left flap
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.0 + capeSwayA * 0.5, 50.6 + capeSwayB * 0.2);
      ctx.lineTo(26.6 + capeSwayA * 0.25, 49.8);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.0 }
  );

  // Right coat skirt flap
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31.5, 40.2 + torsoY * 0.6);
      ctx.lineTo(33.2 - capeSwayA * 0.2, 50.2);
      ctx.lineTo(38.6 - capeSwayA * 0.35, 49.0 + capeSwayB * 0.15);
      ctx.quadraticCurveTo(37.2, 44.5, 35.8, 39.5 + torsoY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Upper torso coat body
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 28.0 + torsoY);
      ctx.lineTo(36.2, 28.0 + torsoY);
      ctx.lineTo(35.5, 40.2 + torsoY * 0.7);
      ctx.lineTo(24.5, 40.2 + torsoY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.3 }
  );

  // Cel-shaded chest panels (right side lit, left side shadow)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29.8, 28.4 + torsoY);
      ctx.lineTo(35.6, 28.4 + torsoY);
      ctx.lineTo(34.9, 39.6 + torsoY * 0.7);
      ctx.lineTo(30.4, 39.6 + torsoY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );

  // Open V-lapel & luminous cyan inner trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(27.2, 27.6 + torsoY);
      ctx.lineTo(30.4, 34.0 + torsoY * 0.85);
      ctx.lineTo(33.4, 27.6 + torsoY);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.15 }
  );

  // Diagonal chest strap (Aincrad signature bandolier) + silver buckle
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.6, 28.5 + torsoY);
      ctx.lineTo(35.2, 37.8 + torsoY * 0.75);
      ctx.lineTo(34.6, 39.4 + torsoY * 0.72);
      ctx.lineTo(23.9, 30.2 + torsoY);
      ctx.closePath();
    },
    { fill: '#0b1120', stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  // Silver chest clasp + cyan core dot
  drawPath(
    ctx,
    () => {
      ctx.rect(28.3, 31.8 + torsoY * 0.88, 3.6, 2.5);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  ctx.fillStyle = PALETTE.cyanGlow;
  ctx.fillRect(29.5, 32.5 + torsoY * 0.88, 1.3, 1.1);

  // Waist belt & silver buckle
  drawPath(
    ctx,
    () => {
      ctx.rect(24.4, 38.6 + torsoY * 0.7, 11.4, 2.4);
    },
    { fill: '#090d16' }
  );
  drawPath(
    ctx,
    () => {
      ctx.rect(29.0, 38.4 + torsoY * 0.7, 3.2, 2.7);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 0.8 }
  );

  // High anime coat collar (framing neck)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.6, 28.4 + torsoY);
      ctx.lineTo(23.2, 24.4 + torsoY * 0.95);
      ctx.lineTo(27.0, 26.2 + torsoY * 0.95);
      ctx.lineTo(33.2, 26.2 + torsoY * 0.95);
      ctx.lineTo(36.4, 24.4 + torsoY * 0.95);
      ctx.lineTo(35.4, 28.4 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Collar cyan accent lines
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.2, 25.4 + torsoY * 0.95);
      ctx.lineTo(26.8, 26.8 + torsoY * 0.95);
      ctx.moveTo(35.5, 25.4 + torsoY * 0.95);
      ctx.lineTo(33.2, 26.8 + torsoY * 0.95);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 0.95 }
  );

  // Left shoulder pauldron detail (asymmetrical silver/obsidian)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.2, 27.6 + torsoY);
      ctx.quadraticCurveTo(20.6, 28.8 + torsoY, 21.8, 31.4 + torsoY);
      ctx.lineTo(25.8, 30.2 + torsoY);
      ctx.lineTo(25.2, 27.2 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatHighlight, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  ctx.restore();

  // 6. Anime Head, Expressive Eyes & Spiky Hair
  ctx.save();
  const hx = 30.4;
  const hy = 18.2 + headY;

  // Back hair spikes (behind neck & ears)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 6.5, hy + 2.5);
      ctx.lineTo(hx - 10.8 + hairSway * 0.8, hy + 4.8);
      ctx.lineTo(hx - 7.8 + hairSway * 0.5, hy + 6.4);
      ctx.lineTo(hx - 9.8 + hairSway, hy + 9.2);
      ctx.lineTo(hx - 4.8, hy + 7.4);
      ctx.lineTo(hx + 5.5, hy + 7.0);
      ctx.lineTo(hx + 8.6 - hairSway * 0.4, hy + 5.2);
      ctx.lineTo(hx + 6.5, hy + 1.5);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Neck
  drawPath(
    ctx,
    () => {
      ctx.rect(hx - 2.1, hy + 5.8, 4.2, 3.2);
    },
    { fill: PALETTE.skinShadow, stroke: PALETTE.outline, lineWidth: 1.0 }
  );

  // Anime face silhouette (3/4 view facing slightly right, sharp anime chin)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.6, hy - 2.5);
      ctx.lineTo(hx - 5.2, hy + 2.8);
      ctx.quadraticCurveTo(hx - 3.6, hy + 6.2, hx + 0.8, hy + 7.2);
      ctx.quadraticCurveTo(hx + 4.8, hy + 6.0, hx + 5.9, hy + 2.2);
      ctx.lineTo(hx + 5.8, hy - 2.8);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Soft anime cel-shadow on left cheek & under bangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.2, hy - 2.2);
      ctx.lineTo(hx - 4.8, hy + 2.7);
      ctx.quadraticCurveTo(hx - 3.2, hy + 5.8, hx + 0.5, hy + 6.7);
      ctx.quadraticCurveTo(hx - 2.0, hy + 4.8, hx - 2.4, hy + 1.4);
      ctx.lineTo(hx + 5.3, hy + 0.4);
      ctx.lineTo(hx + 5.3, hy - 2.2);
      ctx.closePath();
    },
    { fill: PALETTE.skinShadow }
  );

  // Subtle nose & determined mouth
  ctx.fillStyle = '#b9836a';
  ctx.fillRect(hx + 2.1, hy + 3.0, 0.9, 1.0);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 0.4, hy + 5.0);
      ctx.quadraticCurveTo(hx + 1.8, hy + 5.2, hx + 2.9, hy + 4.7);
    },
    { stroke: '#6b3e2e', lineWidth: 0.9 }
  );

  // Determined anime eyes (3/4 perspective: left eye slightly wider, right eye narrower)
  const drawAnimeEye = (ex, ey, w, h) => {
    // Sclera
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris (deep slate + luminous cyan lower crescent)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(ex + 0.25, ey + 0.1, w * 0.68, h * 0.88, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.cyanTrim;
    ctx.beginPath();
    ctx.arc(ex + 0.25, ey + h * 0.35, w * 0.46, 0, Math.PI);
    ctx.fill();

    // Bright specular catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - w * 0.18, ey - h * 0.28, 0.72, 0, Math.PI * 2);
    ctx.fill();

    // Sharp upper lash line
    drawPath(
      ctx,
      () => {
        ctx.moveTo(ex - w - 0.5, ey - h * 0.55);
        ctx.quadraticCurveTo(ex, ey - h - 0.55, ex + w + 0.5, ey - h * 0.35);
      },
      { stroke: PALETTE.outline, lineWidth: 1.25 }
    );
  };

  drawAnimeEye(hx - 1.2, hy + 1.9, 1.9, 1.65);
  drawAnimeEye(hx + 3.7, hy + 1.85, 1.55, 1.6);

  // Determined eyebrows
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 3.3, hy - 0.6);
      ctx.lineTo(hx + 0.6, hy + 0.1);
      ctx.moveTo(hx + 2.2, hy + 0.05);
      ctx.lineTo(hx + 5.2, hy - 0.7);
    },
    { stroke: PALETTE.outline, lineWidth: 1.05 }
  );

  // Main spiky anime hair crown & bangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 7.0, hy + 2.2);
      // Left sweeping side locks
      ctx.quadraticCurveTo(hx - 8.8, hy - 1.8, hx - 7.4, hy - 5.2);
      ctx.lineTo(hx - 9.8 + hairSway * 0.6, hy - 6.6);
      ctx.lineTo(hx - 6.4, hy - 7.6);
      // Crown spikes
      ctx.lineTo(hx - 6.2 + hairSway * 0.4, hy - 10.6);
      ctx.lineTo(hx - 2.6, hy - 9.2);
      ctx.lineTo(hx - 0.6 + hairSway * 0.3, hy - 12.2);
      ctx.lineTo(hx + 2.2, hy - 9.5);
      ctx.lineTo(hx + 5.8 - hairSway * 0.25, hy - 11.2);
      ctx.lineTo(hx + 6.0, hy - 7.8);
      ctx.lineTo(hx + 9.2 - hairSway * 0.3, hy - 6.8);
      ctx.quadraticCurveTo(hx + 8.5, hy - 2.4, hx + 6.8, hy + 1.6);
      // Right cheek lock
      ctx.lineTo(hx + 6.1, hy + 3.4);
      ctx.lineTo(hx + 5.2, hy - 0.8);
      // Front spiky bangs across forehead
      ctx.lineTo(hx + 3.8, hy + 1.2);
      ctx.lineTo(hx + 2.5, hy - 2.0);
      ctx.lineTo(hx + 0.9, hy + 1.8);
      ctx.lineTo(hx - 0.4, hy - 2.0);
      ctx.lineTo(hx - 2.6, hy + 1.4);
      ctx.lineTo(hx - 3.6, hy - 1.4);
      ctx.lineTo(hx - 5.4, hy + 3.8);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Anime hair sheen / cel-highlight band
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.4, hy - 5.0);
      ctx.quadraticCurveTo(hx - 1.2, hy - 7.8, hx + 4.4, hy - 5.2);
      ctx.lineTo(hx + 3.2, hy - 3.9);
      ctx.quadraticCurveTo(hx - 1.0, hy - 5.9, hx - 4.4, hy - 3.8);
      ctx.closePath();
    },
    { fill: PALETTE.hairHighlight }
  );
  // Secondary crisp highlight flecks
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 2.2, hy - 6.2);
      ctx.lineTo(hx + 0.6, hy - 6.6);
      ctx.moveTo(hx + 2.2, hy - 5.9);
      ctx.lineTo(hx + 3.8, hy - 5.3);
    },
    { stroke: '#64748b', lineWidth: 0.9 }
  );
  ctx.restore();

  // 7. Front Arm & Longsword (low diagonal combat guard)
  ctx.save();
  const handX = 37.8;
  const handY = 36.2 + torsoY * 0.85 + swordBob * 0.35;

  // Front sleeve (right arm reaching forward to grip sword)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34.6, 28.4 + torsoY);
      ctx.quadraticCurveTo(38.2, 30.8 + torsoY, handX + 0.8, handY - 0.8);
      ctx.lineTo(handX - 1.8, handY + 1.5);
      ctx.quadraticCurveTo(34.8, 34.4 + torsoY, 33.2, 31.6 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Sleeve cuff cyan trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(handX - 1.6, handY + 0.6);
      ctx.lineTo(handX + 0.5, handY - 1.0);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );

  // Longsword transformed around grip in low diagonal guard
  ctx.save();
  ctx.translate(handX, handY);
  const swordAngle = 0.54 + Math.sin(phase - 0.3) * 0.032; // ~31 deg downward-right
  ctx.rotate(swordAngle);

  // Pommel & Grip (extending backward-left behind hand)
  drawPath(
    ctx,
    () => {
      ctx.rect(-7.2, -1.25, 7.6, 2.5);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Pommel cap
  drawPath(
    ctx,
    () => {
      ctx.arc(-7.6, 0, 1.8, 0, Math.PI * 2);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.0 }
  );

  // Blade geometry (long, sleek anime broadsword/longsword)
  const defineBladePath = () => {
    ctx.moveTo(2.4, -2.25);
    ctx.lineTo(20.6, -1.75);
    ctx.lineTo(25.2, 0.0);
    ctx.lineTo(20.6, 1.75);
    ctx.lineTo(2.4, 2.25);
    ctx.closePath();
  };

  // Blade base fill
  drawPath(ctx, defineBladePath, {
    fill: PALETTE.bladeBase,
    stroke: PALETTE.outline,
    lineWidth: 1.2,
  });

  // Clipped blade shading, bright edge, fuller & animated specular sweep
  ctx.save();
  ctx.beginPath();
  defineBladePath();
  ctx.clip();

  // Lower half darker metallic bevel
  ctx.fillStyle = PALETTE.bladeShadow;
  ctx.fillRect(2, 0, 24, 3);

  // Upper bright cutting edge
  ctx.fillStyle = PALETTE.bladeEdge;
  ctx.fillRect(2, -2.5, 23, 1.05);

  // Central fuller groove
  ctx.fillStyle = '#475569';
  ctx.fillRect(3.2, -0.35, 14.5, 0.7);

  // Animated specular glint sweeping smoothly along the blade over state.t
  // Loops cleanly by sweeping across [-6, 32]
  const glintX = -6 + t * 38;
  const glintGrad = ctx.createLinearGradient(glintX - 4, -3, glintX + 4, 3);
  glintGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  glintGrad.addColorStop(0.45, 'rgba(224, 242, 254, 0.85)');
  glintGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.98)');
  glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glintGrad;
  ctx.beginPath();
  ctx.moveTo(glintX - 2.5, -4);
  ctx.lineTo(glintX + 3.2, -4);
  ctx.lineTo(glintX + 0.8, 4);
  ctx.lineTo(glintX - 4.8, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Re-stroke blade outline crisply over clipped shading
  drawPath(ctx, defineBladePath, { stroke: PALETTE.outline, lineWidth: 1.15 });

  // Ornate Crossguard (swept silver wings)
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

  // Glowing cyan gem in crossguard
  ctx.save();
  const gemGlow = ctx.createRadialGradient(2.1, 0, 0.3, 2.1, 0, 4.2);
  gemGlow.addColorStop(0, `rgba(34, 211, 238, ${0.65 * glowPulse})`);
  gemGlow.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = gemGlow;
  ctx.beginPath();
  ctx.arc(2.1, 0, 4.2, 0, Math.PI * 2);
  ctx.fill();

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
  ctx.fillStyle = PALETTE.cyanBright;
  ctx.fillRect(1.75, -0.45, 0.75, 0.75);
  ctx.restore();

  ctx.restore(); // end sword transform

  // Gloved right hand gripping hilt (drawn on top of grip)
  drawPath(
    ctx,
    () => {
      ctx.ellipse(handX - 0.6, handY + 0.1, 2.2, 2.0, 0.4, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  ctx.fillStyle = PALETTE.silverMid;
  ctx.fillRect(handX - 1.3, handY - 0.6, 1.4, 0.9);
  ctx.restore();

  // 8. Subtle Aincrad cyan energy motes (deterministic loop)
  ctx.save();
  const motes = [
    { bx: 15, by: 45, rx: 1.5, ry: 3.5, ph: 0.2, r: 0.95 },
    { bx: 47, by: 36, rx: 1.8, ry: 3.0, ph: 2.3, r: 0.85 },
    { bx: 20, by: 27, rx: 1.2, ry: 2.6, ph: 4.1, r: 0.75 },
  ];
  for (const m of motes) {
    const mx = m.bx + Math.cos(phase + m.ph) * m.rx;
    const my = m.by + Math.sin(phase + m.ph) * m.ry;
    const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(phase * 2 + m.ph));
    ctx.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(mx, my, m.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle blade tip twinkle synchronized with glint arrival
  const tipSpark = Math.max(0, 1 - Math.abs(t - 0.76) * 7.5);
  if (tipSpark > 0.02) {
    const tipX = 59.0;
    const tipY = 48.8 + torsoY * 0.5 + sin2P * 0.2;
    ctx.strokeStyle = `rgba(224, 242, 254, ${(tipSpark * 0.95).toFixed(3)})`;
    ctx.lineWidth = 1.0;
    const len = 3.2 * tipSpark;
    ctx.beginPath();
    ctx.moveTo(tipX - len, tipY);
    ctx.lineTo(tipX + len, tipY);
    ctx.moveTo(tipX, tipY - len);
    ctx.lineTo(tipX, tipY + len);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}
