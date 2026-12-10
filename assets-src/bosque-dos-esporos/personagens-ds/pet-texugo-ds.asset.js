export const meta = {
  id: 'pet-texugo-ds',
  name: 'Texugo-Musgo do Bosque (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'badger', 'moss', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pet Texugo-Musgo do Bosque em estilo Don\'t Starve: corpo robusto com musgo nas costas, listras faciais em nanquim e pergaminho, e patas com garras.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.12 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const EYE_WHITE = '#f2ebd9';
  const FUR = '#4a4642';
  const FUR_DARK = '#2e2b29';
  const STRIPE = '#e6dec8';
  const MOSS = '#5f7344';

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

  function drawEye(c, ex, ey, rx, ry, tilt, pupilR = 2.3) {
    c.save();
    c.translate(ex, ey);
    c.rotate(tilt);
    inkPath(c, (p) => {
      p.moveTo(-rx - 2, 2);
      p.quadraticCurveTo(0, ry + 5, rx + 2, 2);
    }, null, 'rgba(20, 17, 24, 0.55)', 1.8);
    c.scale(1, blink);
    inkPath(c, (p) => {
      p.moveTo(-rx, 0);
      p.bezierCurveTo(-rx, -ry * 1.15, rx, -ry * 1.05, rx, 0);
      p.bezierCurveTo(rx, ry * 1.05, -rx, ry * 1.15, -rx, 0);
      p.closePath();
    }, EYE_WHITE, INK, 2.4);
    if (blink > 0.3) {
      inkPath(c, (p) => {
        p.arc(1, 0, pupilR, 0, Math.PI * 2);
      }, INK, null, 0);
    }
    c.restore();
  }

  function drawShadow(sx = 46, sy = 224) {
    ctx.save();
    ctx.translate(128, sy);
    ctx.scale(1 - breath * 0.05, 1);
    inkPath(ctx, (c) => {
      c.moveTo(-sx, 0);
      c.bezierCurveTo(-sx * 0.58, -7, sx * 0.62, -6, sx + 2, 1);
      c.bezierCurveTo(sx * 0.68, 8, -sx * 0.52, 9, -sx, 0);
    }, 'rgba(20, 17, 24, 0.28)', null, 0);
    ctx.restore();
  }

  drawShadow(46, 224);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'body', x: 0, y: -22 })
    .addBone('body', {
      id: 'tail',
      x: -30,
      y: 0,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -4);
          p.bezierCurveTo(-18, -14, -28, 2, -16, 10);
          p.closePath();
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
          p.moveTo(-5, -2);
          p.lineTo(-7, 14);
          p.lineTo(7, 14);
          p.lineTo(6, -2);
          p.closePath();
        }, FUR_DARK, INK, 2.6);
      },
    })
    .addBone('body', {
      id: 'torso',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-34, -6);
          p.bezierCurveTo(-38, 12, -26, 20, 0, 20);
          p.bezierCurveTo(26, 20, 34, 10, 30, -8);
          p.bezierCurveTo(18, -22, -20, -22, -34, -6);
          p.closePath();
        };
        inkPath(c, bodyShape, FUR, INK, 3.2);
        // Manto de musgo nas costas
        inkPath(c, (p) => {
          p.moveTo(-26, -12);
          p.bezierCurveTo(-14, -24, 12, -24, 22, -12);
          p.quadraticCurveTo(0, -4, -26, -12);
          p.closePath();
        }, MOSS, INK, 2.2);
        drawHatch(c, bodyShape, -38, -22, 34, 22, 6, true);
      },
    })
    .addBone('body', {
      id: 'legFront',
      x: 16,
      y: 10,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-5, -2);
          p.lineTo(-6, 14);
          p.lineTo(8, 14);
          p.lineTo(6, -2);
          p.closePath();
        }, FUR, INK, 2.6);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 24,
      y: -8,
      zIndex: 4,
      draw: (c) => {
        // Orelhas arredondadas
        inkPath(c, (p) => { p.arc(-14, -18, 6, 0, Math.PI * 2); }, FUR_DARK, INK, 2.4);
        inkPath(c, (p) => { p.arc(10, -18, 6, 0, Math.PI * 2); }, FUR_DARK, INK, 2.4);

        const headShape = (p) => {
          p.moveTo(-22, -12);
          p.bezierCurveTo(-24, 10, -12, 18, 8, 18);
          p.bezierCurveTo(24, 18, 30, 8, 24, -10);
          p.bezierCurveTo(12, -22, -12, -22, -22, -12);
          p.closePath();
        };
        inkPath(c, headShape, STRIPE, INK, 3.0);

        // Listras faciais escuras
        inkPath(c, (p) => {
          p.moveTo(-16, -14);
          p.lineTo(-4, -14);
          p.lineTo(-3, 12);
          p.lineTo(-15, 10);
          p.closePath();
        }, FUR_DARK, INK, 1.8);
        inkPath(c, (p) => {
          p.moveTo(6, -14);
          p.lineTo(18, -12);
          p.lineTo(18, 10);
          p.lineTo(6, 12);
          p.closePath();
        }, FUR_DARK, INK, 1.8);

        drawEye(c, -9, -2, 7.5, 8.5, -0.05, 2.2);
        drawEye(c, 12, -2, 7.2, 8.2, 0.06, 2.1);

        // Focinho
        inkPath(c, (p) => { p.arc(3, 11, 4.2, 0, Math.PI * 2); }, INK, null, 0);
      },
    });

  rig.setPose({
    body: {
      y: -22 + breath * 3.0,
      scaleY: 1 + breath * 0.05,
      scaleX: 1 - breath * 0.03,
    },
    torso: { rot: breath * 0.04 },
    tail: { rot: follow * 0.28 },
    legBack: { rot: follow * 0.1 },
    legFront: { rot: -follow * 0.1 },
    head: { rot: -0.02 + follow * 0.08, y: -8 + follow * 1.5 },
  });

  rig.render(ctx, helpers, state);
}
