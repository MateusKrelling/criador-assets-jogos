export const meta = {
  id: 'arvore-salgueiro-lunar',
  name: 'Salgueiro Lunar (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'tree', 'willow', 'lunar', 'bosque-dos-esporos'],
  description: 'Salgueiro lunar com folhas pendentes azul-esverdeadas balançando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const swayA = Math.round(Math.sin(t * Math.PI * 2) * 1.1);
  const swayB = Math.round(Math.sin((t + 0.25) * Math.PI * 2) * 1.1);

  // Sombra no chão
  px(12, 42, 24, 3, 'rgba(12, 20, 18, 0.38)');

  // Tronco prateado-escuro
  px(20, 22, 8, 21, '#3d454d');
  px(21, 22, 5, 21, '#586470');
  px(22, 22, 2, 20, '#728191');

  // Copa superior azul-esverdeada
  px(9, 10, 30, 12, '#245254');
  px(11, 7, 26, 12, '#35787a');
  px(14, 5, 20, 8, '#4c9e9c');
  px(18, 4, 12, 4, '#6ec4bf');

  // Ramos pendentes balançando
  const drawVine = (x, y, len, sway) => {
    px(x, y, 2, 4, '#35787a');
    px(x + sway, y + 4, 2, len - 4, '#4c9e9c');
    px(x + sway, y + len - 2, 1, 2, '#8ae0d8');
  };

  drawVine(10, 19, 15, swayA);
  drawVine(15, 20, 17, swayB);
  drawVine(22, 19, 14, swayA);
  drawVine(29, 20, 17, swayB);
  drawVine(35, 19, 15, swayA);
}
