export const meta = {
  id: 'arvore-pinheiro-secreto',
  name: 'Pinheiro da Floresta Secreta (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'tree', 'pine', 'bosque-dos-esporos'],
  description: 'Pinheiro alto da floresta secreta balançando suavemente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const swayTop = Math.round(Math.sin(t * Math.PI * 2) * 1.1);
  const swayMid = Math.round(Math.sin(t * Math.PI * 2) * 0.6);

  // Sombra no chão
  px(14, 42, 20, 3, 'rgba(12, 20, 14, 0.38)');

  // Tronco
  px(21, 33, 6, 10, '#4a2e1b');
  px(22, 33, 3, 10, '#6b4328');

  // Camada inferior de folhagem
  px(10, 29, 28, 6, '#1c3b28');
  px(12, 26, 24, 7, '#275237');
  px(15, 25, 16, 4, '#366e4a');

  // Camada do meio
  px(13 + swayMid, 20, 22, 6, '#1c3b28');
  px(15 + swayMid, 17, 18, 7, '#2c5c3e');
  px(17 + swayMid, 16, 12, 4, '#3d7a53');

  // Camada superior + ponta
  px(16 + swayTop, 11, 16, 6, '#1c3b28');
  px(18 + swayTop, 8, 12, 7, '#326946');
  px(20 + swayTop, 5, 8, 4, '#458a5e');
  px(22 + swayTop, 3, 4, 3, '#58a373');
  px(23 + swayTop, 2, 2, 1, '#6ec28b');
}
