export const meta = {
  id: 'fazenda-pilao-alquimia',
  name: 'Pilão & Almofariz (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'alchemy', 'mortar', 'fazenda-de-fungos'],
  description: 'Almofariz de pedra com pilão de madeira macerando cogumelos brilhantes em movimento contínuo.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const pShiftX = Math.round(Math.sin(t * tau) * 2.2);
  const pShiftY = Math.round(Math.cos(t * tau * 2) * 1.1);

  // Sombra
  px(8, 26, 16, 2, 'rgba(10, 18, 12, 0.45)');

  // Mistura de fungos dentro
  px(10, 16, 12, 3, '#58c98a');
  px(12, 15, 8, 2, '#e0b354');

  // Pilão de madeira animado
  px(15 + pShiftX, 6 + pShiftY, 4, 12, '#6b4528');
  px(16 + pShiftX, 5 + pShiftY, 3, 11, '#9c6b42');
  px(16 + pShiftX, 5 + pShiftY, 2, 2, '#bd895c');

  // Tigela do almofariz de pedra
  px(7, 17, 18, 3, '#445052');
  px(8, 20, 16, 4, '#5e6e70');
  px(10, 24, 12, 2, '#445052');
  px(9, 18, 5, 4, '#7b8f91');

  // Partículas mágicas de esporos subindo em loop perfeito
  const sparks = [
    { bx: 10, phase: 0.0, c: '#a8f5bc' },
    { bx: 21, phase: 0.35, c: '#ffe680' },
    { bx: 15, phase: 0.7, c: '#d4ffde' }
  ];
  for (const s of sparks) {
    const p = (t + s.phase) % 1;
    const x = s.bx + Math.sin(p * tau) * 1.2;
    const y = 14 - p * 7;
    if (Math.sin(p * Math.PI) > 0.2) {
      px(x, y, 1, 1, s.c);
    }
  }
}
