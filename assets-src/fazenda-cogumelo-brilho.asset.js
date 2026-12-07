export const meta = {
  id: 'fazenda-cogumelo-brilho',
  name: 'Cogumelo-Brilho (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'fazenda-de-fungos'],
  description: 'Cogumelo-Brilho fofo com chapéu vermelho, pintinhas creme e partículas de brilho dourado flutuando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const squash = Math.sin(t * tau) > 0.45 ? 1 : 0;

  // Sombra no chão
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

  // Partículas de brilho dourado e estrelinhas flutuando suavemente (sem retângulo de aura)
  const sparkles = [
    { bx: 5, by: 12, phase: 0.0, star: true },
    { bx: 26, by: 14, phase: 0.25, star: false },
    { bx: 8, by: 6, phase: 0.5, star: false },
    { bx: 24, by: 7, phase: 0.72, star: true },
    { bx: 16, by: 4, phase: 0.38, star: false },
    { bx: 4, by: 20, phase: 0.85, star: false }
  ];

  for (const s of sparkles) {
    const p = (t + s.phase) % 1;
    const x = s.bx + Math.sin(p * tau) * 1.4;
    const y = s.by - p * 4.5;
    const pulse = Math.sin(p * Math.PI);
    if (pulse > 0.2) {
      const color = pulse > 0.7 ? '#fff7cc' : '#ffe066';
      px(x, y, 1, 1, color);
      if (s.star && pulse > 0.65) {
        px(x - 1, y, 1, 1, 'rgba(255, 230, 128, 0.75)');
        px(x + 1, y, 1, 1, 'rgba(255, 230, 128, 0.75)');
        px(x, y - 1, 1, 1, 'rgba(255, 230, 128, 0.75)');
        px(x, y + 1, 1, 1, 'rgba(255, 230, 128, 0.75)');
      }
    }
  }
}
