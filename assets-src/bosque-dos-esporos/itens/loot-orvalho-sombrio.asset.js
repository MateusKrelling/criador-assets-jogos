export const meta = {
  id: 'loot-orvalho-sombrio',
  name: 'Orvalho Sombrio',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'loot', 'drop', 'bosque-dos-esporos'],
  description: 'Gota azul-escura cintilante cristalina.'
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

  // Contorno da gota
  px(15, 6 + bob, 2, 3, '#0b1936');
  px(14, 9 + bob, 4, 3, '#0b1936');
  px(12, 12 + bob, 8, 4, '#0b1936');
  px(10, 16 + bob, 12, 7, '#0b1936');
  px(11, 23 + bob, 10, 3, '#0b1936');
  px(13, 26 + bob, 6, 1, '#0b1936');

  // Corpo azul-escuro cristalino
  px(15, 8 + bob, 2, 4, '#1b3b6f');
  px(13, 12 + bob, 6, 4, '#1b3b6f');
  px(11, 16 + bob, 10, 7, '#275dad');
  px(12, 23 + bob, 8, 2, '#1b3b6f');

  // Facetas e brilho
  px(12, 16 + bob, 3, 5, '#5b9bd5');
  px(13, 14 + bob, 2, 3, '#a6d8ff');
  px(13, 15 + bob, 1, 2, '#ffffff');
  px(17, 21 + bob, 2, 2, '#12264d');

  // Partículas 1x1 cintilantes
  for (let i = 0; i < 4; i++) {
    const ang = a + i * (Math.PI / 2);
    px(16 + Math.cos(ang) * 9, 17 + bob + Math.sin(ang) * 9, 1, 1, i % 2 === 0 ? '#a6d8ff' : '#ffffff');
  }
}
