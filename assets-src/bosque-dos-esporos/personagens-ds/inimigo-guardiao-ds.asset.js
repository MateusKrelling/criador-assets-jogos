export const meta = {
  id: 'inimigo-guardiao-ds',
  name: 'Guardião do Poço (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'guardian', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Guardião de Pedra do Poço em estilo autêntico Don\'t Starve: corpo hachurado 0.16, braços pesados preenchidos e olhos brilhantes.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const swing = Math.sin(a - 0.5);
  const blink = state.t > 0.88 && state.t < 0.96 ? 0.18 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const STONE_MAIN = '#4f4d47';
  const STONE_DARK = '#363430';
  const MOSS = '#515e3b';
  const EYE_GLOW = '#e0cb89';

  function drawHatch(c, clipFn, x0, y0, x1, y1, step = 7, cross = false) {
    c.save();
    c.beginPath();
    clipFn(c);
    c.clip();
    c.strokeStyle = HATCH;
    c.lineWidth = 0.85;
    c.lineCap = 'round';
    const h = y1 - y0;
    const w = x1 - x0;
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

  function inkPath(c, pathFn, fill, stroke = INK, lw = 2.8) {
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

  // Sombra
  ctx.save();
  ctx.translate(128, 222);
  ctx.scale(1 - breath * 0.03, 1);
  inkPath(ctx, (c) => {
    c.moveTo(-52, 0);
    c.bezierCurveTo(-30, -8, 32, -8, 52, 0);
    c.bezierCurveTo(32, 9, -30, 9, -52, 0);
  }, 'rgba(20, 17, 24, 0.30)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 214 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -32 })
    // Pernas curtas e firmes preenchidas
    .addBone('pelvis', {
      id: 'legL',
      x: -16,
      y: 4,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-9, 0);
          p.lineTo(9, 0);
          p.lineTo(11, 28);
          p.lineTo(-11, 28);
          p.closePath();
        }, STONE_DARK, INK, 2.8);
      },
    })
    .addBone('pelvis', {
      id: 'legR',
      x: 16,
      y: 4,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-9, 0);
          p.lineTo(9, 0);
          p.lineTo(11, 28);
          p.lineTo(-11, 28);
          p.closePath();
        }, STONE_DARK, INK, 2.8);
      },
    })
    // Tronco de pedra musgosa
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -12 + breath * 2,
      zIndex: 0,
      draw: (c) => {
        const torsoPath = (p) => {
          p.moveTo(-34, -56);
          p.lineTo(34, -56);
          p.lineTo(28, 12);
          p.lineTo(-28, 12);
          p.closePath();
        };
        inkPath(c, torsoPath, STONE_MAIN, INK, 3.0);
        drawHatch(c, torsoPath, -36, -58, 36, 14, 6.5, true);

        // Musgo nos ombros
        inkPath(c, (p) => {
          p.moveTo(-34, -56);
          p.quadraticCurveTo(-18, -64, -6, -54);
          p.quadraticCurveTo(-20, -44, -32, -48);
          p.closePath();
        }, MOSS, INK, 2.2);

        // Olhos rúnicos expressivos no peito/rosto encravado
        for (const sx of [-11, 11]) {
          inkPath(c, (p) => {
            p.ellipse(sx, -34, 5.5, 4.5 * blink, 0, 0, Math.PI * 2);
          }, EYE_GLOW, INK, 2.0);
        }
      },
    })
    // Braço esquerdo pesado
    .addBone('torso', {
      id: 'armL',
      x: -36,
      y: -44,
      rot: swing * 0.08,
      zIndex: 1,
      draw: (c) => {
        const armPath = (p) => {
          p.moveTo(0, -8);
          p.lineTo(-18, 4);
          p.lineTo(-22, 42);
          p.lineTo(-4, 46);
          p.lineTo(4, 12);
          p.closePath();
        };
        inkPath(c, armPath, STONE_DARK, INK, 2.8);
        drawHatch(c, armPath, -24, -10, 6, 48, 6, false);
      },
    })
    // Braço direito pesado
    .addBone('torso', {
      id: 'armR',
      x: 36,
      y: -44,
      rot: -swing * 0.08,
      zIndex: 1,
      draw: (c) => {
        const armPath = (p) => {
          p.moveTo(0, -8);
          p.lineTo(18, 4);
          p.lineTo(22, 42);
          p.lineTo(4, 46);
          p.lineTo(-4, 12);
          p.closePath();
        };
        inkPath(c, armPath, STONE_DARK, INK, 2.8);
        drawHatch(c, armPath, -6, -10, 24, 48, 6, false);
      },
    });

  rig.render(ctx, helpers, state);
}
