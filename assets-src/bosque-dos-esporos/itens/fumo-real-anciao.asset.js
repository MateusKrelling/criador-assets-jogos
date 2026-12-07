export const meta = {
  id: 'fumo-real-anciao',
  name: 'Fumo Real do Ancião',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'legendary', 'item', 'bosque-dos-esporos'],
  description: 'Estojo dourado com coroa e ervas lendárias luminosas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;
  const gleam = Math.sin(t * tau) > 0;

  // Estojo dourado nobre
  px(6, 14, 20, 12, '#4a320d');
  px(7, 15, 18, 10, '#d99e26');
  px(8, 16, 16, 8, '#f5c749');
  px(8, 23, 16, 2, '#a87416');
  px(9, 16, 4, 7, '#ffe88a');

  // Coroa esculpida na frente do estojo
  px(12, 18, 8, 4, '#7d4d0e');
  px(13, 19, 6, 3, '#fff2a6');
  px(13, 18, 1, 1, '#fff2a6');
  px(15, 17, 2, 2, '#fff2a6');
  px(18, 18, 1, 1, '#fff2a6');
  px(15, 20, 2, 1, '#d93838'); // Gema rubi na coroa

  // Ervas lendárias luminosas no topo
  px(8, 11, 16, 4, '#225938');
  px(9, 12, 14, 3, '#46b86e');
  px(11, 11, 10, 2, '#8cf5a8');
  px(14, 11, 4, 1, '#fff5b8');

  // Partículas 1x1 lendárias
  const y1 = (t * 7) % 7;
  const y2 = ((t + 0.33) * 7) % 7;
  const y3 = ((t + 0.66) * 7) % 7;
  const w = Math.round(Math.sin(t * tau) * 1);

  px(10 + w, 10 - y1, 1, 1, '#ffe680');
  px(16 - w, 9 - y2, 1, 1, '#ffffff');
  px(21 + w, 10 - y3, 1, 1, '#8cf5a8');
  px(7, 15, 1, 1, gleam ? '#ffffff' : '#ffe88a');
}
