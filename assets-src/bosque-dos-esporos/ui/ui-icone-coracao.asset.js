export const meta = {
  id: 'ui-icone-coracao',
  name: 'Icone Coracao (HP)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'heart', 'hp', 'bosque-dos-esporos'],
  description: 'Coracao vermelho pixel art pulsando suavemente para HP.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const phase = (t % 1 + 1) % 1;
  const beat = Math.sin(phase * Math.PI * 2) > 0.55 ? 1 : 0;
  const yOff = -beat;

  // Contorno escuro
  px(7, 7 + yOff, 7, 4, '#3d0e15');
  px(18, 7 + yOff, 7, 4, '#3d0e15');
  px(5, 9 + yOff, 22, 8, '#3d0e15');
  px(7, 17 + yOff, 18, 4, '#3d0e15');
  px(10, 21 + yOff, 12, 3, '#3d0e15');
  px(13, 24 + yOff, 6, 3, '#3d0e15');

  // Corpo vermelho
  px(8, 8 + yOff, 5, 4, '#e03647');
  px(19, 8 + yOff, 5, 4, '#e03647');
  px(6, 10 + yOff, 20, 7, '#e03647');
  px(8, 17 + yOff, 16, 3, '#c42336');
  px(11, 20 + yOff, 10, 3, '#c42336');
  px(14, 23 + yOff, 4, 3, '#a6192a');

  // Brilho especular fofo
  px(8, 10 + yOff, 4, 3, '#ff7a8a');
  px(9, 10 + yOff, 2, 2, '#ffd6dc');
  if (beat) {
    px(10, 9 + yOff, 2, 1, '#ffffff');
  }
}
