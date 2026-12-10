export const meta = {
  id: 'inimigo-aranha-ds',
  name: 'Aranha do Poço (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'spider', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Aranha do Poço em estilo autêntico Don\'t Starve: nanquim orgânico, hachura sutil 0.16, pernas preenchidas e olhos expressivos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const scuttle = Math.sin(a * 2);
  const blink = state.t > 0.85 && state.t < 0.94 ? 0.15 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const BODY_DARK = '#2a2630';
  const BODY_MID = '#3c3645';
  const LEG_FILL = '#332e3b';
  const EYE_WHITE = '#f2ebd9';
  const FANG = '#dfd7c5';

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

  function drawFilledLeg(c, pts, width = 5.5) {
    inkPath(c, (p) => {
      p.moveTo(pts[0][0], pts[0][1] - width * 0.45);
      p.quadraticCurveTo(pts[1][0], pts[1][1] - width * 0.4, pts[2][0], pts[2][1]);
      p.quadraticCurveTo(pts[1][0], pts[1][1] + width * 0.45, pts[0][0], pts[0][1] + width * 0.45);
      p.closePath();
    }, LEG_FILL, INK, 2.4);
  }

  // Sombra no chão
  ctx.save();
  ctx.translate(128, 214);
  ctx.scale(1 - breath * 0.04, 1);
  inkPath(ctx, (c) => {
    c.moveTo(-54, 0);
    c.bezierCurveTo(-32, -9, 34, -8, 54, 1);
    c.bezierCurveTo(36, 10, -30, 11, -54, 0);
  }, 'rgba(20, 17, 24, 0.28)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 186 });

  rig
    .addBone('root', { id: 'thorax', x: 0, y: -14 + breath * 2.5 })
    // Pernas traseiras
    .addBone('thorax', {
      id: 'legsBack',
      x: 0,
      y: 0,
      zIndex: -2,
      draw: (c) => {
        drawFilledLeg(c, [[-14, -4], [-42, -26 + scuttle * 3], [-64, 16]], 6);
        drawFilledLeg(c, [[14, -4], [42, -26 - scuttle * 3], [64, 16]], 6);
        drawFilledLeg(c, [[-16, 4], [-48, -12 - scuttle * 3], [-70, 24]], 5.5);
        drawFilledLeg(c, [[16, 4], [48, -12 + scuttle * 3], [70, 24]], 5.5);
      },
    })
    // Abdômen peludo atrás
    .addBone('thorax', {
      id: 'abdomen',
      x: 0,
      y: -24 - breath * 1.5,
      zIndex: -1,
      draw: (c) => {
        const abPath = (p) => {
          p.moveTo(0, -38);
          p.bezierCurveTo(36, -36, 44, -4, 24, 20);
          p.bezierCurveTo(10, 28, -10, 28, -24, 20);
          p.bezierCurveTo(-44, -4, -36, -36, 0, -38);
          p.closePath();
        };
        inkPath(c, abPath, BODY_DARK, INK, 3.0);
        drawHatch(c, abPath, -44, -40, 44, 30, 6, true);
        // Tuftos de pelo em nanquim
        inkPath(c, (p) => {
          p.moveTo(-18, -32); p.lineTo(-24, -42); p.lineTo(-10, -36);
          p.moveTo(16, -33); p.lineTo(23, -43); p.lineTo(9, -37);
        }, BODY_DARK, INK, 2.2);
      },
    })
    // Cabeça / Cefalotórax
    .addBone('thorax', {
      id: 'head',
      x: 0,
      y: 6,
      zIndex: 1,
      draw: (c) => {
        const headPath = (p) => {
          p.moveTo(0, -18);
          p.bezierCurveTo(24, -18, 28, 10, 14, 18);
          p.bezierCurveTo(6, 22, -6, 22, -14, 18);
          p.bezierCurveTo(-28, 10, -24, -18, 0, -18);
          p.closePath();
        };
        inkPath(c, headPath, BODY_MID, INK, 2.8);
        drawHatch(c, headPath, -28, -20, 28, 22, 6, false);

        // Olhos expressivos (par principal + secundários)
        const drawEye = (ex, ey, r) => {
          inkPath(c, (p) => {
            p.ellipse(ex, ey, r, r * blink, 0, 0, Math.PI * 2);
          }, EYE_WHITE, INK, 2.0);
          if (blink > 0.3) {
            inkPath(c, (p) => {
              p.arc(ex + 0.8, ey + 0.5, r * 0.38, 0, Math.PI * 2);
            }, INK, null, 0);
          }
        };
        drawEye(-8, -1, 6.2);
        drawEye(8, -1, 6.2);
        drawEye(-16, -7, 3.4);
        drawEye(16, -7, 3.4);

        // Presas
        inkPath(c, (p) => {
          p.moveTo(-8, 15); p.quadraticCurveTo(-11, 25, -4, 24); p.quadraticCurveTo(-3, 18, -4, 15);
          p.moveTo(8, 15); p.quadraticCurveTo(11, 25, 4, 24); p.quadraticCurveTo(3, 18, 4, 15);
        }, FANG, INK, 2.0);
      },
    })
    // Pernas dianteiras
    .addBone('thorax', {
      id: 'legsFront',
      x: 0,
      y: 4,
      zIndex: 2,
      draw: (c) => {
        drawFilledLeg(c, [[-14, 2], [-38, 6 + scuttle * 4], [-52, 32]], 6.2);
        drawFilledLeg(c, [[14, 2], [38, 6 - scuttle * 4], [52, 32]], 6.2);
        drawFilledLeg(c, [[-10, 8], [-28, 18 - scuttle * 3], [-36, 36]], 5.2);
        drawFilledLeg(c, [[10, 8], [28, 18 + scuttle * 3], [36, 36]], 5.2);
      },
    });

  rig.render(ctx, helpers, state);
}
