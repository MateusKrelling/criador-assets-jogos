export const meta = {
  id: 'projetil-fumaca',
  name: 'Projetil de Fumaca Magica',
  category: 'props',
  type: '2d',
  width: 16,
  height: 16,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'projectile', 'smoke', 'magic', 'bosque-dos-esporos'],
  description: 'Projetil fofo de fumaca magica turquesa e creme girando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const ang = ((t % 1 + 1) % 1) * Math.PI * 2;

  // Nucleo fofo creme-turquesa
  px(5, 4, 6, 8, '#1d4d54');
  px(4, 5, 8, 6, '#1d4d54');
  px(5, 5, 6, 6, '#5cd6c8');
  px(6, 6, 4, 4, '#d9fff5');
  px(7, 7, 2, 2, '#fff9e6');

  // 3 bolinhas orbitando em espiral
  for (let i = 0; i < 3; i++) {
    const a = ang + (i * Math.PI * 2) / 3;
    const ox = 7 + Math.round(Math.cos(a) * 4.2);
    const oy = 7 + Math.round(Math.sin(a) * 4.2);
    px(ox, oy, 2, 2, i === 0 ? '#fff6d6' : '#7ef0e3');
    px(ox, oy, 1, 1, '#ffffff');
  }
}
