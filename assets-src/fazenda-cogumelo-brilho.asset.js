export const meta = {
  id: 'fazenda-cogumelo-brilho',
  name: 'Cogumelo-Brilho (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 4,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'fazenda-de-fungos'],
  description: 'Cogumelo-Brilho fofo com chapéu vermelho, pintinhas creme e brilho bioluminescente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const squash = f === 2 ? 1 : 0;

  // Aura de brilho pulsante
  if (f === 1 || f === 2) {
    px(5, 7, 22, 16, 'rgba(245, 212, 115, 0.14)');
  }

  // Sombra
  px(9, 27, 14, 2, 'rgba(10, 18, 12, 0.45)');

  // Caule creme com sombreamento
  px(11, 18 + squash, 10, 9 - squash, '#b8a586');
  px(12, 18 + squash, 8, 9 - squash, '#f2e6cf');
  px(13, 19 + squash, 3, 7 - squash, '#fff8ea');
  // Olhinhos fofos no caule
  px(14, 21 + squash, 1, 2, '#2b2018');
  px(17, 21 + squash, 1, 2, '#2b2018');
  px(13, 23 + squash, 1, 1, '#e88b8b');
  px(18, 23 + squash, 1, 1, '#e88b8b');

  // Chapéu vermelho-rubi
  px(6, 14 + squash, 20, 5, '#7a1f1c');
  px(7, 11 + squash, 18, 7, '#c83e37');
  px(9, 8 + squash, 14, 4, '#e05348');
  px(11, 7 + squash, 10, 2, '#f07167');

  // Pintinhas creme
  px(10, 10 + squash, 3, 2, '#fff5db');
  px(17, 9 + squash, 3, 3, '#fff5db');
  px(13, 14 + squash, 2, 2, '#fff5db');
  px(21, 13 + squash, 2, 2, '#fff5db');

  // Partículas brilhantes subindo
  const py = (f * 2) % 6;
  px(7, 9 - py, 1, 1, '#ffe680');
  px(24, 12 - py, 1, 1, '#ffe680');
}
