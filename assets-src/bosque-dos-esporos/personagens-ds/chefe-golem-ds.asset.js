export const meta = {
  id: 'chefe-golem-ds',
  name: 'Golem Colossal de Musgo e Pedra',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'boss', 'golem', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Golem Colossal de Musgo e Pedra: corpo maciço de rocha rachada, musgo espesso, runas brilhantes e punhos gigantes.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';

  function drawHatch(c, clipFn, x0, y0, x1, y1, step = 7, cross = false) {
    c.save();
    c.beginPath();
    clipFn(c);
    c.clip();
    c.strokeStyle = HATCH;
    c.lineWidth = 0.85;
    c.lineCap = 'round';
    const w = x1 - x0;
    const h = y1 - y0;
    c.beginPath();
    for (let d = -h; d < w + h; d += step) {
      c.moveTo(x0 + d, y0);
      c.lineTo(x0 + d - h * 0.65, y1);
    }
    c.stroke();
    if (cross) {
      c.beginPath();
      for (let d = -h; d < w + h; d += step * 1.6) {
        c.moveTo(x0 + d, y1);
        c.lineTo(x0 + d - h * 0.45, y0);
      }
      c.stroke();
    }
    c.restore();
  }

  function inkPath(c, pathFn, fill, stroke = INK, lw = 3.0) {
    c.save();
    c.beginPath();
    pathFn(c);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke();
    }
    c.restore();
  }

  const STONE_LIGHT = '#7a7d78';
  const STONE_DARK = '#4d504c';
  const MOSS = '#486b3a';
  const RUNE_GLOW = '#ffb833';

  // Sombra pesada
  ctx.save();
  ctx.translate(128, 228);
  ctx.scale(1 - breath * 0.03, 1);
  inkPath(ctx, (c) => {
    c.ellipse(0, 0, 88, 18, 0, 0, Math.PI * 2);
  }, 'rgba(20, 17, 24, 0.38)', null, 0);
  drawHatch(ctx, (c) => {
    c.ellipse(0, 0, 86, 16, 0, 0, Math.PI * 2);
  }, -88, -18, 88, 18, 6, false);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 224 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -42 })
    .addBone('pelvis', {
      id: 'legL',
      x: -26,
      y: 0,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-16, -6); p.lineTo(16, -6); p.lineTo(20, 42); p.lineTo(-20, 42); p.closePath();
        }, STONE_DARK, INK, 3.4);
      },
    })
    .addBone('pelvis', {
      id: 'legR',
      x: 26,
      y: 0,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-16, -6); p.lineTo(16, -6); p.lineTo(20, 42); p.lineTo(-20, 42); p.closePath();
        }, STONE_DARK, INK, 3.4);
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -52,
      zIndex: 1,
      draw: (c) => {
        const torsoShape = (p) => {
          p.moveTo(-58, -48);
          p.lineTo(58, -48);
          p.lineTo(44, 46);
          p.lineTo(-44, 46);
          p.closePath();
        };
        inkPath(c, torsoShape, STONE_LIGHT, INK, 3.8);
        drawHatch(c, torsoShape, -60, -50, 60, 48, 7, true);

        // Musgo nos ombros
        inkPath(c, (p) => {
          p.moveTo(-60, -48); p.quadraticCurveTo(-30, -58, -12, -44);
          p.quadraticCurveTo(-36, -32, -56, -34); p.closePath();
        }, MOSS, INK, 2.6);
        inkPath(c, (p) => {
          p.moveTo(60, -48); p.quadraticCurveTo(30, -58, 12, -44);
          p.quadraticCurveTo(36, -32, 56, -34); p.closePath();
        }, MOSS, INK, 2.6);

        // Núcleo rúnico brilhante
        inkPath(c, (p) => { p.arc(0, -6, 12 + pulse * 1.5, 0, Math.PI * 2); }, RUNE_GLOW, INK, 2.8);
      },
    })
    .addBone('torso', {
      id: 'armL',
      x: -58,
      y: -32,
      zIndex: 2,
      draw: (c) => {
        const armShape = (p) => {
          p.moveTo(-16, -12); p.lineTo(10, -12); p.lineTo(6, 78); p.lineTo(-26, 78); p.closePath();
        };
        inkPath(c, armShape, STONE_DARK, INK, 3.6);
        drawHatch(c, armShape, -28, -14, 12, 80, 7, false);
      },
    })
    .addBone('torso', {
      id: 'armR',
      x: 58,
      y: -32,
      zIndex: 2,
      draw: (c) => {
        const armShape = (p) => {
          p.moveTo(-10, -12); p.lineTo(16, -12); p.lineTo(26, 78); p.lineTo(-6, 78); p.closePath();
        };
        inkPath(c, armShape, STONE_LIGHT, INK, 3.6);
        drawHatch(c, armShape, -12, -14, 28, 80, 7, false);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -58,
      zIndex: 3,
      draw: (c) => {
        const headShape = (p) => {
          p.moveTo(-28, -28); p.lineTo(28, -28); p.lineTo(24, 18); p.lineTo(-24, 18); p.closePath();
        };
        inkPath(c, headShape, STONE_LIGHT, INK, 3.6);
        drawHatch(c, headShape, -30, -30, 30, 20, 6, false);
        // Fenda de olho brilhante
        inkPath(c, (p) => { p.rect(-16, -8, 32, 7); }, INK, null, 0);
        inkPath(c, (p) => { p.rect(-10, -6.5, 20, 4); }, RUNE_GLOW, null, 0);
      },
    });

  rig.setPose({
    pelvis: { y: -42 + breath * 3 },
    torso: { y: -52 + breath * 2, rot: breath * 0.02 },
    armL: { rot: 0.06 + follow * 0.1 },
    armR: { rot: -0.06 - follow * 0.1 },
    head: { y: -58 + follow * 1.5 },
  });

  rig.render(ctx, helpers, state);
}
