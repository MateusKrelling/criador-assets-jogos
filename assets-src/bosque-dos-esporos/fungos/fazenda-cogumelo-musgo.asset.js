export const meta = {
  id: 'fazenda-cogumelo-musgo',
  name: 'Chapéu-de-Musgo (Bosque dos Esporos)',
  category: 'plants',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'mushroom', 'fazenda-de-fungos'],
  description: 'Chapéu-de-Musgo aromático com folhinha balançando no topo e esporos verdes flutuantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const sway = Math.round(Math.sin(t * tau) * 1.1);
  const bob = Math.sin(t * tau * 2) > 0.55 ? 1 : 0;

  px(9, 27, 14, 2, 'rgba(10, 18, 12, 0.45)');

  // Caule
  px(12, 18 + bob, 8, 9 - bob, '#a69e82');
  px(13, 18 + bob, 6, 9 - bob, '#ebe4cc');
  px(14, 19 + bob, 2, 7 - bob, '#faf6e8');

  // Chapéu verde-musgo
  px(6, 14 + bob, 20, 5, '#1e4a2b');
  px(7, 11 + bob, 18, 7, '#3d8c52');
  px(9, 8 + bob, 14, 4, '#5bb872');
  px(11, 7 + bob, 10, 2, '#86db99');

  // Pintinhas verde-claro
  px(9, 12 + bob, 3, 2, '#c8f7d2');
  px(18, 10 + bob, 3, 2, '#c8f7d2');
  px(14, 14 + bob, 2, 2, '#c8f7d2');

  // Folhinha fofa no topo balançando
  px(15 + sway, 4 + bob, 2, 3, '#2d6e3e');
  px(17 + sway, 3 + bob, 3, 2, '#7be097');
  px(13 + sway, 5 + bob, 2, 1, '#5bb872');

  // Esporos verdes flutuando em loop perfeito
  const spores = [
    { bx: 5, by: 13, phase: 0.0 },
    { bx: 26, by: 15, phase: 0.33 },
    { bx: 10, by: 6, phase: 0.66 },
    { bx: 23, by: 8, phase: 0.85 }
  ];
  for (const sp of spores) {
    const p = (t + sp.phase) % 1;
    const x = sp.bx + Math.sin(p * tau) * 1.3;
    const y = sp.by - p * 5;
    const alpha = Math.sin(p * Math.PI);
    if (alpha > 0.2) {
      px(x, y, 1, 1, alpha > 0.65 ? '#d4ffde' : '#8ef0a8');
    }
  }
}
