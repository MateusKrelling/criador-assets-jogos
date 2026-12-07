export const meta = {
  id: 'tile-gramado-flores',
  name: 'Tile Gramado com Flores (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'tile', 'grass', 'flowers', 'bosque-dos-esporos'],
  description: 'Gramado verde-musgo com florzinhas creme e douradas balançando suavemente.'
};

export function render2D(ctx, helpers, state) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const swayA = Math.round(Math.sin(t * Math.PI * 2) * 0.8);
  const swayB = Math.round(Math.sin((t + 0.35) * Math.PI * 2) * 0.8);

  // Base verde-musgo
  px(0, 0, 32, 32, '#4a7545');

  // Manchas sutis
  const darkPatches = [
    [1, 2, 5, 2], [15, 3, 4, 2], [25, 6, 5, 2],
    [6, 13, 5, 2], [19, 15, 4, 2], [2, 23, 4, 2],
    [14, 25, 5, 2], [26, 27, 4, 2]
  ];
  for (const [x, y, w, h] of darkPatches) px(x, y, w, h, '#3d6339');

  const lightPatches = [
    [8, 6, 3, 2], [21, 9, 4, 2], [4, 17, 3, 2],
    [16, 20, 4, 2], [25, 21, 3, 2], [9, 28, 3, 2]
  ];
  for (const [x, y, w, h] of lightPatches) px(x, y, w, h, '#5a8a52');

  // Florzinhas creme e douradas com haste e balanço suave
  const drawFlower = (x, y, petal, center, sway) => {
    px(x, y + 2, 1, 2, '#2d4c2a');
    px(x - 1, y + 3, 1, 1, '#3d6339');
    const fx = x + sway;
    px(fx, y - 1, 1, 1, petal);
    px(fx, y + 1, 1, 1, petal);
    px(fx - 1, y, 1, 1, petal);
    px(fx + 1, y, 1, 1, petal);
    px(fx, y, 1, 1, center);
  };

  drawFlower(6, 7, '#f7f1d5', '#e8b84b', swayA);
  drawFlower(22, 6, '#f2cf66', '#c97a2b', swayB);
  drawFlower(14, 16, '#f7f1d5', '#e8b84b', swayB);
  drawFlower(26, 20, '#f7f1d5', '#d99a36', swayA);
  drawFlower(8, 25, '#f2cf66', '#b8682c', swayA);
}
