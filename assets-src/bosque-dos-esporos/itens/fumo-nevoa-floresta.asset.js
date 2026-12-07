export const meta = {
  id: 'fumo-nevoa-floresta',
  name: 'Fumo Névoa da Floresta',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'item', 'bosque-dos-esporos'],
  description: 'Pote de ervas avermelhadas soltando anéis suaves de fumaça.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Pote de vidro/cerâmica
  px(9, 14, 14, 13, '#2b1919');
  px(10, 15, 12, 11, '#8c5a4a');
  px(11, 16, 10, 9, '#a63832'); // Ervas avermelhadas dentro
  px(12, 17, 4, 6, '#d9574e');
  px(17, 18, 3, 5, '#7a2420');
  // Brilho do pote
  px(11, 16, 1, 7, '#f2d9d0');

  // Boca do pote
  px(10, 12, 12, 3, '#2b1919');
  px(11, 13, 10, 2, '#c28b78');
  px(12, 12, 8, 1, '#d9574e');

  // Anéis suaves de fumaça feitos com pixels 1x1
  const r1 = (t * 8) % 8;
  const y1 = 10 - r1;
  const w1 = Math.round(Math.sin(t * tau) * 1);
  px(14 + w1, y1, 1, 1, '#e6ece8');
  px(15 + w1, y1 - 1, 1, 1, '#ffffff');
  px(16 + w1, y1 - 1, 1, 1, '#ffffff');
  px(17 + w1, y1, 1, 1, '#e6ece8');
  px(15 + w1, y1 + 1, 1, 1, '#c8d6ce');
  px(16 + w1, y1 + 1, 1, 1, '#c8d6ce');

  const r2 = ((t + 0.5) * 8) % 8;
  const y2 = 10 - r2;
  px(15 - w1, y2, 1, 1, '#d4e0d9');
  px(16 - w1, y2, 1, 1, '#d4e0d9');
}
