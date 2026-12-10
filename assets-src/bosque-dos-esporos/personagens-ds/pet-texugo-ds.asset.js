export const meta = {
  id: 'pet-texugo-ds',
  name: 'Texugo do Bosque (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'badger', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pet Texugo do Bosque em estilo autêntico Don\'t Starve: listras faciais em nanquim e pergaminho, patas preenchidas com garras e hachura sutil.',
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

  const FUR = '#4a4642';
  const FUR_DARK = '#2e2b29';
  const STRIPE = '#e6dec8';

  drawShadow(42, 224);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'body', x: 0, y: -20 })
    .addBone('body', {
      id: 'tail',
      x: -30,
      y: 2,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -4); p.bezierCurveTo(-18, -14, -28, 2, -16, 10); p.closePath();
        }, FUR_DARK, INK, 2.8);
      },
    })
    .addBone('body', {
      id: 'legBack',
      x: -18,
      y: 10,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-4, -2); p.lineTo(-6, 14); p.lineTo(6, 14); p.lineTo(6, -2); p.closePath();
        }, FUR_DARK, INK, 2.6);
      },
    })
    .addBone('body', {
      id: 'legFront',
      x: 14,
      y: 10,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-5, -2); p.lineTo(-6, 14); p.lineTo(7, 14); p.lineTo(5, -2); p.closePath();
        }, FUR, INK, 2.6);
      },
    })
    .addBone('body', {
      id: 'torso',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-34, -8);
          p.bezierCurveTo(-38, 12, -26, 20, 0, 20);
          p.bezierCurveTo(26, 20, 36, 10, 32, -8);
          p.bezierCurveTo(18, -22, -20, -22, -34, -8);
          p.closePath();
        };
        inkPath(c, bodyShape, FUR, INK, 3.2);
        drawHatch(c, bodyShape, -38, -22, 36, 22, 6, true);
      },
    })
    .addBone('body', {
      id: 'head',
      x: 20,
      y: -14,
      zIndex: 4,
      draw: (c) => {
        const headShape = (p) => {
          p.moveTo(-26, -16);
          p.bezierCurveTo(-30, 8, -18, 22, 6, 22);
          p.bezierCurveTo(26, 22, 34, 8, 28, -14);
          p.bezierCurveTo(14, -28, -14, -28, -26, -16);
          p.closePath();
        };
        inkPath(c, headShape, STRIPE, INK, 3.2);
        // Listras escuras nos olhos
        inkPath(c, (p) => {
          p.moveTo(-18, -20); p.lineTo(-4, -18); p.lineTo(-2, 12); p.lineTo(-18, 10); p.closePath();
        }, FUR_DARK, INK, 2.0);
        inkPath(c, (p) => {
          p.moveTo(6, -18); p.lineTo(20, -16); p.lineTo(20, 10); p.lineTo(6, 12); p.closePath();
        }, FUR_DARK, INK, 2.0);

        drawEye(c, -10, -4, 9.5, 10.5, -0.05, 2.4);
        drawEye(c, 13, -3, 9, 10, 0.06, 2.3);

        // Focinho
        inkPath(c, (p) => { p.arc(4, 12, 4.5, 0, Math.PI * 2); }, INK, null, 0);
      },
    });

  rig.setPose({
    body: { y: -20 + breath * 1.4 },
    tail: { rot: follow * 0.12 },
    head: { rot: -0.02 + follow * 0.04, y: -14 + follow * 0.9 },
  });

  rig.render(ctx, helpers, state);
}
