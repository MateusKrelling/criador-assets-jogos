export const meta = {
  id: 'elixir-sombras',
  name: 'Elixir das Sombras',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'elixir', 'shadow', 'bosque-dos-esporos'],
  description: 'Garrafa roxo-escura com brilho azulado místico.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 1);

  // Rolha escura + gargalo alto
  px(14, 4 + bob, 4, 3, '#2d1b4e');
  px(13, 7 + bob, 6, 2, '#4a307a');
  px(14, 9 + bob, 4, 4, '#5a438a');

  // Garrafa mística
  px(10, 13 + bob, 12, 13, '#1a0f2e');
  px(9, 15 + bob, 14, 9, '#1a0f2e');
  px(11, 14 + bob, 10, 11, '#4c2a85');
  px(10, 16 + bob, 12, 7, '#5e35b1');

  // Brilho azulado interno
  px(12, 16 + bob, 2, 6, '#4cc9f0');
  px(12, 16 + bob, 1, 3, '#caf0f8');
  px(17, 20 + bob, 3, 3, '#311b66');

  // Partículas 1x1 místicas orbitando
  for (let i = 0; i < 4; i++) {
    const ang = a + i * (Math.PI / 2);
    px(16 + Math.cos(ang) * 9, 18 + bob + Math.sin(ang) * 7, 1, 1, i % 2 === 0 ? '#4cc9f0' : '#c77dff');
  }
}
