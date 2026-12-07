export const meta = {
  id: 'nectar-ancestral',
  name: 'Néctar Ancestral',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'amphora', 'ancient', 'bosque-dos-esporos'],
  description: 'Ânfora rústica ornamentada com folhas e brilho verde-dourado.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 1);

  // Alças laterais da ânfora
  px(7, 11 + bob, 3, 7, '#5c3a21');
  px(22, 11 + bob, 3, 7, '#5c3a21');
  px(8, 12 + bob, 1, 5, '#a86b3e');
  px(23, 12 + bob, 1, 5, '#a86b3e');

  // Boca e gargalo
  px(12, 6 + bob, 8, 3, '#4a2c16');
  px(13, 7 + bob, 6, 2, '#c98a4b');
  px(13, 9 + bob, 6, 3, '#8c5832');

  // Corpo da ânfora
  px(10, 12 + bob, 12, 13, '#4a2c16');
  px(11, 13 + bob, 10, 11, '#a86b3e');
  px(12, 24 + bob, 8, 2, '#4a2c16');
  px(13, 25 + bob, 6, 1, '#8c5832');

  // Ornamento dourado e folhinhas
  px(11, 16 + bob, 10, 2, '#f7c931');
  px(10, 14 + bob, 3, 2, '#40c057');
  px(19, 14 + bob, 3, 2, '#40c057');
  px(15, 19 + bob, 2, 3, '#9ef01a');

  // Partículas 1x1 verde-douradas
  for (let i = 0; i < 5; i++) {
    const p = (t + i * 0.2) % 1;
    px(10 + i * 3, 22 - p * 17, 1, 1, i % 2 === 0 ? '#ffd43b' : '#b8ff9e');
  }
}
