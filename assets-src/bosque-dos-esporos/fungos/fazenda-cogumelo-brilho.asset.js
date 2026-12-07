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
  description: 'Cogumelo-Brilho fofo com chapéu vermelho, pintinhas creme, contorno nítido e partículas douradas pontuais.'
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
  const squash = Math.sin(t) > 0.5 ? 1 : 0;

  // Sombra discreta no chão
  px(10, 27, 12, 2, 'rgba(14, 22, 16, 0.45)');

  // Caule com contorno escuro
  px(11, 18 + squash, 10, 9 - squash, '#3a2b20');
  px(12, 18 + squash, 8, 8 - squash, '#d4c3a3');
  px(13, 19 + squash, 5, 7 - squash, '#f2e6cf');
  px(17, 19 + squash, 2, 7 - squash, '#bda884');

  // Olhinhos fofos no caule
  const blink = f === 12;
  if (blink) {
    px(13, 22 + squash, 2, 1, '#2b1d14');
    px(17, 22 + squash, 2, 1, '#2b1d14');
  } else {
    px(13, 21 + squash, 2, 2, '#2b1d14');
    px(17, 21 + squash, 2, 2, '#2b1d14');
    px(13, 21 + squash, 1, 1, '#ffffff');
    px(17, 21 + squash, 1, 1, '#ffffff');
  }
  px(12, 23 + squash, 1, 1, '#e88b8b');
  px(19, 23 + squash, 1, 1, '#e88b8b');

  // Chapéu vermelho com contorno escuro
  const cy = 9 + bob;
  px(7, cy + 7, 18, 3, '#4a1418');
  px(6, cy + 4, 20, 4, '#4a1418');
  px(8, cy + 2, 16, 3, '#4a1418');
  px(10, cy, 12, 3, '#4a1418');
  px(12, cy - 1, 8, 2, '#4a1418');

  // Preenchimento do chapéu
  px(7, cy + 4, 18, 4, '#b82e36');
  px(8, cy + 2, 16, 4, '#d94148');
  px(10, cy + 1, 12, 3, '#eb5b5b');
  px(12, cy, 8, 2, '#f5766e');
  // Base interna do chapéu (lamelas)
  px(8, cy + 8, 16, 1, '#d4b483');

  // Pintinhas creme
  px(9, cy + 4, 2, 2, '#fff5db');
  px(14, cy + 2, 3, 2, '#fff5db');
  px(20, cy + 4, 2, 2, '#fff5db');
  px(17, cy + 5, 2, 1, '#ffe6b3');

  // 5 partículas pontuais 1x1 douradas flutuando ao redor (sem nenhum retângulo de aura!)
  const sparks = [
    { x: 5 + Math.round(Math.sin(t) * 1), y: 12 - (f % 6), c: '#ffe875' },
    { x: 26 + Math.round(Math.cos(t) * 1), y: 15 - ((f + 2) % 6), c: '#ffd24d' },
    { x: 10, y: 5 - ((f + 4) % 4), c: '#fff3a8' },
    { x: 22, y: 7 - ((f + 1) % 5), c: '#ffe875' },
    { x: 16 + Math.round(Math.sin(t * 2)), y: 3 - ((f + 3) % 3), c: '#ffffff' }
  ];
  for (const s of sparks) {
    px(s.x, s.y, 1, 1, s.c);
  }
}
