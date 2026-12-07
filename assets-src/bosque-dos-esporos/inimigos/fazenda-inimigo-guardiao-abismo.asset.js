export const meta = {
  id: 'fazenda-inimigo-guardiao-abismo',
  name: 'Guardião do Abismo',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'enemy', 'wraith', 'abyss', 'bosque-dos-esporos'],
  description: 'Guardião do Abismo encapuzado com rosto espectral e olhos brilhantes flutuando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const hover = Math.round(Math.sin(phase) * 2);
  const tailSway = Math.round(Math.cos(phase) * 1);
  const eyeColor = Math.sin(phase * 2) > 0 ? '#a855f7' : '#e879f9';

  // Sombra
  px(10, 28, 12, 2, '#140b1f');

  const y = hover;

  // Manto rasgado esvoaçante
  px(9, 14 + y, 14, 11, '#1a0e29');
  px(10, 15 + y, 12, 9, '#311a4d');
  px(11, 15 + y, 4, 8, '#4a2973');
  // Pontas rasgadas na base
  px(9 + tailSway, 24 + y, 3, 3, '#1a0e29');
  px(14 + tailSway, 25 + y, 4, 3, '#1a0e29');
  px(20 + tailSway, 24 + y, 3, 3, '#1a0e29');

  // Capuz pontudo
  px(9, 6 + y, 14, 10, '#1a0e29');
  px(12, 4 + y, 8, 3, '#1a0e29');
  px(10, 7 + y, 12, 8, '#3d225e');
  px(13, 5 + y, 6, 2, '#573385');

  // Interior sombrio do capuz + caveira estilizada
  px(11, 9 + y, 10, 6, '#0d0614');
  px(12, 10 + y, 8, 4, '#d8d4e0');
  px(13, 14 + y, 6, 1, '#a6a0b5');

  // Olhos brilhantes do abismo
  px(13, 11 + y, 2, 2, eyeColor);
  px(17, 11 + y, 2, 2, eyeColor);
  px(13, 11 + y, 1, 1, '#ffffff');
  px(17, 11 + y, 1, 1, '#ffffff');

  // Partículas sombrias 1x1
  const p1y = 20 - Math.round((t * 10) % 10);
  const p2y = 22 - Math.round(((t + 0.5) * 10) % 10);
  px(6, p1y, 1, 1, '#c084fc');
  px(25, p2y, 1, 1, '#e879f9');
}
