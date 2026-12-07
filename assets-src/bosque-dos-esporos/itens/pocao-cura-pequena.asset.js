export const meta = {
  id: 'pocao-cura-pequena',
  name: 'Poção de Cura Pequena',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'heal', 'bosque-dos-esporos'],
  description: 'Frasquinho redondo com líquido vermelho-brilhante.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const bob = Math.round(Math.sin(t * Math.PI * 2) * 1);

  // Rolha de cortiça
  px(13, 6 + bob, 6, 3, '#6b4226');
  px(14, 7 + bob, 4, 2, '#a86b3e');

  // Gargalo de vidro
  px(12, 9 + bob, 8, 2, '#3a4f5c');
  px(13, 11 + bob, 6, 3, '#7ea3b8');

  // Corpo redondo do frasco
  px(9, 14 + bob, 14, 11, '#263842');
  px(8, 16 + bob, 16, 7, '#263842');
  px(11, 25 + bob, 10, 2, '#263842');

  // Vidro interno + líquido vermelho-brilhante
  px(10, 15 + bob, 12, 9, '#b8d8e8');
  px(9, 17 + bob, 14, 5, '#e63946');
  px(10, 18 + bob, 12, 6, '#e63946');
  px(11, 24 + bob, 10, 1, '#b5172c');

  // Brilho no vidro e líquido
  px(11, 17 + bob, 2, 4, '#ff8fa3');
  px(11, 17 + bob, 1, 2, '#ffffff');

  // Bolhinha 1x1 subindo dentro do líquido
  const by = 23 - ((t * 6) % 5);
  px(17, by + bob, 1, 1, '#ffd6de');
}
