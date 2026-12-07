export const meta = {
  id: 'fazenda-lanterna-praca',
  name: 'Lanterna da Praça (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'lantern', 'light', 'fazenda-de-fungos'],
  description: 'Poste de madeira com lanterna dourada da Praça Central e 3 partículas 1x1 cintilantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const flicker = Math.sin(phase * 2) > 0;

  // Base de pedra / sombra no chão
  px(11, 28, 10, 3, '#261810');
  px(12, 27, 8, 3, '#5e5650');
  px(13, 27, 6, 1, '#8c837a');

  // Poste vertical de madeira
  px(13, 6, 4, 22, '#2b180e');
  px(14, 7, 2, 20, '#6e4226');
  px(14, 7, 1, 20, '#945d38');

  // Braço horizontal do poste (topo)
  px(13, 5, 11, 3, '#2b180e');
  px(14, 6, 9, 1, '#855130');
  // Mão francesa diagonal
  px(17, 8, 2, 2, '#59341d');
  px(18, 8, 1, 1, '#855130');

  // Corrente da lanterna
  px(21, 8, 1, 2, '#3d3835');

  // Lanterna dourada pendurada
  // Telhadinho da lanterna
  px(18, 10, 7, 2, '#2b1d12');
  px(19, 9, 5, 2, '#6e5226');
  px(20, 9, 3, 1, '#b88c3b');

  // Corpo de vidro + armação
  px(18, 12, 7, 7, '#2b1d12');
  px(19, 12, 5, 6, '#d9962b');
  px(20, 13, 3, 4, flicker ? '#ffe97d' : '#ffcf4d');
  px(21, 14, 1, 2, '#ffffff');
  // Base da lanterna
  px(19, 18, 5, 2, '#4a3519');
  px(20, 19, 3, 1, '#8c682b');

  // 3 partículas 1x1 cintilantes ao redor da lanterna (sem retângulo de aura)
  const p1y = 11 + Math.round(Math.sin(phase) * 2);
  const p2x = 26 + Math.round(Math.cos(phase) * 1);
  const p2y = 15 + Math.round(Math.sin(phase + 2.1) * 2);
  const p3x = 17 + Math.round(Math.sin(phase + 4.2) * 1);
  const p3y = 17 + Math.round(Math.cos(phase + 1.0) * 2);

  if (Math.sin(phase) > -0.6) px(26, p1y, 1, 1, '#fff3a8');
  if (Math.cos(phase) > -0.6) px(p2x, p2y, 1, 1, '#ffd24d');
  if (Math.sin(phase + 1.5) > -0.5) px(p3x, p3y, 1, 1, '#fff7cc');
}
