export const meta = {
  id: 'prop-iron-gate',
  name: 'Runic Forged Iron Gate',
  category: 'cenario',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 4,
  tags: ['cenario', 'prop', 'gate', 'iron', 'rune', 'shortcut', 'dungeon', 'animated'],
  description:
    'Portão de ferro forjado com moldura de pedra das catacumbas e selo rúnico ciano/âmbar abrindo gradualmente (portcullis erguendo-se) nos 4 frames.',
};

const PALETTE = {
  stoneDark: '#0f172a',
  stoneBase: '#1e293b',
  stoneMid: '#334155',
  stoneLight: '#475569',
  ironDeep: '#090d16',
  ironDark: '#1e293b',
  ironBase: '#334155',
  ironHighlight: '#64748b',
  ironSpec: '#94a3b8',
  cyanGlow: '#38bdf8',
  cyanBright: '#bae6fd',
  amberGlow: '#f59e0b',
  amberBright: '#fde047',
};

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const totalFrames = state?.frames || meta.frames;
  const frame = (state?.frame || 0) % totalFrames;
  // Open progress: 0 (closed/locked), 0.34, 0.70, 1.0 (fully raised/open)
  const openAmounts = [0, 0.34, 0.7, 1.0];
  const openT = openAmounts[Math.min(frame, openAmounts.length - 1)];

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Dark archway passage recess behind the iron gate
  ctx.fillStyle = '#050811';
  ctx.fillRect(14, 16, 68, 76);

  // Subtle floor threshold shadow
  const floorGrad = ctx.createLinearGradient(14, 80, 14, 94);
  floorGrad.addColorStop(0, 'rgba(15, 23, 42, 0.85)');
  floorGrad.addColorStop(1, 'rgba(30, 41, 59, 0.2)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(14, 80, 68, 12);

  // Clip gate bars inside the doorway opening so they retract smoothly upward into the lintel
  ctx.save();
  ctx.beginPath();
  ctx.rect(14, 16, 68, 76);
  ctx.clip();

  const liftY = -openT * 62;
  ctx.translate(0, liftY);

  // Vertical forged iron bars (5 bars)
  const barXs = [22, 35, 48, 61, 74];
  for (const bx of barXs) {
    const barGrad = ctx.createLinearGradient(bx - 3, 0, bx + 3, 0);
    barGrad.addColorStop(0, PALETTE.ironHighlight);
    barGrad.addColorStop(0.45, PALETTE.ironBase);
    barGrad.addColorStop(1, PALETTE.ironDeep);
    ctx.fillStyle = barGrad;
    ctx.fillRect(bx - 2.6, 16, 5.2, 68);
    ctx.strokeStyle = PALETTE.ironDeep;
    ctx.lineWidth = 1;
    ctx.strokeRect(bx - 2.6, 16, 5.2, 68);

    // Sharp spear finial at bottom of each bar
    ctx.beginPath();
    ctx.moveTo(bx - 3.2, 84);
    ctx.lineTo(bx + 3.2, 84);
    ctx.lineTo(bx, 91.5);
    ctx.closePath();
    ctx.fillStyle = PALETTE.ironSpec;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ironDeep;
    ctx.stroke();
  }

  // Horizontal forged iron crossbars with rivets
  const crossYs = [28, 52, 74];
  for (const cy of crossYs) {
    const cGrad = ctx.createLinearGradient(14, cy, 14, cy + 7);
    cGrad.addColorStop(0, PALETTE.ironHighlight);
    cGrad.addColorStop(0.4, PALETTE.ironBase);
    cGrad.addColorStop(1, PALETTE.ironDeep);
    ctx.fillStyle = cGrad;
    ctx.fillRect(14, cy, 68, 6.5);
    ctx.strokeStyle = PALETTE.ironDeep;
    ctx.lineWidth = 1.1;
    ctx.strokeRect(14, cy, 68, 6.5);

    for (const bx of barXs) {
      ctx.beginPath();
      ctx.arc(bx, cy + 3.25, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.ironSpec;
      ctx.fill();
    }
  }

  // Central Runic Seal Medallion (amber locked on frame 0 -> bright cyan unlocking on frames 1-3)
  const sealCx = w * 0.5;
  const sealCy = 55;
  const isLocked = frame === 0;
  const runePrimary = isLocked ? PALETTE.amberGlow : PALETTE.cyanGlow;
  const runeBright = isLocked ? PALETTE.amberBright : PALETTE.cyanBright;
  const runeAlpha = frame === 3 ? 0.45 : 0.95;

  ctx.save();
  ctx.globalAlpha = runeAlpha;
  const aura = ctx.createRadialGradient(sealCx, sealCy, 2, sealCx, sealCy, 18);
  aura.addColorStop(0, isLocked ? 'rgba(253, 224, 71, 0.52)' : 'rgba(56, 189, 248, 0.62)');
  aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(sealCx, sealCy, 18, 0, Math.PI * 2);
  ctx.fill();

  // Octagonal runic lock plate
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const px = sealCx + Math.cos(a) * 11;
    const py = sealCy + Math.sin(a) * 11;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#0b1324';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = runePrimary;
  ctx.stroke();

  // Inner glowing geometric diamond rune
  ctx.beginPath();
  ctx.moveTo(sealCx, sealCy - 6.5);
  ctx.lineTo(sealCx + 6.5, sealCy);
  ctx.lineTo(sealCx, sealCy + 6.5);
  ctx.lineTo(sealCx - 6.5, sealCy);
  ctx.closePath();
  ctx.strokeStyle = runeBright;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(sealCx, sealCy, 2.3, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  ctx.restore(); // End doorway clip

  // Left & Right carved stone gate pillars
  const drawPillar = (px) => {
    const pGrad = ctx.createLinearGradient(px, 0, px + 14, 0);
    pGrad.addColorStop(0, PALETTE.stoneLight);
    pGrad.addColorStop(0.5, PALETTE.stoneMid);
    pGrad.addColorStop(1, PALETTE.stoneDark);
    ctx.fillStyle = pGrad;
    ctx.fillRect(px, 12, 14, 80);
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(px, 12, 14, 80);

    // Masonry block seams
    ctx.strokeStyle = 'rgba(9, 13, 22, 0.72)';
    ctx.lineWidth = 1.1;
    for (let y = 28; y < 86; y += 16) {
      ctx.beginPath();
      ctx.moveTo(px + 1, y);
      ctx.lineTo(px + 13, y);
      ctx.stroke();
    }
  };
  drawPillar(2);
  drawPillar(80);

  // Heavy top stone lintel housing the retracted gate
  const lintelGrad = ctx.createLinearGradient(0, 2, 0, 18);
  lintelGrad.addColorStop(0, PALETTE.stoneLight);
  lintelGrad.addColorStop(0.55, PALETTE.stoneBase);
  lintelGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = lintelGrad;
  ctx.beginPath();
  ctx.roundRect(1, 3, 94, 15, 2.5);
  ctx.fill();
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Top highlight bevel on lintel
  ctx.beginPath();
  ctx.moveTo(4, 4.5);
  ctx.lineTo(92, 4.5);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.52)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Status crystal inlaid into the lintel keystone
  const crystalColor = frame === 0 ? PALETTE.amberGlow : PALETTE.cyanGlow;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 6);
  ctx.lineTo(w * 0.5 + 5, 10.5);
  ctx.lineTo(w * 0.5, 15);
  ctx.lineTo(w * 0.5 - 5, 10.5);
  ctx.closePath();
  ctx.fillStyle = crystalColor;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.restore();
}
