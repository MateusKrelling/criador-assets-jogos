export const meta = {
  id: 'macerar-frasco-vidro',
  name: 'Frasco de Vidro Alquímico (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 2,
  frames: 2,
  tags: ['pixel-art', '16-bit', 'alchemy', 'glass', 'bottle', 'flask', 'bosque-dos-esporos'],
  description: 'Frasco de vidro alquímico transparente com rolha de cortiça e reflexos de luz suaves para decorar a bancada.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;

  // Sombra suave na bancada
  px(9, 28, 14, 2, 'rgba(10, 14, 18, 0.38)');
  px(11, 29, 10, 1, 'rgba(10, 14, 18, 0.25)');

  // Rolha de cortiça no topo (y = 3..8)
  px(12, 3, 8, 5, '#3b2414');
  px(13, 4, 6, 4, '#b8824c');
  px(13, 4, 2, 3, '#d9a46c');
  px(17, 4, 2, 4, '#875930');
  px(14, 5, 1, 1, '#946438');
  px(16, 6, 1, 1, '#754b26');

  // Lábio do gargalo de vidro (y = 7..9)
  px(10, 7, 12, 3, '#1e3540');
  px(11, 8, 10, 1, '#8fd4e3');
  px(12, 8, 4, 1, '#d6f8ff');

  // Gargalo (y = 10..13)
  px(11, 10, 10, 4, '#1e3540');
  px(12, 10, 8, 4, 'rgba(155, 222, 238, 0.42)');
  px(13, 10, 2, 4, 'rgba(232, 252, 255, 0.72)');
  px(18, 10, 2, 4, 'rgba(72, 134, 152, 0.48)');

  // Corpo arredondado do frasco (y = 14..28)
  const bodyRows = [
    [14, 7],
    [15, 8],
    [16, 9],
    [17, 10],
    [18, 10],
    [19, 10],
    [20, 10],
    [21, 10],
    [22, 10],
    [23, 9],
    [24, 9],
    [25, 8],
    [26, 7],
    [27, 5]
  ];

  // Contorno externo do corpo
  for (const [y, hw] of bodyRows) {
    px(16 - hw - 1, y, (hw + 1) * 2, 1, '#1e3540');
  }
  px(11, 28, 10, 1, '#1e3540');

  // Interior translúcido de vidro
  for (const [y, hw] of bodyRows) {
    const left = 16 - hw;
    const w = hw * 2;
    px(left, y, w, 1, 'rgba(162, 226, 242, 0.30)');
    // Borda interna de vidro (refração)
    px(left, y, 2, 1, 'rgba(120, 198, 218, 0.52)');
    px(left + w - 2, y, 2, 1, 'rgba(70, 132, 150, 0.55)');
  }

  // Fundo grosso de vidro na base (y = 25..27)
  px(9, 25, 14, 1, 'rgba(130, 206, 224, 0.55)');
  px(10, 26, 12, 1, 'rgba(186, 238, 250, 0.65)');
  px(11, 27, 10, 1, 'rgba(102, 174, 194, 0.62)');

  // Reflexo principal curvado à esquerda
  px(9, 17, 2, 5, '#e8fcff');
  px(10, 16, 2, 2, '#ffffff');
  px(10, 22, 2, 2, 'rgba(232, 252, 255, 0.78)');

  // Reflexo secundário à direita
  px(22, 18, 1, 4, 'rgba(214, 248, 255, 0.65)');

  // Brilho cintilante suave no frame 1
  if (f === 1) {
    px(10, 15, 1, 3, '#ffffff');
    px(9, 16, 3, 1, '#ffffff');
    px(21, 16, 1, 1, '#e8fcff');
  } else {
    px(10, 16, 1, 1, '#ffffff');
  }
}
