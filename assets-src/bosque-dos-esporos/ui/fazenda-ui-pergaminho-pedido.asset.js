export const meta = {
  id: 'fazenda-ui-pergaminho-pedido',
  name: 'Ícone Pergaminho de Pedido (UI)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'ui', 'scroll', 'quest', 'fazenda-de-fungos'],
  description: 'Pergaminho de pedidos das criaturas com selo de cera dourado.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Rolo superior do pergaminho
  px(6, 5, 20, 5, '#3d2714');
  px(7, 6, 18, 3, '#e8cfa0');
  px(8, 6, 16, 1, '#fff0cf');

  // Folha central
  px(8, 9, 16, 15, '#3d2714');
  px(9, 10, 14, 13, '#f5e1b8');
  px(10, 10, 2, 13, '#fff3d6');
  px(21, 10, 2, 13, '#d9be8c');

  // Rolo inferior do pergaminho
  px(6, 22, 20, 5, '#3d2714');
  px(7, 23, 18, 3, '#d9be8c');
  px(8, 23, 16, 1, '#f5e1b8');

  // Linhas de texto do pedido
  px(11, 12, 9, 1, '#7a5230');
  px(11, 15, 7, 1, '#7a5230');
  px(11, 18, 5, 1, '#7a5230');

  // Selo de cera dourado no canto inferior direito
  px(18, 18, 6, 6, '#5c380c');
  px(19, 19, 4, 4, '#f2b82e');
  px(20, 19, 2, 2, '#ffe680');
  // Fitinha do selo
  px(19, 24, 2, 2, '#c84238');
  px(22, 24, 2, 2, '#c84238');
}
