export const meta = {
  id: 'fumo-brilho-suave',
  name: 'Fumo Brilho Suave',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'item', 'bosque-dos-esporos'],
  description: 'Raminho de ervas secas com pontinhos dourados 1x1 reluzentes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;
  const phase = Math.sin(t * tau);

  // Caule principal diagonal de ervas secas
  px(8, 23, 3, 3, '#3b2a17');
  px(10, 21, 3, 3, '#5c4223');
  px(12, 19, 3, 3, '#785730');
  px(14, 17, 3, 3, '#5c4223');
  px(16, 15, 3, 3, '#785730');
  px(18, 13, 3, 3, '#5c4223');
  px(20, 11, 3, 3, '#785730');

  // Fita amarrando o raminho
  px(11, 20, 4, 2, '#a83e32');
  px(12, 19, 2, 4, '#d9574e');

  // Folhinhas secas verde-oliva e douradas
  px(10, 15, 4, 3, '#4f632b');
  px(11, 16, 2, 1, '#7f9946');
  px(16, 19, 5, 3, '#4f632b');
  px(17, 20, 3, 1, '#7f9946');
  px(14, 11, 4, 3, '#637a35');
  px(15, 12, 2, 1, '#9ab858');
  px(20, 15, 4, 3, '#637a35');
  px(21, 16, 2, 1, '#9ab858');
  px(19, 8, 4, 3, '#7f9946');
  px(20, 9, 2, 1, '#b5d46a');

  // Pontinhos dourados 1x1 reluzentes
  px(12, 14, 1, 1, phase > 0 ? '#ffffff' : '#ffd24d');
  px(18, 12, 1, 1, phase < 0 ? '#ffffff' : '#ffe680');
  px(22, 10, 1, 1, phase > 0.3 ? '#ffffff' : '#f2c94c');
  px(19, 20, 1, 1, phase < -0.3 ? '#ffffff' : '#ffe680');
  const fy = (t * 6) % 6;
  px(15, 10 - fy, 1, 1, '#fff5b8');
  px(23, 14 - ((t + 0.5) * 6 % 6), 1, 1, '#ffd24d');
}
