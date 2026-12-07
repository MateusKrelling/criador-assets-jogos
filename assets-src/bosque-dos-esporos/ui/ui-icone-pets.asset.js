export const meta = {
  id: 'ui-icone-pets',
  name: 'Icone Pets',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'paw', 'pets', 'bosque-dos-esporos'],
  description: 'Icone de patinha magica fofa para o botao Pets.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Almofada central da patinha
  px(10, 15, 12, 11, '#3b192d');
  px(8, 17, 16, 8, '#3b192d');
  px(11, 16, 10, 9, '#e87ca8');
  px(9, 18, 14, 6, '#e87ca8');
  px(11, 17, 6, 4, '#ffa8cb');
  px(12, 18, 3, 2, '#ffd6e7');

  // 4 dedinhos fofos
  const toes = [
    [5, 10], [11, 6], [17, 6], [23, 10]
  ];
  for (const [tx, ty] of toes) {
    px(tx, ty, 5, 6, '#3b192d');
    px(tx + 1, ty + 1, 3, 4, '#e87ca8');
    px(tx + 1, ty + 1, 2, 2, '#ffc2db');
  }

  // Estrelinha magica no canto
  px(25, 4, 1, 3, '#ffe885');
  px(24, 5, 3, 1, '#ffe885');
}
