export const meta = {
  id: 'elixir-passos-ligeiros',
  name: 'Elixir Passos Ligeiros',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'elixir', 'speed', 'bosque-dos-esporos'],
  description: 'Frasco esguio turquesa com detalhe de vento.'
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

  // Rolha + gargalo fino
  px(14, 4 + bob, 4, 3, '#6b4226');
  px(13, 7 + bob, 6, 2, '#24595e');
  px(14, 9 + bob, 4, 4, '#88d4db');

  // Corpo esguio
  px(11, 13 + bob, 10, 13, '#134e54');
  px(12, 14 + bob, 8, 11, '#2ec4b6');
  px(12, 14 + bob, 8, 3, '#7bf1e6');
  px(13, 16 + bob, 2, 7, '#cbfcf6');
  px(13, 16 + bob, 1, 3, '#ffffff');

  // Detalhe de vento ao redor (1x1)
  for (let i = 0; i < 4; i++) {
    const p = (t + i * 0.25) % 1;
    px(7 + p * 18, 14 + i * 3 + Math.sin(a + i) * 1, 1, 1, '#d8fffb');
  }
}
