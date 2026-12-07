export const meta = {
  id: 'criatura-fada-raizes',
  name: 'Fada das Raízes',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'fairy', 'roots', 'bosque-dos-esporos'],
  description: 'Fadinha verde delicada com vestido de folhas e asinhas translúcidas batendo rápido.'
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
  const wingUp = (state.frameIndex % 2 === 0);

  // Sombra
  px(12, 28, 8, 1, '#1a2e1f');

  const y = hover;

  // Asinhas batendo
  if (wingUp) {
    px(5, 10 + y, 6, 6, '#9cf5d8');
    px(6, 11 + y, 4, 4, '#d9fff3');
    px(21, 10 + y, 6, 6, '#9cf5d8');
    px(22, 11 + y, 4, 4, '#d9fff3');
  } else {
    px(6, 14 + y, 5, 5, '#9cf5d8');
    px(7, 15 + y, 3, 3, '#d9fff3');
    px(21, 14 + y, 5, 5, '#9cf5d8');
    px(22, 15 + y, 3, 3, '#d9fff3');
  }

  // Vestidinho de folha verde
  px(12, 16 + y, 8, 8, '#1b4728');
  px(13, 17 + y, 6, 6, '#48b864');
  px(11, 21 + y, 10, 3, '#34944e');
  px(14, 17 + y, 3, 2, '#80e38c');

  // Cabeça e cabelo de musgo
  px(11, 8 + y, 10, 8, '#1b4728');
  px(12, 9 + y, 8, 6, '#ffdfc4');
  // Cabelo verde-folha
  px(11, 7 + y, 10, 4, '#2c7a42');
  px(12, 8 + y, 7, 2, '#5cc976');
  // Florzinha no cabelo
  px(18, 7 + y, 2, 2, '#ff8fab');
  px(19, 8 + y, 1, 1, '#fff3a1');

  // Olhos
  px(13, 12 + y, 1, 2, '#1a261d');
  px(18, 12 + y, 1, 2, '#1a261d');
  // Bochechas
  px(12, 14 + y, 1, 1, '#f799a8');
  px(19, 14 + y, 1, 1, '#f799a8');

  // Pó mágico 1x1
  px(7, 20 + Math.round(Math.sin(phase) * 2), 1, 1, '#fff7a8');
  px(24, 18 + Math.round(Math.cos(phase) * 2), 1, 1, '#a8ffdf');
  px(16, 26, 1, 1, '#fff7a8');
}
