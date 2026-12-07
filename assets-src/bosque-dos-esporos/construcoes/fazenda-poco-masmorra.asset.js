export const meta = {
  id: 'fazenda-poco-masmorra',
  name: 'Poço da Masmorra (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'dungeon', 'well', 'fazenda-de-fungos'],
  description: 'Poço antigo de pedra no centro da aldeia com névoa mágica azulada subindo em loop suave.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;

  // Sombra
  px(8, 41, 32, 4, 'rgba(8, 14, 16, 0.5)');

  // Postes de madeira
  px(12, 14, 3, 18, '#543721');
  px(33, 14, 3, 18, '#543721');

  // Telhadinho de madeira
  px(7, 13, 34, 3, '#3d2717');
  px(10, 10, 28, 3, '#614027');
  px(14, 7, 20, 3, '#7a5233');
  px(19, 5, 10, 2, '#916340');

  // Base de pedras do poço
  px(10, 28, 28, 14, '#3a4547');
  px(11, 29, 26, 12, '#5a696b');
  px(12, 30, 8, 4, '#75878a');
  px(22, 30, 9, 4, '#697a7d');
  px(15, 36, 9, 4, '#75878a');
  px(26, 36, 8, 4, '#697a7d');

  // Abertura sombria
  px(13, 27, 22, 4, '#0c1317');

  // Corda descendo
  px(23, 15, 2, 14, '#cfb582');

  // Névoa mágica azulada e partículas subindo em loop perfeito
  const wisps = [
    { bx: 17, phase: 0.0, w: 3 },
    { bx: 26, phase: 0.33, w: 3 },
    { bx: 21, phase: 0.66, w: 2 }
  ];
  for (const w of wisps) {
    const p = (t + w.phase) % 1;
    const x = w.bx + Math.sin(p * tau) * 1.5;
    const y = 26 - p * 10;
    const alpha = Math.sin(p * Math.PI) * 0.7;
    px(x, y, w.w, 2, `rgba(98, 214, 212, ${alpha.toFixed(2)})`);
  }

  for (let i = 0; i < 3; i++) {
    const p = (t + i / 3 + 0.15) % 1;
    const x = 16 + i * 7 + Math.cos(p * tau) * 1.2;
    const y = 26 - p * 11;
    if (Math.sin(p * Math.PI) > 0.25) {
      px(x, y, 1, 1, '#b8ffff');
    }
  }
}
