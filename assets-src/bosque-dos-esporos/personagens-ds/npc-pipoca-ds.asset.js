export const meta = {
  id: 'npc-pipoca-ds',
  name: 'Pipoca, a Coletora (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'pipoca', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pipoca do Bosque dos Esporos em estilo autêntico Don\'t Starve: chapéu de cogumelo vermelho-seco, avental pergaminho e proporções Edward Gorey.',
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

  const TUNIC = '#6b5e46';
  const TUNIC_DARK = '#4d4332';
  const APRON = '#dcd2bc';
  const CAP = '#8c3b32';
  const SPOTS = '#f2ebd9';

  drawShadow(34, 228);

  const rig = helpers.createRig2D({ x: 128, y: 222 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -24 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -8,
      y: 2,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(-2, 11, -1, 20); }, null, INK, 4.0);
        inkPath(c, (p) => {
          p.moveTo(-4, 18); p.lineTo(3, 19); p.quadraticCurveTo(5, 23, -6, 23); p.closePath();
        }, TUNIC_DARK, INK, 2.2);
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 8,
      y: 2,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(2, 11, 1, 20); }, null, INK, 4.0);
        inkPath(c, (p) => {
          p.moveTo(-3, 18); p.lineTo(5, 18); p.quadraticCurveTo(9, 22, 5, 24); p.lineTo(-4, 23); p.closePath();
        }, TUNIC_DARK, INK, 2.2);
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -18,
      zIndex: 1,
      draw: (c) => {
        const torsoShape = (p) => {
          p.moveTo(-12, -10); p.bezierCurveTo(-17, 4, -15, 16, -14, 23);
          p.quadraticCurveTo(0, 26, 14, 23); p.bezierCurveTo(16, 14, 15, 2, 12, -10); p.closePath();
        };
        inkPath(c, torsoShape, TUNIC, INK, 3.0);
        // Avental pergaminho
        inkPath(c, (p) => {
          p.moveTo(-8, -4); p.lineTo(8, -4); p.lineTo(10, 21); p.quadraticCurveTo(0, 23, -10, 21); p.closePath();
        }, APRON, INK, 2.2);
        drawHatch(c, torsoShape, -17, -10, 17, 26, 6, false);
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -13,
      y: -5,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -3); p.quadraticCurveTo(-8, 6, -10, 18);
          p.lineTo(-15, 17); p.quadraticCurveTo(-12, 4, -3, -5); p.closePath();
        }, TUNIC_DARK, INK, 2.6);
        inkPath(c, (p) => { p.arc(-12.5, 20, 4, 0, Math.PI * 2); }, SKIN_SHADE, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 13,
      y: -5,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-2, -3); p.quadraticCurveTo(8, 5, 10, 17);
          p.lineTo(15, 16); p.quadraticCurveTo(12, 3, 3, -5); p.closePath();
        }, TUNIC, INK, 2.6);
        inkPath(c, (p) => { p.arc(12.5, 19, 4, 0, Math.PI * 2); }, SKIN, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -25,
      zIndex: 4,
      draw: (c) => {
        const faceShape = (p) => {
          p.moveTo(-34, -18);
          p.bezierCurveTo(-37, 6, -28, 26, 0, 28);
          p.bezierCurveTo(28, 26, 37, 6, 34, -18);
          p.bezierCurveTo(20, -30, -20, -30, -34, -18);
          p.closePath();
        };
        inkPath(c, faceShape, SKIN, INK, 3.2);
        drawHatch(c, (p) => {
          p.moveTo(-34, -18); p.bezierCurveTo(-18, -10, 18, -10, 34, -18);
          p.bezierCurveTo(35, -4, 30, 14, 18, 23); p.bezierCurveTo(22, 2, 16, -8, -34, -10); p.closePath();
        }, -36, -22, 36, 25, 7, false);

        drawEye(c, -13, -2, 10, 11, -0.06);
        drawEye(c, 13, -1, 9.5, 10.5, 0.07);

        inkPath(c, (p) => {
          p.moveTo(-4, 6); p.bezierCurveTo(-6, 12, 6, 12, 4, 6);
        }, SKIN_SHADE, INK, 2.2);
        inkPath(c, (p) => {
          p.moveTo(-6, 16); p.quadraticCurveTo(0, 21, 6, 16);
        }, null, INK, 2.0);

        // Boina de cogumelo inclinada
        const hatShape = (p) => {
          p.moveTo(-44, -12);
          p.quadraticCurveTo(0, -4, 44, -16);
          p.bezierCurveTo(38, -42, 18, -56, -4, -54);
          p.bezierCurveTo(-24, -52, -40, -36, -44, -12);
          p.closePath();
        };
        inkPath(c, hatShape, CAP, INK, 3.4);
        drawHatch(c, (p) => {
          p.moveTo(0, -54); p.bezierCurveTo(20, -54, 38, -40, 44, -16);
          p.quadraticCurveTo(16, -8, -2, -9); p.closePath();
        }, -4, -56, 46, -6, 7, false);
        inkPath(c, (p) => { p.arc(-16, -30, 4.5, 0, Math.PI * 2); }, SPOTS, INK, 2.0);
        inkPath(c, (p) => { p.arc(12, -36, 4, 0, Math.PI * 2); }, SPOTS, INK, 2.0);
      },
    });

  rig.setPose({
    pelvis: {
      y: -24 + breath * 3.5,
      rot: breath * 0.05,
      scaleY: 1 + breath * 0.05,
      scaleX: 1 - breath * 0.03,
    },
    torso: { rot: breath * 0.06 },
    armBack: { rot: 0.15 + follow * 0.28 },
    armFront: { rot: -0.15 - follow * 0.28 },
    head: { rot: -0.03 + follow * 0.09, y: -23 + follow * 1.8 },
  });

  rig.render(ctx, helpers, state);
}
