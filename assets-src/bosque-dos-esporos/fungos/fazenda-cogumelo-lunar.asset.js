export const meta = {
  id: 'fazenda-cogumelo-lunar',
  name: 'Fungo-Lunar (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'lunar', 'fazenda-de-fungos'],
  description: 'Fungo-Lunar azul-turquesa com partículas de brilho lunar cintilando suavemente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const bob = Math.sin(t * tau) > 0.55 ? 1 : 0;

  // Sombra
  px(9, 27, 14, 2, 'rgba(8, 16, 22, 0.45)');

  // Caule perolado azulado
  px(12, 18 + bob, 8, 9 - bob, '#8ca8b5');
  px(13, 18 + bob, 6, 9 - bob, '#dceff5');
  px(14, 19 + bob, 2, 7 - bob, '#f2fcff');

  // Olhinhos serenos
  px(14, 21 + bob, 1, 2, '#162836');
  px(17, 21 + bob, 1, 2, '#162836');
  px(13, 23 + bob, 1, 1, '#7de0e6');
  px(18, 23 + bob, 1, 1, '#7de0e6');

  // Chapéu azul-turquesa lunar
  px(6, 14 + bob, 20, 5, '#134452');
  px(7, 11 + bob, 18, 7, '#228799');
  px(9, 8 + bob, 14, 4, '#3ab7c9');
  px(11, 7 + bob, 10, 2, '#73e3ed');

  // Pintinhas brilho-lunar
  px(10, 11 + bob, 3, 2, '#d6ffff');
  px(18, 9 + bob, 3, 3, '#e8ffff');
  px(14, 14 + bob, 2, 2, '#b0f7ff');
  px(21, 13 + bob, 2, 2, '#d6ffff');

  // Partículas de brilho lunar e estrelinhas
  const motes = [
    { bx: 5, by: 11, phase: 0.0, star: true },
    { bx: 26, by: 13, phase: 0.3, star: false },
    { bx: 10, by: 6, phase: 0.6, star: false },
    { bx: 23, by: 7, phase: 0.85, star: true }
  ];
  for (const m of motes) {
    const p = (t + m.phase) % 1;
    const x = m.bx + Math.sin(p * tau) * 1.4;
    const y = m.by - p * 4.5;
    const pulse = Math.sin(p * Math.PI);
    if (pulse > 0.2) {
      px(x, y, 1, 1, pulse > 0.65 ? '#ffffff' : '#80f5ff');
      if (m.star && pulse > 0.7) {
        px(x - 1, y, 1, 1, 'rgba(145, 245, 255, 0.7)');
        px(x + 1, y, 1, 1, 'rgba(145, 245, 255, 0.7)');
        px(x, y - 1, 1, 1, 'rgba(145, 245, 255, 0.7)');
        px(x, y + 1, 1, 1, 'rgba(145, 245, 255, 0.7)');
      }
    }
  }
}
