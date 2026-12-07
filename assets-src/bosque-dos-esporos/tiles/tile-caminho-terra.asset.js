export const meta = {
  id: 'tile-caminho-terra',
  name: 'Tile Caminho de Terra (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'tile', 'dirt', 'path', 'bosque-dos-esporos'],
  description: 'Caminho de terra batida quente com pedrinhas sutis, 32x32 tileable.'
};

export function render2D(ctx) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Base terra batida quente
  px(0, 0, 32, 32, '#9e744f');

  // Faixas e manchas de terra mais escura/clara
  const darkDirt = [
    [2, 2, 6, 2], [16, 4, 5, 2], [26, 8, 5, 2],
    [5, 13, 6, 2], [18, 16, 6, 2], [1, 22, 5, 2],
    [13, 25, 6, 2], [25, 28, 5, 2]
  ];
  for (const [x, y, w, h] of darkDirt) px(x, y, w, h, '#87603e');

  const lightDirt = [
    [9, 6, 4, 2], [22, 2, 4, 2], [12, 11, 4, 2],
    [25, 14, 4, 2], [7, 19, 5, 2], [20, 22, 4, 2],
    [4, 28, 4, 2]
  ];
  for (const [x, y, w, h] of lightDirt) px(x, y, w, h, '#b38962');

  // Pedrinhas sutis
  const pebbles = [
    [5, 6], [19, 9], [28, 18], [10, 22], [23, 27], [14, 3]
  ];
  for (const [x, y] of pebbles) {
    px(x, y, 2, 2, '#6b4d34');
    px(x, y, 1, 1, '#c7a481');
  }
}
