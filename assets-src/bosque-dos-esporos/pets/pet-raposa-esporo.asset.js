export const meta = {
  id: 'pet-raposa-esporo',
  name: 'Raposa Esporo (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'fox', 'spore', 'bosque-dos-esporos'],
  description: 'Raposinha alaranjada fofa com cauda felpuda balançando e esporos dourados 1x1.'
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
  const tailWag = Math.round(Math.sin(phase * 2) * 1);
  const blink = (state.frameIndex === 11);

  // Sombra
  px(8, 27, 16, 2, '#2b1b12');

  // Cauda felpuda atrás
  px(20, 15 + tailWag, 7, 7, '#4a1d0d');
  px(21, 16 + tailWag, 5, 5, '#e8732a');
  px(23, 15 + tailWag, 3, 3, '#fff3de');
  px(24, 16 + tailWag, 2, 2, '#ffffff');

  // Corpo
  px(10, 17 + bob, 11, 8, '#4a1d0d');
  px(11, 18 + bob, 9, 6, '#e8732a');
  px(12, 18 + bob, 4, 2, '#f79c4d');
  // Peito fofo creme
  px(11, 20 + bob, 4, 4, '#fff3de');

  // Patinhas
  px(10, 24, 3, 3, '#3b180c');
  px(17, 24, 3, 3, '#3b180c');
  px(11, 25, 1, 2, '#592919');
  px(18, 25, 1, 2, '#592919');

  // Cabeça e orelhas pontudas
  px(7, 8 + bob, 12, 10, '#4a1d0d');
  px(7, 5 + bob, 4, 4, '#4a1d0d');
  px(15, 5 + bob, 4, 4, '#4a1d0d');
  // Preenchimento orelhas
  px(8, 6 + bob, 2, 3, '#e8732a');
  px(16, 6 + bob, 2, 3, '#e8732a');
  px(8, 7 + bob, 1, 2, '#ffd4a3');
  px(16, 7 + bob, 1, 2, '#ffd4a3');

  // Rosto
  px(8, 9 + bob, 10, 8, '#e8732a');
  px(9, 9 + bob, 7, 2, '#f79c4d');
  // Bochechas brancas
  px(8, 14 + bob, 10, 3, '#fff3de');
  px(11, 15 + bob, 2, 1, '#26140c'); // focinho

  // Olhos
  if (blink) {
    px(9, 13 + bob, 2, 1, '#26140c');
    px(15, 13 + bob, 2, 1, '#26140c');
  } else {
    px(9, 12 + bob, 2, 2, '#1f1410');
    px(15, 12 + bob, 2, 2, '#1f1410');
    px(9, 12 + bob, 1, 1, '#ffffff');
    px(15, 12 + bob, 1, 1, '#ffffff');
  }

  // Esporos dourados 1x1
  const s1x = 24 + Math.round(Math.sin(phase) * 2);
  const s1y = 11 - Math.round((t * 6) % 6);
  const s2x = 5 + Math.round(Math.cos(phase) * 1);
  const s2y = 14 - Math.round(((t + 0.5) * 6) % 6);
  px(s1x, s1y, 1, 1, '#ffe066');
  px(s2x, s2y, 1, 1, '#fff3a1');
  px(27, 13 + tailWag, 1, 1, '#ffd43b');
}
