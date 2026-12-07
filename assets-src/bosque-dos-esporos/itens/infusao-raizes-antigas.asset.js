export const meta = {
  id: 'infusao-raizes-antigas',
  name: 'Infusão de Raízes Antigas',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'roots', 'item', 'bosque-dos-esporos'],
  description: 'Tigela de chá de madeira/barro com líquido marrom-esverdeado aromático.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Base da tigela
  px(10, 25, 12, 2, '#2b1b10');

  // Corpo largo de madeira/barro
  px(7, 15, 18, 9, '#2b1b10');
  px(8, 16, 16, 8, '#6e472b');
  px(9, 23, 14, 2, '#2b1b10');
  px(10, 23, 12, 1, '#52341e');

  // Veios da madeira / luz
  px(9, 17, 4, 5, '#8f603c');
  px(19, 17, 4, 5, '#4f311c');
  px(12, 19, 8, 1, '#4f311c');
  px(13, 21, 6, 1, '#8f603c');

  // Borda e líquido marrom-esverdeado
  px(7, 14, 18, 3, '#2b1b10');
  px(8, 14, 16, 2, '#a3724b');
  px(9, 15, 14, 2, '#4c5928');
  px(10, 15, 10, 1, '#71853b');
  const ripple = Math.round(Math.sin(t * tau) * 2);
  px(14 + ripple, 15, 3, 1, '#a6bd5e');

  // Vapor aromático 1x1
  const y1 = (t * 8) % 8;
  const y2 = ((t + 0.5) * 8) % 8;
  const w = Math.round(Math.sin(t * tau) * 1);
  px(12 + w, 12 - y1, 1, 1, '#c7db8a');
  px(19 - w, 12 - y2, 1, 1, '#e0edb4');
  px(16 + w, 11 - ((t * 6) % 6), 1, 1, '#9ab55b');
}
