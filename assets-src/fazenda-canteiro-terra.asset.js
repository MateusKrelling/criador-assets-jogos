export const meta = {
  id: 'fazenda-canteiro-terra',
  name: 'Canteiro de Terra (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'soil', 'garden', 'fazenda-de-fungos'],
  description: 'Canteiro de terra fofa aradinha com moldura de tronquinhos de madeira.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Contorno externo escuro da moldura de madeira
  px(3, 4, 42, 24, '#2b180e');

  // Tronquinhos horizontais (topo e base)
  px(5, 5, 38, 3, '#6e4226');
  px(6, 5, 36, 1, '#965d38');
  px(5, 24, 38, 3, '#59341d');
  px(6, 24, 36, 1, '#855130');

  // Tronquinhos verticais (esquerda e direita)
  px(4, 6, 3, 20, '#6e4226');
  px(4, 7, 1, 18, '#965d38');
  px(41, 6, 3, 20, '#59341d');
  px(41, 7, 1, 18, '#855130');

  // Estacas de canto (4 cantos redondinhos)
  const corners = [[3, 4], [41, 4], [3, 23], [41, 23]];
  for (const [cx, cy] of corners) {
    px(cx, cy, 4, 5, '#2b180e');
    px(cx + 1, cy + 1, 2, 3, '#855130');
    px(cx + 1, cy + 1, 2, 1, '#b5784c');
  }

  // Miolo de terra fofa
  px(7, 8, 34, 16, '#4a2b18');
  px(8, 9, 32, 14, '#633a21');

  // Sulcos da terra aradinha (4 linhas fofas)
  const rows = [10, 14, 18, 21];
  for (const ry of rows) {
    px(9, ry, 30, 1, '#3d2213');
    px(10, ry + 1, 28, 1, '#7d4c2d');
  }

  // Torrõezinhos e texturas 1x1 de terra fofa
  px(12, 11, 2, 1, '#945d3a');
  px(24, 15, 2, 1, '#945d3a');
  px(33, 11, 2, 1, '#945d3a');
  px(17, 19, 2, 1, '#945d3a');
  px(30, 22, 2, 1, '#945d3a');
  px(15, 13, 1, 1, '#3d2213');
  px(28, 17, 1, 1, '#3d2213');
  px(21, 20, 1, 1, '#3d2213');

  // Broto de musgo fofo no cantinho da madeira
  px(5, 23, 2, 2, '#3b7a4f');
  px(6, 22, 1, 1, '#6abf69');
  px(40, 6, 2, 2, '#3b7a4f');
  px(41, 5, 1, 1, '#6abf69');
}
