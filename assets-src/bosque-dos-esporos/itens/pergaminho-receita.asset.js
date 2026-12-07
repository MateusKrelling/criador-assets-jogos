export const meta = {
  id: 'pergaminho-receita',
  name: 'Pergaminho de Receita',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'scroll', 'recipe', 'item', 'bosque-dos-esporos'],
  description: 'Pergaminho enrolado amarrado com fita vermelha e selo de cera dourada.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Corpo do pergaminho enrolado (diagonal suave)
  px(6, 17, 6, 8, '#4a3520');
  px(7, 18, 4, 6, '#e6cfa3');
  px(8, 19, 2, 4, '#c7ab79');

  px(9, 14, 14, 10, '#4a3520');
  px(10, 15, 12, 8, '#f5e6c4');
  px(11, 15, 10, 3, '#fff5de');
  px(10, 21, 12, 2, '#d4b886');

  px(19, 10, 7, 8, '#4a3520');
  px(20, 11, 5, 6, '#f5e6c4');
  px(21, 12, 3, 4, '#c7ab79');
  px(22, 13, 1, 2, '#6b4e31'); // Miolo do rolo

  // Fita vermelha amarrada no meio
  px(14, 13, 4, 11, '#5e1414');
  px(15, 14, 2, 9, '#c93232');
  px(15, 14, 1, 4, '#eb5454');
  // Pontinhas da fita
  px(13, 23, 2, 3, '#a62424');
  px(17, 23, 2, 3, '#c93232');

  // Selo de cera dourada
  px(14, 17, 4, 4, '#6e490d');
  px(15, 18, 2, 2, '#f2c14e');
  px(15, 18, 1, 1, '#fff2a6');
}
