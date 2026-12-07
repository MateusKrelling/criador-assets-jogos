export const meta = {
  id: 'fazenda-bancada-alquimia',
  name: 'Bancada de Alquimia (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'alchemy', 'cauldron', 'fazenda-de-fungos'],
  description: 'Bancada de madeira com caldeirão borbulhante verde-água e frascos coloridos.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;

  // Pernas e base da bancada de madeira
  px(5, 25, 38, 19, '#2b180e');
  px(6, 28, 36, 15, '#59341d');
  // Prateleira interna + sombras
  px(9, 31, 30, 10, '#3d2213');
  px(9, 37, 30, 2, '#6e4226');
  // Tampo da bancada
  px(4, 24, 40, 5, '#2b180e');
  px(5, 25, 38, 3, '#855130');
  px(6, 25, 36, 1, '#b5784c');

  // Frascos na prateleira de baixo
  px(12, 33, 3, 4, '#c84238');
  px(13, 32, 1, 1, '#e6d8c3');
  px(17, 34, 3, 3, '#4a8fe7');
  px(18, 33, 1, 1, '#e6d8c3');
  px(32, 33, 4, 4, '#9b59b6');
  px(33, 32, 2, 1, '#e6d8c3');

  // Frasco vermelho à esquerda sobre a bancada
  px(7, 17, 6, 8, '#261412');
  px(8, 19, 4, 5, '#d9483b');
  px(9, 20, 1, 3, '#ff8b7d');
  px(9, 16, 2, 2, '#d9c5a0');

  // Frasco roxo à direita sobre a bancada
  px(35, 16, 6, 9, '#22142b');
  px(36, 18, 4, 6, '#8e44ad');
  px(37, 19, 1, 3, '#d291ff');
  px(37, 15, 2, 2, '#d9c5a0');

  // Caldeirão central de ferro escuro
  px(16, 16, 16, 11, '#181a1f');
  px(17, 17, 14, 9, '#2e333d');
  px(18, 18, 4, 6, '#48505e');
  // Borda do caldeirão
  px(15, 14, 18, 3, '#181a1f');
  px(16, 15, 16, 1, '#48505e');

  // Líquido borbulhante verde-água no caldeirão
  px(17, 14, 14, 2, '#28b89b');
  px(19, 14, 10, 1, '#6ef2d6');

  // Bolhas subindo em loop suave
  const b1 = Math.floor(t * 16);
  const b2 = Math.floor(((t + 0.35) % 1) * 16);
  const b3 = Math.floor(((t + 0.7) % 1) * 16);

  px(20, 13 - Math.floor(b1 * 0.55), 2, 2, '#6ef2d6');
  px(20, 13 - Math.floor(b1 * 0.55), 1, 1, '#d9fff7');

  px(25, 13 - Math.floor(b2 * 0.6), 2, 2, '#3cd4b5');
  px(25, 13 - Math.floor(b2 * 0.6), 1, 1, '#b8fff0');

  px(23 + Math.round(Math.sin(phase)), 12 - Math.floor(b3 * 0.5), 1, 1, '#a3ffec');
}
