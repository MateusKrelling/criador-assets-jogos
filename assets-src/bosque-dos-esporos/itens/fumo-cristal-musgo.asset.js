export const meta = {
  id: 'fumo-cristal-musgo',
  name: 'Fumo Cristal de Musgo',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'crystal', 'item', 'bosque-dos-esporos'],
  description: 'Caixinha de madeira com musgo seco e lascas de cristal brilhante.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;
  const sparkle = Math.sin(t * tau) > 0;

  // Caixinha de madeira aberta
  px(6, 15, 20, 11, '#2b1b10');
  px(7, 16, 18, 9, '#7a4e2d');
  px(8, 17, 16, 7, '#9c6841');
  // Sombras e detalhe frontal
  px(7, 23, 18, 2, '#57361d');
  px(14, 19, 4, 3, '#e6b84c'); // Fecho dourado
  px(15, 20, 2, 1, '#57361d');

  // Interior com musgo seco
  px(7, 13, 18, 4, '#2b1b10');
  px(8, 14, 16, 3, '#3b6e38');
  px(9, 13, 14, 2, '#5fa354');
  px(11, 13, 6, 1, '#8ad177');

  // Lascas de cristal brilhante cravadas no musgo
  px(11, 10, 3, 4, '#247a8c');
  px(12, 9, 2, 4, '#6be6ff');
  px(12, 10, 1, 2, '#ffffff');

  px(18, 11, 3, 3, '#247a8c');
  px(19, 10, 2, 3, '#6be6ff');
  px(19, 11, 1, 1, '#ffffff');

  // Brilhos 1x1 dos cristais
  px(10, 8, 1, 1, sparkle ? '#ffffff' : '#6be6ff');
  px(21, 9, 1, 1, sparkle ? '#6be6ff' : '#ffffff');
  px(15, 11 - ((t * 5) % 5), 1, 1, '#b8f7ff');
}
