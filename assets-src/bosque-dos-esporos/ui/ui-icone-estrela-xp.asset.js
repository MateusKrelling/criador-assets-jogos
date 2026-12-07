export const meta = {
  id: 'ui-icone-estrela-xp',
  name: 'Icone Estrela XP',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'star', 'xp', 'bosque-dos-esporos'],
  description: 'Estrela dourada cintilante para XP e Pontos de Habilidade.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const phase = (t % 1 + 1) % 1;
  const sparkle = Math.sin(phase * Math.PI * 4) > 0;

  // Contorno escuro da estrela de 5 pontas
  px(14, 4, 4, 6, '#362109');
  px(12, 8, 8, 5, '#362109');
  px(5, 11, 22, 5, '#362109');
  px(8, 15, 16, 5, '#362109');
  px(7, 19, 7, 7, '#362109');
  px(18, 19, 7, 7, '#362109');

  // Preenchimento dourado
  px(15, 5, 2, 5, '#f2b830');
  px(13, 9, 6, 4, '#f2b830');
  px(6, 12, 20, 3, '#f2b830');
  px(9, 15, 14, 4, '#e09d1f');
  px(8, 19, 5, 6, '#e09d1f');
  px(19, 19, 5, 6, '#c98516');

  // Brilho interno amarelo-claro
  px(14, 9, 3, 5, '#ffe885');
  px(10, 12, 8, 3, '#ffe885');
  px(14, 12, 3, 3, '#ffffff');

  // Cintilacoes laterais animadas
  if (sparkle) {
    px(5, 6, 1, 3, '#fff9d6');
    px(4, 7, 3, 1, '#fff9d6');
  } else {
    px(26, 22, 1, 3, '#fff9d6');
    px(25, 23, 3, 1, '#fff9d6');
  }
}
