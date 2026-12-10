export const meta = {
  id: 'inimigo-espectro-ds',
  name: 'Espectro dos Esporos (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'wraith', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Espectro dos Esporos em estilo autêntico Don\'t Starve: manto esfarrapado hachurado 0.16, braços preenchidos e olhos brilhantes.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const floatY = Math.sin(a);
  const sway = Math.cos(a);
  const blink = state.t > 0.86 && state.t < 0.94 ? 0.2 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const CLOAK_MAIN = '#424754';
  const CLOAK_DARK = '#2a2e38';
  const EYE_GLOW = '#e8dec8';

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

  // Sombra
  ctx.save();
  ctx.translate(128, 218);
  ctx.scale(0.8 - floatY * 0.06, 0.8);
  inkPath(ctx, (c) => {
    c.moveTo(-36, 0);
    c.bezierCurveTo(-20, -6, 20, -6, 36, 0);
    c.bezierCurveTo(20, 6, -20, 6, -36, 0);
  }, 'rgba(20, 17, 24, 0.22)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 152 + floatY * 7 });

  rig
    .addBone('root', { id: 'cloak', x: 0, y: 0 })
    // Braço esquerdo preenchido
    .addBone('cloak', {
      id: 'armL',
      x: -22,
      y: -12,
      rot: -0.2 + sway * 0.12,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -4);
          p.quadraticCurveTo(-24, 4, -30, 22);
          p.lineTo(-22, 26);
          p.lineTo(-18, 18);
          p.quadraticCurveTo(-12, 8, 0, 8);
          p.closePath();
        }, CLOAK_DARK, INK, 2.6);
      },
    })
    // Braço direito preenchido
    .addBone('cloak', {
      id: 'armR',
      x: 22,
      y: -12,
      rot: 0.2 - sway * 0.12,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -4);
          p.quadraticCurveTo(24, 4, 30, 22);
          p.lineTo(22, 26);
          p.lineTo(18, 18);
          p.quadraticCurveTo(12, 8, 0, 8);
          p.closePath();
        }, CLOAK_DARK, INK, 2.6);
      },
    })
    // Manto e capuz
    .addBone('cloak', {
      id: 'body',
      x: 0,
      y: 0,
      zIndex: 1,
      draw: (c) => {
        const cloakPath = (p) => {
          p.moveTo(0, -56);
          p.bezierCurveTo(28, -54, 34, -14, 38, 34);
          p.lineTo(22, 22);
          p.lineTo(10, 44 + sway * 3);
          p.lineTo(0, 26);
          p.lineTo(-12, 46 - sway * 3);
          p.lineTo(-24, 22);
          p.lineTo(-38, 34);
          p.bezierCurveTo(-34, -14, -28, -54, 0, -56);
          p.closePath();
        };
        inkPath(c, cloakPath, CLOAK_MAIN, INK, 3.0);
        drawHatch(c, cloakPath, -40, -58, 40, 48, 6.5, true);

        // Interior escuro do capuz
        inkPath(c, (p) => {
          p.ellipse(0, -28, 16, 20, 0, 0, Math.PI * 2);
        }, INK, INK, 2.0);

        // Olhos brilhantes expressivos
        for (const sx of [-6.5, 6.5]) {
          inkPath(c, (p) => {
            p.ellipse(sx, -28, 4.2, 3.2 * blink, sx < 0 ? 0.2 : -0.2, 0, Math.PI * 2);
          }, EYE_GLOW, null, 0);
        }
      },
    });

  rig.render(ctx, helpers, state);
}
