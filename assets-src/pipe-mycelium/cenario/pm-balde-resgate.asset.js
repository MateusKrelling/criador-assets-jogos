import { PALETTE, drawHatch } from '../palette.js';

export const meta = {
  id: 'pm-balde-resgate',
  name: 'Balde de Resgate (Pipe Mycelium)',
  category: 'props',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  tags: ['pipe-mycelium', 'bucket', 'extraction', 'dont-starve', 'ink', 'hatching'],
  description: 'Balde de madeira reforçado com aros de ferro e corda para extração no Poço, estilo Don\'t Starve.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const swing = Math.sin(a) * 0.08;

  // Corda suspensa do topo
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128 + Math.sin(a) * 6, 86);
  ctx.stroke();

  const rig = helpers.createRig2D({ x: 128, y: 86 });
  rig.addBone('root', {
    id: 'bucket',
    x: 0, y: 0, zIndex: 1,
    draw: (c, h) => {
      // Alça de ferro
      c.strokeStyle = PALETTE.iron;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(0, 32, 42, Math.PI, 0);
      c.stroke();

      // Corpo do balde
      h.drawInkShape((p) => {
        p.moveTo(-48, 30);
        p.lineTo(-36, 118);
        p.quadraticCurveTo(0, 128, 36, 118);
        p.lineTo(48, 30);
        p.quadraticCurveTo(0, 40, -48, 30);
        p.closePath();
      }, { fill: PALETTE.wood, stroke: PALETTE.ink, lineWidth: 4.5 });
      drawHatch(c, (p) => p.rect(-48, 30, 96, 98), -48, 30, 48, 128, 7, true);

      // Aros de ferro
      h.drawInkShape((p) => p.rect(-45, 52, 90, 10), { fill: PALETTE.iron, stroke: PALETTE.ink, lineWidth: 3 });
      h.drawInkShape((p) => p.rect(-40, 92, 80, 10), { fill: PALETTE.iron, stroke: PALETTE.ink, lineWidth: 3 });
    },
  });

  rig.setPose({ bucket: { rotation: swing } });
  rig.render(ctx, helpers, state);
}
