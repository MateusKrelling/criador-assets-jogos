export const meta = {
  id: 'prop-treasure-chest',
  name: 'Aincrad Ornate Treasure Chest',
  category: 'cenario',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 4,
  tags: ['cenario', 'prop', 'chest', 'treasure', 'loot', 'aincrad', 'gold', 'animated'],
  description:
    'Baú ornamentado medieval-futurista de madeira escura e frisos dourados abrindo nos 4 frames com feixe luminoso ciano-dourado estilo drop de VRMMO.',
};

const PALETTE = {
  outline: '#090d16',
  woodDeep: '#2e1608',
  woodDark: '#451a03',
  woodMid: '#6b2f10',
  woodLight: '#92400e',
  goldDeep: '#b45309',
  goldBase: '#d97706',
  goldBright: '#f59e0b',
  goldSpec: '#fef08a',
  cyanGlow: '#38bdf8',
  cyanBright: '#bae6fd',
  white: '#ffffff',
};

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const totalFrames = state?.frames || meta.frames;
  const frame = (state?.frame || 0) % totalFrames;
  // Opening progression across 4 frames: closed, slightly cracked, half open, wide open with full beam
  const openLevels = [0, 0.25, 0.65, 1.0];
  const openT = openLevels[Math.min(frame, openLevels.length - 1)];

  const cx = w * 0.5;
  const baseX = 7;
  const baseY = 23;
  const baseW = 34;
  const baseH = 18;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Ground contact shadow
  ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, 42.5, 19, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Back interior dark cavity (visible once lid begins lifting)
  if (openT > 0.05) {
    ctx.fillStyle = '#07101f';
    ctx.fillRect(baseX + 2, baseY - 4 * openT, baseW - 4, 8);
  }

  // Luminous cyan-gold loot beam rising from inside the chest
  if (openT > 0.1) {
    ctx.save();
    const beamH = 12 + openT * 14;
    const spread = 4 + openT * 9;
    const beamGrad = ctx.createLinearGradient(cx, baseY + 2, cx, baseY - beamH);
    beamGrad.addColorStop(0, `rgba(254, 240, 138, ${(0.88 * openT).toFixed(2)})`);
    beamGrad.addColorStop(0.42, `rgba(56, 189, 248, ${(0.62 * openT).toFixed(2)})`);
    beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(baseX + 5, baseY + 2);
    ctx.lineTo(baseX + baseW - 5, baseY + 2);
    ctx.lineTo(cx + spread + 10, baseY - beamH);
    ctx.lineTo(cx - spread - 10, baseY - beamH);
    ctx.closePath();
    ctx.fill();

    // Inner bright core glow
    const coreGrad = ctx.createRadialGradient(cx, baseY + 1, 1, cx, baseY - 2, 13 * openT);
    coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    coreGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.55)');
    coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, baseY - 1, 13 * openT, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Chest upper lid (tilting/lifting backward with openT)
  const lidLift = openT * 9.5;
  const lidH = 11 - openT * 3.2;
  const lidY = baseY - lidH + 1 - lidLift;

  const lidGrad = ctx.createLinearGradient(baseX, lidY, baseX, lidY + lidH);
  lidGrad.addColorStop(0, PALETTE.woodLight);
  lidGrad.addColorStop(0.55, PALETTE.woodMid);
  lidGrad.addColorStop(1, PALETTE.woodDark);

  ctx.beginPath();
  ctx.roundRect(baseX - 0.5, lidY, baseW + 1, lidH, [5, 5, 1.5, 1.5]);
  ctx.fillStyle = lidGrad;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = PALETTE.outline;
  ctx.stroke();

  // Golden ornamental straps on lid
  const drawGoldStrap = (sx, sy, sw, sh) => {
    const gGrad = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    gGrad.addColorStop(0, PALETTE.goldSpec);
    gGrad.addColorStop(0.45, PALETTE.goldBright);
    gGrad.addColorStop(1, PALETTE.goldDeep);
    ctx.fillStyle = gGrad;
    ctx.fillRect(sx, sy, sw, sh);
    ctx.strokeStyle = PALETTE.outline;
    ctx.lineWidth = 0.8;
    ctx.strokeRect(sx, sy, sw, sh);
  };

  drawGoldStrap(baseX + 3.5, lidY + 0.5, 4.2, lidH - 1);
  drawGoldStrap(baseX + baseW - 7.7, lidY + 0.5, 4.2, lidH - 1);

  // Specular edge on lid top
  ctx.beginPath();
  ctx.moveTo(baseX + 3, lidY + 1.4);
  ctx.lineTo(baseX + baseW - 3, lidY + 1.4);
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.48)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Chest lower body box
  const bodyGrad = ctx.createLinearGradient(baseX, baseY, baseX, baseY + baseH);
  bodyGrad.addColorStop(0, PALETTE.woodMid);
  bodyGrad.addColorStop(0.6, PALETTE.woodDark);
  bodyGrad.addColorStop(1, PALETTE.woodDeep);

  ctx.beginPath();
  ctx.roundRect(baseX, baseY, baseW, baseH, [1.5, 1.5, 3.5, 3.5]);
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = PALETTE.outline;
  ctx.stroke();

  // Horizontal wood plank seam
  ctx.beginPath();
  ctx.moveTo(baseX + 1, baseY + baseH * 0.52);
  ctx.lineTo(baseX + baseW - 1, baseY + baseH * 0.52);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Golden side trim bands & bottom corner brackets
  drawGoldStrap(baseX + 3.5, baseY, 4.2, baseH);
  drawGoldStrap(baseX + baseW - 7.7, baseY, 4.2, baseH);
  drawGoldStrap(baseX, baseY, baseW, 3.2);

  // Futuristic-medieval central diamond clasp with glowing cyan crystal
  const claspY = baseY + 3.5;
  ctx.beginPath();
  ctx.moveTo(cx, claspY - 4.5);
  ctx.lineTo(cx + 5.2, claspY);
  ctx.lineTo(cx, claspY + 5.2);
  ctx.lineTo(cx - 5.2, claspY);
  ctx.closePath();
  const claspGrad = ctx.createLinearGradient(cx - 5, claspY - 4, cx + 5, claspY + 5);
  claspGrad.addColorStop(0, PALETTE.goldSpec);
  claspGrad.addColorStop(0.5, PALETTE.goldBright);
  claspGrad.addColorStop(1, PALETTE.goldDeep);
  ctx.fillStyle = claspGrad;
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Cyan VRMMO core gem in clasp
  ctx.beginPath();
  ctx.arc(cx, claspY + 0.3, 2.0, 0, Math.PI * 2);
  ctx.fillStyle = openT > 0 ? PALETTE.white : PALETTE.cyanGlow;
  ctx.fill();

  // Rising diamond sparkles on open frames (frames 2 & 3)
  if (frame >= 2) {
    const sparks =
      frame === 2
        ? [
            [cx - 8, 12, 2.6],
            [cx + 7, 10, 2.2],
          ]
        : [
            [cx - 11, 8, 3.0],
            [cx + 10, 6, 3.2],
            [cx, 4, 3.6],
          ];
    for (const [sx, sy, sz] of sparks) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = PALETTE.white;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.3, -sz * 0.3);
      ctx.lineTo(sz, 0);
      ctx.lineTo(sz * 0.3, sz * 0.3);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.3, sz * 0.3);
      ctx.lineTo(-sz, 0);
      ctx.lineTo(-sz * 0.3, -sz * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}
