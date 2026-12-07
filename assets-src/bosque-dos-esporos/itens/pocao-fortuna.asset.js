export const meta = {
  id: 'pocao-fortuna',
  name: 'Poção da Fortuna',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'gold', 'luck', 'bosque-dos-esporos'],
  description: 'Frasco redondo dourado brilhante com fagulhas de ouro.'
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

  // Rolha + gargalo
  px(13, 6 + bob, 6, 3, '#7a4b14');
  px(14, 7 + bob, 4, 2, '#c98a2c');
  px(12, 9 + bob, 8, 3, '#8c5a0b');

  // Corpo redondo dourado
  px(9, 12 + bob, 14, 13, '#6e4409');
  px(8, 15 + bob, 16, 7, '#6e4409');
  px(10, 13 + bob, 12, 11, '#f59f00');
  px(9, 16 + bob, 14, 5, '#ffd43b');
  px(11, 15 + bob, 3, 6, '#fff3b0');
  px(11, 15 + bob, 2, 3, '#ffffff');

  // Fagulhas 1x1 de ouro
  for (let i = 0; i < 6; i++) {
    const p = (t + i * 0.16) % 1;
    px(8 + (i * 3) % 16, 24 - p * 18, 1, 1, i % 2 === 0 ? '#fff9db' : '#ffd43b');
  }
}
