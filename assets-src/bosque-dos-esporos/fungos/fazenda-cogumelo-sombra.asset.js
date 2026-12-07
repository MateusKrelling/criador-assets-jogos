export const meta = {
  id: 'fazenda-cogumelo-sombra',
  name: 'Cogumelo-Sombra (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'shadow', 'fazenda-de-fungos'],
  description: 'Cogumelo-Sombra escuro com pintinhas azul-claras e partículas de névoa mística.'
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
  px(9, 27, 14, 2, 'rgba(6, 8, 16, 0.55)');

  // Caule cinza-lavanda
  px(12, 18 + bob, 8, 9 - bob, '#5a5870');
  px(13, 18 + bob, 6, 9 - bob, '#8f8ca8');
  px(14, 19 + bob, 2, 7 - bob, '#b5b2cc');

  // Olhinhos brilhantes azul-claros
  px(14, 21 + bob, 1, 2, '#9ce8ff');
  px(17, 21 + bob, 1, 2, '#9ce8ff');

  // Chapéu escuro índigo-sombra
  px(6, 14 + bob, 20, 5, '#141326');
  px(7, 11 + bob, 18, 7, '#272547');
  px(9, 8 + bob, 14, 4, '#3b3869');
  px(11, 7 + bob, 10, 2, '#514d8a');

  // Pintinhas azul-claras bioluminescentes
  const glow = Math.sin(t * tau * 2) > 0 ? '#b8f2ff' : '#7ad4f5';
  px(10, 11 + bob, 3, 2, glow);
  px(18, 9 + bob, 3, 2, glow);
  px(14, 14 + bob, 2, 2, '#7ad4f5');
  px(21, 13 + bob, 2, 2, glow);

  // Partículas de névoa sombria flutuando
  const mist = [
    { bx: 5, by: 16, phase: 0.0, w: 2 },
    { bx: 25, by: 15, phase: 0.35, w: 2 },
    { bx: 11, by: 7, phase: 0.65, w: 1 },
    { bx: 22, by: 8, phase: 0.85, w: 1 }
  ];
  for (const m of mist) {
    const p = (t + m.phase) % 1;
    const x = m.bx + Math.sin(p * tau) * 1.5;
    const y = m.by - p * 5;
    const alpha = Math.sin(p * Math.PI) * 0.65;
    if (alpha > 0.15) {
      px(x, y, m.w, 1, `rgba(130, 195, 245, ${alpha.toFixed(2)})`);
    }
  }
}
