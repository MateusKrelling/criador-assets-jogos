export const meta = {
  id: 'casa-npc-bramble',
  name: 'Casa do Vovô Bramble (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'house', 'mushroom', 'npc', 'bosque-dos-esporos'],
  description: 'Casinha de cogumelo do Vovô Bramble com chapéu âmbar, chaminé com fumaça e janelinha acesa.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const glow = Math.sin(t * Math.PI * 2) > 0 ? '#ffe484' : '#f7c954';

  // Sombra no chão
  px(10, 42, 28, 3, 'rgba(14, 22, 16, 0.38)');

  // Chaminé de pedra à direita
  px(33, 9, 5, 10, '#59524c');
  px(34, 10, 3, 8, '#787068');
  px(32, 8, 7, 2, '#403a36');

  // Fumaça animada subindo da chaminé
  const s1 = (t * 8) % 8;
  const s2 = ((t + 0.5) * 8) % 8;
  px(35 + Math.round(Math.sin(t * Math.PI * 2)), 6 - s1, 2, 2, 'rgba(235, 240, 238, 0.85)');
  px(36 - Math.round(Math.sin(t * Math.PI * 2)), 4 - s2, 2, 1, 'rgba(220, 228, 226, 0.65)');

  // Tronco / paredes da casinha (creme aconchegante)
  px(13, 25, 22, 18, '#5c4632');
  px(14, 26, 20, 16, '#e8d8be');
  px(15, 26, 18, 15, '#f4ead7');
  px(14, 39, 20, 3, '#c7b393');

  // Porta arqueada de madeira
  px(17, 32, 7, 10, '#4a2c18');
  px(18, 33, 5, 9, '#7a4b2a');
  px(19, 34, 3, 7, '#8f5934');
  px(22, 37, 1, 1, '#f2c14e');

  // Janelinha redonda acesa
  px(26, 31, 6, 6, '#4a2c18');
  px(27, 32, 4, 4, glow);
  px(27, 34, 4, 1, '#5c3a21');
  px(29, 32, 1, 4, '#5c3a21');

  // Chapéu de cogumelo âmbar (#c98e3a) com contorno escuro
  px(7, 22, 34, 5, '#6e4516');
  px(8, 18, 32, 8, '#a66d26');
  px(10, 14, 28, 11, '#c98e3a');
  px(13, 11, 22, 4, '#c98e3a');
  px(17, 9, 14, 3, '#dea650');
  px(11, 15, 20, 3, '#dea650');

  // Pintinhas creme no chapéu
  px(13, 17, 3, 2, '#f5e6c8');
  px(22, 13, 4, 2, '#f5e6c8');
  px(30, 18, 3, 2, '#f5e6c8');
  px(18, 20, 2, 2, '#f5e6c8');

  // Graminha na base
  px(11, 41, 3, 2, '#4a7545');
  px(34, 41, 3, 2, '#4a7545');
}
