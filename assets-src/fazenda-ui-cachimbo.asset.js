export const meta = {
  id: 'fazenda-ui-cachimbo',
  name: 'Ícone Cachimbo Mágico (UI)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'ui', 'pipe', 'magic', 'fazenda-de-fungos'],
  description: 'Cachimbo mágico de madeira com brasa laranja e fumacinha.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const glow = Math.sin(phase * 2) > 0;

  // Haste curva de madeira do cachimbo (esquerda -> direita)
  px(5, 22, 6, 3, '#26140b');
  px(6, 23, 4, 1, '#59341d');
  px(10, 21, 5, 3, '#26140b');
  px(11, 22, 4, 1, '#7a4b2c');
  px(14, 19, 5, 4, '#26140b');
  px(15, 20, 4, 2, '#8c5835');

  // Fornilho do cachimbo (direita)
  px(18, 13, 9, 10, '#26140b');
  px(19, 14, 7, 8, '#7a4b2c');
  px(20, 15, 2, 6, '#a66b42');
  px(24, 15, 2, 6, '#59341d');
  // Anel dourado decorativo
  px(17, 19, 2, 3, '#f2c14e');

  // Brasa laranja pulsante no topo do fornilho
  px(19, 13, 7, 2, '#c83e1d');
  px(20, 13, 5, 1, glow ? '#ffb347' : '#ff7b29');
  px(21, 13, 2, 1, glow ? '#fff3a8' : '#ffb347');

  // Fumacinha mágica subindo
  const f1 = Math.floor(t * 16);
  const f2 = Math.floor(((t + 0.5) % 1) * 16);
  px(21 + Math.round(Math.sin(phase)), 11 - Math.floor(f1 * 0.5), 2, 2, '#e6f5ed');
  px(23 + Math.round(Math.cos(phase)), 9 - Math.floor(f2 * 0.5), 2, 2, '#cde8db');
  px(22 + Math.round(Math.sin(phase + 2)), 7 - Math.floor(f1 * 0.35), 1, 1, '#ffffff');
}
