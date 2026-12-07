export const meta = {
  id: 'fazenda-npc-guardiao',
  name: 'Guardião da Praça (Aldeia dos Gnomos)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'npc', 'gnome', 'fazenda-de-fungos'],
  description: 'Guardião da Praça com chapéu azul-ardósia #5a7896 e cajado com lanterna.'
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

  // Sombra
  px(9, 28, 15, 2, 'rgba(12, 18, 24, 0.45)');

  // Botinhas
  px(10, 26, 4, 2, '#242c36');
  px(18, 26, 4, 2, '#242c36');

  // Túnica azul-ardósia
  px(10, 18 + bob, 12, 8, '#2a3a4a');
  px(11, 19 + bob, 10, 7, '#455e78');
  px(12, 19 + bob, 4, 6, '#5a7896');
  px(10, 22 + bob, 12, 2, '#3b281a');
  px(15, 22 + bob, 2, 2, '#e6c25a');

  // Rosto + barba cinza-claro
  px(11, 12 + bob, 10, 6, '#e0a97b');
  px(12, 13 + bob, 8, 4, '#f7cba4');
  px(13, 14 + bob, 1, 2, '#1f1612');
  px(18, 14 + bob, 1, 2, '#1f1612');
  px(11, 16 + bob, 10, 3, '#d9e0e6');
  px(13, 19 + bob, 6, 2, '#eef2f5');

  // Chapéu azul-ardósia (#5a7896)
  px(9, 11 + bob, 14, 2, '#2c3d4f');
  px(10, 9 + bob, 12, 3, '#5a7896');
  px(11, 7 + bob, 10, 2, '#5a7896');
  px(12, 5 + bob, 8, 2, '#7393b3');
  px(14, 3 + bob, 4, 2, '#8fb0d1');

  // Cajado + lanterninha no topo
  px(24, 11, 2, 17, '#5c3c22');
  px(23, 8, 4, 4, '#2c3d4f');
  px(24, 9, 2, 2, f % 8 < 4 ? '#ffe066' : '#fff3a8');
  px(26, 7 - (f % 3), 1, 1, '#fff3a8');
}
