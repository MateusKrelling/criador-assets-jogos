export const meta = {
  id: 'prop-town-fountain',
  name: 'Valbanna Crystal Fountain',
  category: 'cenario',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 6,
  tags: ['cenario', 'prop', 'fountain', 'valbanna', 'town', 'water', 'aincrad', 'animated'],
  description:
    'Fonte cristalina octogonal da Praça de Valbanna com pedra clara esculpida, coluna central com cálice de cristal e água azul-turquesa cintilante com ondulações em loop perfeito.',
};

const PALETTE = {
  shadow: 'rgba(15, 23, 42, 0.34)',
  stoneRim: '#f1f5f9',
  stoneLight: '#e2e8f0',
  stoneBase: '#cbd5e1',
  stoneMid: '#94a3b8',
  stoneDark: '#64748b',
  stoneDeep: '#475569',
  goldTrim: '#f59e0b',
  goldLight: '#fde68a',
  waterDeep: '#0284c7',
  waterMid: '#0ea5e9',
  waterTurquoise: '#22d3ee',
  waterBright: '#67e8f9',
  waterFoam: '#ecfeff',
  white: '#ffffff',
};

function drawOctagonPath(ctx, cx, cy, r, rotation = Math.PI / 8) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = rotation + (i * Math.PI * 2) / 8;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const totalFrames = state?.frames || meta.frames;
  const frame = (state?.frame || 0) % totalFrames;
  const phase = (frame / totalFrames) * Math.PI * 2;
  const tNorm = frame / totalFrames;

  const cx = w * 0.5;
  const cy = h * 0.52;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Soft ground ambient shadow
  ctx.save();
  ctx.translate(cx + 2, cy + 4);
  drawOctagonPath(ctx, 0, 0, 56);
  ctx.fillStyle = PALETTE.shadow;
  ctx.fill();
  ctx.restore();

  // Outer stepped stone plinth (octagon)
  drawOctagonPath(ctx, cx, cy, 54);
  const plinthGrad = ctx.createLinearGradient(cx - 50, cy - 50, cx + 50, cy + 50);
  plinthGrad.addColorStop(0, PALETTE.stoneLight);
  plinthGrad.addColorStop(0.5, PALETTE.stoneBase);
  plinthGrad.addColorStop(1, PALETTE.stoneMid);
  ctx.fillStyle = plinthGrad;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = PALETTE.stoneDeep;
  ctx.stroke();

  // Raised sculpted stone basin rim
  drawOctagonPath(ctx, cx, cy - 2, 47);
  const rimGrad = ctx.createLinearGradient(cx - 44, cy - 46, cx + 44, cy + 42);
  rimGrad.addColorStop(0, PALETTE.stoneRim);
  rimGrad.addColorStop(0.45, PALETTE.stoneLight);
  rimGrad.addColorStop(1, PALETTE.stoneMid);
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = PALETTE.stoneDark;
  ctx.stroke();

  // Subtle carved corner notches on basin rim
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + (i * Math.PI * 2) / 8;
    const x1 = cx + Math.cos(a) * 39;
    const y1 = cy - 2 + Math.sin(a) * 39;
    const x2 = cx + Math.cos(a) * 46.5;
    const y2 = cy - 2 + Math.sin(a) * 46.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Inner water basin (clipped octagon)
  ctx.save();
  drawOctagonPath(ctx, cx, cy - 2, 39.5);
  ctx.clip();

  const waterGrad = ctx.createRadialGradient(cx - 6, cy - 8, 4, cx, cy - 2, 42);
  waterGrad.addColorStop(0, PALETTE.waterBright);
  waterGrad.addColorStop(0.45, PALETTE.waterTurquoise);
  waterGrad.addColorStop(0.82, PALETTE.waterMid);
  waterGrad.addColorStop(1, PALETTE.waterDeep);
  ctx.fillStyle = waterGrad;
  ctx.fillRect(cx - 44, cy - 44, 88, 88);

  // Subtle submerged stone floor tiles visible through crystal water
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 2);
    ctx.lineTo(cx + Math.cos(a) * 40, cy - 2 + Math.sin(a) * 40);
    ctx.stroke();
  }

  // Expanding concentric water ripples (perfect loop over 6 frames)
  for (let ring = 0; ring < 3; ring++) {
    const rProg = (tNorm + ring / 3) % 1;
    const radius = 12 + rProg * 27;
    const alpha = Math.sin(rProg * Math.PI) * 0.72;
    ctx.beginPath();
    ctx.arc(cx, cy - 2, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(236, 254, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.6 - rProg * 0.7;
    ctx.stroke();
  }

  // Rotating turquoise caustic arcs
  for (let i = 0; i < 6; i++) {
    const a = phase + (i * Math.PI * 2) / 6;
    const rx = cx + Math.cos(a) * 24;
    const ry = cy - 2 + Math.sin(a) * 24;
    ctx.beginPath();
    ctx.arc(rx, ry, 4.5 + Math.sin(phase + i * 1.4) * 1.2, a, a + 1.3);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Inner basin wall shadow for depth
  drawOctagonPath(ctx, cx, cy - 2, 39.5);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(3, 105, 161, 0.45)';
  ctx.stroke();
  ctx.restore();

  // Inner crisp rim highlight
  drawOctagonPath(ctx, cx, cy - 2, 39.5);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = PALETTE.stoneDark;
  ctx.stroke();

  // Central sculpted column base
  ctx.beginPath();
  ctx.arc(cx, cy - 2, 16, 0, Math.PI * 2);
  const baseGrad = ctx.createRadialGradient(cx - 4, cy - 6, 2, cx, cy - 2, 16);
  baseGrad.addColorStop(0, PALETTE.stoneRim);
  baseGrad.addColorStop(0.65, PALETTE.stoneBase);
  baseGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = PALETTE.stoneDeep;
  ctx.stroke();

  // Four symmetrical arcing water jets splashing into the basin
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const x0 = cx + cos * 7;
    const y0 = cy - 11 + sin * 4;
    const x1 = cx + cos * 25;
    const y1 = cy - 2 + sin * 24;
    const cpx = cx + cos * 17;
    const cpy = cy - 19 + sin * 10;

    // Translucent water stream arc
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cpx, cpy, x1, y1);
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.78)';
    ctx.lineWidth = 3.0;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Animated white foam droplets traveling along the arc
    const dropT = (tNorm + i * 0.25) % 1;
    const inv = 1 - dropT;
    const dx = inv * inv * x0 + 2 * inv * dropT * cpx + dropT * dropT * x1;
    const dy = inv * inv * y0 + 2 * inv * dropT * cpy + dropT * dropT * y1;
    ctx.beginPath();
    ctx.arc(dx, dy, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.white;
    ctx.fill();

    // Splash foam ring at impact point
    const splashR = 3.2 + Math.sin(phase + i * 1.57) * 1.4;
    ctx.beginPath();
    ctx.arc(x1, y1, splashR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(236, 254, 255, 0.72)';
    ctx.fill();
  }

  // Upper tiered chalice pedestal
  ctx.beginPath();
  ctx.ellipse(cx, cy - 10, 11.5, 9.5, 0, 0, Math.PI * 2);
  const tierGrad = ctx.createLinearGradient(cx - 11, cy - 18, cx + 11, cy - 2);
  tierGrad.addColorStop(0, PALETTE.white);
  tierGrad.addColorStop(0.55, PALETTE.stoneLight);
  tierGrad.addColorStop(1, PALETTE.stoneMid);
  ctx.fillStyle = tierGrad;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = PALETTE.stoneDeep;
  ctx.stroke();

  // Golden ornamental ring around central spire
  ctx.beginPath();
  ctx.ellipse(cx, cy - 11, 7.2, 5.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.waterTurquoise;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = PALETTE.goldTrim;
  ctx.stroke();

  // Central crystalline finial & upward water plume
  const plumeH = 9.5 + Math.sin(phase) * 2.2;
  const plumeGrad = ctx.createLinearGradient(cx, cy - 12, cx, cy - 12 - plumeH);
  plumeGrad.addColorStop(0, PALETTE.waterBright);
  plumeGrad.addColorStop(0.6, PALETTE.waterFoam);
  plumeGrad.addColorStop(1, PALETTE.white);

  ctx.beginPath();
  ctx.moveTo(cx - 3.6, cy - 11);
  ctx.quadraticCurveTo(cx - 2.2, cy - 12 - plumeH * 0.7, cx, cy - 12 - plumeH);
  ctx.quadraticCurveTo(cx + 2.2, cy - 12 - plumeH * 0.7, cx + 3.6, cy - 11);
  ctx.closePath();
  ctx.fillStyle = plumeGrad;
  ctx.fill();

  // Anime diamond sparkles over the water (looping smoothly)
  const sparkles = [
    { x: cx - 22, y: cy - 14, offset: 0.0 },
    { x: cx + 24, y: cy + 12, offset: 0.33 },
    { x: cx - 15, y: cy + 20, offset: 0.66 },
    { x: cx + 18, y: cy - 22, offset: 0.16 },
  ];

  for (const sp of sparkles) {
    const sPulse = Math.max(0, Math.sin((tNorm + sp.offset) * Math.PI * 2));
    if (sPulse <= 0.15) continue;
    const sz = 1.8 + sPulse * 3.0;
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.fillStyle = `rgba(255, 255, 255, ${(0.45 + sPulse * 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(0, -sz);
    ctx.lineTo(sz * 0.32, -sz * 0.32);
    ctx.lineTo(sz, 0);
    ctx.lineTo(sz * 0.32, sz * 0.32);
    ctx.lineTo(0, sz);
    ctx.lineTo(-sz * 0.32, sz * 0.32);
    ctx.lineTo(-sz, 0);
    ctx.lineTo(-sz * 0.32, -sz * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}
