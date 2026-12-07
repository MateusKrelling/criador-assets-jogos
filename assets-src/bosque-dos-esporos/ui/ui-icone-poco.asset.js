export const meta = {
  id: 'ui-icone-poco',
  name: 'Icone Poco',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'ui', 'icon', 'well', 'bosque-dos-esporos'],
  description: 'Icone de mini poco de pedra para o botao Poco.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Telhadinho de madeira
  px(6, 7, 20, 4, '#2b190f');
  px(9, 4, 14, 4, '#2b190f');
  px(10, 5, 12, 2, '#a35d36');
  px(7, 7, 18, 3, '#8a4c2a');
  px(10, 5, 6, 2, '#c4794b');

  // Postes laterais
  px(8, 11, 3, 8, '#2b190f');
  px(9, 11, 1, 7, '#8c5a36');
  px(21, 11, 3, 8, '#2b190f');
  px(22, 11, 1, 7, '#8c5a36');

  // Corda e baldinho
  px(15, 11, 2, 5, '#c9b48d');
  px(14, 15, 4, 3, '#3b2416');
  px(15, 16, 2, 1, '#58b8e8');

  // Base circular de pedra
  px(6, 18, 20, 10, '#232830');
  px(7, 19, 18, 8, '#788594');
  px(8, 19, 16, 2, '#a3b1c2');
  // Agua azul brilhando no topo
  px(9, 19, 14, 2, '#3ea6db');
  px(11, 19, 6, 1, '#8ce0ff');
  // Tijolinhos
  px(12, 22, 1, 5, '#4b5563');
  px(19, 22, 1, 5, '#4b5563');
  px(7, 24, 18, 1, '#4b5563');
}
