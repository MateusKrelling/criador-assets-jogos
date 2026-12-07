export const meta = {
  id: 'fazenda-cogumelo-dourado',
  name: 'Névoa-Dourada (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'golden', 'fazenda-de-fungos'],
  description: 'Névoa-Dourada amarelo-ouro com pólen dourado cintilante ao redor.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const bob = Math.sin(t * tau) > 0.5 ? 1 : 0;

  // Sombra
  px(9, 27, 14, 2, 'rgba(20, 16, 8, 0.45)');

  // Caule creme-dourado
  px(11, 18 + bob, 10, 9 - bob, '#b8a06a');
  px(12, 18 + bob, 8, 9 - bob, '#f5e8bc');
  px(13, 19 + bob, 3, 7 - bob, '#fff9e0');

  // Olhinhos fofos
  px(14, 21 + bob, 1, 2, '#332410');
  px(17, 21 + bob, 1, 2, '#332410');
  px(13, 23 + bob, 1, 1, '#f0a65b');
  px(18, 23 + bob, 1, 1, '#f0a65b');

  // Chapéu amarelo-ouro reluzente
  px(6, 14 + bob, 20, 5, '#80570e');
  px(7, 11 + bob, 18, 7, '#d99b1e');
  px(9, 8 + bob, 14, 4, '#f5c238');
  px(11, 7 + bob, 10, 2, '#ffe478');

  // Pintinhas branco-ouro
  px(10, 10 + bob, 3, 2, '#fffbe0');
  px(17, 9 + bob, 3, 3, '#fffbe0');
  px(14, 14 + bob, 2, 2, '#fff2b2');
  px(21, 13 + bob, 2, 2, '#fffbe0');

  // Pólen dourado cintilante
  const pollen = [
    { bx: 5, by: 14, phase: 0.0, star: true },
    { bx: 26, by: 12, phase: 0.2, star: false },
    { bx: 9, by: 6, phase: 0.45, star: false },
    { bx: 23, by: 6, phase: 0.7, star: true },
    { bx: 16, by: 4, phase: 0.9, star: false }
  ];
  for (const pt of pollen) {
    const p = (t + pt.phase) % 1;
    const x = pt.bx + Math.sin(p * tau) * 1.5;
    const y = pt.by - p * 4;
    const pulse = Math.sin(p * Math.PI);
    if (pulse > 0.2) {
      px(x, y, 1, 1, pulse > 0.65 ? '#ffffff' : '#ffdf59');
      if (pt.star && pulse > 0.7) {
        px(x - 1, y, 1, 1, 'rgba(255, 223, 89, 0.7)');
        px(x + 1, y, 1, 1, 'rgba(255, 223, 89, 0.7)');
      }
    }
  }
}
