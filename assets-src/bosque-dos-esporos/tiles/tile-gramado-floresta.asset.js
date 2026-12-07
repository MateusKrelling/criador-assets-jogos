export const meta = {
  id: 'tile-gramado-floresta',
  name: 'Tile Gramado Floresta (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'tile', 'grass', 'bosque-dos-esporos'],
  description: 'Gramado verde-musgo texturizado com tufinhos de grama, 32x32 tileable.'
};

export function render2D(ctx) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Base verde-musgo
  px(0, 0, 32, 32, '#4a7545');

  // Textura sutil de manchas orgânicas (tileable)
  const darkPatches = [
    [2, 3, 4, 2], [14, 1, 5, 2], [25, 4, 4, 2],
    [7, 11, 5, 2], [20, 13, 4, 3], [1, 20, 4, 2],
    [13, 22, 5, 2], [26, 25, 4, 2], [9, 28, 4, 2]
  ];
  for (const [x, y, w, h] of darkPatches) {
    px(x, y, w, h, '#3d6339');
  }

  const lightPatches = [
    [5, 6, 3, 2], [18, 7, 4, 2], [28, 10, 3, 2],
    [3, 15, 3, 2], [14, 17, 4, 2], [23, 20, 3, 2],
    [6, 25, 3, 2], [19, 27, 4, 2]
  ];
  for (const [x, y, w, h] of lightPatches) {
    px(x, y, w, h, '#5a8a52');
  }

  // Tufinhos de grama em pixel art
  const tufts = [
    [4, 8], [16, 4], [26, 14], [10, 19], [22, 24], [5, 29], [28, 2]
  ];
  for (const [tx, ty] of tufts) {
    px(tx, ty, 1, 2, '#2d4c2a');
    px(tx + 1, ty + 1, 2, 1, '#2d4c2a');
    px(tx, ty - 1, 1, 1, '#6ea362');
    px(tx + 2, ty, 1, 1, '#6ea362');
    px(tx + 1, ty, 1, 1, '#5a8a52');
  }
}
