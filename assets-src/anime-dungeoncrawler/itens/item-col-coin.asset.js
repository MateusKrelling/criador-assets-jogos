export const meta = {
  id: 'item-col-coin',
  name: 'Moeda Col (Girando)',
  category: 'itens',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: false,
  animated: true,
  frames: 6,
  fps: 12,
  tags: ['item', 'currency', 'col', 'coin', 'hexagonal', 'animated', 'vrmmo', 'sao'],
  description:
    'Moeda hexagonal Col girando em 3D simulado com reflexo metálico azul-prateado e dourado em loop perfeito de 6 quadros.',
};

function traceHexagon(ctx, cx, cy, rx, ry) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    // Pointy-top hexagon for iconic Aincrad Col look
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const w = state?.width || meta.width;
  const h = state?.height || meta.height;
  const t = typeof state?.t === 'number' ? state.t : 0;

  const angle = t * Math.PI * 2;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const absCos = Math.abs(cosA);

  const cx = w * 0.5;
  // Subtle floating bob synchronized to a full double-cycle per spin
  const bobY = Math.sin(angle * 2) * 1.1;
  const cy = h * 0.46 + bobY;

  const baseR = 11.2;
  const faceRx = Math.max(1.3, baseR * absCos);
  const faceRy = baseR;

  // Ground contact shadow
  ctx.save();
  ctx.beginPath();
  const shadowRx = Math.max(3.5, 8.2 * (0.45 + 0.55 * absCos));
  ctx.ellipse(cx, h * 0.87, shadowRx, 2.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
  ctx.fill();
  ctx.restore();

  // Subtle ambient golden-cyan glow behind the coin
  ctx.save();
  const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 14);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.34)');
  glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
  glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3D extruded metallic edge thickness
  const edgeOffset = sinA * 2.8;
  const edgeDir = edgeOffset >= 0 ? 1 : -1;
  const backCx = cx - edgeOffset;

  // Draw coin side rim (extrusion body)
  ctx.save();
  const rimGrad = ctx.createLinearGradient(cx, cy - faceRy, cx, cy + faceRy);
  rimGrad.addColorStop(0, '#fef08a');
  rimGrad.addColorStop(0.35, '#d97706');
  rimGrad.addColorStop(0.68, '#475569');
  rimGrad.addColorStop(1, '#1e293b');

  traceHexagon(ctx, backCx, cy, faceRx, faceRy);
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.25;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Connect top and bottom vertices to give solid 3D edge feel when angled
  if (Math.abs(edgeOffset) > 0.4) {
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.moveTo(backCx, cy - faceRy);
    ctx.lineTo(cx, cy - faceRy);
    ctx.lineTo(cx + edgeDir * faceRx * 0.866, cy - faceRy * 0.5);
    ctx.lineTo(cx + edgeDir * faceRx * 0.866, cy + faceRy * 0.5);
    ctx.lineTo(cx, cy + faceRy);
    ctx.lineTo(backCx, cy + faceRy);
    ctx.lineTo(backCx + edgeDir * faceRx * 0.866, cy + faceRy * 0.5);
    ctx.lineTo(backCx + edgeDir * faceRx * 0.866, cy - faceRy * 0.5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Front face metallic gradient (gold-silver-blue anime sheen)
  ctx.save();
  const sheenShift = sinA * 0.35;
  const faceGrad = ctx.createLinearGradient(
    cx - faceRx,
    cy - faceRy,
    cx + faceRx,
    cy + faceRy
  );
  if (cosA >= 0) {
    // Primary gold-silver face
    faceGrad.addColorStop(0, '#fef9c3');
    faceGrad.addColorStop(Math.max(0.15, Math.min(0.85, 0.35 + sheenShift)), '#fbbf24');
    faceGrad.addColorStop(0.72, '#e2e8f0');
    faceGrad.addColorStop(1, '#38bdf8');
  } else {
    // Reverse silver-blue-gold face
    faceGrad.addColorStop(0, '#e0f2fe');
    faceGrad.addColorStop(Math.max(0.15, Math.min(0.85, 0.38 - sheenShift)), '#94a3b8');
    faceGrad.addColorStop(0.7, '#f59e0b');
    faceGrad.addColorStop(1, '#fef08a');
  }

  traceHexagon(ctx, cx, cy, faceRx, faceRy);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.3;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Inner beveled hexagonal rim & engraved Col emblem (only visible when not edge-on)
  if (absCos > 0.22) {
    // Inner metallic border
    traceHexagon(ctx, cx, cy, faceRx * 0.78, faceRy * 0.78);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    // Recessed inner core
    traceHexagon(ctx, cx, cy, faceRx * 0.68, faceRy * 0.68);
    const innerGrad = ctx.createLinearGradient(cx, cy - faceRy * 0.68, cx, cy + faceRy * 0.68);
    innerGrad.addColorStop(0, '#1e3a8a');
    innerGrad.addColorStop(0.5, '#0f172a');
    innerGrad.addColorStop(1, '#334155');
    ctx.fillStyle = innerGrad;
    ctx.fill();

    // Stylized Col emblem ("C" + central diamond)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(absCos, 1);

    ctx.beginPath();
    ctx.arc(0, 0, 4.1, 0.55, Math.PI * 2 - 0.55);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.65;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Center sky-blue crystal dot inside the C
    ctx.beginPath();
    ctx.moveTo(0, -1.8);
    ctx.lineTo(1.6, 0);
    ctx.lineTo(0, 1.8);
    ctx.lineTo(-1.6, 0);
    ctx.closePath();
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.restore();

    // Sweeping specular diagonal glint clipped to coin face
    ctx.save();
    traceHexagon(ctx, cx, cy, faceRx * 0.94, faceRy * 0.94);
    ctx.clip();
    const glintX = cx + sinA * (faceRx * 1.4);
    ctx.beginPath();
    ctx.moveTo(glintX - 2.2, cy - faceRy);
    ctx.lineTo(glintX + 1.4, cy - faceRy);
    ctx.lineTo(glintX - 2.8, cy + faceRy);
    ctx.lineTo(glintX - 6.4, cy + faceRy);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.fill();
    ctx.restore();
  } else {
    // Crisp bright edge-on glint highlight
    ctx.beginPath();
    ctx.moveTo(cx, cy - faceRy * 0.72);
    ctx.lineTo(cx, cy + faceRy * 0.72);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();

  // Animated anime star glint at top-right (perfect loop)
  const starPulse = 0.5 + 0.5 * Math.cos(angle * 2);
  if (starPulse > 0.25) {
    const sx = cx + 8.5;
    const sy = cy - 7.5;
    const sr = 2.4 * starPulse;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(sx, sy - sr);
    ctx.lineTo(sx + sr * 0.28, sy - sr * 0.28);
    ctx.lineTo(sx + sr, sy);
    ctx.lineTo(sx + sr * 0.28, sy + sr * 0.28);
    ctx.lineTo(sx, sy + sr);
    ctx.lineTo(sx - sr * 0.28, sy + sr * 0.28);
    ctx.lineTo(sx - sr, sy);
    ctx.lineTo(sx - sr * 0.28, sy - sr * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
