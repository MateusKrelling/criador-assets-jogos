export const meta = {
  id: 'npc-crystal-merchant',
  name: 'Sera — Mercadora de Cristais',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 8,
  frames: 6,
  tags: ['anime', 'npc', 'merchant', 'crystal', 'valbanna', 'sera'],
  description:
    'Sera, Mercadora de Cristais em estilo anime cel-shaded: capa azul-turquesa com detalhes dourados, cabelo prateado longo fluido e cristal esmeralda/ciano brilhante levitando suavemente.',
};

const PALETTE = {
  outline: '#0f172a',
  skinBase: '#fde7d6',
  skinShadow: '#e4b89c',
  hairDark: '#94a3b8',
  hairMid: '#cbd5e1',
  hairLight: '#f1f5f9',
  hairSpec: '#ffffff',
  cloakDark: '#0f4c5c',
  cloakMid: '#0d9488',
  cloakLight: '#2dd4bf',
  dressDark: '#134e4a',
  dressMid: '#115e59',
  goldDark: '#b45309',
  goldMid: '#f59e0b',
  goldLight: '#fde047',
  crystalDark: '#059669',
  crystalMid: '#10b981',
  crystalCyan: '#22d3ee',
  crystalCore: '#ecfeff',
  eyeIris: '#0d9488',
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
  const hairSway = Math.sin(phase - 0.5) * 1.8;
  const cloakSway = Math.sin(phase - 0.8) * 1.6;
  const crystalY = Math.sin(phase) * 2.2;
  const crystalGlow = 0.72 + 0.28 * cosP;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(30, 58.5, 2, 30, 58.5, 16);
  shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.48)');
  shadowGrad.addColorStop(0.7, 'rgba(15, 23, 42, 0.2)');
  shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(30, 58.5, 15.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Back Long Silver Hair & Back Cloak
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 16 + breathe);
      ctx.quadraticCurveTo(15 + hairSway * 0.5, 30, 14 + hairSway, 45);
      ctx.quadraticCurveTo(21 + hairSway * 0.6, 47, 26, 42);
      ctx.lineTo(35, 42);
      ctx.quadraticCurveTo(38 + hairSway * 0.4, 30, 35, 16 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.hairDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Back turquoise cloak hem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21, 25 + breathe);
      ctx.quadraticCurveTo(14 + cloakSway * 0.6, 40, 12.5 + cloakSway, 54);
      ctx.quadraticCurveTo(28, 57, 42 + cloakSway * 0.5, 53.5);
      ctx.quadraticCurveTo(39, 39, 36, 25 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.cloakDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // 3. Inner Merchant Gown & Boots
  // Boots peeking under dress
  drawPath(
    ctx,
    () => {
      ctx.ellipse(25.5, 56.5, 3.2, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(32.5, 56.5, 3.2, 2, 0, 0, Math.PI * 2);
    },
    { fill: PALETTE.outline }
  );

  // Dress body
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23, 25 + breathe);
      ctx.lineTo(34, 25 + breathe);
      ctx.lineTo(37.5, 54.5);
      ctx.quadraticCurveTo(28.5, 56.8, 19.5, 54.5);
      ctx.closePath();
    },
    { fill: PALETTE.dressMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Gold embroidered vertical center trim on gown
  drawPath(
    ctx,
    () => {
      ctx.moveTo(27.5, 27 + breathe);
      ctx.lineTo(30, 27 + breathe);
      ctx.lineTo(30.6, 55.2);
      ctx.lineTo(26.9, 55.2);
      ctx.closePath();
    },
    { fill: PALETTE.goldMid }
  );
  // Gold hem trim
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20.2, 53.2);
      ctx.quadraticCurveTo(28.5, 55.4, 36.8, 53.2);
    },
    { stroke: PALETTE.goldLight, lineWidth: 1.4 }
  );

  // 4. Turquoise Cloak Front Panels & Ornate Gold Shoulder Mantle
  // Left cloak panel
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 24.5 + breathe);
      ctx.quadraticCurveTo(18.5, 35, 16.5 + cloakSway * 0.5, 52.5);
      ctx.lineTo(24.5 + cloakSway * 0.25, 53.5);
      ctx.quadraticCurveTo(25.5, 38, 26.5, 26 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.cloakMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Left cloak cel highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 26 + breathe);
      ctx.quadraticCurveTo(20.5, 36, 18.8 + cloakSway * 0.4, 51);
    },
    { stroke: PALETTE.cloakLight, lineWidth: 1.4 }
  );

  // Right cloak panel
  drawPath(
    ctx,
    () => {
      ctx.moveTo(33.5, 24.5 + breathe);
      ctx.quadraticCurveTo(38.5, 35, 39.5 + cloakSway * 0.4, 52);
      ctx.lineTo(32.5 + cloakSway * 0.2, 53.5);
      ctx.quadraticCurveTo(32.5, 38, 31, 26 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.cloakMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Ornate gold shoulder clasp & mantle collar
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21, 24.5 + breathe);
      ctx.quadraticCurveTo(28.5, 29.5 + breathe, 36, 24.5 + breathe);
      ctx.lineTo(34.5, 22.2 + breathe);
      ctx.quadraticCurveTo(28.5, 25.5 + breathe, 22.5, 22.2 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.goldMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Central emerald brooch
  drawPath(
    ctx,
    () => {
      ctx.moveTo(28.5, 24.5 + breathe);
      ctx.lineTo(30.4, 26.8 + breathe);
      ctx.lineTo(28.5, 29.2 + breathe);
      ctx.lineTo(26.6, 26.8 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.crystalCyan, stroke: PALETTE.outline, lineWidth: 0.9 }
  );

  // 5. Head, Gentle Anime Face & Long Silver Hair
  // Neck
  drawPath(
    ctx,
    () => {
      ctx.rect(26.5, 20.5 + breathe, 4, 3.8);
    },
    { fill: PALETTE.skinShadow }
  );
  // Face
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 13 + breathe);
      ctx.lineTo(34.5, 13 + breathe);
      ctx.quadraticCurveTo(34.5, 20.5 + breathe, 28.5, 22.5 + breathe);
      ctx.quadraticCurveTo(22.5, 20.5 + breathe, 22.5, 13 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Soft cheek blush
  ctx.fillStyle = 'rgba(244, 114, 182, 0.25)';
  ctx.beginPath();
  ctx.ellipse(24.5, 18.6 + breathe, 1.5, 0.8, 0, 0, Math.PI * 2);
  ctx.ellipse(32.5, 18.6 + breathe, 1.5, 0.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive anime eyes (teal/emerald iris)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(24.5, 15.8 + breathe, 2.8, 2.5);
  ctx.fillRect(29.8, 15.8 + breathe, 2.8, 2.5);
  ctx.fillStyle = PALETTE.eyeIris;
  ctx.fillRect(25.1, 16.0 + breathe, 1.8, 2.2);
  ctx.fillRect(30.4, 16.0 + breathe, 1.8, 2.2);
  ctx.fillStyle = PALETTE.outline;
  ctx.fillRect(25.6, 16.5 + breathe, 0.9, 1.1);
  ctx.fillRect(30.9, 16.5 + breathe, 0.9, 1.1);
  // Eye sparkle highlights
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(25.1, 16.0 + breathe, 0.7, 0.7);
  ctx.fillRect(30.4, 16.0 + breathe, 0.7, 0.7);
  // Eyelashes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.2, 15.7 + breathe);
      ctx.lineTo(27.5, 15.7 + breathe);
      ctx.moveTo(29.6, 15.7 + breathe);
      ctx.lineTo(32.9, 15.7 + breathe);
    },
    { stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  // Gentle smile
  drawPath(
    ctx,
    () => {
      ctx.moveTo(27.2, 19.9 + breathe);
      ctx.quadraticCurveTo(28.5, 20.8 + breathe, 29.8, 19.9 + breathe);
    },
    { stroke: PALETTE.outline, lineWidth: 0.85 }
  );

  // Silver anime hair crown, bangs & long side locks
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21, 16 + breathe);
      ctx.quadraticCurveTo(20.5, 8.5 + breathe, 28.5, 7.5 + breathe);
      ctx.quadraticCurveTo(36.5, 8.5 + breathe, 36, 16 + breathe);
      ctx.lineTo(37.5, 26 + breathe + hairSway * 0.3);
      ctx.lineTo(34.5, 24.5 + breathe);
      ctx.lineTo(33.5, 14.5 + breathe);
      ctx.lineTo(30.5, 15.8 + breathe);
      ctx.lineTo(28.5, 13.5 + breathe);
      ctx.lineTo(26.5, 15.8 + breathe);
      ctx.lineTo(23.5, 14.5 + breathe);
      ctx.lineTo(22.5, 25 + breathe);
      ctx.lineTo(19.5, 27.5 + breathe + hairSway * 0.35);
      ctx.closePath();
    },
    { fill: PALETTE.hairLight, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Hair specular halo band
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 11.2 + breathe);
      ctx.quadraticCurveTo(28.5, 9.6 + breathe, 33.5, 11.2 + breathe);
    },
    { stroke: PALETTE.hairSpec, lineWidth: 1.4 }
  );
  // Gold circlet headband
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 11.8 + breathe);
      ctx.quadraticCurveTo(28.5, 10.4 + breathe, 35, 11.8 + breathe);
    },
    { stroke: PALETTE.goldMid, lineWidth: 1.2 }
  );

  // 6. Extended Hand Holding Levitating Emerald/Cyan Crystal
  // Right sleeve & open palm
  drawPath(
    ctx,
    () => {
      ctx.moveTo(35, 28 + breathe);
      ctx.quadraticCurveTo(40, 32 + breathe, 44.5, 34 + breathe * 0.7);
      ctx.lineTo(43.5, 37.5 + breathe * 0.7);
      ctx.quadraticCurveTo(38, 36.5 + breathe, 34, 33.5 + breathe);
      ctx.closePath();
    },
    { fill: PALETTE.cloakMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Open palm
  drawPath(
    ctx,
    () => {
      ctx.ellipse(46.2, 35.8 + breathe * 0.7, 2.8, 1.5, -0.15, 0, Math.PI * 2);
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1 }
  );

  // 7. Levitating Emerald/Cyan Crystal & Arcane Glow
  const cx = 47.5;
  const cy = 24.5 + crystalY;

  ctx.save();
  // Ambient crystal aura
  const auraGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, 13);
  auraGrad.addColorStop(0, `rgba(34, 211, 238, ${0.55 * crystalGlow})`);
  auraGrad.addColorStop(0.5, `rgba(16, 185, 129, ${0.25 * crystalGlow})`);
  auraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();

  // Faceted diamond crystal
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx, cy - 7.5);
      ctx.lineTo(cx + 4.8, cy - 1);
      ctx.lineTo(cx, cy + 7.2);
      ctx.lineTo(cx - 4.8, cy - 1);
      ctx.closePath();
    },
    { fill: PALETTE.crystalMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Darker emerald right facet
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx, cy - 7.2);
      ctx.lineTo(cx + 4.5, cy - 1);
      ctx.lineTo(cx, cy + 6.9);
      ctx.lineTo(cx + 1.2, cy - 0.8);
      ctx.closePath();
    },
    { fill: PALETTE.crystalDark }
  );
  // Bright cyan left facet
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx, cy - 7.2);
      ctx.lineTo(cx - 4.4, cy - 1);
      ctx.lineTo(cx - 0.8, cy - 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.crystalCyan }
  );
  // Specular core glint
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 1.5, cy - 3.5);
      ctx.lineTo(cx, cy - 1.5);
      ctx.lineTo(cx - 1.5, cy + 0.5);
      ctx.lineTo(cx - 2.6, cy - 1.5);
      ctx.closePath();
    },
    { fill: PALETTE.crystalCore }
  );

  // Orbiting tiny arcane sparkles (perfect loop)
  for (let i = 0; i < 3; i++) {
    const a = phase + (i * Math.PI * 2) / 3;
    const sx = cx + Math.cos(a) * 7.8;
    const sy = cy + Math.sin(a) * 4.5;
    ctx.fillStyle = i % 2 === 0 ? PALETTE.crystalCore : PALETTE.crystalCyan;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.05, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}
