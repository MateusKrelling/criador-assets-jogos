export const meta = {
  id: 'casa-npc-pipoca',
  name: 'Toca do Mestre Pipoca (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'house', 'mushroom', 'npc', 'bosque-dos-esporos'],
  description: 'Toca do Mestre Pipoca com chapéu verde-musgo e floreiras fofas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const flowerBob = Math.sin(t * Math.PI * 2) > 0.3 ? -1 : 0;

  // Sombra no chão
  px(9, 42, 30, 3, 'rgba(14, 22, 16, 0.38)');

  // Corpo largo da toca
  px(12, 26, 24, 17, '#4a3d2b');
  px(13, 27, 22, 15, '#e3d5b8');
  px(14, 27, 20, 14, '#f0e4cc');
  px(13, 39, 22, 3, '#bfa986');

  // Porta redonda estilo toca
  px(20, 33, 8, 9, '#4a2c18');
  px(21, 34, 6, 8, '#7a4b2a');
  px(22, 35, 4, 6, '#945d36');
  px(25, 38, 1, 1, '#f2c14e');

  // Janelinha à esquerda + floreira fofa
  px(14, 32, 5, 4, '#4a2c18');
  px(15, 33, 3, 2, '#f7d979');
  px(13, 36, 7, 2, '#6b4226');
  px(14, 35 + flowerBob, 1, 1, '#f26d7d');
  px(16, 35, 1, 1, '#f7e16b');
  px(18, 35 + flowerBob, 1, 1, '#f26d7d');

  // Floreira à direita
  px(29, 36, 6, 2, '#6b4226');
  px(30, 35, 1, 1, '#f7e16b');
  px(32, 35 + flowerBob, 1, 1, '#f26d7d');
  px(34, 35, 1, 1, '#a8e8f5');

  // Chapéu verde-musgo (#689954)
  px(6, 23, 36, 5, '#335227');
  px(7, 19, 34, 8, '#4f7a3e');
  px(9, 15, 30, 11, '#689954');
  px(13, 11, 22, 5, '#689954');
  px(18, 9, 12, 3, '#82b56b');
  px(11, 15, 20, 3, '#82b56b');

  // Pintinhas creme-esverdeadas
  px(12, 18, 3, 2, '#d8ebbd');
  px(22, 13, 4, 2, '#d8ebbd');
  px(32, 19, 3, 2, '#d8ebbd');
  px(18, 20, 2, 2, '#e8f5d6');
}
