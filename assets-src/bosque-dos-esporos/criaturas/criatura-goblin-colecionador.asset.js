export const meta = {
  id: 'criatura-goblin-colecionador',
  name: 'Goblin Colecionador',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'goblin', 'collector', 'bosque-dos-esporos'],
  description: 'Goblin orelhudo simpático carregando uma mochila cheia de moedas douradas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const bob = Math.round(Math.sin(phase) * 1);

  // Sombra
  px(8, 27, 16, 2, '#1d2618');

  // Mochila cheia de moedas atrás
  px(18, 11 + bob, 9, 12, '#422512');
  px(19, 12 + bob, 7, 10, '#8c5327');
  // Moedas transbordando no topo da mochila
  px(19, 10 + bob, 6, 3, '#f5c542');
  px(20, 9 + bob, 4, 2, '#ffe878');
  px(21, 10 + bob, 1, 1, '#ffffff');

  // Corpo e roupinha marrom
  px(9, 16 + bob, 11, 9, '#261a12');
  px(10, 17 + bob, 9, 7, '#6b472a');
  px(10, 20 + bob, 9, 1, '#3b2414'); // cinto
  px(13, 20 + bob, 2, 1, '#f5c542');

  // Cabeça verde-oliva e orelhas compridas
  px(5, 10 + bob, 5, 3, '#22381c'); // orelha esq
  px(6, 11 + bob, 4, 1, '#70a84c');
  px(19, 10 + bob, 4, 3, '#22381c'); // orelha dir
  px(19, 11 + bob, 3, 1, '#70a84c');

  px(9, 8 + bob, 11, 9, '#22381c');
  px(10, 9 + bob, 9, 7, '#70a84c');
  px(10, 9 + bob, 7, 2, '#96cc68');

  // Olhos espertos e sorriso simpático
  px(11, 11 + bob, 2, 2, '#1a1a1a');
  px(16, 11 + bob, 2, 2, '#1a1a1a');
  px(11, 11 + bob, 1, 1, '#ffffff');
  px(16, 11 + bob, 1, 1, '#ffffff');
  px(13, 14 + bob, 3, 1, '#22381c');

  // Botinhas
  px(10, 25, 3, 2, '#3b2414');
  px(16, 25, 3, 2, '#3b2414');

  // Brilho 1x1 nas moedas
  if (state.frameIndex % 4 < 2) {
    px(22, 8 + bob, 1, 1, '#fff9c4');
  }
}
