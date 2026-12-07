export const meta = {
  id: 'loot-po-espectro',
  name: 'Pó de Espectro',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'loot', 'dust', 'bosque-dos-esporos'],
  description: 'Montinho de pó lilás-prateado luminoso.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;

  // Montinho de pó lilás-prateado
  px(7, 22, 18, 4, '#43285e');
  px(9, 19, 14, 4, '#43285e');
  px(11, 16, 10, 4, '#43285e');
  px(14, 14, 4, 2, '#43285e');

  px(8, 22, 16, 3, '#8b63b8');
  px(10, 19, 12, 3, '#b492db');
  px(12, 17, 8, 2, '#d8c4f2');
  px(14, 15, 4, 2, '#efe6ff');

  // Grãozinhos de brilho no monte
  px(11, 21, 1, 1, '#ffffff');
  px(16, 19, 1, 1, '#ffffff');
  px(20, 22, 1, 1, '#efe6ff');

  // Partículas 1x1 subindo suavemente
  for (let i = 0; i < 7; i++) {
    const p = (t + i * 0.14) % 1;
    const x = 10 + ((i * 5) % 13) + Math.sin(p * Math.PI * 2 + i) * 1.5;
    const y = 20 - p * 14;
    px(x, y, 1, 1, i % 2 === 0 ? '#ffffff' : '#d8c4f2');
  }
}
