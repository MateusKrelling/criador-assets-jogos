export const meta = {
  id: 'fazenda-cogumelo-rubro',
  name: 'Esporo-Rubro (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'fire', 'fazenda-de-fungos'],
  description: 'Esporo-Rubro laranja-avermelhado com olhinhos fofos e partículas de brasa subindo.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const squash = Math.sin(t * tau) > 0.5 ? 1 : 0;

  // Sombra
  px(9, 27, 14, 2, 'rgba(18, 10, 8, 0.45)');

  // Caule aquecido
  px(11, 18 + squash, 10, 9 - squash, '#b58d72');
  px(12, 18 + squash, 8, 9 - squash, '#f5dec9');
  px(13, 19 + squash, 3, 7 - squash, '#fff2e6');

  // Olhinhos fofos + bochechinhas
  px(14, 21 + squash, 1, 2, '#2e1610');
  px(17, 21 + squash, 1, 2, '#2e1610');
  px(13, 23 + squash, 1, 1, '#ff7f50');
  px(18, 23 + squash, 1, 1, '#ff7f50');

  // Chapéu laranja-avermelhado vibrante
  px(6, 14 + squash, 20, 5, '#7a2210');
  px(7, 11 + squash, 18, 7, '#d9481e');
  px(9, 8 + squash, 14, 4, '#f26a2e');
  px(11, 7 + squash, 10, 2, '#ff9442');

  // Pintinhas amarelo-brasa
  px(9, 12 + squash, 3, 2, '#ffd166');
  px(18, 10 + squash, 3, 2, '#ffe08a');
  px(14, 14 + squash, 2, 2, '#ffd166');
  px(21, 13 + squash, 2, 2, '#ffba49');

  // Partículas de brasa subindo em loop perfeito
  const embers = [
    { bx: 6, by: 12, phase: 0.0 },
    { bx: 25, by: 13, phase: 0.28 },
    { bx: 12, by: 7, phase: 0.55 },
    { bx: 20, by: 8, phase: 0.8 },
    { bx: 16, by: 6, phase: 0.4 }
  ];
  for (const e of embers) {
    const p = (t + e.phase) % 1;
    const x = e.bx + Math.sin(p * tau * 2) * 1.2;
    const y = e.by - p * 6;
    const pulse = Math.sin(p * Math.PI);
    if (pulse > 0.2) {
      px(x, y, 1, 1, pulse > 0.65 ? '#fff099' : '#ff7b29');
    }
  }
}
