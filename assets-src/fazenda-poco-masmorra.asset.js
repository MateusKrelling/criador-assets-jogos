export const meta = {
  id: 'fazenda-poco-masmorra',
  name: 'Poço da Masmorra (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 4,
  tags: ['pixel-art', 'retro', 'dungeon', 'well', 'fazenda-de-fungos'],
  description: 'Poço antigo de pedra no centro da aldeia com névoa mágica subindo das profundezas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;

  // Sombra
  px(8, 41, 32, 4, 'rgba(8, 14, 16, 0.5)');

  // Postes de madeira
  px(12, 14, 3, 18, '#543721');
  px(33, 14, 3, 18, '#543721');

  // Telhadinho de madeira
  px(7, 13, 34, 3, '#3d2717');
  px(10, 10, 28, 3, '#614027');
  px(14, 7, 20, 3, '#7a5233');
  px(19, 5, 10, 2, '#916340');

  // Base de pedras do poço
  px(10, 28, 28, 14, '#3a4547');
  px(11, 29, 26, 12, '#5a696b');
  px(12, 30, 8, 4, '#75878a');
  px(22, 30, 9, 4, '#697a7d');
  px(15, 36, 9, 4, '#75878a');
  px(26, 36, 8, 4, '#697a7d');

  // Abertura sombria
  px(13, 27, 22, 4, '#0c1317');

  // Corda descendo
  px(23, 15, 2, 14, '#cfb582');

  // Névoa mágica azulada subindo
  const ny = f * 2;
  px(18, 25 - ny, 3, 2, 'rgba(98, 214, 212, 0.65)');
  px(27, 23 - ((ny + 3) % 6), 3, 2, 'rgba(98, 214, 212, 0.5)');
}
