export const meta = {
  id: 'fazenda-inimigo-espectro',
  name: 'Espectro da Raiz',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'enemy', 'ghost', 'fazenda-de-fungos'],
  description: 'Fantasminha da floresta flutuando suavemente com olhos turquesa brilhantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 2);
  const wave = Math.round(Math.cos(t * 2) * 1);

  // Sombra suave
  px(11, 27, 10, 2, 'rgba(10, 24, 26, 0.35)');

  const gy = 8 + bob;

  // Galhinho/folhinha no topo
  px(15, gy - 3, 2, 3, '#3b2c20');
  px(17, gy - 4, 3, 2, '#4ea885');

  // Corpo etéreo com contorno
  px(9, gy + 2, 14, 12, '#1b3038');
  px(11, gy, 10, 14, '#1b3038');
  px(10, gy + 2, 12, 11, '#315866');
  px(11, gy + 1, 10, 11, '#4c8091');
  px(12, gy + 2, 5, 5, '#72abbd');

  // Pontinhas da cauda ondulando
  px(10, gy + 13 + wave, 3, 3, '#315866');
  px(14, gy + 14 - wave, 4, 3, '#315866');
  px(19, gy + 13 + wave, 3, 3, '#315866');

  // Olhos turquesa brilhantes
  px(12, gy + 6, 3, 3, '#14242b');
  px(17, gy + 6, 3, 3, '#14242b');
  px(13, gy + 7, 2, 2, '#4df7e6');
  px(18, gy + 7, 2, 2, '#4df7e6');
  px(13, gy + 7, 1, 1, '#ffffff');
  px(18, gy + 7, 1, 1, '#ffffff');

  // Partículas 1x1 turquesa
  px(7, gy + 10 - (f % 5), 1, 1, '#7afcf0');
  px(24, gy + 8 - ((f + 3) % 5), 1, 1, '#7afcf0');
}
