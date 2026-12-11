import { PALETTE, drawHatch } from '../palette.js';

export const meta = {
  id: 'pm-cogumelo-lanterna',
  name: 'Cogumelo-Lanterna (Pipe Mycelium)',
  category: 'fungi',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  tags: ['pipe-mycelium', 'fungus', 'bioluminescent', 'dont-starve', 'ink', 'hatching'],
  description: 'Cogumelo-Lanterna cultivável no Bosque com brilho ciano pulsante em estilo Don\'t Starve.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const glow = 0.5 + 0.5 * Math.sin(a);
  const sway = Math.sin(a) * 0.06;

  helpers.drawSoftShadow(128, 224, 46, 11, 0.3);

  // Halo bioluminescente
  const grad = ctx.createRadialGradient(128, 124, 12, 128, 124, 72 + glow * 14);
  grad.addColorStop(0, `rgba(92, 217, 196, ${(0.42 + glow * 0.2).toFixed(2)})`);
  grad.addColorStop(1, 'rgba(92, 217, 196, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 124, 86, 0, Math.PI * 2);
  ctx.fill();

  const rig = helpers.createRig2D({ x: 128, y: 218 });
  rig
    .addBone('root', {
      id: 'stem',
      x: 0, y: 0, zIndex: 1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-18, 0);
          p.quadraticCurveTo(-14, -46, -12, -88);
          p.lineTo(12, -88);
          p.quadraticCurveTo(14, -46, 18, 0);
          p.closePath();
        }, { fill: PALETTE.parchment, stroke: PALETTE.ink, lineWidth: 4 });
        drawHatch(c, (p) => p.rect(-18, -88, 36, 88), -18, -88, 18, 0, 6, false);
      },
    })
    .addBone('stem', {
      id: 'cap',
      x: 0, y: -88, zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-58, 8);
          p.quadraticCurveTo(-52, -56, 0, -64);
          p.quadraticCurveTo(52, -56, 58, 8);
          p.quadraticCurveTo(0, 20, -58, 8);
          p.closePath();
        }, { fill: PALETTE.lanternCyan, stroke: PALETTE.ink, lineWidth: 4.5 });
        drawHatch(c, (p) => p.rect(-58, -64, 116, 84), -58, -64, 58, 20, 7, true);
        // Pintas luminosas
        c.fillStyle = PALETTE.eyeWhite;
        c.beginPath(); c.arc(-22, -26, 7, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(18, -32, 9, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(4, -12, 5, 0, Math.PI * 2); c.fill();
      },
    });

  rig.setPose({
    stem: { rotation: sway },
    cap: { rotation: sway * 1.4, scaleX: 1 + glow * 0.03, scaleY: 1 - glow * 0.02 },
  });
  rig.render(ctx, helpers, state);
}
