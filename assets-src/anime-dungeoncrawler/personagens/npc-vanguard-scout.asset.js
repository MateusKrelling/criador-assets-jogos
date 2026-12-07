export const meta = {
  id: 'npc-vanguard-scout',
  name: 'Kaelen — Batedor da Vanguard',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 8,
  frames: 6,
  tags: ['anime', 'npc', 'vanguard', 'scout', 'valbanna', 'kaelen'],
  description:
    'Kaelen, Batedor da Vanguard em estilo anime cel-shaded: armadura leve prateada/azul-marinho, cachecol carmesim ao vento e minimapa holográfico ciano flutuante.',
};

const PALETTE = {
  outline: '#0f172a',
  skinBase: '#fce3cf',
  skinShadow: '#dfb092',
  hairDark: '#1e293b',
  hairMid: '#334155',
  hairLight: '#64748b',
  navyDark: '#0f172a',
  navyMid: '#1e3a8a',
  navyLight: '#2563eb',
  silverDark: '#64748b',
  silverMid: '#94a3b8',
  silverLight: '#e2e8f0',
  scarfDark: '#7f1d1d',
  scarfMid: '#dc2626',
  scarfLight: '#f87171',
  holoCyan: '#22d3ee',
  holoBlue: '#38bdf8',
  holoCore: '#e0f2fe',
  eyeIris: '#38bdf8',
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

  const breathe = sinP * 0.9;
  const scarfWaveA = Math.sin(phase - 0.3) * 2.8;
  const scarfWaveB = Math.cos(phase - 0.9) * 2.2;
  const hairSway = Math.sin(phase - 0.5) * 1.1;
  const holoBob = Math.sin(phase) * 1.3;
  const holoPulse = 0.75 + 0.25 * cosP;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(29, 58.5, 2, 29, 58.5, 16);
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.5)');
  shadowGrad.addColorStop(0.7, 'rgba(15, 23, 42, 0.22)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(29, 58.5, 15, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Billowing Crimson Scarf Tails (behind torso, blowing left)
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23, 24.5 + breathe);
      ctx.bezierCurveTo(
        16,
        24 + scarfWaveA * 0.4,
        11,
        28 + scarfWaveA * 0.8,
        5.5,
        26.5 + scarfWaveB
      );
      ctx.lineTo(7.5, 31.5 + scarfWaveB * 0.9);
      ctx.bezierCurveTo(
        13,
        32.5 + scarfWaveA * 0.6,
        18,
        29 + breathe,
        24,
        28 + breathe
      );
      ctx.closePath();
    },
    { fill: PALETTE.scarfDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Upper fluttering scarf streamer
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 23.5 + breathe);
      ctx.bezierCurveTo(
        16.5,
        21.5 + scarfWaveB * 0.4,
        12,
        24 + scarfWaveA * 0.7,
        7,
        21.5 + scarfWaveA
      );
      ctx.lineTo(9.5, 25.5 + scarfWaveA * 0.85);
      ctx.bezierCurveTo(14.5, 27 + scarfWaveB * 0.5, 19, 25.5, 24.5, 26 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.scarfMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Scarf wind highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 23.4 + breathe);
      ctx.quadraticCurveTo(14, 23.5 + scarfWaveA * 0.5, 9.2, 22.8 + scarfWaveA * 0.85);
    },
    { stroke: PALETTE.scarfLight, lineWidth: 1.1 }
  );

  // 3. Agile Legs & Armored Greaves
  // Left leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 41 + breathe * 0.4);
      ctx.lineTo(20, 56.5);
      ctx.lineTo(25.5, 56.5);
      ctx.lineTo(27.2, 41 + breathe * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.navyDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Left silver shin guard
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20.6, 48);
      ctx.lineTo(25.8, 48);
      ctx.lineTo(25.5, 56.5);
      ctx.lineTo(19.8, 56.5);
      ctx.closePath();
    },
    { fill: PALETTE.silverMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  // Right leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29, 41 + breathe * 0.4);
      ctx.lineTo(31, 56.5);
      ctx.lineTo(36.5, 56.5);
      ctx.lineTo(34.2, 41 + breathe * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.navyDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Right silver shin guard
  drawPath(
    ctx,
    () => {
      ctx.moveTo(30.4, 48);
      ctx.lineTo(35.6, 48);
      ctx.lineTo(36.4, 56.5);
      ctx.lineTo(30.8, 56.5);
      ctx.closePath();
    },
    { fill: PALETTE.silverMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Greave highlights
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 49);
      ctx.lineTo(22, 55.2);
      ctx.moveTo(32.5, 49);
      ctx.lineTo(33, 55.2);
    },
    { stroke: PALETTE.silverLight, lineWidth: 1.1 }
  );

  // 4. Torso — Navy Vanguard Tunic & Silver Light Breastplate
  // Back arm resting on hip/belt
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.5, 26 + breathe);
      ctx.lineTo(17.5, 34 + breathe);
      ctx.lineTo(20.5, 39.5 + breathe);
      ctx.lineTo(23.5, 37.5 + breathe);
      ctx.lineTo(22.5, 33 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.navyMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Tunic skirt & waist
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 25 + breathe);
      ctx.lineTo(34.5, 25 + breathe);
      ctx.lineTo(36, 44 + breathe * 0.5);
      ctx.lineTo(29.5, 42 + breathe * 0.5);
      ctx.lineTo(20.5, 44.5 + breathe * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.navyMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Silver light chestplate
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 25.2 + breathe);
      ctx.lineTo(34, 25.2 + breathe);
      ctx.lineTo(32.5, 36.5 + breathe);
      ctx.lineTo(28.2, 38.5 + breathe);
      ctx.lineTo(24, 36.5 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.silverMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Chestplate cel highlight & Vanguard cyan insignia
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.2, 26.2 + breathe);
      ctx.lineTo(29.5, 26.2 + breathe);
      ctx.lineTo(28.2, 36 + breathe);
      ctx.lineTo(25.2, 34.5 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(28.2, 29 + breathe);
      ctx.lineTo(30, 31.5 + breathe);
      ctx.lineTo(28.2, 34 + breathe);
      ctx.lineTo(26.4, 31.5 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.holoBlue }
  );

  // Asymmetric silver pauldron on left shoulder
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19, 25.5 + breathe);
      ctx.quadraticCurveTo(21.5, 22 + breathe, 25, 24.8 + breathe);
      ctx.lineTo(23.5, 29.5 + breathe);
      ctx.lineTo(18.5, 29 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Crimson scarf collar wrap
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 22.5 + breathe);
      ctx.quadraticCurveTo(28.5, 25.8 + breathe, 34.5, 22.5 + breathe);
      ctx.lineTo(34, 26.2 + breathe);
      ctx.quadraticCurveTo(28.5, 28.8 + breathe, 23, 26.2 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.scarfMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // 5. Head, Sharp Anime Eyes & Wind-Swept Hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.8, 13 + breathe);
      ctx.lineTo(34.5, 13 + breathe);
      ctx.lineTo(34, 19.8 + breathe);
      ctx.quadraticCurveTo(29, 23.2 + breathe, 23.5, 20.2 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Focused anime eyes looking right toward holographic map
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(26, 15.8 + breathe, 2.8, 2.2);
  ctx.fillRect(30.8, 15.8 + breathe, 2.6, 2.2);
  ctx.fillStyle = PALETTE.eyeIris;
  ctx.fillRect(27.2, 16.0 + breathe, 1.5, 1.9);
  ctx.fillRect(31.8, 16.0 + breathe, 1.5, 1.9);
  ctx.fillStyle = PALETTE.outline;
  ctx.fillRect(27.7, 16.4 + breathe, 0.8, 1.0);
  ctx.fillRect(32.2, 16.4 + breathe, 0.8, 1.0);
  // Sharp eyebrows
  drawPath(
    ctx,
    () => {
      ctx.moveTo(25.5, 15 + breathe);
      ctx.lineTo(29, 15.4 + breathe);
      ctx.moveTo(30.6, 15.4 + breathe);
      ctx.lineTo(33.8, 14.8 + breathe);
    },
    { stroke: PALETTE.outline, lineWidth: 1.05 }
  );

  // Wind-swept dark-slate spiky anime hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 15.5 + breathe);
      ctx.lineTo(18 + hairSway * 0.5, 12.5 + breathe);
      ctx.lineTo(21.5, 10 + breathe);
      ctx.lineTo(20 + hairSway * 0.4, 7 + breathe);
      ctx.lineTo(26.5, 8.2 + breathe);
      ctx.lineTo(29.5, 6.2 + breathe);
      ctx.lineTo(33, 8.8 + breathe);
      ctx.lineTo(36.5, 9.8 + breathe);
      ctx.lineTo(35.2, 14 + breathe);
      ctx.lineTo(33, 13.5 + breathe);
      ctx.lineTo(30.5, 15.2 + breathe);
      ctx.lineTo(28.2, 13.2 + breathe);
      ctx.lineTo(25.5, 15.2 + breathe);
      ctx.lineTo(23.2, 14 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.hairMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Hair cel highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.5, 9.8 + breathe);
      ctx.lineTo(28.5, 8.8 + breathe);
      ctx.lineTo(32.5, 10.2 + breathe);
    },
    { stroke: PALETTE.hairLight, lineWidth: 1.3 }
  );

  // 6. Raised Right Arm Projecting Holographic Minimap
  drawPath(
    ctx,
    () => {
      ctx.moveTo(33.5, 27 + breathe);
      ctx.lineTo(39.5, 32 + breathe);
      ctx.lineTo(43.5, 31 + breathe * 0.7);
      ctx.lineTo(43, 34.5 + breathe * 0.7);
      ctx.lineTo(37.5, 35.5 + breathe);
      ctx.lineTo(32.5, 31.5 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.navyMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Silver vambrace emitter
  drawPath(
    ctx,
    () => {
      ctx.rect(40.5, 30.8 + breathe * 0.7, 3.6, 3.8);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1 }
  );

  // 7. Floating Cyan Holographic Minimap
  const hx = 49.5;
  const hy = 21 + holoBob;

  ctx.save();
  // Projection beam from vambrace
  const beamGrad = ctx.createLinearGradient(42.5, 31, hx, hy + 5);
  beamGrad.addColorStop(0, `rgba(34, 211, 238, ${0.45 * holoPulse})`);
  beamGrad.addColorStop(1, 'rgba(34, 211, 238, 0.05)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(42.2, 31.2 + breathe * 0.7);
  ctx.lineTo(hx - 7.5, hy + 5);
  ctx.lineTo(hx + 7.5, hy + 5);
  ctx.closePath();
  ctx.fill();

  // Hologram backing panel (tilted isometric diamond/rect)
  ctx.fillStyle = `rgba(14, 165, 233, ${0.24 * holoPulse})`;
  ctx.strokeStyle = PALETTE.holoCyan;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(hx - 8, hy - 5.5);
  ctx.lineTo(hx + 8, hy - 7);
  ctx.lineTo(hx + 8, hy + 5.5);
  ctx.lineTo(hx - 8, hy + 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dungeon room grid lines inside minimap
  ctx.strokeStyle = `rgba(224, 242, 254, ${0.65 * holoPulse})`;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(hx - 5, hy - 2.5);
  ctx.lineTo(hx + 5, hy - 3.5);
  ctx.moveTo(hx - 5, hy + 1.5);
  ctx.lineTo(hx + 5, hy + 0.5);
  ctx.moveTo(hx - 1.5, hy - 4.5);
  ctx.lineTo(hx - 1.5, hy + 4.5);
  ctx.moveTo(hx + 2.5, hy - 5);
  ctx.lineTo(hx + 2.5, hy + 4);
  ctx.stroke();

  // Blinking boss/waypoint blips
  ctx.fillStyle = PALETTE.holoCore;
  ctx.beginPath();
  ctx.arc(hx - 1.5, hy - 0.5, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f87171';
  ctx.globalAlpha = 0.55 + 0.45 * Math.sin(phase * 2);
  ctx.beginPath();
  ctx.arc(hx + 4.2, hy - 2.2, 1.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
