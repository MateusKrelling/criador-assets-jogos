export const meta = {
  id: 'arbusto-esporos',
  name: 'Arbusto de Esporos (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'bush', 'spores', 'bosque-dos-esporos'],
  description: 'Arbusto fofo com frutinhas e esporos brilhantes 1x1.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const bob = Math.sin(t * Math.PI * 2) > 0.4 ? -1 : 0;

  // Sombra no chão
  px(6, 26, 20, 3, 'rgba(12, 20, 14, 0.38)');

  // Folhagem fofa em camadas
  px(5, 16, 22, 11, '#22472b');
  px(7, 12, 18, 13, '#346b41');
  px(10, 10, 12, 12, '#498c57');
  px(12, 11, 8, 5, '#63ad72');

  // Frutinhas coloridas
  px(10, 18, 2, 2, '#e85d75');
  px(10, 18, 1, 1, '#ff9eb0');
  px(19, 16, 2, 2, '#f2b84b');
  px(19, 16, 1, 1, '#ffe49e');
  px(15, 22, 2, 2, '#e85d75');

  // Esporos brilhantes 1x1 flutuando
  const sp1Y = 8 + Math.round(Math.sin(t * Math.PI * 2) * 2);
  const sp2Y = 10 + Math.round(Math.cos(t * Math.PI * 2) * 2);
  px(8, sp1Y + bob, 1, 1, '#b8f7ff');
  px(23, sp2Y, 1, 1, '#fff099');
  px(16, 6 + bob, 1, 1, '#b8f7ff');
}
