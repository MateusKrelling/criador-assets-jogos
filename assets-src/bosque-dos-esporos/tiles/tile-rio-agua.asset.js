export const meta = {
  id: 'tile-rio-agua',
  name: 'Tile Rio Água (Bosque dos Esporos)',
  category: 'tiles',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'tile', 'water', 'river', 'bosque-dos-esporos'],
  description: 'Água azul-turquesa do riacho fluindo verticalmente em loop perfeito.'
};

export function render2D(ctx, helpers, state) {
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const shift = Math.floor(t * 32) % 32;

  // Base azul-turquesa
  px(0, 0, 32, 32, '#2d8da1');

  // Correntes verticais mais profundas e mais claras com wrap 32px
  const drawWrap = (x, y, w, h, c) => {
    const wy = ((y + shift) % 32 + 32) % 32;
    if (wy + h <= 32) {
      px(x, wy, w, h, c);
    } else {
      const firstH = 32 - wy;
      px(x, wy, w, firstH, c);
      px(x, 0, w, h - firstH, c);
    }
  };

  drawWrap(3, 2, 4, 10, '#24768a');
  drawWrap(14, 12, 5, 12, '#24768a');
  drawWrap(25, 6, 4, 11, '#24768a');

  drawWrap(8, 4, 3, 7, '#43adc2');
  drawWrap(20, 16, 3, 8, '#43adc2');
  drawWrap(1, 22, 2, 6, '#43adc2');

  // Brilhos de espuma / reflexos
  drawWrap(9, 6, 1, 3, '#a6edf5');
  drawWrap(21, 18, 1, 3, '#a6edf5');
  drawWrap(15, 2, 1, 2, '#d9fbff');
  drawWrap(4, 24, 1, 2, '#d9fbff');
  drawWrap(27, 11, 1, 2, '#a6edf5');
}
