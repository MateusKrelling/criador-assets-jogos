export const meta = {
  id: 'prop-arena-pillar',
  name: 'Boss Chamber Ancient Cobalt Pillar',
  category: 'cenario',
  type: '2d',
  width: 64,
  height: 96,
  pixelArt: false,
  animated: false,
  tags: ['cenario', 'prop', 'pillar', 'arena', 'boss', 'cobalt', 'stone', 'aincrad'],
  description:
    'Pilar antigo octogonal/cilíndrico de pedra esculpida da Câmara do Chefe com base chanfrada, fuste canelado, capitel ornamentado e friso rúnico azul-cobalto.',
};

const PALETTE = {
  outline: '#060a14',
  shadow: 'rgba(2, 6, 23, 0.48)',
  stoneDeep: '#0f172a',
  stoneDark: '#1e293b',
  stoneBase: '#334155',
  stoneMid: '#475569',
  stoneLight: '#64748b',
  stoneRim: '#94a3b8',
  cobaltDeep: '#1e3a8a',
  cobaltBase: '#2563eb',
  cobaltBright: '#38bdf8',
  cobaltSpec: '#bae6fd',
  goldTrim: '#d97706',
};

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const cx = w * 0.5;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Ambient elliptical ground shadow
  ctx.fillStyle = PALETTE.shadow;
  ctx.beginPath();
  ctx.ellipse(cx + 2, 86, 24, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lower octagonal plinth base
  const plinthGrad = ctx.createLinearGradient(10, 74, 54, 88);
  plinthGrad.addColorStop(0, PALETTE.stoneLight);
  plinthGrad.addColorStop(0.45, PALETTE.stoneBase);
  plinthGrad.addColorStop(1, PALETTE.stoneDeep);
  ctx.fillStyle = plinthGrad;
  ctx.beginPath();
  ctx.moveTo(14, 74);
  ctx.lineTo(50, 74);
  ctx.lineTo(55, 81);
  ctx.lineTo(52, 88);
  ctx.lineTo(12, 88);
  ctx.lineTo(9, 81);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = PALETTE.outline;
  ctx.stroke();

  // Upper stepped collar on base
  const baseCollarGrad = ctx.createLinearGradient(15, 68, 49, 76);
  baseCollarGrad.addColorStop(0, PALETTE.stoneRim);
  baseCollarGrad.addColorStop(0.5, PALETTE.stoneMid);
  baseCollarGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = baseCollarGrad;
  ctx.beginPath();
  ctx.roundRect(14, 67, 36, 8, 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Main fluted cylindrical/octagonal pillar shaft
  const shaftX = 18;
  const shaftW = 28;
  const shaftY = 23;
  const shaftH = 45;
  const shaftGrad = ctx.createLinearGradient(shaftX, shaftY, shaftX + shaftW, shaftY);
  shaftGrad.addColorStop(0, PALETTE.stoneMid);
  shaftGrad.addColorStop(0.24, PALETTE.stoneRim);
  shaftGrad.addColorStop(0.52, PALETTE.stoneBase);
  shaftGrad.addColorStop(0.84, PALETTE.stoneDark);
  shaftGrad.addColorStop(1, PALETTE.stoneDeep);
  ctx.fillStyle = shaftGrad;
  ctx.fillRect(shaftX, shaftY, shaftW, shaftH);
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(shaftX, shaftY, shaftW, shaftH);

  // Carved vertical flutes along the shaft
  const fluteXs = [23, 28.5, 35.5, 41];
  for (const fx of fluteXs) {
    ctx.beginPath();
    ctx.moveTo(fx, shaftY + 3);
    ctx.lineTo(fx, shaftY + shaftH - 3);
    ctx.strokeStyle = 'rgba(9, 13, 22, 0.58)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(fx + 1.1, shaftY + 3);
    ctx.lineTo(fx + 1.1, shaftY + shaftH - 3);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }

  // Subtle ancient stone weathering cracks
  ctx.strokeStyle = 'rgba(6, 10, 20, 0.65)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(20, 42);
  ctx.lineTo(25, 45);
  ctx.lineTo(23, 49);
  ctx.moveTo(45, 56);
  ctx.lineTo(40, 59);
  ctx.stroke();

  // Central luminous cobalt runic frieze band around the shaft
  const bandY = 39;
  const bandH = 11;
  const bandGrad = ctx.createLinearGradient(shaftX, bandY, shaftX + shaftW, bandY);
  bandGrad.addColorStop(0, PALETTE.cobaltDeep);
  bandGrad.addColorStop(0.35, PALETTE.cobaltBase);
  bandGrad.addColorStop(0.7, '#1d4ed8');
  bandGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(shaftX - 1, bandY, shaftW + 2, bandH);
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(shaftX - 1, bandY, shaftW + 2, bandH);

  // Glowing geometric cobalt rune diamonds inlaid in the frieze
  ctx.strokeStyle = PALETTE.cobaltBright;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(shaftX, bandY + 2);
  ctx.lineTo(shaftX + shaftW, bandY + 2);
  ctx.moveTo(shaftX, bandY + bandH - 2);
  ctx.lineTo(shaftX + shaftW, bandY + bandH - 2);
  ctx.stroke();

  for (const rx of [24, 32, 40]) {
    ctx.beginPath();
    ctx.moveTo(rx, bandY + 2.8);
    ctx.lineTo(rx + 2.6, bandY + bandH * 0.5);
    ctx.lineTo(rx, bandY + bandH - 2.8);
    ctx.lineTo(rx - 2.6, bandY + bandH * 0.5);
    ctx.closePath();
    ctx.fillStyle = rx === 32 ? PALETTE.cobaltSpec : PALETTE.cobaltBright;
    ctx.fill();
  }

  // Sculpted upper capital neck
  const neckGrad = ctx.createLinearGradient(14, 17, 50, 25);
  neckGrad.addColorStop(0, PALETTE.stoneRim);
  neckGrad.addColorStop(0.5, PALETTE.stoneMid);
  neckGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = neckGrad;
  ctx.beginPath();
  ctx.moveTo(12, 16);
  ctx.lineTo(52, 16);
  ctx.lineTo(48, 24);
  ctx.lineTo(16, 24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Top octagonal capital slab (abacus)
  const capGrad = ctx.createLinearGradient(8, 5, 56, 17);
  capGrad.addColorStop(0, '#cbd5e1');
  capGrad.addColorStop(0.42, PALETTE.stoneLight);
  capGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.moveTo(14, 5);
  ctx.lineTo(50, 5);
  ctx.lineTo(55, 11);
  ctx.lineTo(52, 17);
  ctx.lineTo(12, 17);
  ctx.lineTo(9, 11);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Crisp top highlight bevel & cobalt cap accent
  ctx.beginPath();
  ctx.moveTo(15, 6.5);
  ctx.lineTo(49, 6.5);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.cobaltBright;
  ctx.fillRect(24, 12.5, 16, 2.2);

  ctx.restore();
}
