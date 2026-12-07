export const meta = {
  id: 'fazenda-ui-cha-especial',
  name: 'Ícone Chá Especial (UI)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'ui', 'tea', 'cup', 'fazenda-de-fungos'],
  description: 'Xícara fofa de chá verde com vaporzinho subindo.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;

  // Pires fofo
  px(6, 24, 20, 3, '#3b2b22');
  px(7, 25, 18, 1, '#e8dfd1');

  // Alça da xícara (direita)
  px(22, 16, 4, 6, '#3b2b22');
  px(23, 17, 2, 4, '#f5efe6');
  px(23, 18, 1, 2, '#3b2b22');

  // Corpo da xícara cerâmica creme
  px(8, 13, 15, 12, '#3b2b22');
  px(9, 14, 13, 10, '#f5efe6');
  px(10, 15, 3, 8, '#ffffff');
  px(19, 15, 3, 8, '#d9cfc1');
  // Detalhe de folhinha verde na xícara
  px(14, 18, 3, 2, '#4eb869');
  px(15, 17, 1, 1, '#7ce089');

  // Chá verde quentinho no topo
  px(9, 13, 13, 3, '#2d6e41');
  px(10, 14, 11, 2, '#56b868');
  px(11, 14, 5, 1, '#94e699');

  // Vaporzinho subindo em loop suave
  const s1 = Math.floor(t * 16);
  const s2 = Math.floor(((t + 0.5) % 1) * 16);
  px(12 + Math.round(Math.sin(phase)), 11 - Math.floor(s1 * 0.45), 2, 2, '#e8f7eb');
  px(17 + Math.round(Math.cos(phase)), 11 - Math.floor(s2 * 0.45), 2, 2, '#d5f0da');
  px(15 + Math.round(Math.sin(phase + 1)), 9 - Math.floor(s1 * 0.35), 1, 1, '#ffffff');
}
