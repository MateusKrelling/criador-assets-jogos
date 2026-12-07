export const meta = {
  id: 'cha-eclipse-sombrio',
  name: 'Chá do Eclipse Sombrio',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'eclipse', 'item', 'bosque-dos-esporos'],
  description: 'Xícara negra com borda prateada e infusão violeta-escura.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Pires negro com filete prateado
  px(6, 25, 20, 2, '#0d0b14');
  px(7, 24, 18, 2, '#241e33');
  px(9, 25, 14, 1, '#b8c4d9');

  // Alça prateada
  px(22, 16, 4, 6, '#0d0b14');
  px(22, 17, 3, 4, '#b8c4d9');
  ctx.clearRect(22, 18, 2, 2);

  // Corpo negro elegante
  px(8, 14, 15, 11, '#0d0b14');
  px(9, 15, 13, 9, '#211b2e');
  px(10, 16, 3, 7, '#3a304f');
  px(19, 16, 3, 7, '#14101c');

  // Borda prateada + emblema eclipse
  px(9, 15, 13, 1, '#cfd9eb');
  px(14, 18, 3, 3, '#b8c4d9');
  px(15, 19, 2, 2, '#211b2e');

  // Infusão violeta-escura
  px(9, 13, 13, 2, '#0d0b14');
  px(10, 13, 11, 2, '#5a2680');
  px(11, 13, 8, 1, '#944ad1');
  const pulse = Math.round(Math.sin(t * tau) * 2);
  px(14 + pulse, 13, 2, 1, '#d89eff');

  // Partículas 1x1 violeta e prata subindo
  const s1 = (t * 8) % 8;
  const s2 = ((t + 0.5) * 8) % 8;
  const w = Math.round(Math.sin(t * tau) * 1);
  px(12 + w, 11 - s1, 1, 1, '#c580ff');
  px(18 - w, 11 - s2, 1, 1, '#e6eeff');
  px(15 + w, 9 - ((t * 6) % 6), 1, 1, '#944ad1');
}
