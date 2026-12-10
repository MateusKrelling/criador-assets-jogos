export const meta = {
  id: 'npc-lumi-ds',
  name: 'Lumi, Guardiã dos Esporos (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'lumi', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Lumi do Bosque dos Esporos em estilo autêntico Don\'t Starve: chapéu de cogumelo azulado, túnica esfarrapada e proporções Edward Gorey.',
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

  const DRESS = '#4b5563';
  const DRESS_DARK = '#343b45';
  const CAP = '#5a6e7a';
  const SPOTS = '#e5dcc5';
  const HAIR = '#2c2730';

  drawShadow(34, 228);

  const rig = helpers.createRig2D({ x: 128, y: 222 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -26 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -8,
      y: 2,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(-2, 12, -1, 22); }, null, INK, 3.8);
        inkPath(c, (p) => {
          p.moveTo(-4, 20); p.lineTo(3, 21); p.quadraticCurveTo(4, 25, -6, 25); p.closePath();
        }, DRESS_DARK, INK, 2.2);
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 8,
      y: 2,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => { p.moveTo(0, 0); p.quadraticCurveTo(2, 12, 1, 22); }, null, INK, 3.8);
        inkPath(c, (p) => {
          p.moveTo(-3, 20); p.lineTo(5, 20); p.quadraticCurveTo(9, 24, 5, 26); p.lineTo(-4, 25); p.closePath();
        }, DRESS_DARK, INK, 2.2);
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -20,
      zIndex: 1,
      draw: (c) => {
        const dressShape = (p) => {
          p.moveTo(-11, -12);
          p.bezierCurveTo(-18, 4, -22, 18, -18, 27);
          p.lineTo(-8, 23); p.lineTo(0, 28); p.lineTo(9, 23); p.lineTo(18, 27);
          p.bezierCurveTo(21, 16, 17, 2, 11, -12);
          p.closePath();
        };
        inkPath(c, dressShape, DRESS, INK, 3.0);
        drawHatch(c, (p) => {
          p.moveTo(1, -12); p.lineTo(12, -12); p.bezierCurveTo(20, 4, 20, 18, 18, 27); p.lineTo(0, 28); p.closePath();
        }, 0, -12, 22, 28, 5, true);
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -12,
      y: -6,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -3); p.quadraticCurveTo(-8, 7, -11, 20);
          p.lineTo(-16, 19); p.quadraticCurveTo(-12, 5, -3, -5); p.closePath();
        }, DRESS_DARK, INK, 2.6);
        inkPath(c, (p) => { p.arc(-13.5, 22, 4, 0, Math.PI * 2); }, SKIN_SHADE, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 12,
      y: -6,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-2, -3); p.quadraticCurveTo(8, 6, 10, 19);
          p.lineTo(15, 18); p.quadraticCurveTo(12, 4, 3, -5); p.closePath();
        }, DRESS, INK, 2.6);
        inkPath(c, (p) => { p.arc(12.5, 21, 4, 0, Math.PI * 2); }, SKIN, INK, 2.2);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -26,
      zIndex: 4,
      draw: (c) => {
        // Cabelo escuro atrás
        inkPath(c, (p) => {
          p.moveTo(-36, -12); p.bezierCurveTo(-42, 8, -36, 26, -24, 32);
          p.lineTo(24, 32); p.bezierCurveTo(36, 26, 42, 8, 36, -12); p.closePath();
        }, HAIR, INK, 2.8);

        const faceShape = (p) => {
          p.moveTo(-32, -20);
          p.bezierCurveTo(-35, 4, -28, 25, 0, 27);
          p.bezierCurveTo(28, 25, 35, 4, 32, -20);
          p.bezierCurveTo(18, -32, -18, -32, -32, -20);
          p.closePath();
        };
        inkPath(c, faceShape, SKIN, INK, 3.2);
        drawHatch(c, (p) => {
          p.moveTo(-32, -20); p.bezierCurveTo(-18, -12, 18, -12, 32, -20);
          p.bezierCurveTo(33, -6, 30, 12, 18, 22); p.bezierCurveTo(22, 0, 16, -10, -32, -12); p.closePath();
        }, -34, -24, 34, 24, 7, false);

        drawEye(c, -12, -3, 10.5, 11.5, -0.05);
        drawEye(c, 12, -2, 10, 11, 0.06);

        // Boquinha serena
        inkPath(c, (p) => {
          p.moveTo(-4, 15); p.quadraticCurveTo(0, 18, 4, 15);
        }, null, INK, 2.0);

        // Chapéu de cogumelo largo
        const capShape = (p) => {
          p.moveTo(-48, -14);
          p.quadraticCurveTo(0, -6, 48, -14);
          p.bezierCurveTo(44, -44, 22, -62, 0, -62);
          p.bezierCurveTo(-22, -62, -44, -44, -48, -14);
          p.closePath();
        };
        inkPath(c, capShape, CAP, INK, 3.4);
        drawHatch(c, (p) => {
          p.moveTo(4, -62); p.bezierCurveTo(26, -60, 44, -44, 48, -14);
          p.quadraticCurveTo(18, -9, 0, -10); p.closePath();
        }, -2, -64, 50, -8, 7, false);

        // Pintinhas de esporo
        inkPath(c, (p) => { p.arc(-18, -34, 5, 0, Math.PI * 2); }, SPOTS, INK, 2.0);
        inkPath(c, (p) => { p.arc(14, -42, 4, 0, Math.PI * 2); }, SPOTS, INK, 2.0);
        inkPath(c, (p) => { p.arc(24, -24, 3.5, 0, Math.PI * 2); }, SPOTS, INK, 1.8);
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
    armBack: { rot: 0.14 + follow * 0.26 },
    armFront: { rot: -0.14 - follow * 0.26 },
    head: { rot: -0.02 + follow * 0.09, y: -24 + follow * 1.8 },
  });

  rig.render(ctx, helpers, state);
}
