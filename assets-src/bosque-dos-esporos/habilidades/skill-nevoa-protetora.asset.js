export const meta = {
  id: 'skill-nevoa-protetora',
  name: 'Névoa Protetora',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'skill', 'shield', 'bosque-dos-esporos'],
  description: 'Escudo etéreo envolto em névoa verde-água.'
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

  // Contorno do escudo
  px(9, 7 + bob, 14, 2, '#134e54');
  px(8, 9 + bob, 16, 9, '#134e54');
  px(9, 18 + bob, 14, 4, '#134e54');
  px(11, 22 + bob, 10, 3, '#134e54');
  px(13, 25 + bob, 6, 2, '#134e54');
  px(15, 27 + bob, 2, 1, '#134e54');

  // Interior verde-água
  px(9, 9 + bob, 14, 9, '#2ec4b6');
  px(10, 18 + bob, 12, 4, '#2ec4b6');
  px(12, 22 + bob, 8, 3, '#1f9d95');
  px(14, 25 + bob, 4, 1, '#1f9d95');

  // Brilho e emblema central
  px(10, 10 + bob, 5, 6, '#7bf1e6');
  px(15, 11 + bob, 2, 10, '#d8fffb');
  px(11, 14 + bob, 10, 2, '#d8fffb');

  // Partículas 1x1 de névoa girando ao redor
  for (let i = 0; i < 8; i++) {
    const ang = a + (i / 8) * Math.PI * 2;
    const x = 16 + Math.cos(ang) * 12;
    const y = 17 + bob + Math.sin(ang) * 11;
    px(x, y, 1, 1, i % 2 === 0 ? '#cbfcf6' : '#52e3d4');
  }
}
