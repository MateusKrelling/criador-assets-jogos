export const meta = {
  id: 'boss-aranha-ds',
  name: 'Aranha Ancestral Corrompida',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'boss', 'spider', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Aranha Ancestral Corrompida: silhueta gigante, 8 pernas pontiagudas, quelíceras venenosas, 8 olhos brilhantes e abdômen com esporos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breath = Math.sin(a);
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

  const BODY_DARK = '#251d29';
  const BODY_MID = '#3a2d40';
  const BODY_LIGHT = '#524059';
  const LEG_DARK = '#1c1620';
  const SPORE_GLOW = '#b8ff4f';
  const SPORE_CORE = '#e6ff99';
  const EYE_GLOW = '#ff2e55';
  const EYE_CORE = '#ffd1dc';
  const VENOM = '#92e639';

  // Sombra massiva no chão
  ctx.save();
  ctx.translate(128, 224);
  ctx.scale(1 - breath * 0.04, 1);
  inkPath(ctx, (c) => {
    c.ellipse(0, 0, 94, 18, 0, 0, Math.PI * 2);
  }, 'rgba(20, 17, 24, 0.34)', null, 0);
  drawHatch(ctx, (c) => {
    c.ellipse(0, 0, 92, 16, 0, 0, Math.PI * 2);
  }, -94, -18, 94, 18, 6, false);
  ctx.restore();

  function drawSpiderLeg(c, side, spreadX, liftY, len1, len2) {
    const s = side; // -1 left, 1 right
    inkPath(c, (p) => {
      p.moveTo(0, 0);
      p.lineTo(s * spreadX * 0.55, -len1);
      p.lineTo(s * spreadX, liftY);
      p.lineTo(s * (spreadX - 6), liftY + 4);
      p.lineTo(s * spreadX * 0.52, -len1 + 10);
      p.lineTo(0, 8);
      p.closePath();
    }, LEG_DARK, INK, 2.8);
    inkPath(c, (p) => {
      p.moveTo(s * spreadX, liftY);
      p.lineTo(s * (spreadX + 8), liftY + len2);
      p.lineTo(s * (spreadX - 2), liftY + len2 * 0.85);
      p.closePath();
    }, BODY_DARK, INK, 2.6);
  }

  const rig = helpers.createRig2D({ x: 128, y: 175 });

  rig
    .addBone('root', {
      id: 'body',
      x: 0,
      y: -36,
      zIndex: 2,
      draw: (c) => {
        const bodyShape = (p) => {
          p.moveTo(-26, -12);
          p.bezierCurveTo(-32, 10, -20, 26, 0, 28);
          p.bezierCurveTo(20, 26, 32, 10, 26, -12);
          p.bezierCurveTo(16, -24, -16, -24, -26, -12);
          p.closePath();
        };
        inkPath(c, bodyShape, BODY_DARK, INK, 3.4);
        drawHatch(c, bodyShape, -32, -24, 32, 28, 6, true);
      },
    })
    .addBone('body', {
      id: 'abdomen',
      x: 0,
      y: -26,
      zIndex: -1,
      draw: (c) => {
        const abdShape = (p) => {
          p.moveTo(0, -68);
          p.bezierCurveTo(58, -72, 74, -18, 52, 22);
          p.bezierCurveTo(32, 46, -32, 46, -52, 22);
          p.bezierCurveTo(-74, -18, -58, -72, 0, -68);
          p.closePath();
        };
        inkPath(c, abdShape, BODY_MID, INK, 3.6);
        drawHatch(c, abdShape, -74, -72, 74, 46, 7, true);

        // Placa quitinosa dorsal
        inkPath(c, (p) => {
          p.moveTo(0, -60);
          p.bezierCurveTo(28, -56, 36, -24, 18, 4);
          p.bezierCurveTo(6, 16, -6, 16, -18, 4);
          p.bezierCurveTo(-36, -24, -28, -56, 0, -60);
          p.closePath();
        }, BODY_LIGHT, INK, 2.6);

        // Bolhas de esporos bioluminescentes
        const spots = [[-28, -32, 11], [26, -26, 13], [-18, -6, 9], [22, 4, 10], [0, -42, 12]];
        for (const [sx, sy, sr] of spots) {
          inkPath(c, (p) => { p.arc(sx, sy, sr + pulse * 1.5, 0, Math.PI * 2); }, SPORE_GLOW, INK, 2.2);
          inkPath(c, (p) => { p.arc(sx - 2, sy - 2, sr * 0.45, 0, Math.PI * 2); }, SPORE_CORE, null, 0);
        }
      },
    })
    .addBone('body', { id: 'legBL', x: -20, y: -6, zIndex: -2, draw: (c) => drawSpiderLeg(c, -1, 78, 12, 42, 46) })
    .addBone('body', { id: 'legBR', x: 20, y: -6, zIndex: -2, draw: (c) => drawSpiderLeg(c, 1, 78, 12, 42, 46) })
    .addBone('body', { id: 'legML', x: -24, y: 2, zIndex: 0, draw: (c) => drawSpiderLeg(c, -1, 86, 22, 36, 48) })
    .addBone('body', { id: 'legMR', x: 24, y: 2, zIndex: 0, draw: (c) => drawSpiderLeg(c, 1, 86, 22, 36, 48) })
    .addBone('body', { id: 'legFL', x: -22, y: 12, zIndex: 3, draw: (c) => drawSpiderLeg(c, -1, 70, 32, 28, 44) })
    .addBone('body', { id: 'legFR', x: 22, y: 12, zIndex: 3, draw: (c) => drawSpiderLeg(c, 1, 70, 32, 28, 44) })
    .addBone('body', {
      id: 'head',
      x: 0,
      y: 14,
      zIndex: 4,
      draw: (c) => {
        const headShape = (p) => {
          p.moveTo(-24, -10);
          p.bezierCurveTo(-28, 12, -16, 24, 0, 26);
          p.bezierCurveTo(16, 24, 28, 12, 24, -10);
          p.bezierCurveTo(12, -18, -12, -18, -24, -10);
          p.closePath();
        };
        inkPath(c, headShape, BODY_MID, INK, 3.2);
        drawHatch(c, headShape, -28, -18, 28, 26, 6, false);

        // Quelíceras venenosas
        inkPath(c, (p) => {
          p.moveTo(-14, 16); p.quadraticCurveTo(-24, 34, -8, 44); p.quadraticCurveTo(-6, 30, -4, 18); p.closePath();
        }, LEG_DARK, INK, 2.8);
        inkPath(c, (p) => {
          p.moveTo(14, 16); p.quadraticCurveTo(24, 34, 8, 44); p.quadraticCurveTo(6, 30, 4, 18); p.closePath();
        }, LEG_DARK, INK, 2.8);
        inkPath(c, (p) => { p.arc(-8, 44, 3.2, 0, Math.PI * 2); }, VENOM, INK, 1.4);
        inkPath(c, (p) => { p.arc(8, 44, 3.2, 0, Math.PI * 2); }, VENOM, INK, 1.4);

        // 8 Olhos brilhantes
        const eyes = [[-12, 0, 4.5], [12, 0, 4.5], [-6, -5, 3.5], [6, -5, 3.5], [-16, -6, 2.6], [16, -6, 2.6], [-4, 6, 2.8], [4, 6, 2.8]];
        for (const [ex, ey, er] of eyes) {
          inkPath(c, (p) => { p.arc(ex, ey, er, 0, Math.PI * 2); }, EYE_GLOW, INK, 1.8);
          inkPath(c, (p) => { p.arc(ex - 0.8, ey - 0.8, er * 0.4, 0, Math.PI * 2); }, EYE_CORE, null, 0);
        }
      },
    });

  rig.setPose({
    body: { y: -36 + breath * 4, rot: breath * 0.03 },
    abdomen: { y: -26 + follow * 3, rot: follow * 0.05, scaleX: 1 + breath * 0.03, scaleY: 1 - breath * 0.02 },
    head: { y: 14 + follow * 2, rot: -breath * 0.04 },
    legBL: { rot: breath * 0.12 },
    legBR: { rot: -breath * 0.12 },
    legML: { rot: -follow * 0.14 },
    legMR: { rot: follow * 0.14 },
    legFL: { rot: breath * 0.16 },
    legFR: { rot: -breath * 0.16 },
  });

  rig.render(ctx, helpers, state);
}
