export const meta = {
  id: 'pet-texugo-musgo',
  name: 'Texugo Musgo (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'badger', 'moss', 'bosque-dos-esporos'],
  description: 'Texugo baixinho com listras faciais marcantes e tapetinho de musgo verde nas costas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const waddle = Math.round(Math.sin(phase) * 1);
  const stepL = Math.sin(phase) > 0 ? -1 : 0;
  const stepR = Math.sin(phase) <= 0 ? -1 : 0;

  // Sombra
  px(6, 26, 20, 2, '#1d261d');

  // Corpo baixinho e rechonchudo (contorno)
  px(8, 14 + waddle, 17, 11, '#1e2024');
  px(6, 16 + waddle, 20, 8, '#1e2024');
  // Preenchimento cinza-escuro
  px(9, 15 + waddle, 15, 9, '#555b66');
  px(7, 17 + waddle, 18, 6, '#555b66');
  px(9, 21 + waddle, 15, 3, '#3b4047');

  // Musgo verde fofo nas costas
  px(13, 12 + waddle, 11, 5, '#1d4724');
  px(14, 13 + waddle, 9, 4, '#479447');
  px(15, 13 + waddle, 6, 2, '#78c963');
  // Brotinho no musgo
  px(18, 10 + waddle, 1, 3, '#479447');
  px(17, 10 + waddle, 2, 1, '#9be876');
  px(19, 11 + waddle, 2, 1, '#9be876');

  // Cabeça com listras faciais de texugo
  px(5, 13 + waddle, 9, 10, '#1e2024');
  px(6, 14 + waddle, 7, 8, '#f0f2f5');
  // Listras pretas nos olhos
  px(6, 15 + waddle, 3, 5, '#25282e');
  px(11, 15 + waddle, 2, 5, '#25282e');
  // Orelhinhas redondas
  px(7, 11 + waddle, 2, 2, '#25282e');
  px(11, 11 + waddle, 2, 2, '#25282e');
  // Olhinho brilhante
  px(7, 17 + waddle, 1, 1, '#ffffff');
  px(11, 17 + waddle, 1, 1, '#ffffff');
  // Focinho
  px(5, 19 + waddle, 2, 2, '#25282e');

  // Patinhas curtas
  px(9, 24 + stepL, 3, 3, '#25282e');
  px(19, 24 + stepR, 3, 3, '#25282e');

  // Partícula 1x1 de pólen/musgo
  px(24, 11 - Math.round((t * 4) % 4), 1, 1, '#b6f28a');
}
