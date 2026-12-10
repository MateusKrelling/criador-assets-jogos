export const meta = {
  id: 'pet-raposa-ds',
  name: 'Raposa dos Esporos (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'fox', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pet Raposa dos Esporos em estilo autêntico Don\'t Starve: orelhas pontudas, cauda felpuda balançando, patas preenchidas com contorno de nanquim e hachura sutil.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.12 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const SKIN = '#e8dec8';
  const SKIN_SHADE = '#cbbba0';
  const EYE_WHITE = '#f2ebd9';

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

  function drawEye(c, ex, ey, rx, ry, tilt, pupilR = 2.5) {
    c.save();
    c.translate(ex, ey);
    c.rotate(tilt);
    inkPath(c, (p) => {
      p.moveTo(-rx - 3, 2);
      p.quadraticCurveTo(0, ry + 7, rx + 3, 2);
    }, null, 'rgba(20, 17, 24, 0.55)', 1.8);
    c.scale(1, blink);
    inkPath(c, (p) => {
      p.moveTo(-rx, 0);
      p.bezierCurveTo(-rx, -ry * 1.15, rx, -ry * 1.05, rx, 0);
      p.bezierCurveTo(rx, ry * 1.05, -rx, ry * 1.15, -rx, 0);
      p.closePath();
    }, EYE_WHITE, INK, 2.6);
    if (blink > 0.3) {
      inkPath(c, (p) => {
        p.arc(1, 0, pupilR, 0, Math.PI * 2);
      }, INK, null, 0);
    }
    c.restore();
  }

  function drawShadow(sx = 38, sy = 228) {
    ctx.save();
    ctx.translate(128, sy);
    ctx.scale(1 - breath * 0.04, 1);
    inkPath(ctx, (c) => {
      c.moveTo(-sx, 0);
      c.bezierCurveTo(-sx * 0.58, -7, sx * 0.62, -6, sx + 2, 1);
      c.bezierCurveTo(sx * 0.68, 8, -sx * 0.52, 9, -sx, 0);
    }, 'rgba(20, 17, 24, 0.28)', null, 0);
    drawHatch(ctx, (c) => {
      c.moveTo(-sx + 2, 0);
      c.bezierCurveTo(-sx * 0.52, -6, sx * 0.58, -5, sx, 1);
      c.bezierCurveTo(sx * 0.62, 7, -sx * 0.48, 8, -sx + 2, 0);
    }, -sx - 2, -10, sx + 4, 10, 5, false);
    ctx.restore();
  }

  const FOX = '#9e5334';
  const FOX_DARK = '#733921';
  const CREAM = '#e8dec8';

  drawShadow(38, 224);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'body', x: 0, y: -22 })
    .addBone('body', {
      id: 'tail',
      x: -24,
      y: 4,
      zIndex: -2,
      draw: (c) => {
        const tailShape = (p) => {
          p.moveTo(0, 0);
          p.bezierCurveTo(-24, -18, -42, -6, -34, 12);
          p.bezierCurveTo(-24, 22, -6, 12, 0, 0);
          p.closePath();
        };
        inkPath(c, tailShape, FOX, INK, 3.0);
        inkPath(c, (p) => {
          p.moveTo(-28, -4); p.bezierCurveTo(-38, -2, -36, 10, -26, 12); p.closePath();
        }, CREAM, INK, 2.0);
        drawHatch(c, tailShape, -42, -18, 2, 22, 6, false);
      },
    })
    .addBone('body', {
      id: 'legBack',
      x: -14,
      y: 8,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-3, -2); p.lineTo(-4, 16); p.lineTo(4, 16); p.lineTo(3, -2); p.closePath();
        }, FOX_DARK, INK, 2.6);
      },
    })
    .addBone('body', {
      id: 'legFront',
      x: 12,
      y: 8,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-3, -2); p.lineTo(-4, 16); p.lineTo(4, 16); p.lineTo(3, -2); p.closePath();
        }, FOX, INK, 2.6);
      },
    })
    .addBone('body', {
      id: 'torso',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-24, -8);
          p.bezierCurveTo(-28, 10, -18, 18, 0, 18);
          p.bezierCurveTo(20, 18, 26, 8, 22, -8);
          p.bezierCurveTo(12, -18, -14, -18, -24, -8);
          p.closePath();
        };
        inkPath(c, bodyShape, FOX, INK, 3.0);
        drawHatch(c, bodyShape, -28, -18, 26, 20, 6, false);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 14,
      y: -14,
      zIndex: 4,
      draw: (c) => {
        const headShape = (p) => {
          p.moveTo(-26, -14);
          p.lineTo(-32, -40); p.lineTo(-10, -24);
          p.quadraticCurveTo(0, -28, 12, -24);
          p.lineTo(30, -40); p.lineTo(26, -14);
          p.bezierCurveTo(32, 8, 18, 22, 0, 22);
          p.bezierCurveTo(-20, 22, -32, 8, -26, -14);
          p.closePath();
        };
        inkPath(c, headShape, FOX, INK, 3.2);
        // Bochechas creme
        inkPath(c, (p) => {
          p.moveTo(-24, 2); p.quadraticCurveTo(0, 18, 24, 2);
          p.bezierCurveTo(18, 22, -18, 22, -24, 2); p.closePath();
        }, CREAM, INK, 2.2);

        drawEye(c, -11, -4, 9.5, 10.5, -0.06, 2.4);
        drawEye(c, 12, -3, 9, 10, 0.08, 2.3);

        inkPath(c, (p) => { p.arc(1, 10, 4, 0, Math.PI * 2); }, INK, null, 0);
      },
    });

  rig.setPose({
    body: {
      y: -22 + breath * 3.2,
      scaleY: 1 + breath * 0.05,
      scaleX: 1 - breath * 0.03,
    },
    torso: { rot: breath * 0.04 },
    tail: { rot: follow * 0.3 },
    legBack: { rot: follow * 0.12 },
    legFront: { rot: -follow * 0.12 },
    head: { rot: -0.02 + follow * 0.09, y: -14 + follow * 1.5 },
  });

  rig.render(ctx, helpers, state);
}
