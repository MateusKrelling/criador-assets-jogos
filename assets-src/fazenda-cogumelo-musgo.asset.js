export const meta = {
  id: 'fazenda-cogumelo-musgo',
  name: 'Chapéu-de-Musgo (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 4,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'fazenda-de-fungos'],
  description: 'Chapéu-de-Musgo aromático com folhinha no topo e esporos verdes flutuantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const sway = f === 1 ? 1 : f === 3 ? -1 : 0;

  px(9, 27, 14, 2, 'rgba(10, 18, 12, 0.45)');

  // Caule
  px(12, 18, 8, 9, '#a69e82');
  px(13, 18, 6, 9, '#ebe4cc');
  px(14, 19, 2, 7, '#faf6e8');

  // Chapéu verde-musgo
  px(6, 14, 20, 5, '#1e4a2b');
  px(7, 11, 18, 7, '#3d8c52');
  px(9, 8, 14, 4, '#5bb872');
  px(11, 7, 10, 2, '#86db99');

  // Pintinhas verde-claro
  px(9, 12, 3, 2, '#c8f7d2');
  px(18, 10, 3, 2, '#c8f7d2');
  px(14, 14, 2, 2, '#c8f7d2');

  // Folhinha fofa no topo balançando
  px(15 + sway, 4, 2, 3, '#2d6e3e');
  px(17 + sway, 3, 3, 2, '#7be097');
  px(13 + sway, 5, 2, 1, '#5bb872');

  // Esporos
  const py = (f * 2) % 6;
  px(6, 10 - py, 1, 1, '#a8f5bc');
  px(25, 13 - py, 1, 1, '#a8f5bc');
}
