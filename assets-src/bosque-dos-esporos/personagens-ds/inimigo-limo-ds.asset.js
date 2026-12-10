export const meta = {
  id: 'inimigo-limo-ds',
  name: 'Limo Ácido (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'enemy', 'slime', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Limo Ácido do Poço em estilo autêntico Don\'t Starve: massa orgânica hachurada 0.16, pseudópodes preenchidos e olhos assimétricos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const squish = Math.sin(a);
  const wobble = Math.cos(a);
  const blink = state.t > 0.87 && state.t < 0.95 ? 0.15 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const SLIME_MAIN = '#5b7047';
  const SLIME_DARK = '#3d4d2f';
  const SLIME_BUBBLE = '#829c68';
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

  // Sombra
  ctx.save();
  ctx.translate(128, 214);
  ctx.scale(1 + squish * 0.05, 1);
  inkPath(ctx, (c) => {
    c.moveTo(-54, 0);
    c.bezierCurveTo(-30, -8, 32, -8, 54, 0);
    c.bezierCurveTo(32, 9, -30, 9, -54, 0);
  }, 'rgba(20, 17, 24, 0.28)', null, 0);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 204 });

  rig
    .addBone('root', {
      id: 'blob',
      x: 0,
      y: 0,
      scaleX: 1 + squish * 0.06,
      scaleY: 1 - squish * 0.06,
      draw: (c) => {
        // Pseudópodes laterais preenchidos
        inkPath(c, (p) => {
          p.moveTo(-36, -12);
          p.quadraticCurveTo(-56, -24 + wobble * 4, -52, -4);
          p.quadraticCurveTo(-48, 8, -32, 4);
          p.closePath();
        }, SLIME_DARK, INK, 2.6);

        inkPath(c, (p) => {
          p.moveTo(36, -14);
          p.quadraticCurveTo(58, -28 - wobble * 4, 54, -6);
          p.quadraticCurveTo(48, 8, 32, 4);
          p.closePath();
        }, SLIME_DARK, INK, 2.6);

        // Corpo gelatinoso principal
        const blobPath = (p) => {
          p.moveTo(-42, 0);
          p.bezierCurveTo(-46, -42, -24, -68, 0, -68);
          p.bezierCurveTo(26, -68, 46, -42, 42, 0);
          p.bezierCurveTo(44, 12, -44, 12, -42, 0);
          p.closePath();
        };
        inkPath(c, blobPath, SLIME_MAIN, INK, 3.0);
        drawHatch(c, blobPath, -48, -70, 48, 14, 6.5, false);

        // Bolhas internas
        inkPath(c, (p) => { p.arc(-16, -24, 6, 0, Math.PI * 2); }, SLIME_BUBBLE, INK, 1.8);
        inkPath(c, (p) => { p.arc(20, -18, 4.5, 0, Math.PI * 2); }, SLIME_BUBBLE, INK, 1.8);
        inkPath(c, (p) => { p.arc(4, -12, 3.5, 0, Math.PI * 2); }, SLIME_BUBBLE, INK, 1.6);

        // Olhos assimétricos expressivos
        inkPath(c, (p) => {
          p.ellipse(-12, -40, 7.2, 7.2 * blink, 0, 0, Math.PI * 2);
        }, EYE_WHITE, INK, 2.2);
        inkPath(c, (p) => {
          p.ellipse(11, -37, 5.6, 5.6 * blink, 0, 0, Math.PI * 2);
        }, EYE_WHITE, INK, 2.2);

        if (blink > 0.3) {
          inkPath(c, (p) => { p.arc(-11, -39, 2.4, 0, Math.PI * 2); }, INK, null, 0);
          inkPath(c, (p) => { p.arc(11, -36, 2.0, 0, Math.PI * 2); }, INK, null, 0);
        }
      },
    });

  rig.render(ctx, helpers, state);
}
