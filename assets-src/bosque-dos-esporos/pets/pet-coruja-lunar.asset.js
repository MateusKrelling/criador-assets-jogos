export const meta = {
  id: 'pet-coruja-lunar',
  name: 'Coruja Lunar (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'owl', 'lunar', 'bosque-dos-esporos'],
  description: 'Corujinha azul-prateada com brilho lunar no peito e asinhas batendo suavemente.'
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
  const wingUp = Math.sin(phase * 2) > 0;
  const blink = (state.frameIndex === 14);

  // Sombra
  px(11, 28, 10, 2, '#1a2033');

  const y = hover;

  // Asinhas
  if (wingUp) {
    px(5, 12 + y, 5, 6, '#23314d');
    px(6, 13 + y, 3, 4, '#6d8cb8');
    px(22, 12 + y, 5, 6, '#23314d');
    px(23, 13 + y, 3, 4, '#6d8cb8');
  } else {
    px(6, 16 + y, 4, 6, '#23314d');
    px(7, 17 + y, 2, 4, '#6d8cb8');
    px(22, 16 + y, 4, 6, '#23314d');
    px(23, 17 + y, 2, 4, '#6d8cb8');
  }

  // Corpo redondo (contorno)
  px(9, 8 + y, 14, 16, '#23314d');
  px(8, 10 + y, 16, 12, '#23314d');
  // Tufinhos de orelha
  px(9, 6 + y, 3, 3, '#23314d');
  px(20, 6 + y, 3, 3, '#23314d');
  px(10, 7 + y, 1, 2, '#9bb7db');
  px(21, 7 + y, 1, 2, '#9bb7db');

  // Preenchimento azul-prateado
  px(10, 9 + y, 12, 14, '#7d9bc4');
  px(9, 11 + y, 14, 10, '#7d9bc4');
  px(10, 9 + y, 10, 3, '#b8d0eb');

  // Disco facial prateado
  px(10, 11 + y, 12, 6, '#dce9f7');
  // Bico dourado
  px(15, 14 + y, 2, 2, '#f5c542');

  // Olhos grandes
  if (blink) {
    px(11, 13 + y, 3, 1, '#1c2438');
    px(18, 13 + y, 3, 1, '#1c2438');
  } else {
    px(11, 12 + y, 3, 3, '#1c2438');
    px(18, 12 + y, 3, 3, '#1c2438');
    px(11, 12 + y, 1, 1, '#ffffff');
    px(18, 12 + y, 1, 1, '#ffffff');
    px(13, 14 + y, 1, 1, '#9be8ff');
    px(20, 14 + y, 1, 1, '#9be8ff');
  }

  // Brilho lunar (meia-lua) no peito
  const moonGlow = Math.sin(phase) > 0 ? '#fff9c4' : '#e6f7ff';
  px(14, 18 + y, 4, 4, '#5a769e');
  px(15, 18 + y, 2, 1, moonGlow);
  px(14, 19 + y, 2, 2, moonGlow);
  px(15, 21 + y, 2, 1, moonGlow);

  // Pezinhos
  px(12, 24 + y, 2, 2, '#f5c542');
  px(18, 24 + y, 2, 2, '#f5c542');

  // Estrelinhas lunares 1x1
  px(5, 7 + Math.round(Math.cos(phase)), 1, 1, '#fff9c4');
  px(26, 9 + Math.round(Math.sin(phase)), 1, 1, '#bae6ff');
}
