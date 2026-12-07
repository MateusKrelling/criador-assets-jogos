export const meta = {
  id: 'criatura-elfo-errante',
  name: 'Elfo Errante',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'elf', 'hood', 'bosque-dos-esporos'],
  description: 'Elfo misterioso de capuz verde-floresta e capa esvoaçando suavemente ao vento.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const bob = Math.round(Math.sin(phase) * 1);
  const capeSway = Math.round(Math.sin(phase) * 1);

  // Sombra
  px(9, 27, 14, 2, '#142419');

  // Capa atrás esvoaçando
  px(8 + capeSway, 16 + bob, 16, 10, '#143321');
  px(9 + capeSway, 17 + bob, 14, 8, '#265c3b');
  px(10 + capeSway, 18 + bob, 4, 6, '#398052');

  // Corpo/túnica
  px(11, 16 + bob, 10, 9, '#143321');
  px(12, 17 + bob, 8, 7, '#34754a');
  px(15, 17 + bob, 2, 2, '#f5c542'); // broche dourado

  // Capuz verde-floresta
  px(9, 6 + bob, 14, 11, '#143321');
  px(11, 5 + bob, 10, 2, '#143321');
  px(10, 7 + bob, 12, 9, '#2d6b43');
  px(11, 7 + bob, 8, 2, '#489962');

  // Rosto sob o capuz
  px(12, 10 + bob, 8, 6, '#ffe0c4');
  // Orelha élfica saindo do lado
  px(20, 12 + bob, 2, 2, '#ffe0c4');
  // Olhos calmos
  px(13, 12 + bob, 2, 2, '#1d3626');
  px(17, 12 + bob, 2, 2, '#1d3626');
  px(13, 12 + bob, 1, 1, '#a8ffcf');
  px(17, 12 + bob, 1, 1, '#a8ffcf');

  // Botas
  px(12, 25, 3, 2, '#3d2514');
  px(17, 25, 3, 2, '#3d2514');

  // Folhinha 1x1 ao vento
  px(6 + capeSway, 14 - Math.round((t * 4) % 4), 1, 1, '#80e38c');
}
