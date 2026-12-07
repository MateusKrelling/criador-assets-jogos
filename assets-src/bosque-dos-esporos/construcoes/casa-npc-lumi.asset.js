export const meta = {
  id: 'casa-npc-lumi',
  name: 'Cabana da Tia Lumi (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'house', 'mushroom', 'npc', 'bosque-dos-esporos'],
  description: 'Cabana da Tia Lumi com chapéu turquesa, pintinhas azul-claras e lanterninha.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const sway = Math.round(Math.sin(t * Math.PI * 2) * 0.7);
  const lamp = Math.sin(t * Math.PI * 2) > 0 ? '#b8f7ff' : '#7ae3f0';

  // Sombra no chão
  px(10, 42, 28, 3, 'rgba(14, 22, 16, 0.38)');

  // Paredes da cabana
  px(14, 25, 20, 18, '#3d4f52');
  px(15, 26, 18, 16, '#dbe8e6');
  px(16, 26, 16, 15, '#edf5f4');
  px(15, 39, 18, 3, '#b8ccc9');

  // Porta fofa azulada
  px(20, 32, 8, 10, '#2e474d');
  px(21, 33, 6, 9, '#4c7780');
  px(22, 34, 4, 7, '#60929c');
  px(26, 37, 1, 1, '#f2cf66');

  // Chapéu turquesa (#4f9c8c)
  px(7, 22, 34, 5, '#255249');
  px(8, 18, 32, 8, '#3b7a6d');
  px(10, 14, 28, 11, '#4f9c8c');
  px(13, 10, 22, 5, '#4f9c8c');
  px(17, 8, 14, 3, '#68b8a7');
  px(12, 14, 18, 3, '#68b8a7');

  // Pintinhas azul-claras
  px(12, 18, 3, 2, '#a8e8f5');
  px(21, 12, 4, 2, '#a8e8f5');
  px(31, 17, 3, 2, '#a8e8f5');
  px(25, 19, 2, 2, '#c9f4fc');
  px(16, 14, 2, 2, '#c9f4fc');

  // Lanterninha pendurada à esquerda do beiral
  px(10, 26, 1, 3, '#2e474d');
  px(9 + sway, 29, 3, 4, '#2e474d');
  px(10 + sway, 30, 1, 2, lamp);

  // Pedrinhas na entrada
  px(21, 42, 6, 1, '#8b918e');
}
