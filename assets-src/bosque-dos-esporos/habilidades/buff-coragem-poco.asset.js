export const meta = {
  id: 'buff-coragem-poco',
  name: 'Coragem do Poço',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'buff', 'emblem', 'sword', 'bosque-dos-esporos'],
  description: 'Emblema dourado de coragem com cachimbo e espada.'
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

  // Medalhão dourado
  px(9, 7 + bob, 14, 18, '#6b3e0a');
  px(7, 9 + bob, 18, 14, '#6b3e0a');
  px(10, 8 + bob, 12, 16, '#e09f1f');
  px(8, 10 + bob, 16, 12, '#f7c931');
  px(10, 10 + bob, 12, 12, '#9e2a2b');

  // Espadinha prateada na diagonal
  for (let i = 0; i < 8; i++) {
    px(11 + i, 19 - i + bob, 2, 2, '#d8e2dc');
    px(12 + i, 19 - i + bob, 1, 1, '#ffffff');
  }
  // Guarda e punho da espada
  px(10, 17 + bob, 4, 2, '#f7c931');
  px(10, 19 + bob, 2, 2, '#5c3a21');

  // Cachimbo fofo cruzando
  px(13, 13 + bob, 6, 2, '#6b4226');
  px(18, 12 + bob, 3, 3, '#8c5832');
  px(19, 11 + bob, 2, 1, '#ff9f1c');

  // Partículas 1x1 douradas subindo
  for (let i = 0; i < 5; i++) {
    const p = (t + i * 0.2) % 1;
    px(8 + i * 4, 26 - p * 20, 1, 1, i % 2 === 0 ? '#fff3b0' : '#ffcf33');
  }
}
