export const meta = {
  id: 'fazenda-ui-pocao-cura',
  name: 'Ícone Poção de Cura (UI)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'ui', 'potion', 'heal', 'fazenda-de-fungos'],
  description: 'Frasco de poção de cura pequena vermelha com brilho 1x1.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const bob = Math.round(Math.sin(phase));

  // Rolha de cortiça
  px(13, 5 + bob, 6, 4, '#3d2412');
  px(14, 6 + bob, 4, 2, '#b87d44');
  px(14, 6 + bob, 2, 1, '#d9a46c');

  // Gargalo do frasco
  px(12, 9 + bob, 8, 3, '#2b1a24');
  px(13, 10 + bob, 6, 2, '#c9e8f5');

  // Corpo arredondado do frasco
  px(9, 12 + bob, 14, 13, '#2b1a24');
  px(8, 14 + bob, 16, 9, '#2b1a24');
  px(11, 25 + bob, 10, 1, '#2b1a24');

  // Vidro interno + líquido vermelho vivo
  px(10, 13 + bob, 12, 11, '#a8d5e8');
  px(9, 15 + bob, 14, 7, '#a8d5e8');
  px(10, 16 + bob, 12, 8, '#c82b38');
  px(9, 17 + bob, 14, 5, '#e63946');
  px(11, 16 + bob, 10, 2, '#ff6b78');

  // Reflexo branco no vidro
  px(11, 15 + bob, 2, 5, '#ffffff');
  px(12, 21 + bob, 1, 1, '#ffd1d6');

  // Brilhos 1x1 cintilantes
  if (Math.sin(phase * 2) > 0) {
    px(23, 10 + bob, 1, 1, '#ffffff');
    px(7, 13 + bob, 1, 1, '#ff9aa2');
  } else {
    px(24, 12 + bob, 1, 1, '#ffd1d6');
  }
}
