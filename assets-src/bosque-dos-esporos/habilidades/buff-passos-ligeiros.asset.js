export const meta = {
  id: 'buff-passos-ligeiros',
  name: 'Passos Ligeiros',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'buff', 'boots', 'wings', 'bosque-dos-esporos'],
  description: 'Botinha marrom de gnomo com asinhas brancas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 1.2);
  const flap = Math.round(Math.sin(a * 2) * 1.5);

  // Asinha branca atrás da bota
  px(6, 12 + bob + flap, 7, 3, '#9bb7c7');
  px(5, 11 + bob + flap, 7, 3, '#ffffff');
  px(7, 14 + bob + flap, 5, 2, '#e3f2fd');
  px(8, 16 + bob + flap, 4, 1, '#ffffff');

  // Botinha marrom de gnomo
  px(12, 10 + bob, 8, 11, '#3b2314');
  px(11, 19 + bob, 13, 6, '#3b2314');
  px(13, 11 + bob, 6, 9, '#7a4829');
  px(12, 20 + bob, 11, 4, '#7a4829');
  px(14, 12 + bob, 2, 7, '#a8673e');
  px(18, 20 + bob, 4, 2, '#a8673e');

  // Dobra superior e fivela dourada
  px(11, 10 + bob, 10, 3, '#5c351e');
  px(15, 19 + bob, 3, 2, '#f7c931');

  // Sola escura
  px(11, 24 + bob, 13, 2, '#24140b');

  // Partículas 1x1 de vento
  for (let i = 0; i < 4; i++) {
    const p = (t + i * 0.25) % 1;
    px(26 - p * 22, 12 + i * 4, 1, 1, '#d8f3ff');
  }
}
