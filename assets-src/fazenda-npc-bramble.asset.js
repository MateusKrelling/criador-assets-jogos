export const meta = {
  id: 'fazenda-npc-bramble',
  name: 'Vovô Bramble (Aldeia dos Gnomos)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'npc', 'gnome', 'fazenda-de-fungos'],
  description: 'Vovô Bramble com chapéu âmbar #c98e3a, barba longa branca e túnica verde-oliva.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const bob = Math.round(Math.sin((f / 16) * Math.PI * 2) * 1);
  const blink = f === 13;

  // Sombra
  px(9, 28, 14, 2, 'rgba(12, 20, 14, 0.45)');

  // Botinhas
  px(10, 26, 4, 2, '#3b2416');
  px(18, 26, 4, 2, '#3b2416');

  // Túnica verde-oliva
  px(10, 18 + bob, 12, 8, '#2d3b1e');
  px(11, 19 + bob, 10, 7, '#556b2f');
  px(12, 19 + bob, 4, 6, '#6f8a3e');

  // Rosto
  px(11, 12 + bob, 10, 6, '#e0a97b');
  px(12, 13 + bob, 8, 4, '#f5c79e');
  if (blink) {
    px(13, 14 + bob, 2, 1, '#1f1612');
    px(17, 14 + bob, 2, 1, '#1f1612');
  } else {
    px(13, 14 + bob, 1, 2, '#1f1612');
    px(18, 14 + bob, 1, 2, '#1f1612');
  }

  // Barba longa branca
  px(10, 16 + bob, 12, 4, '#cfd6ce');
  px(11, 16 + bob, 10, 5, '#f4f7f2');
  px(12, 21 + bob, 8, 3, '#f4f7f2');
  px(14, 24 + bob, 4, 2, '#dce3db');

  // Chapéu pontudo âmbar (#c98e3a)
  px(9, 11 + bob, 14, 2, '#6e4a18');
  px(10, 9 + bob, 12, 3, '#c98e3a');
  px(11, 7 + bob, 10, 2, '#c98e3a');
  px(12, 5 + bob, 8, 2, '#dba352');
  px(13, 3 + bob, 6, 2, '#e8b86b');
  px(15, 1 + bob, 2, 2, '#c98e3a');
}
