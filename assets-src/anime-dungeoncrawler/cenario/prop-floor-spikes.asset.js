export const meta = {
  id: 'prop-floor-spikes',
  name: 'Dungeon Retractable Floor Spikes',
  category: 'cenario',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 4,
  tags: ['cenario', 'prop', 'trap', 'spikes', 'dungeon', 'hazard', 'animated'],
  description:
    'Armadilha de espinhos retráteis metálicos no piso das catacumbas: frame 0 recolhida com fendas, frame 1 aviso luminoso âmbar, frames 2-3 lanças metálicas disparadas com brilho especular.',
};

const PALETTE = {
  plateDark: '#0f172a',
  plateBase: '#1e293b',
  plateMid: '#334155',
  plateRim: '#475569',
  slotDeep: '#050811',
  amberGlow: '#f59e0b',
  amberBright: '#fde047',
  steelDark: '#334155',
  steelMid: '#94a3b8',
  steelLight: '#e2e8f0',
  steelTip: '#ffffff',
};

const SPIKE_SLOTS = [
  { x: 18, y: 18 },
  { x: 46, y: 18 },
  { x: 32, y: 32 },
  { x: 18, y: 46 },
  { x: 46, y: 46 },
];

function drawSpike(ctx, sx, sy, extend, highlightAlpha) {
  const height = 17 * extend;
  const baseHalfW = 4.2;

  // Metallic shadow cast down-right
  ctx.beginPath();
  ctx.moveTo(sx - baseHalfW * 0.7, sy);
  ctx.lineTo(sx + baseHalfW * 0.7, sy);
  ctx.lineTo(sx + height * 0.55, sy + height * 0.28);
  ctx.closePath();
  ctx.fillStyle = 'rgba(2, 6, 23, 0.52)';
  ctx.fill();

  // Left lit metallic facet
  ctx.beginPath();
  ctx.moveTo(sx - baseHalfW, sy);
  ctx.lineTo(sx, sy - height);
  ctx.lineTo(sx, sy + 1.4);
  ctx.closePath();
  const leftGrad = ctx.createLinearGradient(sx - baseHalfW, sy, sx, sy - height);
  leftGrad.addColorStop(0, PALETTE.steelMid);
  leftGrad.addColorStop(0.65, PALETTE.steelLight);
  leftGrad.addColorStop(1, PALETTE.steelTip);
  ctx.fillStyle = leftGrad;
  ctx.fill();

  // Right shaded metallic facet
  ctx.beginPath();
  ctx.moveTo(sx + baseHalfW, sy);
  ctx.lineTo(sx, sy - height);
  ctx.lineTo(sx, sy + 1.4);
  ctx.closePath();
  const rightGrad = ctx.createLinearGradient(sx, sy - height, sx + baseHalfW, sy);
  rightGrad.addColorStop(0, PALETTE.steelMid);
  rightGrad.addColorStop(0.55, '#475569');
  rightGrad.addColorStop(1, PALETTE.steelDark);
  ctx.fillStyle = rightGrad;
  ctx.fill();

  // Crisp anime metallic outline
  ctx.beginPath();
  ctx.moveTo(sx - baseHalfW, sy);
  ctx.lineTo(sx, sy - height);
  ctx.lineTo(sx + baseHalfW, sy);
  ctx.closePath();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.05;
  ctx.stroke();

  // Glint star on spike tip
  if (highlightAlpha > 0.05) {
    const ty = sy - height + 1.5;
    const r = 3.2 * highlightAlpha;
    ctx.save();
    ctx.translate(sx, ty);
    ctx.fillStyle = `rgba(255, 255, 255, ${highlightAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.28, -r * 0.28);
    ctx.lineTo(r, 0);
    ctx.lineTo(r * 0.28, r * 0.28);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.28, r * 0.28);
    ctx.lineTo(-r, 0);
    ctx.lineTo(-r * 0.28, -r * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const frame = (state?.frame || 0) % (state?.frames || meta.frames);

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Recessed iron floor trap plate
  const pad = 4;
  const pw = w - pad * 2;
  const ph = h - pad * 2;
  const plateGrad = ctx.createLinearGradient(pad, pad, pad + pw, pad + ph);
  plateGrad.addColorStop(0, PALETTE.plateMid);
  plateGrad.addColorStop(0.5, PALETTE.plateBase);
  plateGrad.addColorStop(1, PALETTE.plateDark);

  ctx.beginPath();
  ctx.roundRect(pad, pad, pw, ph, 5);
  ctx.fillStyle = plateGrad;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';
  ctx.stroke();

  // Inner metallic bevel
  ctx.beginPath();
  ctx.roundRect(pad + 2.5, pad + 2.5, pw - 5, ph - 5, 3.5);
  ctx.strokeStyle = frame === 1 ? 'rgba(245, 158, 11, 0.72)' : 'rgba(100, 116, 139, 0.35)';
  ctx.lineWidth = frame === 1 ? 1.5 : 1.0;
  ctx.stroke();

  // Corner bolts
  const bolts = [
    [10, 10],
    [w - 10, 10],
    [10, h - 10],
    [w - 10, h - 10],
  ];
  for (const [bx, by] of bolts) {
    ctx.beginPath();
    ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.plateRim;
    ctx.fill();
    ctx.strokeStyle = PALETTE.plateDark;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Frame 1: Amber warning telegraph glow across plate & slots
  if (frame === 1) {
    const warnGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, 28);
    warnGrad.addColorStop(0, 'rgba(253, 224, 71, 0.32)');
    warnGrad.addColorStop(0.6, 'rgba(245, 158, 11, 0.18)');
    warnGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = warnGrad;
    ctx.fillRect(pad, pad, pw, ph);
  }

  // Draw the 5 circular spike sockets
  for (const slot of SPIKE_SLOTS) {
    ctx.beginPath();
    ctx.ellipse(slot.x, slot.y, 5.6, 4.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.slotDeep;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = frame === 1 ? PALETTE.amberGlow : PALETTE.plateRim;
    ctx.stroke();

    if (frame === 1) {
      // Glowing amber warning core & emerging tip glint
      const sg = ctx.createRadialGradient(slot.x, slot.y, 0.5, slot.x, slot.y, 6);
      sg.addColorStop(0, PALETTE.amberBright);
      sg.addColorStop(0.6, 'rgba(245, 158, 11, 0.55)');
      sg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(slot.x, slot.y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw spikes according to animation state
  // Frame 0: retracted
  // Frame 1: warning telegraph with tiny peeking steel tips
  // Frame 2: rapid burst extension (82%) with bright flash
  // Frame 3: fully locked extended spears (100%) with sharp gleam
  if (frame === 1) {
    for (const slot of SPIKE_SLOTS) {
      drawSpike(ctx, slot.x, slot.y, 0.24, 0.2);
    }
  } else if (frame === 2) {
    for (const slot of SPIKE_SLOTS) {
      drawSpike(ctx, slot.x, slot.y, 0.82, 0.95);
    }
  } else if (frame === 3) {
    for (const slot of SPIKE_SLOTS) {
      drawSpike(ctx, slot.x, slot.y, 1.0, 0.72);
    }
  }

  ctx.restore();
}
