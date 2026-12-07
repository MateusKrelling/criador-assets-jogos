export const meta = {
  id: 'hero-swordsman-parry',
  name: 'Hero Swordsman (Parry)',
  category: 'personagens',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 14,
  frames: 4,
  tags: ['anime', 'hero', 'swordsman', 'parry', 'guard', 'deflect', 'aincrad'],
  description:
    'Postura defensiva de bloqueio/parry com espada cruzada à frente, brilho metálico dourado-ciano no fio da lâmina e onda defensiva sutil.',
};

const PALETTE = {
  outline: '#090d16',
  coatDark: '#111827',
  coatMid: '#1e293b',
  coatHighlight: '#334155',
  liningDark: '#0c4a6e',
  cyanTrim: '#38bdf8',
  cyanGlow: '#22d3ee',
  cyanBright: '#e0f2fe',
  goldBright: '#fef08a',
  goldMid: '#facc15',
  goldDeep: '#eab308',
  silverLight: '#cbd5e1',
  bladeBase: '#e2e8f0',
  bladeEdge: '#ffffff',
  bladeShadow: '#94a3b8',
  hairBase: '#0f172a',
  hairHighlight: '#334155',
  skinBase: '#fde6d2',
  skinShadow: '#e6b89c',
  bootDark: '#0b1120',
  bootMid: '#1e293b',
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
  const pulse = Math.sin(t * Math.PI); // 0 -> 1 -> 0 parry impact peak
  const braceRecoil = -pulse * 1.4;
  const capePush = -pulse * 3.8 + Math.sin(phase) * 1.2;
  const cx = 29 + braceRecoil;
  const torsoY = 1.2 + pulse * 0.9;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground shadow (wide braced stance)
  ctx.save();
  const sGrad = ctx.createRadialGradient(cx + 1, 58.5, 2, cx + 1, 58.5, 17);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.54)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.26)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(cx + 1, 58.5, 16.5, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Back obsidian coat flaring behind from shock absorption
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5.5, 32 + torsoY);
      ctx.quadraticCurveTo(cx - 14 + capePush * 0.6, 44, cx - 19 + capePush, 52.8);
      ctx.quadraticCurveTo(cx - 8 + capePush * 0.4, 55.2, cx + 1, 51.8);
      ctx.lineTo(cx + 3, 37 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.liningDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5.0, 30.5 + torsoY);
      ctx.bezierCurveTo(cx - 12 + capePush * 0.4, 38, cx - 16 + capePush * 0.8, 45, cx - 19.5 + capePush, 50.8);
      ctx.quadraticCurveTo(cx - 10 + capePush * 0.4, 53.0, cx - 0.5, 50.0);
      ctx.quadraticCurveTo(cx + 2.5, 43, cx + 3.0, 33 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 18.4 + capePush, 50.4);
      ctx.quadraticCurveTo(cx - 9.5 + capePush * 0.4, 52.3, cx - 1.2, 49.5);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );
  ctx.restore();

  // 3. Braced Wide Legs & Combat Boots
  ctx.save();
  // Back planted leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5.2, 40.5 + torsoY * 0.5);
      ctx.lineTo(cx - 9.2, 49.5);
      ctx.lineTo(cx - 4.8, 49.5);
      ctx.lineTo(cx - 1.5, 40.5 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: '#0d1424', stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 9.4, 49.0);
      ctx.lineTo(cx - 10.6, 57.8);
      ctx.lineTo(cx - 3.6, 57.8);
      ctx.lineTo(cx - 4.6, 49.0);
      ctx.closePath();
    },
    { fill: PALETTE.bootDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Front braced leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 0.8, 40.5 + torsoY * 0.5);
      ctx.lineTo(cx + 3.6, 49.5);
      ctx.lineTo(cx + 8.0, 49.5);
      ctx.lineTo(cx + 5.2, 40.5 + torsoY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 3.4, 49.0);
      ctx.lineTo(cx + 4.4, 57.8);
      ctx.lineTo(cx + 11.4, 57.8);
      ctx.quadraticCurveTo(cx + 11.5, 56.0, cx + 9.2, 55.4);
      ctx.lineTo(cx + 8.0, 49.0);
      ctx.closePath();
    },
    { fill: PALETTE.bootMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  ctx.fillStyle = PALETTE.silverLight;
  ctx.fillRect(cx + 4.8, 51.0, 2.6, 1.3);
  ctx.fillStyle = PALETTE.cyanTrim;
  ctx.fillRect(cx + 5.3, 53.5, 1.8, 0.9);
  ctx.restore();

  // 4. Torso & Longcoat (angled slightly back in defensive guard)
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 6.2, 28.0 + torsoY);
      ctx.lineTo(cx + 6.4, 28.0 + torsoY);
      ctx.lineTo(cx + 5.8, 40.5 + torsoY * 0.7);
      ctx.lineTo(cx - 5.4, 40.5 + torsoY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx, 28.4 + torsoY);
      ctx.lineTo(cx + 5.8, 28.4 + torsoY);
      ctx.lineTo(cx + 5.2, 39.8 + torsoY * 0.7);
      ctx.lineTo(cx + 0.4, 39.8 + torsoY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 2.6, 27.8 + torsoY);
      ctx.lineTo(cx + 0.8, 34.0 + torsoY * 0.85);
      ctx.lineTo(cx + 3.8, 27.8 + torsoY);
    },
    { stroke: PALETTE.cyanTrim, lineWidth: 1.1 }
  );
  // High collar
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx - 5.2, 28.2 + torsoY);
      ctx.lineTo(cx - 6.6, 24.4 + torsoY * 0.95);
      ctx.lineTo(cx - 2.8, 26.2 + torsoY * 0.95);
      ctx.lineTo(cx + 3.4, 26.2 + torsoY * 0.95);
      ctx.lineTo(cx + 6.6, 24.4 + torsoY * 0.95);
      ctx.lineTo(cx + 5.6, 28.2 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  ctx.restore();

  // 5. Focused Anime Head (eyes locked on incoming strike)
  ctx.save();
  const hx = cx + 0.6;
  const hy = 18.6 + torsoY * 0.9;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 6.4, hy + 2.4);
      ctx.lineTo(hx - 10.6, hy + 4.8);
      ctx.lineTo(hx - 7.6, hy + 6.4);
      ctx.lineTo(hx - 9.6, hy + 9.0);
      ctx.lineTo(hx - 4.6, hy + 7.2);
      ctx.lineTo(hx + 5.4, hy + 6.8);
      ctx.lineTo(hx + 6.8, hy + 1.8);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.4, hy - 2.5);
      ctx.lineTo(hx - 5.0, hy + 2.8);
      ctx.quadraticCurveTo(hx - 3.4, hy + 6.0, hx + 1.0, hy + 7.0);
      ctx.quadraticCurveTo(hx + 4.9, hy + 5.8, hx + 5.9, hy + 2.1);
      ctx.lineTo(hx + 5.8, hy - 2.8);
      ctx.closePath();
    },
    { fill: PALETTE.skinBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.0, hy - 2.2);
      ctx.lineTo(hx - 4.6, hy + 2.6);
      ctx.quadraticCurveTo(hx - 3.0, hy + 5.6, hx + 0.6, hy + 6.4);
      ctx.quadraticCurveTo(hx - 1.8, hy + 4.5, hx - 2.2, hy + 1.3);
      ctx.lineTo(hx + 5.2, hy + 0.3);
      ctx.lineTo(hx + 5.2, hy - 2.2);
      ctx.closePath();
    },
    { fill: PALETTE.skinShadow }
  );

  // Sharp focused eyes with golden-cyan reflection from parry flash
  const drawEye = (ex, ey, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(ex + 0.3, ey + 0.05, w * 0.66, h * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pulse > 0.45 ? PALETTE.goldMid : PALETTE.cyanTrim;
    ctx.beginPath();
    ctx.arc(ex + 0.3, ey + h * 0.32, w * 0.45, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 0.15, ey - h * 0.25, 0.65, 0, Math.PI * 2);
    ctx.fill();
    drawPath(
      ctx,
      () => {
        ctx.moveTo(ex - w - 0.4, ey - h * 0.55);
        ctx.quadraticCurveTo(ex, ey - h - 0.5, ex + w + 0.4, ey - h * 0.3);
      },
      { stroke: PALETTE.outline, lineWidth: 1.2 }
    );
  };
  drawEye(hx - 1.0, hy + 1.9, 1.85, 1.55);
  drawEye(hx + 3.8, hy + 1.85, 1.5, 1.5);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 3.2, hy - 0.6);
      ctx.lineTo(hx + 0.8, hy + 0.3);
      ctx.moveTo(hx + 2.3, hy + 0.25);
      ctx.lineTo(hx + 5.2, hy - 0.7);
    },
    { stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  // Spiky crown hair
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 6.8, hy + 2.0);
      ctx.quadraticCurveTo(hx - 8.6, hy - 1.8, hx - 7.4, hy - 5.0);
      ctx.lineTo(hx - 9.8, hy - 6.4);
      ctx.lineTo(hx - 6.4, hy - 7.5);
      ctx.lineTo(hx - 6.4, hy - 10.6);
      ctx.lineTo(hx - 2.6, hy - 9.2);
      ctx.lineTo(hx - 0.6, hy - 12.1);
      ctx.lineTo(hx + 2.2, hy - 9.4);
      ctx.lineTo(hx + 5.8, hy - 11.0);
      ctx.lineTo(hx + 6.0, hy - 7.6);
      ctx.lineTo(hx + 9.0, hy - 6.6);
      ctx.quadraticCurveTo(hx + 8.4, hy - 2.3, hx + 6.7, hy + 1.5);
      ctx.lineTo(hx + 5.3, hy - 0.8);
      ctx.lineTo(hx + 3.8, hy + 1.1);
      ctx.lineTo(hx + 2.5, hy - 2.0);
      ctx.lineTo(hx + 0.9, hy + 1.7);
      ctx.lineTo(hx - 0.4, hy - 2.0);
      ctx.lineTo(hx - 2.5, hy + 1.3);
      ctx.lineTo(hx - 3.6, hy - 1.4);
      ctx.lineTo(hx - 5.4, hy + 3.6);
      ctx.closePath();
    },
    { fill: PALETTE.hairBase, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 5.2, hy - 4.9);
      ctx.quadraticCurveTo(hx - 1.0, hy - 7.7, hx + 4.4, hy - 5.1);
      ctx.lineTo(hx + 3.2, hy - 3.8);
      ctx.quadraticCurveTo(hx - 1.0, hy - 5.8, hx - 4.2, hy - 3.8);
      ctx.closePath();
    },
    { fill: PALETTE.hairHighlight }
  );
  ctx.restore();

  // 6. Crossed Upright Longsword in Defensive Parry Guard + Both Bracing Arms
  const guardX = cx + 11.2;
  const guardY = 39.2 + torsoY * 0.7;

  // Front right arm reaching across to grip hilt firmly
  drawPath(
    ctx,
    () => {
      ctx.moveTo(cx + 4.5, 29.2 + torsoY);
      ctx.quadraticCurveTo(cx + 9.5, 33.2 + torsoY, guardX + 0.8, guardY - 1.2);
      ctx.lineTo(guardX - 2.2, guardY + 1.2);
      ctx.quadraticCurveTo(cx + 5.5, 35.8 + torsoY, cx + 2.5, 32.2 + torsoY);
      ctx.closePath();
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Crossed sword held upright diagonally in front of torso
  ctx.save();
  ctx.translate(guardX, guardY);
  const parryAngle = -1.26 - pulse * 0.08; // steep upright guard angle
  ctx.rotate(parryAngle);

  // Pommel & Grip
  drawPath(
    ctx,
    () => {
      ctx.rect(-7.0, -1.25, 7.4, 2.5);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  drawPath(
    ctx,
    () => {
      ctx.arc(-7.5, 0, 1.75, 0, Math.PI * 2);
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.0 }
  );

  // Blade geometry
  const defineBlade = () => {
    ctx.moveTo(2.4, -2.3);
    ctx.lineTo(22.2, -1.8);
    ctx.lineTo(27.0, 0);
    ctx.lineTo(22.2, 1.8);
    ctx.lineTo(2.4, 2.3);
    ctx.closePath();
  };
  drawPath(ctx, defineBlade, { fill: PALETTE.bladeBase, stroke: PALETTE.outline, lineWidth: 1.2 });

  // Clipped gold-cyan metallic parry gleam along cutting edge
  ctx.save();
  ctx.beginPath();
  defineBlade();
  ctx.clip();
  ctx.fillStyle = PALETTE.bladeShadow;
  ctx.fillRect(2, 0, 26, 3);
  ctx.fillStyle = PALETTE.goldBright;
  ctx.fillRect(2, -2.6, 25, 1.25);

  const sweepX = 4 + t * 24;
  const gleamGrad = ctx.createLinearGradient(sweepX - 5, -3, sweepX + 5, 3);
  gleamGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
  gleamGrad.addColorStop(0.45, 'rgba(254, 240, 138, 0.95)');
  gleamGrad.addColorStop(0.55, 'rgba(255, 255, 255, 1)');
  gleamGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.85)');
  gleamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = gleamGrad;
  ctx.fillRect(sweepX - 5, -3, 10, 6);
  ctx.restore();
  drawPath(ctx, defineBlade, { stroke: PALETTE.outline, lineWidth: 1.15 });

  // Crossguard + glowing gem
  drawPath(
    ctx,
    () => {
      ctx.moveTo(0.2, -5.2);
      ctx.lineTo(3.4, -3.2);
      ctx.lineTo(3.8, 0);
      ctx.lineTo(3.4, 3.2);
      ctx.lineTo(0.2, 5.2);
      ctx.lineTo(1.2, 1.8);
      ctx.lineTo(0.4, 0);
      ctx.lineTo(1.2, -1.8);
      ctx.closePath();
    },
    { fill: PALETTE.silverLight, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(2.1, -1.5);
      ctx.lineTo(3.4, 0);
      ctx.lineTo(2.1, 1.5);
      ctx.lineTo(0.9, 0);
      ctx.closePath();
    },
    { fill: PALETTE.cyanGlow, stroke: PALETTE.outline, lineWidth: 0.7 }
  );
  ctx.restore(); // end sword

  // Gloved hands (right on hilt, left supporting mid-guard)
  drawPath(
    ctx,
    () => {
      ctx.ellipse(guardX - 0.4, guardY + 0.4, 2.2, 2.0, 0.2, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.ellipse(guardX + 3.6, guardY - 8.8, 1.9, 1.7, -0.3, 0, Math.PI * 2);
    },
    { fill: PALETTE.coatMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  // 7. Subtle Gold-Cyan Defensive Parry Wave & Star Glint in front of blade
  ctx.save();
  const waveX = guardX + 7.5;
  const waveY = guardY - 12.5;
  const waveR = 13.5 + pulse * 4.5;

  // Translucent cyan-gold barrier arc
  const waveGrad = ctx.createRadialGradient(waveX, waveY, 2, waveX, waveY, waveR + 3);
  waveGrad.addColorStop(0, `rgba(254, 240, 138, ${(0.28 + pulse * 0.28).toFixed(3)})`);
  waveGrad.addColorStop(0.65, `rgba(56, 189, 248, ${(0.22 + pulse * 0.22).toFixed(3)})`);
  waveGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = waveGrad;
  ctx.beginPath();
  ctx.arc(waveX, waveY, waveR + 2, -1.15, 1.15);
  ctx.fill();

  // Crisp double defensive rim wave
  ctx.strokeStyle = `rgba(250, 204, 21, ${(0.55 + pulse * 0.42).toFixed(3)})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(waveX - 2, waveY, waveR, -0.95, 0.95);
  ctx.stroke();

  ctx.strokeStyle = `rgba(56, 189, 248, ${(0.45 + pulse * 0.45).toFixed(3)})`;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(waveX, waveY, waveR + 2.8, -0.85, 0.85);
  ctx.stroke();

  // Sharp metallic parry star glint on blade impact point
  const glintX = guardX + 5.2;
  const glintY = guardY - 13.8;
  const starSize = 4.2 + pulse * 5.0;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(glintX, glintY - starSize);
  ctx.lineTo(glintX + starSize * 0.26, glintY - starSize * 0.26);
  ctx.lineTo(glintX + starSize, glintY);
  ctx.lineTo(glintX + starSize * 0.26, glintY + starSize * 0.26);
  ctx.lineTo(glintX, glintY + starSize);
  ctx.lineTo(glintX - starSize * 0.26, glintY + starSize * 0.26);
  ctx.lineTo(glintX - starSize, glintY);
  ctx.lineTo(glintX - starSize * 0.26, glintY - starSize * 0.26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
