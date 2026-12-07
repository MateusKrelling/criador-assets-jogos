export const meta = {
  id: 'fazenda-incubadora-ovos',
  name: 'Incubadora de Ovos (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'egg', 'nest', 'incubator', 'fazenda-de-fungos'],
  description: 'Incubadora de ninho aquecido com 2 ovos misteriosos e partículas quentes 1x1.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const wiggle = Math.sin(phase * 2) > 0.7 ? 1 : 0;

  // Base de pedra aquecida / braseiro
  px(5, 24, 22, 5, '#2b1a12');
  px(6, 25, 20, 3, '#5c524b');
  px(9, 26, 14, 2, '#d9532b');
  px(11, 26, 10, 1, '#ff9d3b');

  // Ninho fofo de palha/gravetos
  px(4, 17, 24, 8, '#3d2412');
  px(5, 18, 22, 6, '#8c5a2b');
  px(6, 19, 20, 4, '#b87d3e');
  px(7, 20, 18, 2, '#d9a45b');
  // Detalhes de gravetos
  px(8, 22, 4, 1, '#6e421c');
  px(19, 22, 5, 1, '#6e421c');

  // Ovo 1 (esquerda — creme com pintinhas esmeralda)
  px(8, 11, 7, 9, '#2b241d');
  px(9, 10, 5, 10, '#2b241d');
  px(9, 12, 5, 7, '#f2ead3');
  px(10, 11, 3, 8, '#fffaf0');
  px(10, 14, 2, 2, '#4eb879');
  px(12, 16, 1, 2, '#3b8f5c');

  // Ovo 2 (direita — azulado com pintinhas douradas, dá uma tremidinha fofa)
  const ox = 16 + wiggle;
  px(ox, 12, 7, 8, '#1f2333');
  px(ox + 1, 11, 5, 9, '#1f2333');
  px(ox + 1, 13, 5, 6, '#87b5e6');
  px(ox + 2, 12, 3, 7, '#b5d6fa');
  px(ox + 2, 15, 2, 2, '#ffd24d');
  px(ox + 4, 13, 1, 1, '#fff3a8');

  // Partículas quentes 1x1 subindo suavemente (sem retângulo de aura)
  const p1 = Math.floor(t * 16);
  const p2 = Math.floor(((t + 0.33) % 1) * 16);
  const p3 = Math.floor(((t + 0.66) % 1) * 16);

  px(7 + Math.round(Math.sin(phase)), 16 - Math.floor(p1 * 0.65), 1, 1, '#ff9d3b');
  px(16 + Math.round(Math.cos(phase)), 11 - Math.floor(p2 * 0.5), 1, 1, '#ffe066');
  px(24 + Math.round(Math.sin(phase + 2)), 16 - Math.floor(p3 * 0.65), 1, 1, '#ff6b3b');
}
