export const meta = {
  id: 'fazenda-chefe-aranha-corrompida',
  name: 'Aranha Ancestral Corrompida',
  category: 'bosses',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'boss', 'spider', 'corrupted', 'fazenda-de-fungos'],
  description: 'Chefão Aranha Ancestral Corrompida em 48x48 com detalhes carmesim/roxo-escuro e olhos brilhantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t * 2) * 1);
  const legA = f % 4 < 2 ? -2 : 1;
  const legB = -legA;

  // Sombra
  px(10, 40, 28, 3, 'rgba(12, 6, 18, 0.5)');

  // 8 Patas articuladas imponentes
  // Esquerda
  px(8, 20 + legA, 8, 3, '#170d24');
  px(4, 23 + legA, 4, 8, '#170d24');
  px(3, 31 + legA, 3, 6, '#361a4f');

  px(10, 26 + legB, 7, 3, '#170d24');
  px(6, 29 + legB, 4, 9, '#2b1440');

  px(11, 15 + legB, 6, 3, '#170d24');
  px(7, 12 + legB, 4, 5, '#361a4f');

  // Direita
  px(32, 20 + legB, 8, 3, '#170d24');
  px(40, 23 + legB, 4, 8, '#170d24');
  px(42, 31 + legB, 3, 6, '#361a4f');

  px(31, 26 + legA, 7, 3, '#170d24');
  px(38, 29 + legA, 4, 9, '#2b1440');

  px(31, 15 + legA, 6, 3, '#170d24');
  px(37, 12 + legA, 4, 5, '#361a4f');

  // Abdômen gigante atrás
  px(15, 10 + bob, 18, 14, '#14091f');
  px(16, 11 + bob, 16, 12, '#2d1545');
  px(18, 12 + bob, 12, 8, '#441f66');
  // Marcas carmesim corrompidas
  px(21, 13 + bob, 6, 4, '#c9184a');
  px(23, 14 + bob, 2, 2, '#ff4d6d');

  // Cefalotórax (frente)
  px(14, 20 + bob, 20, 14, '#14091f');
  px(15, 21 + bob, 18, 12, '#27123d');
  px(17, 22 + bob, 14, 9, '#3b1c5c');

  // 6 Olhos brilhantes carmesim
  const eyeC = f % 8 < 4 ? '#ff2a5f' : '#ff758f';
  px(17, 26 + bob, 3, 3, eyeC);
  px(28, 26 + bob, 3, 3, eyeC);
  px(21, 25 + bob, 2, 2, '#ffd166');
  px(25, 25 + bob, 2, 2, '#ffd166');
  px(17, 26 + bob, 1, 1, '#ffffff');
  px(28, 26 + bob, 1, 1, '#ffffff');

  // Presas afiadas
  px(19, 33 + bob, 2, 4, '#f0e6f5');
  px(27, 33 + bob, 2, 4, '#f0e6f5');

  // Partículas 1x1 carmesim
  px(12, 10 - (f % 5), 1, 1, '#ff4d6d');
  px(36, 12 - ((f + 2) % 5), 1, 1, '#ff4d6d');
}
