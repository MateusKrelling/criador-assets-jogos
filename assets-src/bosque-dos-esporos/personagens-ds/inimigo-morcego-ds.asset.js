export const meta = {
  id: 'inimigo-morcego-ds',
  name: 'Morcego do Poço (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'bat', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Morcego do Poço em estilo autêntico Don\'t Starve: asas membranosas preenchidas, hachura sutil 0.16 e olhos expressivos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const hover = Math.sin(a);
  const flap = Math.sin(a * 2);
  const blink = state.t > 0.84 && state.t < 0.93 ? 0.12 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const FUR_DARK = '#342c3b';
  const WING_FILL = '#4b3f54';
  const EAR_INNER = '#6b5563';
  const EYE_WHITE = '#f2ebd9';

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

  // Sombra no chão
  ctx.save();
  ctx.translate(128, 214);
  ctx.scale(0.85 - hover * 0.08, 0.85);
  inkPath(ctx, (c) => {
    c.moveTo(-40, 0);
    c.bezierCurveTo(-24, -6, 24, -6, 40, 0);
    c.bezierCurveTo(24, 7, -24, 7, -40, 0);
  }, 'rgba(20, 17, 24, 0.24)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 126 + hover * 9 });

  rig
    .addBone('root', { id: 'torso', x: 0, y: 0 })
    // Asa esquerda
    .addBone('torso', {
      id: 'wingL',
      x: -14,
      y: -6,
      rot: flap * 0.32,
      zIndex: -1,
      draw: (c) => {
        const wPath = (p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-36, -34, -76, -12);
          p.quadraticCurveTo(-58, 10, -46, 20);
          p.quadraticCurveTo(-32, 8, -22, 22);
          p.quadraticCurveTo(-12, 10, 0, 16);
          p.closePath();
        };
        inkPath(c, wPath, WING_FILL, INK, 2.8);
        drawHatch(c, wPath, -78, -36, 2, 24, 7, false);
        inkPath(c, (p) => {
          p.moveTo(-10, -4); p.lineTo(-46, 20);
          p.moveTo(-8, 2); p.lineTo(-22, 22);
        }, null, INK, 1.8);
      },
    })
    // Asa direita
    .addBone('torso', {
      id: 'wingR',
      x: 14,
      y: -6,
      rot: -flap * 0.32,
      zIndex: -1,
      draw: (c) => {
        const wPath = (p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(36, -34, 76, -12);
          p.quadraticCurveTo(58, 10, 46, 20);
          p.quadraticCurveTo(32, 8, 22, 22);
          p.quadraticCurveTo(12, 10, 0, 16);
          p.closePath();
        };
        inkPath(c, wPath, WING_FILL, INK, 2.8);
        drawHatch(c, wPath, -2, -36, 78, 24, 7, false);
        inkPath(c, (p) => {
          p.moveTo(10, -4); p.lineTo(46, 20);
          p.moveTo(8, 2); p.lineTo(22, 22);
        }, null, INK, 1.8);
      },
    })
    // Corpo e cabeça
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        // Orelhas grandes
        for (const sx of [-1, 1]) {
          inkPath(c, (p) => {
            p.moveTo(sx * 10, -18);
            p.lineTo(sx * 24, -46);
            p.lineTo(sx * 4, -24);
            p.closePath();
          }, FUR_DARK, INK, 2.6);
          inkPath(c, (p) => {
            p.moveTo(sx * 11, -22);
            p.lineTo(sx * 20, -40);
            p.lineTo(sx * 7, -25);
            p.closePath();
          }, EAR_INNER, null, 0);
        }

        const bodyPath = (p) => {
          p.moveTo(0, -26);
          p.bezierCurveTo(22, -26, 24, 18, 12, 28);
          p.bezierCurveTo(4, 34, -4, 34, -12, 28);
          p.bezierCurveTo(-24, 18, -22, -26, 0, -26);
          p.closePath();
        };
        inkPath(c, bodyPath, FUR_DARK, INK, 3.0);
        drawHatch(c, bodyPath, -24, -28, 24, 34, 6, true);

        // Olhos expressivos
        for (const sx of [-8, 8]) {
          inkPath(c, (p) => {
            p.ellipse(sx, -4, 5.5, 5.5 * blink, 0, 0, Math.PI * 2);
          }, EYE_WHITE, INK, 2.0);
          if (blink > 0.3) {
            inkPath(c, (p) => {
              p.arc(sx, -3.5, 2.1, 0, Math.PI * 2);
            }, INK, null, 0);
          }
        }

        // Presinhas
        inkPath(c, (p) => {
          p.moveTo(-6, 8); p.lineTo(-4, 15); p.lineTo(-2, 8);
          p.moveTo(2, 8); p.lineTo(4, 15); p.lineTo(6, 8);
        }, EYE_WHITE, INK, 1.6);
      },
    });

  rig.render(ctx, helpers, state);
}
