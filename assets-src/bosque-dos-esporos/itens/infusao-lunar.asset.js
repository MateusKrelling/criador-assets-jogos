export const meta = {
  id: 'infusao-lunar',
  name: 'Infusão Lunar',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'lunar', 'item', 'bosque-dos-esporos'],
  description: 'Bule pequeno azul-prateado com vapor cintilante 1x1.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Base do bule
  px(10, 25, 12, 2, '#1a2438');
  px(11, 25, 10, 1, '#5d7399');

  // Bico do bule (esquerda)
  px(5, 15, 5, 3, '#1a2438');
  px(6, 16, 4, 2, '#7d98c4');
  px(5, 14, 2, 2, '#c2d8f5');
  px(7, 18, 3, 3, '#1a2438');
  px(8, 18, 2, 2, '#5d7399');

  // Alça do bule (direita)
  px(22, 16, 5, 7, '#1a2438');
  px(22, 17, 4, 5, '#7d98c4');
  ctx.clearRect(22, 18, 3, 3);

  // Corpo arredondado azul-prateado
  px(9, 15, 14, 10, '#1a2438');
  px(10, 16, 12, 8, '#46618f');
  px(11, 16, 5, 7, '#7d98c4');
  px(12, 17, 2, 4, '#c2d8f5');
  px(19, 17, 3, 6, '#2d4163');

  // Lua crescente prateada no centro
  px(15, 18, 2, 4, '#e6f2ff');
  px(16, 18, 2, 1, '#e6f2ff');
  px(16, 21, 2, 1, '#e6f2ff');
  px(16, 19, 2, 2, '#46618f');

  // Tampa com puxador
  px(11, 13, 10, 3, '#1a2438');
  px(12, 14, 8, 2, '#9eb8e0');
  px(15, 11, 2, 2, '#e6f2ff');

  // Vapor cintilante 1x1 saindo do bico e da tampa
  const s1 = (t * 8) % 8;
  const s2 = ((t + 0.33) * 8) % 8;
  const s3 = ((t + 0.66) * 8) % 8;
  const sway = Math.round(Math.sin(t * tau) * 1);

  px(5 + sway, 12 - s1, 1, 1, '#ffffff');
  px(6 - sway, 11 - s2, 1, 1, '#a8d4ff');
  px(16 + sway, 9 - s3, 1, 1, '#d9ecff');
  if (Math.sin(t * tau * 2) > 0) {
    px(8, 7, 1, 1, '#ffffff');
  } else {
    px(19, 10, 1, 1, '#a8d4ff');
  }
}
