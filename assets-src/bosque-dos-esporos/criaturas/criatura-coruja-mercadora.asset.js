export const meta = {
  id: 'criatura-coruja-mercadora',
  name: 'Coruja Mercadora',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'owl', 'merchant', 'bosque-dos-esporos'],
  description: 'Coruja marrom simpática usando chapéu de carteiro e bolsinha lateral de entregas.'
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
  const blink = (state.frameIndex === 10);

  // Sombra
  px(9, 27, 14, 2, '#291c12');

  // Corpo marrom (contorno)
  px(9, 10 + bob, 14, 15, '#331e10');
  px(8, 12 + bob, 16, 11, '#331e10');
  // Preenchimento
  px(10, 11 + bob, 12, 13, '#8c5832');
  px(9, 13 + bob, 14, 9, '#8c5832');
  // Peito claro
  px(12, 18 + bob, 8, 6, '#e8cfa9');
  px(13, 20 + bob, 1, 1, '#8c5832');
  px(17, 21 + bob, 1, 1, '#8c5832');

  // Chapéu de carteiro azul-marinho
  px(9, 6 + bob, 14, 5, '#1b263b');
  px(10, 7 + bob, 12, 3, '#334e78');
  px(8, 10 + bob, 16, 2, '#1b263b');
  px(14, 8 + bob, 4, 1, '#f5c542'); // insígnia dourada

  // Rosto e olhos
  px(10, 12 + bob, 12, 5, '#e8cfa9');
  px(15, 15 + bob, 2, 2, '#f0a830'); // bico
  if (blink) {
    px(11, 14 + bob, 3, 1, '#26170c');
    px(18, 14 + bob, 3, 1, '#26170c');
  } else {
    px(11, 13 + bob, 3, 3, '#26170c');
    px(18, 13 + bob, 3, 3, '#26170c');
    px(11, 13 + bob, 1, 1, '#ffffff');
    px(18, 13 + bob, 1, 1, '#ffffff');
  }

  // Alça e bolsinha de carteiro
  px(11, 17 + bob, 2, 2, '#593318');
  px(13, 19 + bob, 2, 2, '#593318');
  px(16, 20 + bob, 7, 5, '#3d220e');
  px(17, 21 + bob, 5, 3, '#b8763b');
  px(19, 22 + bob, 1, 1, '#f5c542'); // fecho

  // Pezinhos
  px(11, 25, 3, 2, '#f0a830');
  px(18, 25, 3, 2, '#f0a830');
}
