export const meta = {
  id: 'arvore-cogumelo-gigante',
  name: 'Árvore-Cogumelo Gigante (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'tree', 'mushroom', 'magic', 'bosque-dos-esporos'],
  description: 'Árvore-cogumelo mágica gigante com esporos 1x1 flutuantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;

  // Sombra no chão
  px(12, 42, 24, 3, 'rgba(12, 20, 14, 0.38)');

  // Caule grosso e curvado
  px(19, 24, 10, 19, '#9e8d75');
  px(20, 24, 8, 19, '#e6dac5');
  px(21, 24, 4, 18, '#f5ede0');
  px(18, 40, 12, 3, '#cfc0a7');

  // Lamelas sob o chapéu
  px(11, 22, 26, 4, '#5e3c5c');
  px(13, 23, 22, 2, '#82557f');

  // Chapéu gigante mágico (roxo-ameixa vibrante)
  px(6, 17, 36, 6, '#4d234f');
  px(8, 12, 32, 9, '#7a3b7d');
  px(11, 8, 26, 8, '#9b4d9e');
  px(16, 6, 16, 4, '#b865bd');

  // Pintinhas luminosas no chapéu
  px(12, 14, 3, 2, '#f5e8ff');
  px(22, 9, 4, 2, '#f5e8ff');
  px(31, 15, 3, 2, '#f5e8ff');
  px(18, 17, 2, 2, '#d8b4f8');

  // Esporos 1x1 flutuando suavemente
  const sp1Y = 27 + Math.round(Math.sin(t * Math.PI * 2) * 3);
  const sp2Y = 32 + Math.round(Math.cos(t * Math.PI * 2) * 3);
  const sp3Y = 25 + Math.round(Math.sin((t + 0.4) * Math.PI * 2) * 2);
  px(12, sp1Y, 1, 1, '#a6f7ff');
  px(35, sp2Y, 1, 1, '#ffe89e');
  px(15, sp3Y, 1, 1, '#e2b8ff');
  px(32, sp1Y - 2, 1, 1, '#a6f7ff');
}
