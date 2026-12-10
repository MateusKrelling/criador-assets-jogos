export const meta = {
  id: 'pet-sapo-ds',
  name: 'Sapo-Cogumelo do Bosque (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'frog', 'mushroom', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Pet Sapo-Cogumelo do Bosque em estilo Don\'t Starve: corpo robusto, patas dobradas, olhos esbugalhados e chapéu de cogumelo com pintas.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const hop = Math.max(0, Math.sin(a)) * 4;
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.12 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const EYE_WHITE = '#f2ebd9';
  const FROG = '#62704a';
  const FROG_DARK = '#475235';
  const BELLY = '#d6cfb6';
  const CAP = '#a84438';
  const CAP_DARK = '#7d2f26';
  const SPOT = '#efe6cf';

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

  function drawEye(c, ex, ey, rx, ry, tilt, pupilR = 2.6) {
    c.save();
    c.translate(ex, ey);
    c.rotate(tilt);
    inkPath(c, (p) => {
      p.moveTo(-rx - 2, 2);
      p.quadraticCurveTo(0, ry + 6, rx + 2, 2);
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

  function drawShadow(sx = 44, sy = 224) {
    ctx.save();
    ctx.translate(128, sy);
    ctx.scale(1 - breath * 0.06, 1);
    inkPath(ctx, (c) => {
      c.moveTo(-sx, 0);
      c.bezierCurveTo(-sx * 0.58, -7, sx * 0.62, -6, sx + 2, 1);
      c.bezierCurveTo(sx * 0.68, 8, -sx * 0.52, 9, -sx, 0);
    }, 'rgba(20, 17, 24, 0.28)', null, 0);
    ctx.restore();
  }

  drawShadow(44, 224);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'body', x: 0, y: -22 })
    .addBone('body', {
      id: 'legBack',
      x: -24,
      y: 8,
      zIndex: -1,
      draw: (c) => {
        // Coxa dobrada traseira
        inkPath(c, (p) => {
          p.moveTo(6, -8);
          p.bezierCurveTo(-18, -12, -24, 6, -12, 14);
          p.lineTo(6, 12);
          p.closePath();
        }, FROG_DARK, INK, 2.8);
        // Pé traseiro
        inkPath(c, (p) => {
          p.moveTo(-14, 12);
          p.lineTo(-24, 16);
          p.lineTo(-10, 18);
          p.lineTo(2, 14);
          p.closePath();
        }, FROG_DARK, INK, 2.4);
      },
    })
    .addBone('body', {
      id: 'torso',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-30, -10);
          p.bezierCurveTo(-36, 10, -24, 22, 0, 22);
          p.bezierCurveTo(24, 22, 36, 10, 30, -10);
          p.bezierCurveTo(20, -24, -20, -24, -30, -10);
          p.closePath();
        };
        inkPath(c, bodyShape, FROG, INK, 3.2);
        // Papo/barriga pergaminho
        inkPath(c, (p) => {
          p.moveTo(-20, -2);
          p.bezierCurveTo(-18, 18, 18, 18, 20, -2);
          p.quadraticCurveTo(0, -8, -20, -2);
          p.closePath();
        }, BELLY, INK, 2.2);
        drawHatch(c, (p) => {
          p.moveTo(8, -22);
          p.bezierCurveTo(28, -16, 36, 8, 28, 20);
          p.lineTo(6, 22);
          p.closePath();
        }, 4, -24, 38, 24, 6, false);
      },
    })
    .addBone('body', {
      id: 'legFront',
      x: 20,
      y: 6,
      zIndex: 3,
      draw: (c) => {
        // Pata dianteira apoiada
        inkPath(c, (p) => {
          p.moveTo(-4, -4);
          p.quadraticCurveTo(6, 6, 4, 16);
          p.lineTo(14, 17);
          p.quadraticCurveTo(14, 4, 4, -4);
          p.closePath();
        }, FROG, INK, 2.6);
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -18,
      zIndex: 4,
      draw: (c) => {
        // Cabeça conectada ao topo do torso
        const headShape = (p) => {
          p.moveTo(-26, 2);
          p.bezierCurveTo(-30, -14, -18, -22, 0, -22);
          p.bezierCurveTo(18, -22, 30, -14, 26, 2);
          p.quadraticCurveTo(0, 10, -26, 2);
          p.closePath();
        };
        inkPath(c, headShape, FROG, INK, 3.0);

        // Chapéu de cogumelo no topo da cabeça
        const capShape = (p) => {
          p.moveTo(-34, -14);
          p.bezierCurveTo(-32, -40, 32, -40, 34, -14);
          p.quadraticCurveTo(0, -8, -34, -14);
          p.closePath();
        };
        inkPath(c, capShape, CAP, INK, 3.0);
        drawHatch(c, (p) => {
          p.moveTo(4, -38);
          p.bezierCurveTo(26, -36, 34, -22, 34, -14);
          p.lineTo(4, -11);
          p.closePath();
        }, 2, -40, 36, -10, 5, false);

        // Pintas do cogumelo
        inkPath(c, (p) => { p.arc(-14, -24, 5, 0, Math.PI * 2); }, SPOT, INK, 1.8);
        inkPath(c, (p) => { p.arc(8, -27, 6, 0, Math.PI * 2); }, SPOT, INK, 1.8);
        inkPath(c, (p) => { p.arc(21, -19, 3.8, 0, Math.PI * 2); }, SPOT, INK, 1.6);

        // Olhos esbugalhados
        drawEye(c, -13, -8, 10, 11, -0.06, 2.6);
        drawEye(c, 13, -7, 9.5, 10.5, 0.08, 2.5);

        // Boca larga rabiscada
        inkPath(c, (p) => {
          p.moveTo(-18, 4);
          p.quadraticCurveTo(0, 9, 18, 3);
        }, null, INK, 2.6);
      },
    });

  rig.setPose({
    body: {
      y: -22 - hop + breath * 2.5,
      scaleY: 1 + breath * 0.06,
      scaleX: 1 - breath * 0.04,
    },
    torso: { rot: breath * 0.04 },
    legBack: { rot: -0.08 + follow * 0.14 },
    legFront: { rot: -0.06 - follow * 0.14 },
    head: { y: -18 + follow * 1.5, rot: follow * 0.07 },
  });

  rig.render(ctx, helpers, state);
}
