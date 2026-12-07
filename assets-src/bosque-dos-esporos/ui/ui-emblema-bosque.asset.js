export const meta = {
  id: 'ui-emblema-bosque',
  name: 'Emblema do Bosque dos Esporos',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'ui', 'emblem', 'badge', 'bosque-dos-esporos'],
  description: 'Emblema do Bosque dos Esporos: mini cogumelo vermelho em medalhao dourado.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const phase = (t % 1 + 1) % 1;

  // Medalhao circular dourado
  px(9, 3, 14, 26, '#2b1b0a');
  px(6, 5, 20, 22, '#2b1b0a');
  px(4, 8, 24, 16, '#2b1b0a');
  px(3, 10, 26, 12, '#2b1b0a');

  px(9, 4, 14, 24, '#d99e26');
  px(6, 6, 20, 20, '#d99e26');
  px(4, 9, 24, 14, '#d99e26');

  // Brilho superior no aro dourado
  px(10, 4, 12, 2, '#ffe078');
  px(7, 6, 6, 2, '#ffe078');
  px(5, 9, 2, 6, '#ffe078');

  // Fundo interno verde-floresta
  px(10, 7, 12, 18, '#1a3b2c');
  px(8, 9, 16, 14, '#1a3b2c');
  px(7, 11, 18, 10, '#224d39');

  // Mini cogumelo vermelho no centro
  px(13, 17, 6, 7, '#291a12');
  px(14, 17, 4, 6, '#efe5d1');
  px(14, 18, 2, 4, '#ffffff');

  px(9, 12, 14, 6, '#4a1414');
  px(11, 10, 10, 8, '#4a1414');
  px(10, 13, 12, 4, '#d63e36');
  px(12, 11, 8, 6, '#d63e36');
  px(12, 11, 5, 3, '#f05e54');

  // Pintinhas brancas
  px(12, 14, 2, 2, '#fff7e6');
  px(17, 12, 2, 2, '#fff7e6');
  px(19, 15, 1, 1, '#fff7e6');

  // Brilho cintilante percorrendo a borda
  const glint = Math.floor(phase * 16);
  if (glint < 4) {
    px(11 + glint * 2, 4, 2, 2, '#ffffff');
  } else if (glint >= 8 && glint < 12) {
    px(22, 9 + (glint - 8) * 2, 2, 2, '#fff9d6');
  }
}
