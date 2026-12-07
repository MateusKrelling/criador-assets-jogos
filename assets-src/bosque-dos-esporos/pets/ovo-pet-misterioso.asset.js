export const meta = {
  id: 'ovo-pet-misterioso',
  name: 'Ovo Pet Misterioso',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'egg', 'mystery', 'bosque-dos-esporos'],
  description: 'Ovo creme com pintinhas coloridas balançando suavemente como se algo fosse nascer.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const wobble = Math.round(Math.sin(phase * 2) * 1);
  const hop = (state.frameIndex === 4 || state.frameIndex === 12) ? -1 : 0;

  // Sombra no chão
  px(9, 26, 14, 2, '#2e241b');
  px(11, 25, 10, 1, '#2e241b');

  const x = wobble;
  const y = hop;

  // Contorno do ovo
  px(12 + x, 7 + y, 8, 2, '#473626');
  px(10 + x, 9 + y, 12, 3, '#473626');
  px(9 + x, 12 + y, 14, 11, '#473626');
  px(10 + x, 23 + y, 12, 2, '#473626');
  px(12 + x, 25 + y, 8, 1, '#473626');

  // Preenchimento creme
  px(12 + x, 8 + y, 8, 2, '#fff5e0');
  px(11 + x, 10 + y, 10, 2, '#fff5e0');
  px(10 + x, 12 + y, 12, 11, '#f7e6c4');
  px(11 + x, 23 + y, 10, 2, '#e3cca1');

  // Sombra lateral direita
  px(20 + x, 12 + y, 2, 11, '#dec497');
  px(19 + x, 22 + y, 2, 2, '#dec497');
  // Brilho esquerdo
  px(11 + x, 11 + y, 2, 4, '#ffffff');
  px(12 + x, 9 + y, 2, 2, '#ffffff');

  // Pintinhas coloridas
  px(13 + x, 13 + y, 2, 2, '#5cc97f');
  px(17 + x, 11 + y, 2, 2, '#f26d6d');
  px(18 + x, 17 + y, 2, 2, '#69b3f5');
  px(12 + x, 19 + y, 2, 2, '#f5c542');
  px(15 + x, 21 + y, 2, 2, '#c37ef2');

  // Partículas mágicas 1x1
  const p1y = 6 - Math.round((t * 4) % 4);
  const p2y = 9 - Math.round(((t + 0.5) * 4) % 4);
  px(7, p1y, 1, 1, '#fff3a1');
  px(24, p2y, 1, 1, '#a8f0c6');
}
