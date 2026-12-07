export const meta = {
  id: 'fazenda-npc-pipoca',
  name: 'Mestre Pipoca (Aldeia dos Gnomos)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'npc', 'gnome', 'fazenda-de-fungos'],
  description: 'Mestre Pipoca com chapéu verde #689954 e avental marrom.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const bob = Math.round(Math.sin((f / 16) * Math.PI * 2) * 1);

  // Sombra
  px(9, 28, 14, 2, 'rgba(12, 20, 14, 0.45)');

  // Botinhas
  px(10, 26, 4, 2, '#3b2416');
  px(18, 26, 4, 2, '#3b2416');

  // Túnica clara + avental marrom
  px(10, 18 + bob, 12, 8, '#3b2618');
  px(11, 19 + bob, 10, 7, '#7d5233');
  px(13, 19 + bob, 6, 6, '#9c6b46');
  px(14, 21 + bob, 4, 2, '#5c3a21'); // bolsinho do avental

  // Rosto + bigodinho fofo
  px(11, 12 + bob, 10, 6, '#e0a97b');
  px(12, 13 + bob, 8, 4, '#f7cba4');
  px(13, 14 + bob, 1, 2, '#1f1612');
  px(18, 14 + bob, 1, 2, '#1f1612');
  px(12, 16 + bob, 8, 2, '#c98e5b');

  // Chapéu verde (#689954)
  px(9, 11 + bob, 14, 2, '#345228');
  px(10, 9 + bob, 12, 3, '#689954');
  px(11, 7 + bob, 10, 2, '#689954');
  px(12, 5 + bob, 8, 2, '#80b569');
  px(14, 3 + bob, 4, 2, '#99cf82');
}
