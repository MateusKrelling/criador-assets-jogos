export const meta = {
  id: 'npc-bramble-ds',
  name: 'Bramble, o Mercador (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'merchant', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Bramble, mercador do Bosque dos Esporos em estilo autêntico Don\'t Starve: chapéu largo amassado, mochila de esporos, proporções Edward Gorey e nanquim.',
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

  const COAT = '#4f4335';
  const COAT_DARK = '#362d23';
  const PACK = '#6e563f';
  const HAT = '#7a6345';
  const SCARF = '#82463a';
  const BEARD = '#d4cbb8';

  drawShadow(40, 228);

  const rig = helpers.createRig2D({ x: 128, y: 222 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -26 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -9,
      y: 2,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(-2, 12, -1, 22); }, null, INK, 4.2);
        inkPath(c, (p) => {
          p.moveTo(-4, 20); p.lineTo(3, 21); p.quadraticCurveTo(5, 25, -7, 25); p.quadraticCurveTo(-9, 22, -4, 20);
        }, COAT_DARK, INK, 2.4);
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 9,
      y: 2,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(2, 12, 1, 22); }, null, INK, 4.2);
        inkPath(c, (p) => {
          p.moveTo(-3, 20); p.lineTo(5, 20); p.quadraticCurveTo(10, 24, 6, 26); p.lineTo(-4, 25); p.closePath();
        }, COAT_DARK, INK, 2.4);
      },
    })
    .addBone('pelvis', {
      id: 'backpack',
      x: -16,
      y: -24,
      zIndex: -3,
      draw: (c) => {
        const packShape = (p) => {
          p.moveTo(-18, -14);
          p.bezierCurveTo(-24, 2, -22, 24, -10, 32);
          p.lineTo(8, 30);
          p.bezierCurveTo(12, 12, 8, -8, -4, -16);
          p.closePath();
        };
        inkPath(c, packShape, PACK, INK, 2.8);
        drawHatch(c, packShape, -24, -16, 12, 34, 6, false);
        inkPath(c, (p) => { p.moveTo(-16, -2); p.quadraticCurveTo(-4, 2, 6, -2); }, null, INK, 2.2);
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -20,
      zIndex: 1,
      draw: (c) => {
        const torsoShape = (p) => {
          p.moveTo(-14, -12);
          p.bezierCurveTo(-19, 2, -17, 16, -15, 25);
          p.quadraticCurveTo(0, 28, 15, 25);
          p.bezierCurveTo(18, 15, 17, 2, 14, -12);
          p.closePath();
        };
        inkPath(c, torsoShape, COAT, INK, 3.0);
        drawHatch(c, (p) => {
          p.moveTo(2, -12); p.lineTo(15, -12); p.bezierCurveTo(18, 2, 17, 16, 15, 25); p.lineTo(1, 26); p.closePath();
        }, 0, -12, 19, 27, 5, true);
        // Cachecol
        inkPath(c, (p) => {
          p.moveTo(-15, -12); p.quadraticCurveTo(0, -5, 15, -12);
          p.lineTo(14, -3); p.quadraticCurveTo(0, 3, -14, -3); p.closePath();
        }, SCARF, INK, 2.4);
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -14,
      y: -6,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -3); p.quadraticCurveTo(-8, 7, -11, 20);
          p.lineTo(-17, 19); p.quadraticCurveTo(-13, 5, -3, -5); p.closePath();
        }, COAT_DARK, INK, 2.8);
        inkPath(c, (p) => { p.arc(-14, 22, 4.2, 0, Math.PI * 2); }, SKIN_SHADE, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 14,
      y: -6,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-2, -3); p.quadraticCurveTo(8, 6, 10, 19);
          p.lineTo(16, 18); p.quadraticCurveTo(13, 4, 3, -5); p.closePath();
        }, COAT, INK, 2.8);
        inkPath(c, (p) => { p.arc(13, 21, 4.2, 0, Math.PI * 2); }, SKIN, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -26,
      zIndex: 4,
      draw: (c) => {
        const faceShape = (p) => {
          p.moveTo(-34, -22);
          p.bezierCurveTo(-38, 4, -30, 26, -2, 28);
          p.bezierCurveTo(28, 27, 37, 4, 34, -22);
          p.bezierCurveTo(20, -34, -20, -34, -34, -22);
          p.closePath();
        };
        inkPath(c, faceShape, SKIN, INK, 3.4);
        drawHatch(c, (p) => {
          p.moveTo(-34, -22); p.bezierCurveTo(-18, -12, 18, -12, 34, -22);
          p.bezierCurveTo(36, -8, 34, 12, 20, 24); p.bezierCurveTo(24, 2, 18, -10, -34, -12); p.closePath();
        }, -36, -28, 36, 26, 7, false);

        drawEye(c, -13, -4, 10, 11, -0.05);
        drawEye(c, 13, -3, 9, 10, 0.08);

        // Nariz largo
        inkPath(c, (p) => {
          p.moveTo(-4, 2); p.bezierCurveTo(-7, 14, 7, 15, 5, 2);
        }, SKIN_SHADE, INK, 2.6);

        // Bigode/barba espessa
        const beardShape = (p) => {
          p.moveTo(-28, 10); p.bezierCurveTo(-32, 24, -20, 36, -12, 40);
          p.lineTo(-3, 33); p.lineTo(5, 41); p.lineTo(14, 34);
          p.bezierCurveTo(24, 32, 30, 20, 27, 10); p.quadraticCurveTo(0, 16, -28, 10); p.closePath();
        };
        inkPath(c, beardShape, BEARD, INK, 2.8);
        drawHatch(c, beardShape, -30, 10, 30, 42, 7, false);

        // Chapéu largo de mercador
        const hatShape = (p) => {
          p.moveTo(-52, -14);
          p.quadraticCurveTo(0, -6, 52, -16);
          p.bezierCurveTo(42, -26, 26, -32, 20, -48);
          p.bezierCurveTo(12, -62, -14, -60, -22, -44);
          p.bezierCurveTo(-30, -30, -42, -22, -52, -14);
          p.closePath();
        };
        inkPath(c, hatShape, HAT, INK, 3.2);
        drawHatch(c, hatShape, -52, -62, 52, -10, 7, false);
      },
    });

  rig.setPose({
    pelvis: {
      y: -26 + breath * 3.5,
      rot: breath * 0.04,
      scaleY: 1 + breath * 0.05,
      scaleX: 1 - breath * 0.03,
    },
    torso: { rot: breath * 0.06 },
    backpack: { rot: follow * 0.1 },
    armBack: { rot: 0.15 + follow * 0.25 },
    armFront: { rot: -0.15 - follow * 0.25 },
    head: { rot: -0.02 + follow * 0.08, y: -24 + follow * 1.8 },
  });

  rig.render(ctx, helpers, state);
}
