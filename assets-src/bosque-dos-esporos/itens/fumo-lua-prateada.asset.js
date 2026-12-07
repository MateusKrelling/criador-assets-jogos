export const meta = {
  id: 'fumo-lua-prateada',
  name: 'Fumo Lua Prateada',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'lunar', 'item', 'bosque-dos-esporos'],
  description: 'Bolsinha azul-marinho com ervas prateadas e fumacinha azulada.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Bolsinha azul-marinho
  px(8, 14, 16, 12, '#0f1729');
  px(9, 15, 14, 10, '#1f3259');
  px(10, 16, 5, 8, '#324f87');
  px(19, 16, 4, 8, '#15223d');
  px(10, 25, 12, 2, '#0f1729');

  // Bordado prateado de lua na bolsinha
  px(15, 18, 2, 4, '#d9e8ff');
  px(16, 18, 2, 1, '#d9e8ff');
  px(16, 21, 2, 1, '#d9e8ff');
  px(16, 19, 2, 2, '#1f3259');

  // Cordão prateado
  px(10, 12, 12, 3, '#0f1729');
  px(11, 13, 10, 2, '#b8cceb');

  // Ervas prateadas saindo do topo
  px(10, 9, 12, 4, '#5a6d8a');
  px(11, 10, 10, 3, '#a8bddb');
  px(12, 9, 3, 2, '#e6f0ff');
  px(17, 9, 3, 2, '#d9e8ff');

  // Fumacinha azulada 1x1
  const s1 = (t * 7) % 7;
  const s2 = ((t + 0.5) * 7) % 7;
  const w = Math.round(Math.sin(t * tau) * 1);
  px(13 + w, 8 - s1, 1, 1, '#8cc8ff');
  px(18 - w, 8 - s2, 1, 1, '#d9ecff');
  px(15 + w, 7 - ((t * 5) % 5), 1, 1, '#ffffff');
}
