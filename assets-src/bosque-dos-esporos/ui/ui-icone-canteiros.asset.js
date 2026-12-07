export const meta = {
  id: 'ui-icone-canteiros',
  name: 'Icone Canteiros',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'sprout', 'bosque-dos-esporos'],
  description: 'Icone de brotinho verde na terra para o botao Canteiros.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Montinho de terra
  px(5, 22, 22, 6, '#2b190f');
  px(7, 20, 18, 3, '#2b190f');
  px(6, 23, 20, 4, '#6e4226');
  px(8, 21, 16, 3, '#8c5634');
  px(9, 21, 8, 1, '#ab6e46');

  // Caule verde
  px(14, 13, 4, 9, '#193822');
  px(15, 13, 2, 8, '#4ca65a');
  px(15, 14, 1, 6, '#7be088');

  // Folha esquerda
  px(7, 9, 8, 6, '#193822');
  px(8, 10, 6, 4, '#4ca65a');
  px(9, 10, 4, 2, '#80e88e');

  // Folha direita
  px(17, 7, 8, 6, '#193822');
  px(18, 8, 6, 4, '#4ca65a');
  px(19, 8, 4, 2, '#80e88e');
}
