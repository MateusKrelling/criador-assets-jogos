export const meta = {
  id: 'criatura-texugo-fumeiro',
  name: 'Texugo Fumeiro',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'badger', 'pipe', 'bosque-dos-esporos'],
  description: 'Texugo simpático de colete rústico com cachimbo soltando fumacinha 1x1.'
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
  px(8, 27, 16, 2, '#1f1d1b');

  // Corpo com colete marrom
  px(9, 15 + bob, 14, 11, '#241c17');
  px(10, 16 + bob, 12, 9, '#7a4b2b');
  px(13, 16 + bob, 6, 9, '#e8e4dc'); // camisa clara no meio
  px(15, 18 + bob, 1, 1, '#4a2c17'); // botão
  px(15, 21 + bob, 1, 1, '#4a2c17');

  // Cabeça de texugo
  px(9, 7 + bob, 14, 9, '#1f2126');
  px(10, 8 + bob, 12, 7, '#f2f4f7');
  // Orelhas
  px(9, 5 + bob, 3, 3, '#1f2126');
  px(20, 5 + bob, 3, 3, '#1f2126');
  // Listras faciais pretas
  px(11, 8 + bob, 3, 6, '#2b2e36');
  px(18, 8 + bob, 3, 6, '#2b2e36');
  // Olhos
  px(12, 10 + bob, 1, 1, '#ffffff');
  px(19, 10 + bob, 1, 1, '#ffffff');
  // Focinho
  px(15, 12 + bob, 2, 2, '#1f2126');

  // Cachimbo de madeira
  px(17, 14 + bob, 5, 1, '#5c3419');
  px(21, 12 + bob, 3, 3, '#5c3419');
  px(22, 12 + bob, 1, 1, '#ff8c42'); // brasa

  // Fumacinha 1x1 subindo suavemente
  const s1y = 10 + bob - Math.round((t * 7) % 7);
  const s2y = 10 + bob - Math.round(((t + 0.33) * 7) % 7);
  const s3y = 10 + bob - Math.round(((t + 0.66) * 7) % 7);
  px(22 + Math.round(Math.sin(phase)), s1y, 1, 1, '#e0e6ed');
  px(23 + Math.round(Math.cos(phase)), s2y, 1, 1, '#c4cdd6');
  px(22, s3y, 1, 1, '#ffffff');

  // Botinhas
  px(10, 25, 4, 2, '#241c17');
  px(18, 25, 4, 2, '#241c17');
}
