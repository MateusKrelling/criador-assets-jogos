export const meta = {
  id: 'ui-icone-config',
  name: 'Icone Configuracoes',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'gear', 'settings', 'bosque-dos-esporos'],
  description: 'Engrenagem estilizada em bronze e ouro para Configuracoes.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Dentes cardeais (N, S, L, O)
  px(13, 4, 6, 24, '#291b0c');
  px(4, 13, 24, 6, '#291b0c');
  // Dentes diagonais
  px(7, 7, 18, 18, '#291b0c');

  // Preenchimento bronze/ouro
  px(14, 5, 4, 22, '#cf942e');
  px(5, 14, 22, 4, '#cf942e');
  px(8, 8, 16, 16, '#cf942e');
  px(10, 7, 12, 18, '#e3ad42');
  px(7, 10, 18, 12, '#e3ad42');

  // Brilho superior esquerdo
  px(14, 5, 3, 3, '#ffe285');
  px(9, 9, 6, 3, '#ffe285');
  px(6, 14, 3, 2, '#ffe285');

  // Furo central
  px(12, 12, 8, 8, '#291b0c');
  px(13, 13, 6, 6, 'rgba(0, 0, 0, 0)');
  ctx.clearRect(13, 13, 6, 6);
}
