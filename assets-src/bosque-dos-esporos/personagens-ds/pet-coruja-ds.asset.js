export const meta = {
  id: 'pet-coruja-ds',
  name: 'Coruja dos Esporos (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'owl', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pet Coruja dos Esporos em estilo autêntico Don\'t Starve: cabeça grande com tufos, olhos enormes assimétricos com olheiras, asas preenchidas e hachura sutil.',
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

  const FEATHER = '#6e5c4b';
  const FEATHER_DARK = '#4d3f33';
  const CHEST = '#dfd6c1';
  const BEAK = '#b58942';

  drawShadow(32, 226);

  const rig = helpers.createRig2D({ x: 128, y: 220 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -22 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -8,
      y: 4,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.lineTo(-2, 16); p.moveTo(-2, 16); p.lineTo(-7, 19); p.moveTo(-2, 16); p.lineTo(3, 19); }, null, INK, 3.2);
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 8,
      y: 4,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.lineTo(2, 16); p.moveTo(2, 16); p.lineTo(-3, 19); p.moveTo(2, 16); p.lineTo(7, 19); }, null, INK, 3.2);
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -16,
      zIndex: 1,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-22, -14);
          p.bezierCurveTo(-28, 4, -22, 22, 0, 24);
          p.bezierCurveTo(22, 22, 28, 4, 22, -14);
          p.closePath();
        };
        inkPath(c, bodyShape, FEATHER, INK, 3.0);
        inkPath(c, (p) => {
          p.moveTo(-14, -6); p.bezierCurveTo(-16, 12, 16, 12, 14, -6); p.closePath();
        }, CHEST, INK, 2.2);
        drawHatch(c, bodyShape, -28, -14, 28, 24, 6, false);
      },
    })
    .addBone('torso', {
      id: 'wingBack',
      x: -22,
      y: -8,
      zIndex: 2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -4); p.bezierCurveTo(-14, 4, -14, 22, -2, 26); p.quadraticCurveTo(4, 14, 2, -4); p.closePath();
        }, FEATHER_DARK, INK, 2.6);
      },
    })
    .addBone('torso', {
      id: 'wingFront',
      x: 22,
      y: -8,
      zIndex: 2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-2, -4); p.bezierCurveTo(14, 4, 14, 22, 2, 26); p.quadraticCurveTo(-4, 14, -2, -4); p.closePath();
        }, FEATHER_DARK, INK, 2.6);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -16,
      zIndex: 4,
      draw: (c) => {
        const headShape = (p) => {
          p.moveTo(-34, -16);
          p.lineTo(-40, -34); p.lineTo(-22, -26);
          p.quadraticCurveTo(0, -32, 22, -26);
          p.lineTo(40, -34); p.lineTo(34, -16);
          p.bezierCurveTo(38, 12, 24, 24, 0, 24);
          p.bezierCurveTo(-24, 24, -38, 12, -34, -16);
          p.closePath();
        };
        inkPath(c, headShape, FEATHER, INK, 3.2);
        drawHatch(c, (p) => {
          p.moveTo(4, -30); p.lineTo(40, -34); p.lineTo(34, -16); p.bezierCurveTo(38, 12, 24, 24, 0, 24); p.closePath();
        }, 0, -36, 42, 26, 7, false);

        drawEye(c, -14, -4, 12, 13, -0.05, 2.8);
        drawEye(c, 14, -3, 11.5, 12.5, 0.06, 2.6);

        inkPath(c, (p) => {
          p.moveTo(-5, 4); p.lineTo(5, 4); p.lineTo(0, 14); p.closePath();
        }, BEAK, INK, 2.4);
      },
    });

  rig.setPose({
    pelvis: {
      y: -22 + breath * 3.5,
      scaleY: 1 + breath * 0.05,
      scaleX: 1 - breath * 0.03,
    },
    torso: { rot: breath * 0.05 },
    wingBack: { rot: -0.1 + follow * 0.28 },
    wingFront: { rot: 0.1 - follow * 0.28 },
    head: { rot: -0.03 + follow * 0.1, y: -24 + follow * 1.8 },
  });

  rig.render(ctx, helpers, state);
}
