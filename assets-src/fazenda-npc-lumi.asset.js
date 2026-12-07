export const meta = {
  id: 'fazenda-npc-lumi',
  name: 'Tia Lumi (Aldeia dos Gnomos)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'npc', 'gnome', 'fazenda-de-fungos'],
  description: 'Tia Lumi com chapéu turquesa #4f9c8c e lanterninha amarela brilhante.'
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
  const lanternY = Math.round(Math.cos(t) * 1);

  // Sombra
  px(9, 28, 14, 2, 'rgba(12, 20, 14, 0.45)');

  // Botinhas
  px(11, 26, 3, 2, '#3d281a');
  px(18, 26, 3, 2, '#3d281a');

  // Vestidinho/túnica turquesa-escuro
  px(10, 18 + bob, 12, 8, '#234a43');
  px(11, 19 + bob, 10, 7, '#357367');
  px(12, 20 + bob, 4, 5, '#4f9c8c');

  // Rosto fofo + bochechas
  px(11, 12 + bob, 10, 6, '#e0a97b');
  px(12, 13 + bob, 8, 4, '#f7cba4');
  px(13, 14 + bob, 1, 2, '#1f1612');
  px(18, 14 + bob, 1, 2, '#1f1612');
  px(12, 15 + bob, 1, 1, '#e87a7a');
  px(19, 15 + bob, 1, 1, '#e87a7a');

  // Cabelinho claro
  px(10, 14 + bob, 2, 4, '#f0e2c9');
  px(20, 14 + bob, 2, 4, '#f0e2c9');

  // Chapéu turquesa (#4f9c8c)
  px(9, 11 + bob, 14, 2, '#245249');
  px(10, 9 + bob, 12, 3, '#4f9c8c');
  px(11, 7 + bob, 10, 2, '#4f9c8c');
  px(12, 5 + bob, 8, 2, '#64b5a4');
  px(14, 3 + bob, 4, 2, '#7ec9b9');

  // Lanterninha amarela na mão direita
  px(22, 19 + lanternY, 3, 1, '#4a3520');
  px(22, 20 + lanternY, 4, 5, '#3d2b1a');
  px(23, 21 + lanternY, 2, 3, '#ffe066');
  px(23, 22 + lanternY, 1, 1, '#ffffff');
  // 2 faíscas pontuais 1x1
  px(26, 18 - (f % 4), 1, 1, '#fff3a8');
  px(21, 17 - ((f + 2) % 4), 1, 1, '#ffe066');
}
