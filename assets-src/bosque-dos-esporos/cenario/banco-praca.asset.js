export const meta = {
  id: 'banco-praca',
  name: 'Banco da Praca',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'bench', 'wood', 'bosque-dos-esporos'],
  description: 'Banco rustico de tronco de madeira da Praca Central.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Sombra no chao
  px(4, 25, 24, 3, 'rgba(12, 20, 14, 0.40)');

  // Pes de tronco (esquerdo e direito)
  px(6, 19, 5, 7, '#29180e');
  px(7, 20, 3, 5, '#6e4226');
  px(7, 20, 1, 5, '#8c5735');

  px(21, 19, 5, 7, '#29180e');
  px(22, 20, 3, 5, '#6e4226');
  px(22, 20, 1, 5, '#8c5735');

  // Encosto de madeira rustica
  px(5, 10, 22, 6, '#29180e');
  px(6, 11, 20, 4, '#8c5735');
  px(6, 11, 20, 2, '#ad7047');
  px(7, 13, 18, 1, '#6e4226');

  // Suportes verticais do encosto
  px(8, 15, 2, 3, '#29180e');
  px(22, 15, 2, 3, '#29180e');

  // Assento de tronco largo
  px(3, 16, 26, 5, '#29180e');
  px(4, 17, 24, 3, '#9c643d');
  px(4, 17, 24, 1, '#c28355');
  px(4, 19, 24, 1, '#734527');

  // Corte circular nas pontas do tronco
  px(4, 17, 2, 3, '#d9b589');
  px(26, 17, 2, 3, '#d9b589');

  // Detalhe de musgo fofo no canto esquerdo
  px(5, 16, 3, 1, '#589c60');
  px(6, 15, 2, 1, '#78c480');
}
