export const meta = {
  id: 'tile-piso-poco',
  name: 'Tile Piso do Poço (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'tile', 'dungeon', 'stone', 'bosque-dos-esporos'],
  description: 'Piso de pedra escura da Masmorra do Poço, 32x32 tileable.'
};

export function render2D(ctx) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Argamassa escura
  px(0, 0, 32, 32, '#1d1f29');

  const drawSlab = (x, y, w, h, base, hi, sh) => {
    px(x, y, w, h, base);
    px(x, y, w, 1, hi);
    px(x, y, 1, h, hi);
    px(x, y + h - 1, w, 1, sh);
    px(x + w - 1, y, 1, h, sh);
  };

  drawSlab(1, 1, 14, 14, '#323645', '#444a5e', '#262936');
  drawSlab(17, 1, 14, 14, '#2e3240', '#3f4558', '#222530');
  drawSlab(1, 17, 14, 14, '#2d313f', '#3e4456', '#21242f');
  drawSlab(17, 17, 14, 14, '#333847', '#464c61', '#262a37');

  // Rachaduras sutis e umidade
  px(5, 5, 3, 1, '#20232e');
  px(7, 6, 1, 2, '#20232e');
  px(22, 22, 4, 1, '#20232e');
  px(24, 23, 1, 2, '#20232e');
  px(11, 25, 2, 2, '#26383b');
  px(26, 6, 2, 2, '#26383b');
}
