export const meta = {
  id: 'tonico-esporos',
  name: 'Tônico de Esporos',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'tonic', 'bosque-dos-esporos'],
  description: 'Frasco bojudo com líquido verde-esmeralda borbulhante.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const bob = Math.round(Math.sin(t * Math.PI * 2) * 1);

  // Rolha + gargalo
  px(13, 5 + bob, 6, 3, '#5c3a21');
  px(14, 6 + bob, 4, 2, '#9c6644');
  px(12, 8 + bob, 8, 2, '#2d4739');
  px(13, 10 + bob, 6, 3, '#7cb59a');

  // Frasco bojudo
  px(7, 13 + bob, 18, 12, '#1b382a');
  px(6, 16 + bob, 20, 7, '#1b382a');
  px(9, 25 + bob, 14, 2, '#1b382a');

  // Líquido verde-esmeralda
  px(8, 14 + bob, 16, 10, '#c2f0d9');
  px(7, 17 + bob, 18, 6, '#2b9348');
  px(8, 16 + bob, 16, 8, '#38b000');
  px(10, 24 + bob, 12, 1, '#1e6b34');

  // Brilho
  px(9, 16 + bob, 2, 5, '#9ef01a');
  px(9, 16 + bob, 1, 2, '#ffffff');

  // Bolhinhas borbulhantes 1x1
  const b1 = 23 - ((t * 7) % 6);
  const b2 = 23 - (((t + 0.5) * 7) % 6);
  px(14, b1 + bob, 1, 1, '#d8f3dc');
  px(19, b2 + bob, 1, 1, '#ccff33');
  px(16, 12 + bob - ((t * 4) % 4), 1, 1, '#9ef01a');
}
