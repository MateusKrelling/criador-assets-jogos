export const meta = {
  id: 'fazenda-chefe-golem-musgo',
  name: 'Golem de Pedra e Musgo Corrompido',
  category: 'bosses',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'boss', 'golem', 'moss', 'fazenda-de-fungos'],
  description: 'Golem estilizado de pedra e musgo com runas brilhantes pulsando em 48x48.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 1);
  const armY = Math.round(Math.cos(t) * 2);
  const runeGlow = f % 8 < 4 ? '#4df7e6' : '#a3fff5';

  // Sombra
  px(9, 41, 30, 3, 'rgba(10, 14, 16, 0.5)');

  // Pernas de pedra
  px(14, 34, 7, 8, '#262b30');
  px(15, 35, 5, 6, '#525b66');
  px(27, 34, 7, 8, '#262b30');
  px(28, 35, 5, 6, '#525b66');

  // Braços pesados
  px(6, 17 + armY, 8, 17, '#262b30');
  px(7, 18 + armY, 6, 15, '#5b6570');
  px(7, 18 + armY, 6, 4, '#3d7a47'); // musgo no ombro

  px(34, 17 - armY, 8, 17, '#262b30');
  px(35, 18 - armY, 6, 15, '#5b6570');
  px(35, 18 - armY, 6, 4, '#3d7a47');

  // Tronco de pedra + musgo
  const ty = 13 + bob;
  px(13, ty, 22, 22, '#262b30');
  px(14, ty + 1, 20, 20, '#5b6570');
  px(16, ty + 2, 16, 17, '#758291');

  // Patches de musgo
  px(14, ty + 1, 10, 4, '#3d7a47');
  px(15, ty + 2, 7, 2, '#5ca865');
  px(26, ty + 14, 7, 4, '#3d7a47');

  // Cabeça integrada + olhos rúnicos
  px(17, ty - 6, 14, 8, '#262b30');
  px(18, ty - 5, 12, 6, '#65717d');
  px(19, ty - 5, 10, 2, '#4b9454');
  px(20, ty - 2, 2, 2, runeGlow);
  px(26, ty - 2, 2, 2, runeGlow);

  // Runa brilhante no peito
  px(22, ty + 8, 4, 6, '#1f2930');
  px(23, ty + 9, 2, 4, runeGlow);
  px(21, ty + 10, 6, 2, runeGlow);
}
