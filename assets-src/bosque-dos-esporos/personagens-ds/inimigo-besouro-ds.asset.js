export const meta = {
  id: 'inimigo-besouro-ds',
  name: 'Besouro de Casca (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'beetle', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Besouro de Casca em estilo autêntico Don\'t Starve: carapaça hachurada 0.16, pernas preenchidas e olhos expressivos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const walk = Math.sin(a * 2);
  const blink = state.t > 0.88 && state.t < 0.96 ? 0.14 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const SHELL_DARK = '#2a3329';
  const SHELL_MID = '#42523f';
  const SHELL_HIGH = '#7a6e4f';
  const LEG_FILL = '#352e28';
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

  function drawLeg(c, x, y, dx, dy, w = 5.5) {
    inkPath(c, (p) => {
      p.moveTo(x, y - w * 0.4);
      p.quadraticCurveTo(x + dx * 0.6, y - w * 0.3, x + dx, y + dy);
      p.quadraticCurveTo(x + dx * 0.5, y + w * 0.5, x, y + w * 0.4);
      p.closePath();
    }, LEG_FILL, INK, 2.3);
  }

  // Sombra
  ctx.save();
  ctx.translate(128, 214);
  ctx.scale(1 - breath * 0.03, 1);
  inkPath(ctx, (c) => {
    c.moveTo(-48, 0);
    c.bezierCurveTo(-28, -8, 30, -7, 48, 1);
    c.bezierCurveTo(32, 9, -26, 10, -48, 0);
  }, 'rgba(20, 17, 24, 0.28)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 184 });

  rig
    .addBone('root', { id: 'body', x: 0, y: -10 + breath * 2.2 })
    .addBone('body', {
      id: 'legsBack',
      x: 0,
      y: 8,
      zIndex: -2,
      draw: (c) => {
        drawLeg(c, -22, -4, -22, 22 + walk * 3);
        drawLeg(c, 22, -4, 22, 22 - walk * 3);
        drawLeg(c, -26, 4, -24, 24 - walk * 3);
        drawLeg(c, 26, 4, 24, 24 + walk * 3);
      },
    })
    .addBone('body', {
      id: 'carapace',
      x: 0,
      y: -12,
      zIndex: 0,
      draw: (c) => {
        const shellPath = (p) => {
          p.moveTo(0, -44);
          p.bezierCurveTo(42, -40, 48, 4, 30, 24);
          p.bezierCurveTo(14, 32, -14, 32, -30, 24);
          p.bezierCurveTo(-48, 4, -42, -40, 0, -44);
          p.closePath();
        };
        inkPath(c, shellPath, SHELL_MID, INK, 3.0);
        drawHatch(c, shellPath, -48, -46, 48, 34, 6.5, true);

        // Linha central dos élitros
        inkPath(c, (p) => {
          p.moveTo(0, -42);
          p.quadraticCurveTo(2, -10, 0, 26);
        }, null, INK, 2.4);

        // Manchas sutis na casca
        inkPath(c, (p) => {
          p.ellipse(-18, -14, 7, 11, -0.25, 0, Math.PI * 2);
        }, SHELL_HIGH, INK, 1.8);
        inkPath(c, (p) => {
          p.ellipse(18, -14, 7, 11, 0.25, 0, Math.PI * 2);
        }, SHELL_HIGH, INK, 1.8);
      },
    })
    .addBone('body', {
      id: 'head',
      x: 0,
      y: 14,
      zIndex: 1,
      draw: (c) => {
        const headPath = (p) => {
          p.moveTo(-22, -10);
          p.bezierCurveTo(-24, 14, 24, 14, 22, -10);
          p.bezierCurveTo(10, -18, -10, -18, -22, -10);
          p.closePath();
        };
        inkPath(c, headPath, SHELL_DARK, INK, 2.8);
        drawHatch(c, headPath, -24, -18, 24, 16, 6, false);

        // Chifre curvo
        inkPath(c, (p) => {
          p.moveTo(-4, 4);
          p.quadraticCurveTo(0, 24, 6, 16);
          p.quadraticCurveTo(4, 8, 4, 4);
          p.closePath();
        }, SHELL_HIGH, INK, 2.2);

        // Olhos expressivos
        for (const sx of [-11, 11]) {
          inkPath(c, (p) => {
            p.ellipse(sx, -2, 5.2, 5.2 * blink, 0, 0, Math.PI * 2);
          }, EYE_WHITE, INK, 2.0);
          if (blink > 0.3) {
            inkPath(c, (p) => {
              p.arc(sx, -1.5, 2.0, 0, Math.PI * 2);
            }, INK, null, 0);
          }
        }
      },
    })
    .addBone('body', {
      id: 'legsFront',
      x: 0,
      y: 12,
      zIndex: 2,
      draw: (c) => {
        drawLeg(c, -18, 2, -18, 20 + walk * 3, 5.8);
        drawLeg(c, 18, 2, 18, 20 - walk * 3, 5.8);
      },
    });

  rig.render(ctx, helpers, state);
}
