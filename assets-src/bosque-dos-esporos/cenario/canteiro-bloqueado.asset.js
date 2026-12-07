export const meta = {
  id: 'canteiro-bloqueado',
  name: 'Canteiro Bloqueado',
  category: 'props',
  type: '2d',
  width: 48,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'plot', 'locked', 'bosque-dos-esporos'],
  description: 'Canteiro coberto de matinho e cerca de madeira com pequeno cadeado.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Base de terra do canteiro
  px(3, 11, 42, 18, '#2b1b12');
  px(4, 12, 40, 16, '#5c3b26');
  px(5, 13, 38, 14, '#734b31');

  // Sulcos de terra
  for (let y = 15; y <= 23; y += 4) {
    px(6, y, 36, 1, '#4f321f');
  }

  // Matinho / ervas daninhas cobrindo o canteiro
  const tufts = [
    [7, 13], [14, 15], [30, 14], [36, 17], [10, 21], [28, 22], [35, 23]
  ];
  for (const [tx, ty] of tufts) {
    px(tx, ty, 5, 3, '#1f3d26');
    px(tx + 1, ty - 1, 3, 3, '#3b7a4a');
    px(tx + 2, ty - 1, 1, 2, '#62b070');
  }

  // Estacas de cerca de madeira (4 postes)
  const posts = [4, 16, 29, 41];
  for (const x of posts) {
    px(x, 6, 4, 21, '#2b1a10');
    px(x + 1, 7, 2, 19, '#8c5a36');
    px(x + 1, 7, 1, 19, '#ab7248');
  }

  // Travessas horizontais da cerca
  px(3, 10, 42, 3, '#2b1a10');
  px(4, 11, 40, 1, '#9c663e');
  px(3, 20, 42, 3, '#2b1a10');
  px(4, 21, 40, 1, '#9c663e');

  // Pequeno cadeado dourado e ferro no centro
  // Arco do cadeado
  px(21, 11, 6, 5, '#1e2229');
  px(22, 12, 4, 4, '#9aa6b5');
  px(23, 13, 2, 3, '#734b31');
  // Corpo do cadeado
  px(19, 15, 10, 9, '#241b12');
  px(20, 16, 8, 7, '#d49b2a');
  px(20, 16, 6, 3, '#f2c85b');
  px(26, 16, 2, 7, '#a37118');
  // Fechadura
  px(23, 18, 2, 2, '#241b12');
  px(23, 20, 2, 2, '#241b12');
}
