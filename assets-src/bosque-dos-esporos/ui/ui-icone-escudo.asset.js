export const meta = {
  id: 'ui-icone-escudo',
  name: 'Icone Escudo (DEF)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'shield', 'def', 'bosque-dos-esporos'],
  description: 'Escudo de madeira e musgo para DEF.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Contorno externo
  px(6, 5, 20, 12, '#24180f');
  px(8, 17, 16, 5, '#24180f');
  px(11, 22, 10, 4, '#24180f');
  px(14, 26, 4, 2, '#24180f');

  // Aro metalico bronze
  px(7, 6, 18, 11, '#a87d43');
  px(9, 17, 14, 4, '#a87d43');
  px(12, 21, 8, 4, '#8c6532');

  // Miolo de madeira
  px(9, 8, 14, 9, '#7a4b2b');
  px(10, 17, 12, 3, '#7a4b2b');
  px(13, 20, 6, 3, '#633b20');
  px(10, 8, 5, 9, '#945d38');

  // Detalhe de musgo verde no canto superior direito
  px(18, 7, 5, 4, '#418c4d');
  px(19, 8, 3, 2, '#73cc7e');

  // Emblema central dourado
  px(14, 12, 4, 4, '#f2c14e');
  px(15, 13, 2, 2, '#fff2ad');
}
