export const meta = {
  id: 'cha-esporos-dourados',
  name: 'Chá de Esporos Dourados',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'gold', 'item', 'bosque-dos-esporos'],
  description: 'Xícara nobre branca e ouro com líquido âmbar reluzente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Pires branco com borda dourada
  px(6, 25, 20, 2, '#4a3a22');
  px(7, 24, 18, 2, '#f5f2eb');
  px(8, 25, 16, 1, '#e6b84c');

  // Alça dourada elegante
  px(22, 15, 5, 7, '#4a3a22');
  px(22, 16, 4, 5, '#f2c94c');
  ctx.clearRect(22, 17, 3, 3);

  // Corpo de porcelana branca
  px(8, 14, 15, 11, '#4a3a22');
  px(9, 15, 13, 9, '#f5f2eb');
  px(10, 16, 4, 7, '#ffffff');
  px(19, 16, 3, 7, '#d9d2c5');

  // Ornamentos dourados
  px(9, 15, 13, 1, '#f2c94c');
  px(10, 22, 11, 1, '#e6b84c');
  px(14, 18, 3, 3, '#f2c94c');
  px(15, 19, 1, 1, '#fff5b8');

  // Líquido âmbar reluzente
  px(9, 13, 13, 2, '#4a3a22');
  px(10, 13, 11, 2, '#d97a16');
  px(11, 13, 8, 1, '#ffae33');
  const glint = Math.round(Math.sin(t * tau) * 3);
  px(15 + glint, 13, 2, 1, '#fff5b8');

  // Partículas 1x1 douradas subindo
  const y1 = (t * 9) % 9;
  const y2 = ((t + 0.5) * 9) % 9;
  const xw = Math.round(Math.sin(t * tau) * 1);
  px(12 + xw, 11 - y1, 1, 1, '#ffe680');
  px(19 - xw, 11 - y2, 1, 1, '#ffd24d');
  px(15 + xw, 10 - ((t * 7) % 7), 1, 1, '#ffffff');
}
