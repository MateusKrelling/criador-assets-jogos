export const meta = {
  id: 'ui-icone-cadeado',
  name: 'Icone Cadeado',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'lock', 'bosque-dos-esporos'],
  description: 'Cadeado de ferro e ouro para itens e canteiros bloqueados.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Arco de ferro do cadeado
  px(10, 5, 12, 10, '#1e2229');
  px(11, 6, 10, 9, '#8b99a8');
  px(12, 6, 6, 2, '#bcc9d6');
  // Abertura interna do arco
  px(13, 9, 6, 6, '#1e2229');
  ctx.clearRect(14, 10, 4, 5);

  // Corpo do cadeado em ouro e ferro
  px(7, 14, 18, 13, '#24190d');
  px(8, 15, 16, 11, '#d99e26');
  px(8, 15, 16, 3, '#f5cc58');
  px(8, 15, 3, 11, '#f5cc58');
  px(21, 15, 3, 11, '#a37118');
  px(8, 24, 16, 2, '#a37118');

  // Fechadura central
  px(14, 18, 4, 3, '#24190d');
  px(15, 21, 2, 3, '#24190d');
}
