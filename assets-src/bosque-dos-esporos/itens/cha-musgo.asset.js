export const meta = {
  id: 'cha-musgo',
  name: 'Chá de Musgo',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'item', 'bosque-dos-esporos'],
  description: 'Xícara rústica de cerâmica com chá verde fumegante e folhinha.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Pires rústico
  px(6, 25, 20, 2, '#3d281c');
  px(8, 24, 16, 2, '#73503b');
  px(10, 24, 10, 1, '#996e52');

  // Alça da xícara
  px(22, 16, 4, 6, '#3d281c');
  px(22, 17, 3, 4, '#8c6146');
  px(22, 18, 2, 2, 'rgba(0,0,0,0)');
  ctx.clearRect(22, 18, 2, 2);

  // Corpo da xícara de cerâmica
  px(8, 14, 15, 11, '#3d281c');
  px(9, 15, 13, 9, '#8c6146');
  px(10, 16, 4, 7, '#b07f5e');
  px(19, 16, 3, 7, '#6b4732');
  // Detalhe faixa verde rústica
  px(9, 20, 13, 2, '#4a7a48');
  px(10, 20, 4, 2, '#6ba368');

  // Borda superior e chá verde
  px(8, 13, 15, 3, '#3d281c');
  px(9, 13, 13, 3, '#c79c7b');
  px(10, 14, 11, 2, '#2d6e3e');
  px(11, 14, 8, 1, '#58b86b');
  const shimmer = Math.round(Math.sin(t * tau) * 2);
  px(14 + shimmer, 14, 2, 1, '#a8f5bc');

  // Folhinha verde na borda
  const leafBob = Math.sin(t * tau) > 0.3 ? -1 : 0;
  px(7, 11 + leafBob, 3, 2, '#1f4f2b');
  px(8, 11 + leafBob, 2, 2, '#4ca65c');
  px(7, 10 + leafBob, 2, 1, '#86e095');

  // Vapor 1x1 subindo suavemente
  const s1 = (t * 8) % 8;
  const s2 = ((t + 0.5) * 8) % 8;
  const w1 = Math.round(Math.sin(t * tau) * 1);
  const w2 = Math.round(Math.cos(t * tau) * 1);
  px(13 + w1, 11 - s1, 1, 1, '#d9f7e0');
  px(17 + w2, 11 - s2, 1, 1, '#b8f0c6');
  px(15 - w1, 9 - ((t * 6) % 6), 1, 1, '#ffffff');
}
