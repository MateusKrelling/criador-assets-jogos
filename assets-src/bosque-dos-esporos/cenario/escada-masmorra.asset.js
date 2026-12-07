export const meta = {
  id: 'escada-masmorra',
  name: 'Escada da Masmorra',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['pixel-art', 'retro', 'cute', 'prop', 'stairs', 'dungeon', 'bosque-dos-esporos'],
  description: 'Escada de madeira descendo por abertura de pedra.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Moldura de pedra da abertura
  px(4, 4, 24, 24, '#363b42');
  px(5, 5, 22, 22, '#5c646e');
  px(6, 5, 6, 3, '#7b8591');
  px(15, 5, 8, 3, '#7b8591');
  px(5, 12, 3, 7, '#7b8591');
  px(24, 15, 3, 6, '#7b8591');

  // Abertura escura da masmorra
  px(8, 8, 16, 18, '#14171c');
  px(9, 9, 14, 16, '#0c0e12');

  // Escada de madeira descendo (laterais + degraus)
  px(11, 8, 2, 18, '#6b4226');
  px(19, 8, 2, 18, '#6b4226');
  px(11, 8, 1, 18, '#9c6644');
  px(19, 8, 1, 18, '#9c6644');

  for (let y = 10; y <= 22; y += 4) {
    px(12, y, 8, 2, '#8c5832');
    px(12, y, 8, 1, '#c98a4b');
  }
}
