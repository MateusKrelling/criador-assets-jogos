export const meta = {
  id: 'macerar-bancada-madeira',
  name: 'Bancada de Madeira do Alquimista (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 96,
  height: 32,
  pixelArt: true,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['pixel-art', '16-bit', 'alchemy', 'workbench', 'wood', 'bosque-dos-esporos'],
  description: 'Bancada de madeira rústica de alquimista vista de frente/3-4, com tábuas, veios de madeira, borda chanfrada e sombra suave.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Sombra suave sob a bancada
  px(4, 29, 88, 3, 'rgba(12, 8, 6, 0.42)');
  px(8, 27, 80, 3, 'rgba(12, 8, 6, 0.28)');

  // Pernas / suportes laterais sob o tampo
  px(6, 22, 9, 8, '#24140a');
  px(7, 22, 7, 7, '#4a2b16');
  px(8, 23, 3, 6, '#633b20');
  px(12, 23, 2, 6, '#361e0f');

  px(81, 22, 9, 8, '#24140a');
  px(82, 22, 7, 7, '#4a2b16');
  px(83, 23, 3, 6, '#633b20');
  px(87, 23, 2, 6, '#361e0f');

  // Travessa traseira sombreada entre as pernas
  px(15, 22, 66, 5, '#24140a');
  px(15, 23, 66, 3, '#382011');
  px(15, 23, 66, 1, '#4a2b16');

  // Contorno externo do tampo (perspectiva 3/4 trapezoidal)
  px(5, 3, 86, 1, '#24140a');
  px(4, 4, 88, 2, '#24140a');
  px(3, 6, 90, 3, '#24140a');
  px(2, 9, 92, 5, '#24140a');
  px(1, 14, 94, 9, '#24140a');

  // Superfície superior das tábuas (3 tábuas horizontais em perspectiva)
  // Tábua 1 (fundo)
  px(6, 4, 84, 4, '#7a4d2b');
  px(6, 4, 84, 1, '#94613a');
  px(5, 6, 86, 2, '#6e4425');
  // Junta 1
  px(4, 8, 88, 1, '#3b2212');

  // Tábua 2 (meio)
  px(4, 9, 88, 4, '#8c5a34');
  px(4, 9, 88, 1, '#a87247');
  px(3, 12, 90, 1, '#754928');
  // Junta 2
  px(3, 13, 90, 1, '#3b2212');

  // Tábua 3 (frente)
  px(3, 14, 90, 3, '#96623a');
  px(2, 14, 92, 1, '#b57d50');
  px(2, 16, 92, 1, '#c48c5e'); // brilho da quina frontal

  // Veios de madeira sutis nas tábuas
  const grains = [
    [12, 5, 11, 1, '#633c1f'], [34, 6, 15, 1, '#8c5a34'], [62, 5, 14, 1, '#5e381d'],
    [18, 10, 16, 1, '#754928'], [45, 11, 19, 1, '#a36d43'], [72, 10, 12, 1, '#6e4425'],
    [9, 15, 14, 1, '#7d4f2c'], [31, 15, 18, 1, '#ad7549'], [58, 15, 15, 1, '#7d4f2c'],
    [79, 15, 10, 1, '#6e4425']
  ];
  for (const [x, y, w, h, c] of grains) px(x, y, w, h, c);

  // Emendas verticais das tábuas
  px(38, 4, 1, 4, '#472915');
  px(64, 9, 1, 4, '#472915');
  px(27, 14, 1, 3, '#472915');

  // Pregos / cravos de ferro rústicos
  const nails = [
    [9, 5], [85, 5], [36, 5], [40, 5],
    [8, 10], [87, 10], [62, 10], [66, 10],
    [7, 15], [88, 15], [25, 15], [29, 15]
  ];
  for (const [nx, ny] of nails) {
    px(nx, ny, 1, 1, '#261b18');
    px(nx + 1, ny, 1, 1, '#5c4b44');
  }

  // Borda frontal chanfrada grossa (y = 17..21)
  px(2, 17, 92, 5, '#5e391e');
  px(2, 17, 92, 1, '#80512d');
  px(2, 18, 92, 2, '#6b4223');
  px(2, 20, 92, 2, '#472915');
  // Detalhes verticais/chanfro na borda frontal
  px(2, 17, 2, 5, '#472915');
  px(92, 17, 2, 5, '#3b2110');
  px(14, 18, 12, 1, '#7d4f2c');
  px(44, 19, 16, 1, '#523119');
  px(70, 18, 14, 1, '#7d4f2c');

  // Parafusos/ferragens nos cantos frontais
  px(6, 18, 3, 3, '#2d292a');
  px(7, 19, 1, 1, '#6a6568');
  px(87, 18, 3, 3, '#2d292a');
  px(88, 19, 1, 1, '#6a6568');
}
