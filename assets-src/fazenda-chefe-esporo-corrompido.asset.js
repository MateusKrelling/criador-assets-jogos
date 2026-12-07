export const meta = {
  id: 'fazenda-chefe-esporo-corrompido',
  name: 'Senhor dos Esporos Corrompido',
  category: 'bosses',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'boss', 'mushroom', 'corrupted', 'fazenda-de-fungos'],
  description: 'Cogumelo gigante corrompido com coroa dourada e partículas sombrias em 48x48.'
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
  const crownY = Math.round(Math.sin(t * 2) * 1);

  // Sombra
  px(11, 41, 26, 3, 'rgba(12, 6, 18, 0.5)');

  // Caule robusto corrompido
  px(16, 26, 16, 15, '#1c1229');
  px(17, 27, 14, 13, '#4c3a63');
  px(19, 28, 10, 12, '#695385');

  // Olhos brilhantes ameaçadores no caule
  px(19, 31, 4, 3, '#170a24');
  px(25, 31, 4, 3, '#170a24');
  px(20, 32, 2, 2, '#ff2a5f');
  px(26, 32, 2, 2, '#ff2a5f');
  px(20, 32, 1, 1, '#ffd166');
  px(26, 32, 1, 1, '#ffd166');

  // Chapéu gigante roxo/magenta
  const cy = 12 + bob;
  px(8, cy + 10, 32, 6, '#1c0b29');
  px(6, cy + 6, 36, 6, '#1c0b29');
  px(10, cy + 2, 28, 5, '#1c0b29');
  px(14, cy, 20, 4, '#1c0b29');

  px(7, cy + 6, 34, 6, '#521b6b');
  px(10, cy + 3, 28, 6, '#7b2cbf');
  px(14, cy + 1, 20, 4, '#9d4edd');
  px(10, cy + 12, 28, 2, '#3c1652');

  // Pintas magenta brilhantes
  px(11, cy + 7, 4, 3, '#ff4d94');
  px(21, cy + 4, 5, 3, '#ff4d94');
  px(32, cy + 7, 4, 3, '#ff4d94');

  // Coroa dourada no topo
  const ky = cy - 6 + crownY;
  px(18, ky + 3, 12, 4, '#5c3c09');
  px(19, ky + 4, 10, 2, '#ffd166');
  px(18, ky + 1, 2, 3, '#ffd166');
  px(23, ky, 2, 4, '#ffea80');
  px(28, ky + 1, 2, 3, '#ffd166');
  px(23, ky + 4, 2, 2, '#ff2a5f');

  // Partículas 1x1 sombrias/roxas
  px(7, cy + 2 - (f % 6), 1, 1, '#c77dff');
  px(40, cy + 4 - ((f + 2) % 6), 1, 1, '#ff4d94');
  px(14, cy - 4 - ((f + 4) % 4), 1, 1, '#e0aaff');
  px(34, cy - 2 - ((f + 1) % 5), 1, 1, '#c77dff');
}
