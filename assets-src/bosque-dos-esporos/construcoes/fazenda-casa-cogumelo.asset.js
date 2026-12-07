export const meta = {
  id: 'fazenda-casa-cogumelo',
  name: 'Casa de Cogumelo (Aldeia dos Gnomos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'house', 'fazenda-de-fungos'],
  description: 'Casinha de cogumelo da Aldeia dos Gnomos com janelinha acesa e chaminé soltando fumaça contínua.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const winGlow = Math.sin(t * tau * 2) > 0 ? '#ffe89e' : '#ffd25c';

  // Sombra
  px(8, 42, 32, 3, 'rgba(10, 18, 12, 0.45)');

  // Chaminé + fumaça animada em loop perfeito
  px(31, 9, 5, 11, '#594a40');
  px(30, 8, 7, 2, '#786558');

  for (let i = 0; i < 3; i++) {
    const p = (t + i / 3) % 1;
    const sx = 32 + Math.sin(p * tau) * 1.5 + p * 2.5;
    const sy = 6 - p * 6;
    const alpha = Math.sin(p * Math.PI) * 0.8;
    const w = p < 0.5 ? 3 : 2;
    px(sx, sy, w, 2, `rgba(232, 244, 236, ${alpha.toFixed(2)})`);
  }

  // Parede da casa (caule largo)
  px(12, 25, 24, 17, '#a8997e');
  px(13, 25, 22, 17, '#e3d7be');
  px(14, 26, 5, 15, '#f5ecd8');

  // Porta de madeira arredondada
  px(18, 31, 8, 11, '#4a2e19');
  px(19, 32, 6, 10, '#784e2d');
  px(23, 37, 1, 1, '#f2c14e');

  // Janelinha acesa
  px(28, 30, 5, 5, '#4a2e19');
  px(29, 31, 3, 3, winGlow);

  // Telhado de chapéu de cogumelo
  px(5, 21, 38, 6, '#751f1b');
  px(6, 16, 36, 9, '#c43e35');
  px(9, 12, 30, 6, '#de5447');
  px(14, 9, 20, 4, '#ef7365');

  // Bolinhas creme no telhado
  px(12, 16, 4, 3, '#fff4da');
  px(22, 12, 5, 4, '#fff4da');
  px(32, 17, 4, 3, '#fff4da');
  px(18, 20, 3, 2, '#fff4da');
}
