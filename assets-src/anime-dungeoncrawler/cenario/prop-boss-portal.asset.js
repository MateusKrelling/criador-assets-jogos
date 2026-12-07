export const meta = {
  id: 'prop-boss-portal',
  name: 'Cobalt Boss Gate & Ascension Portal',
  category: 'cenario',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  tags: ['cenario', 'prop', 'boss', 'portal', 'gate', 'cobalt', 'runes', 'aincrad', 'animated'],
  description:
    'Monumental Portão Duplo de Cobalto / Portal de Ascensão com arco esculpido de pedra antiga, anéis rúnicos giratórios e vórtice azul-cobalto luminoso em loop perfeito.',
};

const PALETTE = {
  outline: '#060a14',
  stoneDeep: '#0f172a',
  stoneDark: '#1e293b',
  stoneMid: '#334155',
  stoneLight: '#475569',
  stoneRim: '#64748b',
  cobaltDeep: '#172554',
  cobaltDark: '#1d4ed8',
  cobaltBase: '#2563eb',
  cobaltBright: '#3b82f6',
  cyanGlow: '#38bdf8',
  cyanBright: '#bae6fd',
  white: '#ffffff',
  goldAccent: '#f59e0b',
};

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const totalFrames = state?.frames || meta.frames;
  const frame = (state?.frame || 0) % totalFrames;
  const phase = (frame / totalFrames) * Math.PI * 2;

  const cx = w * 0.5;
  const portalCy = 70;
  const archR = 37;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Ambient cobalt energy aura radiating from the portal
  const pulse = 0.88 + Math.sin(phase) * 0.12;
  const outerAura = ctx.createRadialGradient(cx, portalCy, 10, cx, portalCy, 62);
  outerAura.addColorStop(0, `rgba(56, 189, 248, ${(0.36 * pulse).toFixed(3)})`);
  outerAura.addColorStop(0.55, `rgba(37, 99, 235, ${(0.18 * pulse).toFixed(3)})`);
  outerAura.addColorStop(1, 'rgba(29, 78, 216, 0)');
  ctx.fillStyle = outerAura;
  ctx.fillRect(0, 0, w, h);

  // Stepped ceremonial stone dais at the base
  const daisGrad = ctx.createLinearGradient(12, 110, 116, 124);
  daisGrad.addColorStop(0, PALETTE.stoneLight);
  daisGrad.addColorStop(0.5, PALETTE.stoneMid);
  daisGrad.addColorStop(1, PALETTE.stoneDeep);
  ctx.fillStyle = daisGrad;
  ctx.beginPath();
  ctx.roundRect(10, 112, 108, 12, 3);
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Inner luminous cobalt portal vortex (clipped to arched opening)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, 54, archR, Math.PI, 0, false);
  ctx.lineTo(cx + archR, 113);
  ctx.lineTo(cx - archR, 113);
  ctx.closePath();
  ctx.clip();

  // Deep cobalt cosmic void background
  const vortexBg = ctx.createRadialGradient(cx, portalCy, 4, cx, portalCy, 48);
  vortexBg.addColorStop(0, PALETTE.white);
  vortexBg.addColorStop(0.18, PALETTE.cyanBright);
  vortexBg.addColorStop(0.45, PALETTE.cobaltBright);
  vortexBg.addColorStop(0.78, PALETTE.cobaltDark);
  vortexBg.addColorStop(1, PALETTE.cobaltDeep);
  ctx.fillStyle = vortexBg;
  ctx.fillRect(cx - archR - 2, 14, archR * 2 + 4, 102);

  // Swirling cobalt-cyan energy spiral arms (perfect 8-frame loop)
  ctx.save();
  ctx.translate(cx, portalCy);
  for (let arm = 0; arm < 4; arm++) {
    const baseAngle = phase + (arm * Math.PI) / 2;
    ctx.beginPath();
    for (let s = 0; s <= 18; s++) {
      const st = s / 18;
      const r = 4 + st * 38;
      const a = baseAngle + st * 2.1;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r * 1.12;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = arm % 2 === 0 ? 'rgba(186, 230, 253, 0.72)' : 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = arm % 2 === 0 ? 2.6 : 1.8;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Rotating geometric VRMMO runic ring inside portal
  ctx.rotate(-phase * 0.5);
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.65)';
  ctx.lineWidth = 1.3;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // 8 rotating runic ticks on the ring
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x1 = Math.cos(a) * 21;
    const y1 = Math.sin(a) * 21;
    const x2 = Math.cos(a) * 29;
    const y2 = Math.sin(a) * 29;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  ctx.restore();

  // Pulsing central ascension core
  const coreR = 8.5 + Math.sin(phase * 2) * 1.5;
  const coreGrad = ctx.createRadialGradient(cx, portalCy, 1, cx, portalCy, coreR * 2.1);
  coreGrad.addColorStop(0, PALETTE.white);
  coreGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.7)');
  coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(cx, portalCy, coreR * 2.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // End arched portal clip

  // Monumental carved stone outer arch frame
  ctx.beginPath();
  ctx.arc(cx, 54, archR + 13, Math.PI, 0, false);
  ctx.lineTo(cx + archR + 13, 113);
  ctx.lineTo(cx + archR, 113);
  ctx.lineTo(cx + archR, 54);
  ctx.arc(cx, 54, archR, 0, Math.PI, true);
  ctx.lineTo(cx - archR, 113);
  ctx.lineTo(cx - archR - 13, 113);
  ctx.closePath();

  const frameGrad = ctx.createLinearGradient(14, 10, 114, 114);
  frameGrad.addColorStop(0, PALETTE.stoneLight);
  frameGrad.addColorStop(0.45, PALETTE.stoneMid);
  frameGrad.addColorStop(1, PALETTE.stoneDeep);
  ctx.fillStyle = frameGrad;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = PALETTE.outline;
  ctx.stroke();

  // Cobalt metallic inner arch trim
  ctx.beginPath();
  ctx.arc(cx, 54, archR + 1.5, Math.PI, 0, false);
  ctx.lineTo(cx + archR + 1.5, 113);
  ctx.moveTo(cx - archR - 1.5, 54);
  ctx.lineTo(cx - archR - 1.5, 113);
  ctx.strokeStyle = PALETTE.cyanGlow;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Carved glowing runic nodes along the stone arch
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    const rx = cx + Math.cos(a) * (archR + 6.8);
    const ry = 54 + Math.sin(a) * (archR + 6.8);
    const glow = 0.55 + 0.45 * Math.sin(phase - i * 0.9);
    ctx.beginPath();
    ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(186, 230, 253, ${glow.toFixed(2)})`;
    ctx.fill();
    ctx.strokeStyle = PALETTE.cobaltBase;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Ornate Keystone Crest at apex of the arch
  ctx.beginPath();
  ctx.moveTo(cx, 2);
  ctx.lineTo(cx + 10, 11);
  ctx.lineTo(cx + 7, 21);
  ctx.lineTo(cx - 7, 21);
  ctx.lineTo(cx - 10, 11);
  ctx.closePath();
  const keyGrad = ctx.createLinearGradient(cx - 10, 2, cx + 10, 21);
  keyGrad.addColorStop(0, PALETTE.stoneRim);
  keyGrad.addColorStop(0.5, PALETTE.stoneMid);
  keyGrad.addColorStop(1, PALETTE.stoneDark);
  ctx.fillStyle = keyGrad;
  ctx.fill();
  ctx.strokeStyle = PALETTE.outline;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Glowing Cobalt Keystone Diamond
  ctx.beginPath();
  ctx.moveTo(cx, 6);
  ctx.lineTo(cx + 4.5, 11.5);
  ctx.lineTo(cx, 17);
  ctx.lineTo(cx - 4.5, 11.5);
  ctx.closePath();
  ctx.fillStyle = PALETTE.cyanGlow;
  ctx.fill();
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Twin side pillar plinths with subtle gold accents
  for (const side of [-1, 1]) {
    const px = cx + side * (archR + 7) - 8;
    ctx.fillStyle = PALETTE.stoneMid;
    ctx.fillRect(px, 102, 16, 11);
    ctx.strokeStyle = PALETTE.outline;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(px, 102, 16, 11);

    ctx.fillStyle = PALETTE.goldAccent;
    ctx.fillRect(px + 2, 104, 12, 2);
  }

  ctx.restore();
}
