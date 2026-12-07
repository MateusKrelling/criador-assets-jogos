export const meta = {
  id: 'fumo-fungico',
  name: 'Fumo Fúngico',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'item', 'bosque-dos-esporos'],
  description: 'Saquinho de pano amarrado com ervas verdes e mini cogumelos secos.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Saquinho de pano rústico
  px(8, 14, 16, 12, '#3b2818');
  px(9, 15, 14, 10, '#c29b6b');
  px(10, 16, 5, 8, '#dec092');
  px(19, 16, 4, 8, '#9c784e');
  px(10, 25, 12, 2, '#3b2818');
  px(11, 24, 10, 2, '#9c784e');

  // Cordão amarrado no pescoço do saquinho
  px(10, 12, 12, 3, '#3b2818');
  px(11, 13, 10, 2, '#8c3b2b');
  px(20, 14, 3, 2, '#a84a36');

  // Boca aberta do saquinho com ervas verdes
  px(10, 9, 12, 4, '#244a29');
  px(11, 10, 10, 3, '#4e9c56');
  px(12, 9, 4, 2, '#7ad17f');
  px(17, 10, 3, 2, '#7ad17f');

  // Mini cogumelo seco espetado na lateral
  px(17, 7, 4, 3, '#5c2c1d');
  px(18, 7, 2, 2, '#c96f4b');
  px(18, 10, 2, 2, '#e6d3b3');

  // Esporos 1x1 suaves subindo
  const y1 = (t * 6) % 6;
  const y2 = ((t + 0.5) * 6) % 6;
  const sway = Math.round(Math.sin(t * tau) * 1);
  px(12 + sway, 8 - y1, 1, 1, '#a8f5bc');
  px(19 - sway, 7 - y2, 1, 1, '#d9f7c8');
}
