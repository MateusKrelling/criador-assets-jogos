export const meta = {
  id: 'ruin-stalker',
  name: 'Ruin Stalker',
  category: 'inimigos',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 6,
  tags: ['anime', 'enemy', 'beast', 'stalker', 'shadow', 'floor1', 'aincrad'],
  description:
    'Besta sombria ágil das catacumbas estilo anime: corpo esguio azul-violeta escuro, crina sombria, olhos âmbar brilhantes, garras longas com reflexo carmesim/âmbar e cauda ondulante.',
};

const PALETTE = {
  outline: '#070912',
  bodyDeep: '#13112c',
  bodyDark: '#1e1b4b',
  bodyMid: '#312e81',
  bodyHighlight: '#4338ca',
  maneDark: '#0f0c24',
  maneMid: '#2e1065',
  maneRim: '#6366f1',
  amberBright: '#fef08a',
  amberGlow: '#f59e0b',
  amberDeep: '#d97706',
  crimsonGlow: '#ef4444',
  crimsonBright: '#fca5a5',
  clawBase: '#cbd5e1',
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
  const sin2P = Math.sin(phase * 2);

  // Predatory crouched breathing & sinuous shadow-beast dynamics
  const breathY = sinP * 1.5;
  const headShiftY = Math.sin(phase - 0.3) * 1.3;
  const tailWaveA = sinP * 4.8;
  const tailWaveB = cosP * 4.2;
  const maneWave = Math.sin(phase - 0.7) * 2.2;
  const clawGleam = 0.5 + 0.5 * Math.sin(phase * 2 + 0.6);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground shadow with eerie dark-violet aura edge
  ctx.save();
  const sGrad = ctx.createRadialGradient(33, 55.5, 3, 33, 55.5, 22);
  sGrad.addColorStop(0, 'rgba(15, 12, 36, 0.62)');
  sGrad.addColorStop(0.65, 'rgba(49, 46, 129, 0.28)');
  sGrad.addColorStop(1, 'rgba(49, 46, 129, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(33, 55.5, 21.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Sinuous Undulating Barbed Shadow Tail (perfect sine loop)
  ctx.save();
  const tx0 = 19.5;
  const ty0 = 37.5 + breathY * 0.6;
  const tx1 = 10.5;
  const ty1 = 31.5 + tailWaveA * 0.55;
  const tx2 = 5.0;
  const ty2 = 24.5 + tailWaveB * 0.7;
  const tipX = 7.5 + sinP * 2.4;
  const tipY = 16.5 + tailWaveA * 0.65;

  drawPath(
    ctx,
    () => {
      ctx.moveTo(tx0, ty0 - 2.0);
      ctx.bezierCurveTo(tx1, ty1 - 3.2, tx2 - 2.2, ty2, tipX, tipY);
      ctx.bezierCurveTo(tx2 + 2.8, ty2 + 1.5, tx1 + 3.2, ty1 + 2.6, tx0 + 1.5, ty0 + 2.6);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDeep, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Sharp violet energy barb at tail tip
  drawPath(
    ctx,
    () => {
      ctx.moveTo(tipX - 2.2, tipY + 1.4);
      ctx.lineTo(tipX + 2.8, tipY - 4.2);
      ctx.lineTo(tipX + 3.2, tipY + 2.2);
      ctx.closePath();
    },
    { fill: PALETTE.bodyHighlight, stroke: PALETTE.outline, lineWidth: 1.0 }
  );
  // Tail rim highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(tx0 - 0.5, ty0 - 1.2);
      ctx.bezierCurveTo(tx1 + 0.5, ty1 - 2.0, tx2 - 0.8, ty2, tipX + 0.8, tipY - 1.2);
    },
    { stroke: PALETTE.maneRim, lineWidth: 0.9 }
  );
  ctx.restore();

  // 3. Back Hind & Fore Legs (far side, deep shadow)
  ctx.save();
  // Far hind leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 39 + breathY * 0.5);
      ctx.lineTo(15.5, 46.5);
      ctx.lineTo(19.0, 54.5);
      ctx.lineTo(23.2, 54.5);
      ctx.lineTo(20.5, 47.2);
      ctx.lineTo(26.5, 40.5 + breathY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDeep, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Far foreleg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(39, 36 + breathY * 0.7);
      ctx.lineTo(44.5, 46.0);
      ctx.lineTo(48.5, 53.5);
      ctx.lineTo(44.2, 54.0);
      ctx.lineTo(39.8, 46.2);
      ctx.lineTo(35.8, 38.5 + breathY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDeep, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  ctx.restore();

  // 4. Sleek Predatory Blue-Violet Body & Rippling Shadow Mane
  ctx.save();
  // Flowing jagged shadow mane rising from spine & neck
  drawPath(
    ctx,
    () => {
      ctx.moveTo(18.5, 36.5 + breathY * 0.6);
      ctx.lineTo(15.0 + maneWave * 0.4, 30.2 + breathY * 0.6);
      ctx.lineTo(21.5, 31.8 + breathY * 0.7);
      ctx.lineTo(21.2 + maneWave * 0.6, 24.5 + breathY * 0.8);
      ctx.lineTo(27.5, 28.0 + breathY * 0.8);
      ctx.lineTo(28.5 + maneWave * 0.7, 20.5 + breathY * 0.9);
      ctx.lineTo(34.5, 25.5 + breathY);
      ctx.lineTo(36.8 + maneWave * 0.5, 19.5 + headShiftY);
      ctx.lineTo(41.5, 26.8 + headShiftY);
      ctx.lineTo(38.0, 35.5 + breathY);
      ctx.lineTo(20.0, 39.5 + breathY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.maneMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Subtle indigo highlight along mane spikes
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.4 + maneWave * 0.55, 26.2 + breathY * 0.8);
      ctx.lineTo(27.5, 29.2 + breathY * 0.8);
      ctx.moveTo(29.4 + maneWave * 0.65, 22.4 + breathY * 0.9);
      ctx.lineTo(34.2, 26.6 + breathY);
    },
    { stroke: PALETTE.maneRim, lineWidth: 1.0 }
  );

  // Sleek panther/lupine torso arched low to pounce
  drawPath(
    ctx,
    () => {
      ctx.moveTo(18.0, 38.5 + breathY * 0.6);
      ctx.quadraticCurveTo(28.5, 27.5 + breathY, 41.5, 30.2 + breathY);
      ctx.quadraticCurveTo(45.5, 34.5 + breathY, 42.2, 40.2 + breathY * 0.8);
      ctx.quadraticCurveTo(32.5, 42.5 + breathY * 0.7, 25.5, 42.2 + breathY * 0.6);
      ctx.quadraticCurveTo(19.5, 43.2 + breathY * 0.6, 18.0, 38.5 + breathY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Cel-shaded lit muscle flank & shoulder highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.5, 36.8 + breathY * 0.65);
      ctx.quadraticCurveTo(30.0, 29.5 + breathY, 40.8, 31.6 + breathY);
      ctx.quadraticCurveTo(36.0, 36.2 + breathY * 0.85, 23.0, 38.8 + breathY * 0.65);
      ctx.closePath();
    },
    { fill: PALETTE.bodyMid }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31.5, 31.2 + breathY);
      ctx.quadraticCurveTo(36.5, 30.8 + breathY, 40.2, 32.8 + breathY);
      ctx.quadraticCurveTo(35.8, 33.4 + breathY, 31.5, 31.2 + breathY);
      ctx.closePath();
    },
    { fill: PALETTE.bodyHighlight }
  );
  ctx.restore();

  // 5. Near Hind Leg & Tensed Foreleg with Razor-Sharp Crimson/Amber Claws
  ctx.save();
  // Near muscular haunch & hind leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(19.5, 37.5 + breathY * 0.6);
      ctx.quadraticCurveTo(14.0, 41.5, 16.5, 47.2);
      ctx.lineTo(13.2, 54.8);
      ctx.lineTo(18.5, 55.2);
      ctx.lineTo(22.2, 47.5);
      ctx.lineTo(25.8, 41.2 + breathY * 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.bodyMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Near crouched foreleg poised to slash
  drawPath(
    ctx,
    () => {
      ctx.moveTo(36.2, 35.0 + breathY * 0.85);
      ctx.quadraticCurveTo(42.2, 39.5 + breathY * 0.5, 42.5, 46.8);
      ctx.lineTo(39.0, 54.5);
      ctx.lineTo(44.2, 54.8);
      ctx.lineTo(46.8, 46.2);
      ctx.quadraticCurveTo(45.5, 38.5 + breathY * 0.6, 41.2, 34.5 + breathY * 0.85);
      ctx.closePath();
    },
    { fill: PALETTE.bodyMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Long razor-sharp claws with crimson/amber predatory reflection
  const drawClawCluster = (px, py, scale = 1) => {
    for (let i = 0; i < 3; i++) {
      const cy = py + i * 1.1 * scale;
      const cx = px + i * 1.6 * scale;
      drawPath(
        ctx,
        () => {
          ctx.moveTo(cx, cy - 0.9 * scale);
          ctx.quadraticCurveTo(cx + 4.8 * scale, cy - 0.5 * scale, cx + 6.4 * scale, cy + 2.2 * scale);
          ctx.quadraticCurveTo(cx + 3.2 * scale, cy + 1.2 * scale, cx - 0.4 * scale, cy + 0.9 * scale);
          ctx.closePath();
        },
        { fill: PALETTE.clawBase, stroke: PALETTE.outline, lineWidth: 0.95 }
      );
      // Crimson-amber glint on sharp claw edge
      drawPath(
        ctx,
        () => {
          ctx.moveTo(cx + 1.0 * scale, cy - 0.4 * scale);
          ctx.quadraticCurveTo(cx + 4.2 * scale, cy - 0.1 * scale, cx + 5.8 * scale, cy + 1.8 * scale);
        },
        { stroke: i === 1 ? PALETTE.amberGlow : PALETTE.crimsonGlow, lineWidth: 0.9 }
      );
    }
  };
  drawClawCluster(42.8, 53.0, 1.05);
  drawClawCluster(17.5, 53.8, 0.85);

  // Subtle claw gleam twinkle
  if (clawGleam > 0.4) {
    const g = (clawGleam - 0.4) / 0.6;
    ctx.strokeStyle = `rgba(254, 240, 138, ${(g * 0.9).toFixed(3)})`;
    ctx.lineWidth = 1.0;
    const gx = 49.5;
    const gy = 55.2;
    const gl = 2.8 * g;
    ctx.beginPath();
    ctx.moveTo(gx - gl, gy);
    ctx.lineTo(gx + gl, gy);
    ctx.moveTo(gx, gy - gl);
    ctx.lineTo(gx, gy + gl);
    ctx.stroke();
  }
  ctx.restore();

  // 6. Sleek Predatory Anime Beast Head & Piercing Amber Eyes
  ctx.save();
  const hx = 44.5;
  const hy = 29.2 + headShiftY;

  // Swept-back pointed shadow ears
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 2.0, hy - 3.8);
      ctx.lineTo(hx - 9.8, hy - 10.6 + sin2P * 0.6);
      ctx.lineTo(hx - 4.2, hy - 0.6);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDeep, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 4.0, hy - 2.6);
      ctx.lineTo(hx - 12.2, hy - 8.2 + sin2P * 0.8);
      ctx.lineTo(hx - 5.5, hy + 0.8);
      ctx.closePath();
    },
    { fill: PALETTE.bodyMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Angular feline-lupine predator skull & jaws
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 6.8, hy - 1.5);
      ctx.quadraticCurveTo(hx - 3.5, hy - 6.8, hx + 3.2, hy - 5.0);
      ctx.lineTo(hx + 10.2, hy - 1.5);
      ctx.lineTo(hx + 12.5, hy + 1.2);
      ctx.lineTo(hx + 7.5, hy + 2.8);
      // Lower jaw with sharp fangs
      ctx.lineTo(hx + 10.2, hy + 4.4);
      ctx.quadraticCurveTo(hx + 5.0, hy + 6.4, hx - 1.5, hy + 5.2);
      ctx.quadraticCurveTo(hx - 6.2, hy + 3.8, hx - 6.8, hy - 1.5);
      ctx.closePath();
    },
    { fill: PALETTE.bodyDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Brow/cheek cel highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 3.2, hy - 4.8);
      ctx.lineTo(hx + 3.2, hy - 4.2);
      ctx.lineTo(hx + 9.2, hy - 1.2);
      ctx.lineTo(hx + 4.0, hy - 1.2);
      ctx.closePath();
    },
    { fill: PALETTE.bodyHighlight }
  );

  // Glowing crimson-amber mouth slit & fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 5.0, hy + 2.2);
      ctx.lineTo(hx + 10.5, hy + 2.0);
      ctx.lineTo(hx + 9.0, hy + 4.0);
      ctx.lineTo(hx + 4.6, hy + 3.6);
      ctx.closePath();
    },
    { fill: '#450a0a' }
  );
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(hx + 8.6, hy + 1.8);
  ctx.lineTo(hx + 9.3, hy + 3.8);
  ctx.lineTo(hx + 10.0, hy + 1.8);
  ctx.closePath();
  ctx.fill();

  // Piercing Glowing Amber Eye with trailing anime light wisp
  ctx.save();
  const eyeX = hx + 4.2;
  const eyeY = hy - 1.2;
  const eyeHalo = ctx.createRadialGradient(eyeX, eyeY, 0.4, eyeX, eyeY, 5.2);
  eyeHalo.addColorStop(0, 'rgba(245, 158, 11, 0.78)');
  eyeHalo.addColorStop(0.55, 'rgba(239, 68, 68, 0.25)');
  eyeHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = eyeHalo;
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, 5.2, 0, Math.PI * 2);
  ctx.fill();

  // Sharp slanted amber eye
  drawPath(
    ctx,
    () => {
      ctx.moveTo(eyeX - 2.4, eyeY - 1.4);
      ctx.lineTo(eyeX + 2.6, eyeY - 0.3);
      ctx.lineTo(eyeX + 1.2, eyeY + 1.4);
      ctx.lineTo(eyeX - 1.8, eyeY + 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.amberGlow, stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  // Slit pupil & bright core
  ctx.fillStyle = PALETTE.amberBright;
  ctx.fillRect(eyeX - 0.6, eyeY - 0.8, 1.8, 1.3);
  ctx.fillStyle = PALETTE.outline;
  ctx.fillRect(eyeX + 0.3, eyeY - 0.7, 0.55, 1.3);

  // Subtle trailing amber eye-energy wisp
  drawPath(
    ctx,
    () => {
      ctx.moveTo(eyeX - 2.2, eyeY - 0.9);
      ctx.quadraticCurveTo(eyeX - 6.0, eyeY - 2.2 + sinP * 1.1, eyeX - 9.2, eyeY - 1.0 + cosP * 1.2);
    },
    { stroke: 'rgba(245, 158, 11, 0.65)', lineWidth: 1.1 }
  );
  ctx.restore();
  ctx.restore(); // end head

  // 7. Ambient Dark-Violet & Amber Shadow Motes (deterministic loop)
  ctx.save();
  const motes = [
    { bx: 14, by: 28, rx: 1.8, ry: 3.2, ph: 0.4, c: 'rgba(99, 102, 241, 0.65)' },
    { bx: 30, by: 22, rx: 2.2, ry: 2.6, ph: 2.1, c: 'rgba(245, 158, 11, 0.55)' },
    { bx: 50, by: 42, rx: 1.4, ry: 2.8, ph: 4.0, c: 'rgba(239, 68, 68, 0.5)' },
  ];
  for (const m of motes) {
    const mx = m.bx + Math.cos(phase + m.ph) * m.rx;
    const my = m.by + Math.sin(phase + m.ph) * m.ry;
    ctx.fillStyle = m.c;
    ctx.beginPath();
    ctx.arc(mx, my, 0.95, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}
