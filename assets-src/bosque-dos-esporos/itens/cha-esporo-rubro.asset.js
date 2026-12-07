export const meta = {
  id: 'cha-esporo-rubro',
  name: 'Chá de Esporo Rubro',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'crimson', 'item', 'bosque-dos-esporos'],
  description: 'Bule terracota com vapor quente avermelhado.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Base
  px(10, 25, 12, 2, '#3b1512');

  // Bico terracota
  px(5, 15, 5, 3, '#3b1512');
  px(6, 16, 4, 2, '#c95338');
  px(5, 14, 2, 2, '#e37154');
  px(7, 18, 3, 3, '#3b1512');
  px(8, 18, 2, 2, '#a63e29');

  // Alça
  px(22, 16, 5, 7, '#3b1512');
  px(22, 17, 4, 5, '#b84830');
  ctx.clearRect(22, 18, 3, 3);

  // Corpo terracota
  px(9, 15, 14, 10, '#3b1512');
  px(10, 16, 12, 8, '#c95338');
  px(11, 16, 4, 7, '#e37154');
  px(19, 17, 3, 6, '#8f301d');

  // Símbolo de esporo rubro
  px(15, 19, 3, 2, '#ff8a6b');
  px(16, 18, 1, 4, '#ffd1b8');

  // Tampa
  px(11, 13, 10, 3, '#3b1512');
  px(12, 14, 8, 2, '#d96143');
  px(15, 11, 2, 2, '#ff8a6b');

  // Vapor quente avermelhado 1x1
  const s1 = (t * 8) % 8;
  const s2 = ((t + 0.4) * 8) % 8;
  const s3 = ((t + 0.75) * 8) % 8;
  const w = Math.round(Math.sin(t * tau) * 1);

  px(5 + w, 12 - s1, 1, 1, '#ff6b52');
  px(6 - w, 11 - s2, 1, 1, '#ffb399');
  px(15 + w, 9 - s3, 1, 1, '#ff8066');
  px(17 - w, 10 - s1, 1, 1, '#ffd6c2');
}
