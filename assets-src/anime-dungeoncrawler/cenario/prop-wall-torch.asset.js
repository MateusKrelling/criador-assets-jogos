export const meta = {
  id: 'prop-wall-torch',
  name: 'Medieval Wall Torch',
  category: 'cenario',
  type: '2d',
  width: 32,
  height: 48,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 6,
  tags: ['cenario', 'prop', 'torch', 'fire', 'light', 'dungeon', 'anime', 'animated'],
  description:
    'Tocha medieval de ferro forjado com suporte de parede, chama anime vibrante em camadas (âmbar/dourado/branco) e halo luminoso quente em loop perfeito.',
};

const PALETTE = {
  ironDark: '#0f172a',
  ironMid: '#1e293b',
  ironBase: '#334155',
  ironRim: '#64748b',
  woodDark: '#451a03',
  woodMid: '#78350f',
  flameOuter: '#ea580c',
  flameAmber: '#f59e0b',
  flameGold: '#fde047',
  flameCore: '#fef9c3',
  white: '#ffffff',
};

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const totalFrames = state?.frames || meta.frames;
  const frame = (state?.frame || 0) % totalFrames;
  const phase = (frame / totalFrames) * Math.PI * 2;
  const tNorm = frame / totalFrames;

  const cx = w * 0.5;
  const cupY = 24;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Warm ambient fire halo
  const haloR = 14.5 + Math.sin(phase) * 1.4;
  const haloGrad = ctx.createRadialGradient(cx, 15, 2, cx, 15, haloR);
  haloGrad.addColorStop(0, 'rgba(253, 224, 71, 0.42)');
  haloGrad.addColorStop(0.45, 'rgba(245, 158, 11, 0.24)');
  haloGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(cx, 15, haloR, 0, Math.PI * 2);
  ctx.fill();

  // Wall mounting iron plate (behind handle)
  ctx.fillStyle = PALETTE.ironMid;
  ctx.strokeStyle = PALETTE.ironDark;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - 5.5, 31, 11, 13, 2.5);
  ctx.fill();
  ctx.stroke();

  // Rivets on mounting plate
  ctx.fillStyle = PALETTE.ironRim;
  ctx.beginPath();
  ctx.arc(cx - 3.2, 33.8, 0.9, 0, Math.PI * 2);
  ctx.arc(cx + 3.2, 33.8, 0.9, 0, Math.PI * 2);
  ctx.arc(cx, 41.5, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Wooden/iron torch shaft
  const shaftGrad = ctx.createLinearGradient(cx - 3, 24, cx + 3, 24);
  shaftGrad.addColorStop(0, PALETTE.woodMid);
  shaftGrad.addColorStop(0.55, PALETTE.woodDark);
  shaftGrad.addColorStop(1, '#271104');
  ctx.fillStyle = shaftGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 3.2, cupY + 1);
  ctx.lineTo(cx + 3.2, cupY + 1);
  ctx.lineTo(cx + 2.0, 40.5);
  ctx.lineTo(cx - 2.0, 40.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.ironDark;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Iron bracket ring holding the shaft
  ctx.fillStyle = PALETTE.ironBase;
  ctx.fillRect(cx - 4.8, 33.2, 9.6, 3.2);
  ctx.strokeStyle = PALETTE.ironDark;
  ctx.strokeRect(cx - 4.8, 33.2, 9.6, 3.2);
  ctx.fillStyle = PALETTE.ironRim;
  ctx.fillRect(cx - 4.2, 33.6, 3.2, 1.0);

  // Forged iron brazier cup
  const cupGrad = ctx.createLinearGradient(cx - 7, cupY, cx + 7, cupY);
  cupGrad.addColorStop(0, PALETTE.ironRim);
  cupGrad.addColorStop(0.35, PALETTE.ironBase);
  cupGrad.addColorStop(1, PALETTE.ironDark);
  ctx.fillStyle = cupGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 6.8, cupY - 2.5);
  ctx.lineTo(cx + 6.8, cupY - 2.5);
  ctx.lineTo(cx + 4.2, cupY + 3.5);
  ctx.lineTo(cx - 4.2, cupY + 3.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.ironDark;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Warm orange reflection on top edge of iron cup
  ctx.beginPath();
  ctx.moveTo(cx - 5.5, cupY - 2.2);
  ctx.lineTo(cx + 5.5, cupY - 2.2);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.72)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Layered anime flame (swaying smoothly in loop)
  const swayTop = Math.sin(phase) * 2.2;
  const swayMid = Math.sin(phase - 0.9) * 1.3;
  const flameH = 16.5 + Math.cos(phase * 2) * 1.5;

  // Outer orange-amber flame silhouette
  const outerGrad = ctx.createLinearGradient(cx, cupY - 2, cx, cupY - 2 - flameH);
  outerGrad.addColorStop(0, PALETTE.flameOuter);
  outerGrad.addColorStop(0.55, PALETTE.flameAmber);
  outerGrad.addColorStop(1, PALETTE.flameGold);
  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 5.2, cupY - 2.4);
  ctx.bezierCurveTo(
    cx - 7.4 + swayMid * 0.4,
    cupY - 8.5,
    cx - 3.6 + swayMid,
    cupY - 13.5,
    cx + swayTop,
    cupY - 2.4 - flameH
  );
  ctx.bezierCurveTo(
    cx + 4.4 + swayMid,
    cupY - 13.2,
    cx + 7.2 + swayMid * 0.4,
    cupY - 8.2,
    cx + 5.2,
    cupY - 2.4
  );
  ctx.closePath();
  ctx.fill();

  // Middle vibrant golden flame
  const midH = flameH * 0.72;
  ctx.fillStyle = PALETTE.flameGold;
  ctx.beginPath();
  ctx.moveTo(cx - 3.6, cupY - 2.6);
  ctx.bezierCurveTo(
    cx - 4.8 + swayMid * 0.5,
    cupY - 7.5,
    cx - 2.0 + swayTop * 0.7,
    cupY - 11.0,
    cx + swayTop * 0.65,
    cupY - 2.6 - midH
  );
  ctx.bezierCurveTo(
    cx + 2.4 + swayTop * 0.7,
    cupY - 10.6,
    cx + 4.8 + swayMid * 0.5,
    cupY - 7.2,
    cx + 3.6,
    cupY - 2.6
  );
  ctx.closePath();
  ctx.fill();

  // Hot white-cream inner core
  const coreH = flameH * 0.44;
  ctx.fillStyle = PALETTE.flameCore;
  ctx.beginPath();
  ctx.moveTo(cx - 2.1, cupY - 2.8);
  ctx.quadraticCurveTo(cx - 2.5, cupY - 6.5, cx + swayMid * 0.35, cupY - 2.8 - coreH);
  ctx.quadraticCurveTo(cx + 2.5, cupY - 6.5, cx + 2.1, cupY - 2.8);
  ctx.closePath();
  ctx.fill();

  // Rising glowing embers (perfect 6-frame loop)
  const embers = [
    { offset: 0.0, dx: -3.2 },
    { offset: 0.5, dx: 2.8 },
  ];
  for (const em of embers) {
    const et = (tNorm + em.offset) % 1;
    const ex = cx + em.dx * et + Math.sin(phase + em.offset * 6) * 1.1;
    const ey = cupY - 10 - et * 12;
    const alpha = Math.sin(et * Math.PI);
    ctx.fillStyle = `rgba(254, 240, 138, ${(alpha * 0.95).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(ex, ey, 1.1 * (1 - et * 0.4), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
