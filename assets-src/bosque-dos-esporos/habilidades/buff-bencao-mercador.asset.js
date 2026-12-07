export const meta = {
  id: 'buff-bencao-mercador',
  name: 'Bênção do Mercador',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'buff', 'coin', 'gold', 'bosque-dos-esporos'],
  description: 'Moeda dourada com brilho de estrela.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 1);

  // Contorno da moeda
  px(10, 7 + bob, 12, 18, '#6e4409');
  px(8, 9 + bob, 16, 14, '#6e4409');
  px(7, 11 + bob, 18, 10, '#6e4409');

  // Corpo dourado
  px(10, 8 + bob, 12, 16, '#e6a817');
  px(9, 10 + bob, 14, 12, '#f7c931');
  px(8, 12 + bob, 16, 8, '#f7c931');

  // Borda interna
  px(11, 10 + bob, 10, 12, '#d4900f');
  px(12, 11 + bob, 8, 10, '#ffe066');

  // Estrela central
  px(15, 12 + bob, 2, 8, '#fff7cc');
  px(12, 15 + bob, 8, 2, '#fff7cc');
  px(14, 14 + bob, 4, 4, '#ffffff');

  // Reflexo diagonal animado
  const glint = Math.floor(t * 16) % 16;
  if (glint < 5) {
    px(10 + glint * 2, 9 + bob + glint, 2, 2, '#ffffff');
  }

  // Estrelinhas 1x1 piscando ao redor
  const stars = [
    { x: 6, y: 7, p: 0 },
    { x: 25, y: 9, p: 0.33 },
    { x: 7, y: 24, p: 0.66 },
    { x: 24, y: 23, p: 0.5 }
  ];
  for (const s of stars) {
    if (Math.sin(a + s.p * Math.PI * 2) > 0) {
      px(s.x, s.y, 1, 1, '#fff7cc');
    }
  }
}
