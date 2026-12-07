export const meta = {
  id: 'ui-icone-mercado',
  name: 'Icone Mercado',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'shop', 'market', 'bosque-dos-esporos'],
  description: 'Icone de barraquinha e moedas para o botao Mercado.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Toldo listrado vermelho e creme
  px(4, 6, 24, 8, '#2b1614');
  for (let i = 0; i < 6; i++) {
    const col = i % 2 === 0 ? '#d9483b' : '#f7edd4';
    px(5 + i * 4, 7, 3, 6, col);
  }

  // Postes da barraquinha
  px(6, 14, 3, 6, '#2b190f');
  px(7, 14, 1, 5, '#8c5a36');
  px(23, 14, 3, 6, '#2b190f');
  px(24, 14, 1, 5, '#8c5a36');

  // Balcao de madeira
  px(5, 19, 22, 9, '#2b190f');
  px(6, 20, 20, 7, '#8c5a36');
  px(6, 20, 20, 2, '#b87b4c');
  px(6, 25, 20, 2, '#694024');

  // Moedinha dourada no centro do balcao
  px(13, 21, 6, 6, '#2b1d0a');
  px(14, 22, 4, 4, '#f2c14e');
  px(14, 22, 2, 2, '#fff0a6');
}
