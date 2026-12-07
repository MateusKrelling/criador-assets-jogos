export const meta = {
  id: 'pet-sapo-cogumelo',
  name: 'Sapo Cogumelo (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'frog', 'mushroom', 'bosque-dos-esporos'],
  description: 'Sapinho verde fofo com chapéu de cogumelo vermelho nas costas saltitando suavemente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const hop = Math.round(Math.max(0, Math.sin(phase)) * -2);
  const blink = (state.frameIndex === 12 || state.frameIndex === 13);

  // Sombra no chão
  px(9, 27, 14, 2, '#1d3020');
  px(11, 26, 10, 1, '#1d3020');

  const y = hop;

  // Chapéu de cogumelo vermelho nas costas (contorno)
  px(10, 7 + y, 12, 7, '#3d1014');
  px(8, 9 + y, 16, 5, '#3d1014');
  // Preenchimento do chapéu
  px(11, 8 + y, 10, 5, '#d63a3a');
  px(9, 10 + y, 14, 3, '#d63a3a');
  px(11, 8 + y, 6, 2, '#f05d52');
  px(18, 11 + y, 5, 2, '#a32428');
  // Pintinhas brancas
  px(11, 10 + y, 2, 2, '#fff5e4');
  px(16, 9 + y, 2, 1, '#fff5e4');
  px(20, 11 + y, 1, 1, '#fff5e4');
  // Base creme do cogumelo
  px(12, 13 + y, 8, 2, '#f0dfc4');

  // Corpo do sapinho (contorno)
  px(8, 15 + y, 16, 10, '#183b21');
  px(7, 17 + y, 18, 7, '#183b21');
  // Patinhas
  px(7, 23 + y, 4, 3, '#183b21');
  px(21, 23 + y, 4, 3, '#183b21');
  px(8, 24 + y, 2, 2, '#4ea854');
  px(22, 24 + y, 2, 2, '#4ea854');

  // Preenchimento verde do corpo
  px(9, 16 + y, 14, 8, '#4ea854');
  px(8, 18 + y, 16, 5, '#4ea854');
  px(9, 16 + y, 10, 2, '#78cc6a');
  // Barriguinha creme
  px(11, 20 + y, 10, 4, '#d9f2b4');
  px(12, 21 + y, 8, 2, '#eefad9');

  // Olhos saltados no topo da cabeça
  px(9, 13 + y, 4, 4, '#183b21');
  px(19, 13 + y, 4, 4, '#183b21');
  px(10, 14 + y, 2, 2, '#78cc6a');
  px(20, 14 + y, 2, 2, '#78cc6a');

  if (blink) {
    px(10, 16 + y, 2, 1, '#183b21');
    px(20, 16 + y, 2, 1, '#183b21');
  } else {
    px(10, 15 + y, 2, 2, '#141a14');
    px(20, 15 + y, 2, 2, '#141a14');
    px(10, 15 + y, 1, 1, '#ffffff');
    px(20, 15 + y, 1, 1, '#ffffff');
  }

  // Bochechas rosadas e sorriso
  px(8, 19 + y, 2, 1, '#f28c98');
  px(22, 19 + y, 2, 1, '#f28c98');
  px(14, 19 + y, 4, 1, '#183b21');

  // Esporos 1x1 flutuando
  const p1y = 6 - Math.round((t * 6) % 5);
  const p2y = 8 - Math.round(((t + 0.5) * 6) % 5);
  px(6, p1y, 1, 1, '#fff2b2');
  px(25, p2y, 1, 1, '#ffe082');
}
