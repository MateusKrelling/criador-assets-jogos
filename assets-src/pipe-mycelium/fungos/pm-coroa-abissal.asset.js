import { PALETTE, drawHatch } from '../palette.js';

export const meta = {
  id: 'pm-coroa-abissal',
  name: 'Coroa Abissal (Pipe Mycelium)',
  category: 'fungi',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  tags: ['pipe-mycelium', 'fungus', 'legendary', 'dont-starve', 'ink', 'hatching'],
  description: 'Cogumelo lendário Coroa Abissal germinado com Água Abissal Pura (Nível 3), em estilo Don\'t Starve.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const glow = 0.5 + 0.5 * Math.sin(a);
  const sway = Math.sin(a) * 0.05;

  helpers.drawSoftShadow(128, 224, 50, 12, 0.34);

  const grad = ctx.createRadialGradient(128, 118, 10, 128, 118, 78 + glow * 14);
  grad.addColorStop(0, `rgba(166, 54, 70, ${(0.35 + glow * 0.2).toFixed(2)})`);
  grad.addColorStop(1, 'rgba(79, 58, 101, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 118, 92, 0, Math.PI * 2);
  ctx.fill();

  const rig = helpers.createRig2D({ x: 128, y: 218 });
  rig
    .addBone('root', {
      id: 'stem',
      x: 0, y: 0, zIndex: 1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-22, 0);
          p.quadraticCurveTo(-16, -50, -14, -96);
          p.lineTo(14, -96);
          p.quadraticCurveTo(16, -50, 22, 0);
          p.closePath();
        }, { fill: PALETTE.parchmentShade, stroke: PALETTE.ink, lineWidth: 4 });
        drawHatch(c, (p) => p.rect(-22, -96, 44, 96), -22, -96, 22, 0, 6, true);
      },
    })
    .addBone('stem', {
      id: 'crown',
      x: 0, y: -96, zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-62, 10);
          p.lineTo(-46, -46);
          p.lineTo(-18, -22);
          p.lineTo(0, -68);
          p.lineTo(18, -22);
          p.lineTo(46, -46);
          p.lineTo(62, 10);
          p.quadraticCurveTo(0, 22, -62, 10);
          p.closePath();
        }, { fill: PALETTE.abyssPurple, stroke: PALETTE.ink, lineWidth: 4.5 });
        drawHatch(c, (p) => p.rect(-62, -68, 124, 90), -62, -68, 62, 22, 7, true);
        c.fillStyle = PALETTE.eyeGold;
        c.beginPath(); c.arc(0, -34, 6, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(-28, -14, 4.5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(28, -14, 4.5, 0, Math.PI * 2); c.fill();
      },
    });

  rig.setPose({
    stem: { rotation: sway },
    crown: { rotation: sway * 1.3, scaleY: 1 + glow * 0.04 },
  });
  rig.render(ctx, helpers, state);
}
