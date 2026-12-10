export const meta = {
  id: 'chefe-espectro-ds',
  name: 'Espectro das Raízes Profundas',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'boss', 'wraith', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Espectro das Raízes Profundas: manto de raízes flutuante, crânio com chifres de galhos e olhos espectrais.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const hover = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';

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

  function inkPath(c, pathFn, fill, stroke = INK, lw = 3.0) {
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

  const CLOAK_DARK = '#1b1d26';
  const CLOAK_MID = '#2d3140';
  const BONE_COLOR = '#cfc7b4';
  const EYE_GLOW = '#52ffe8';

  // Sombra espectral no chão
  ctx.save();
  ctx.translate(128, 226);
  ctx.scale(1 - hover * 0.08, 1);
  inkPath(ctx, (c) => {
    c.ellipse(0, 0, 68, 14, 0, 0, Math.PI * 2);
  }, 'rgba(20, 17, 24, 0.28)', null, 0);
  drawHatch(ctx, (c) => {
    c.ellipse(0, 0, 66, 12, 0, 0, Math.PI * 2);
  }, -68, -14, 68, 14, 6, false);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 210 });

  rig
    .addBone('root', {
      id: 'cloak',
      x: 0,
      y: -74,
      zIndex: 1,
      draw: (c) => {
        const cloakShape = (p) => {
          p.moveTo(-26, -42);
          p.bezierCurveTo(-48, -10, -56, 36, -64, 72);
          p.lineTo(-34, 58);
          p.lineTo(-18, 78);
          p.lineTo(0, 60);
          p.lineTo(22, 80);
          p.lineTo(40, 56);
          p.lineTo(64, 70);
          p.bezierCurveTo(54, 34, 46, -10, 26, -42);
          p.closePath();
        };
        inkPath(c, cloakShape, CLOAK_MID, INK, 3.4);
        drawHatch(c, cloakShape, -66, -44, 66, 82, 6, true);

        // Costelas espectrais
        for (let i = 0; i < 3; i++) {
          const ry = -16 + i * 14;
          inkPath(c, (p) => {
            p.moveTo(-18, ry);
            p.quadraticCurveTo(0, ry + 8, 18, ry);
          }, null, BONE_COLOR, 3.2);
        }
      },
    })
    .addBone('cloak', {
      id: 'armL',
      x: -28,
      y: -28,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -6);
          p.bezierCurveTo(-36, -10, -58, 18, -68, 46);
          p.lineTo(-54, 48);
          p.bezierCurveTo(-44, 24, -26, 6, 0, 8);
          p.closePath();
        }, CLOAK_DARK, INK, 3.0);
        // Garras
        inkPath(c, (p) => {
          p.moveTo(-64, 44); p.lineTo(-74, 62); p.lineTo(-58, 50);
          p.moveTo(-58, 46); p.lineTo(-62, 64); p.lineTo(-50, 48);
        }, BONE_COLOR, INK, 2.2);
      },
    })
    .addBone('cloak', {
      id: 'armR',
      x: 28,
      y: -28,
      zIndex: 2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -6);
          p.bezierCurveTo(36, -10, 58, 18, 68, 46);
          p.lineTo(54, 48);
          p.bezierCurveTo(44, 24, 26, 6, 0, 8);
          p.closePath();
        }, CLOAK_DARK, INK, 3.0);
        inkPath(c, (p) => {
          p.moveTo(64, 44); p.lineTo(74, 62); p.lineTo(58, 50);
          p.moveTo(58, 46); p.lineTo(62, 64); p.lineTo(50, 48);
        }, BONE_COLOR, INK, 2.2);
      },
    })
    .addBone('cloak', {
      id: 'head',
      x: 0,
      y: -52,
      zIndex: 3,
      draw: (c) => {
        // Chifres de galhos retorcidos
        inkPath(c, (p) => {
          p.moveTo(-18, -22);
          p.bezierCurveTo(-38, -42, -52, -64, -42, -82);
          p.bezierCurveTo(-36, -64, -24, -46, -10, -28);
          p.closePath();
        }, CLOAK_DARK, INK, 2.8);
        inkPath(c, (p) => {
          p.moveTo(18, -22);
          p.bezierCurveTo(38, -42, 52, -64, 42, -82);
          p.bezierCurveTo(36, -64, 24, -46, 10, -28);
          p.closePath();
        }, CLOAK_DARK, INK, 2.8);

        // Crânio
        const skullShape = (p) => {
          p.moveTo(-26, -24);
          p.bezierCurveTo(-32, 0, -22, 22, -12, 30);
          p.lineTo(12, 30);
          p.bezierCurveTo(22, 22, 32, 0, 26, -24);
          p.bezierCurveTo(14, -36, -14, -36, -26, -24);
          p.closePath();
        };
        inkPath(c, skullShape, BONE_COLOR, INK, 3.4);
        drawHatch(c, skullShape, -32, -36, 32, 32, 6, false);

        // Órbitas e olhos espectrais
        inkPath(c, (p) => { p.arc(-11, -2, 7.5, 0, Math.PI * 2); }, INK, null, 0);
        inkPath(c, (p) => { p.arc(11, -2, 7.5, 0, Math.PI * 2); }, INK, null, 0);
        inkPath(c, (p) => { p.arc(-11, -2, 3.2 + pulse * 1.1, 0, Math.PI * 2); }, EYE_GLOW, null, 0);
        inkPath(c, (p) => { p.arc(11, -2, 3.2 + pulse * 1.1, 0, Math.PI * 2); }, EYE_GLOW, null, 0);

        // Dentes
        for (let tx = -8; tx <= 8; tx += 5.5) {
          inkPath(c, (p) => { p.rect(tx - 1.5, 22, 3, 7); }, BONE_COLOR, INK, 1.5);
        }
      },
    });

  rig.setPose({
    cloak: { y: -74 + hover * 8, rot: hover * 0.03 },
    armL: { rot: -0.12 + follow * 0.18 },
    armR: { rot: 0.12 - follow * 0.18 },
    head: { y: -52 + follow * 3, rot: -hover * 0.04 },
  });

  rig.render(ctx, helpers, state);
}
