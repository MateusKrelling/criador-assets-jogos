export const meta = {
  id: 'ui-painel-moldura',
  name: 'Moldura de Painel (9-Slice)',
  category: 'ui',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'panel', '9-slice', 'bosque-dos-esporos'],
  description: 'Moldura 9-slice de madeira rustica com cantoneiras douradas e miolo verde-floresta escuro.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Borda externa escura
  px(0, 0, 48, 48, '#1c120c');

  // Moldura de madeira rustica (5px)
  px(1, 1, 46, 46, '#6e4226');
  px(2, 2, 44, 44, '#8f5834');
  px(3, 3, 42, 42, '#6e4226');
  px(4, 4, 40, 40, '#3d2415');

  // Miolo verde-floresta escuro
  px(5, 5, 38, 38, '#162b22');
  px(6, 6, 36, 36, '#1d382c');
  // Borda interna sutil
  px(6, 6, 36, 1, '#294d3d');
  px(6, 6, 1, 36, '#294d3d');
  px(6, 41, 36, 1, '#10211a');
  px(41, 6, 1, 36, '#10211a');

  // Cantoneiras douradas nos 4 cantos (8x8)
  const corners = [
    [0, 0], [40, 0], [0, 40], [40, 40]
  ];
  for (const [cx, cy] of corners) {
    px(cx, cy, 8, 8, '#291b0c');
    px(cx + 1, cy + 1, 6, 6, '#c98e26');
    px(cx + 1, cy + 1, 5, 2, '#f5cc58');
    px(cx + 1, cy + 1, 2, 5, '#f5cc58');
    px(cx + 3, cy + 3, 2, 2, '#fff0a6');
    px(cx + 5, cy + 5, 2, 2, '#8c5d12');
  }
}
