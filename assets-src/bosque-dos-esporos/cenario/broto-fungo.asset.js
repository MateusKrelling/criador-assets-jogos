export const meta = {
  id: 'broto-fungo',
  name: 'Broto de Fungo (Micelio)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'sprout', 'mycelium', 'bosque-dos-esporos'],
  description: 'Broto de micelio fofo crescendo na terra antes de virar cogumelo maduro.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const phase = (t % 1 + 1) % 1;
  const sway = Math.round(Math.sin(phase * Math.PI * 2));
  const bob = Math.sin(phase * Math.PI * 4) > 0.3 ? -1 : 0;

  // Montinho de terra fofa
  px(7, 24, 18, 4, '#2e1d14');
  px(9, 22, 14, 3, '#2e1d14');
  px(8, 24, 16, 3, '#6e452b');
  px(10, 23, 12, 2, '#8a5938');
  px(11, 23, 5, 1, '#a6704b');
  px(9, 26, 14, 1, '#52321e');

  // Fios de micelio branco na terra
  px(10, 25, 2, 1, '#e6ece4');
  px(19, 25, 3, 1, '#d2dcd0');
  px(14, 26, 2, 1, '#e6ece4');

  // Caule do brotinho principal
  px(14, 16 + bob, 4, 8 - bob, '#2e261f');
  px(15, 16 + bob, 2, 7 - bob, '#f2ead8');
  px(15, 17 + bob, 1, 5 - bob, '#ffffff');

  // Cabecinha de cogumelo brotando (chapeuzinho creme-rosado)
  const hx = 12 + sway;
  const hy = 12 + bob;
  px(hx, hy + 1, 8, 4, '#2e261f');
  px(hx + 1, hy, 6, 5, '#2e261f');
  px(hx + 1, hy + 1, 6, 3, '#e89b84');
  px(hx + 2, hy + 1, 4, 2, '#f7bfb0');
  px(hx + 2, hy + 1, 2, 1, '#ffe3db');

  // Brotinho secundario minusculo ao lado
  px(20, 20, 3, 4, '#2e261f');
  px(21, 20, 1, 3, '#f2ead8');
  px(19, 18, 5, 3, '#2e261f');
  px(20, 19, 3, 1, '#84c98b');
  px(21, 19, 1, 1, '#b8f0be');

  // Esporinho flutuando suavemente
  const spY = 9 - Math.floor(phase * 5);
  const spX = 16 + Math.round(Math.cos(phase * Math.PI * 2) * 2);
  px(spX, spY, 1, 1, '#fff3b0');
}
