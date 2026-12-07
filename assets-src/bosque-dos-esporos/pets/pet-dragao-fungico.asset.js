export const meta = {
  id: 'pet-dragao-fungico',
  name: 'Dragão Fúngico (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'dragon', 'mushroom', 'bosque-dos-esporos'],
  description: 'Dragãozinho verde-esmeralda fofo com asinhas batendo e mini cogumelos nas costas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const hover = Math.round(Math.sin(phase) * 2);
  const flap = Math.sin(phase * 2) > 0;

  // Sombra
  px(10, 27, 12, 2, '#122b20');

  const y = hover;

  // Asinhas atrás
  if (flap) {
    px(16, 7 + y, 7, 6, '#143d2c');
    px(17, 8 + y, 5, 4, '#4fd19b');
    px(18, 9 + y, 3, 2, '#8ef0c2');
  } else {
    px(17, 12 + y, 7, 5, '#143d2c');
    px(18, 13 + y, 5, 3, '#4fd19b');
  }

  // Cauda curva
  px(20, 19 + y, 6, 4, '#143d2c');
  px(21, 20 + y, 4, 2, '#2ea372');
  px(24, 18 + y, 3, 2, '#d94848'); // mini cogumelo na ponta da cauda
  px(25, 18 + y, 1, 1, '#fff4e0');

  // Corpo verde-esmeralda
  px(10, 15 + y, 12, 9, '#143d2c');
  px(11, 16 + y, 10, 7, '#2ea372');
  // Barriguinha creme-dourada
  px(11, 19 + y, 6, 4, '#e6f5c9');

  // Mini cogumelos nas costas
  px(15, 13 + y, 3, 2, '#d94848');
  px(16, 13 + y, 1, 1, '#fff4e0');
  px(19, 14 + y, 3, 2, '#e8684a');

  // Cabeça fofa
  px(7, 9 + y, 10, 8, '#143d2c');
  px(8, 10 + y, 8, 6, '#2ea372');
  px(8, 10 + y, 6, 2, '#54c794');
  // Chifrinhos
  px(9, 7 + y, 2, 2, '#f0d8a8');
  px(14, 7 + y, 2, 2, '#f0d8a8');
  // Olhinho grande
  px(9, 12 + y, 2, 2, '#141a17');
  px(9, 12 + y, 1, 1, '#ffffff');
  // Bochecha
  px(12, 14 + y, 1, 1, '#f28c98');

  // Patinhas
  px(11, 23 + y, 3, 2, '#143d2c');
  px(17, 23 + y, 3, 2, '#143d2c');

  // Esporo esmeralda 1x1
  px(5, 11 + y - Math.round((t * 4) % 3), 1, 1, '#8ef0c2');
}
