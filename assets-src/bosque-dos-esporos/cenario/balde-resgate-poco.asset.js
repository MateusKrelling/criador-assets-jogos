export const meta = {
  id: 'balde-resgate-poco',
  name: 'Balde de Resgate do Poço',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'prop', 'bucket', 'well', 'bosque-dos-esporos'],
  description: 'Balde de madeira com aros de ferro balançando na corda.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const sway = Math.round(Math.sin(t * Math.PI * 2) * 1.5);

  // Corda vertical balançando suavemente
  px(15, 0, 2, 5, '#c9a66b');
  px(15 + Math.round(sway * 0.5), 5, 2, 5, '#b08950');
  px(15 + sway, 10, 2, 4, '#c9a66b');

  // Alça de ferro
  px(11 + sway, 13, 10, 1, '#4a525a');
  px(11 + sway, 14, 1, 3, '#4a525a');
  px(20 + sway, 14, 1, 3, '#4a525a');

  // Corpo do balde de madeira
  px(9 + sway, 16, 14, 11, '#3b2314');
  px(10 + sway, 17, 12, 9, '#8c5832');
  px(12 + sway, 17, 2, 9, '#a86b3e');
  px(16 + sway, 17, 2, 9, '#734524');

  // Aros de ferro
  px(9 + sway, 18, 14, 2, '#5c646e');
  px(10 + sway, 18, 4, 1, '#8d99ae');
  px(9 + sway, 23, 14, 2, '#5c646e');
  px(10 + sway, 23, 4, 1, '#8d99ae');
}
