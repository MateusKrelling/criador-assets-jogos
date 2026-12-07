export const meta = {
  id: 'tile-praca-pedra',
  name: 'Tile Praça de Pedra (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'tile', 'stone', 'plaza', 'bosque-dos-esporos'],
  description: 'Calçamento de pedras arredondadas da Praça Central com musgo nas frestas.'
};

export function render2D(ctx) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Frestas escuras
  px(0, 0, 32, 32, '#4a4e4d');

  // Pedras arredondadas (padrão intercalado tileable)
  const drawStone = (x, y, w, h, base, hi, sh) => {
    px(x + 1, y, w - 2, h, base);
    px(x, y + 1, w, h - 2, base);
    px(x + 1, y + 1, w - 3, 1, hi);
    px(x + 1, y + h - 1, w - 2, 1, sh);
  };

  drawStone(1, 1, 14, 9, '#8b918e', '#a7ada9', '#6c7270');
  drawStone(17, 1, 14, 9, '#838a87', '#9fa6a2', '#656b69');
  drawStone(9, 11, 14, 9, '#8d938f', '#abb0ac', '#6d7370');
  drawStone(1, 11, 6, 9, '#808784', '#9ca39f', '#646a68');
  drawStone(25, 11, 6, 9, '#808784', '#9ca39f', '#646a68');
  drawStone(1, 21, 14, 10, '#858c89', '#a2a8a4', '#666c6a');
  drawStone(17, 21, 14, 10, '#8b918e', '#a7ada9', '#6c7270');

  // Musgo fofo nas frestas
  const moss = [
    [15, 2, 2, 2], [7, 10, 3, 1], [23, 10, 2, 2],
    [7, 19, 2, 2], [15, 22, 2, 2], [29, 20, 2, 1], [1, 20, 2, 1]
  ];
  for (const [x, y, w, h] of moss) {
    px(x, y, w, h, '#4f7a46');
    px(x, y, 1, 1, '#6ea362');
  }
}
