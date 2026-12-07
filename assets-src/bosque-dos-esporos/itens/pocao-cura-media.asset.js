export const meta = {
  id: 'pocao-cura-media',
  name: 'Poção de Cura Média',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'potion', 'heal', 'ruby', 'bosque-dos-esporos'],
  description: 'Frasco médio lapidado com líquido rubi e lacre dourado.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const bob = Math.round(Math.sin(t * Math.PI * 2) * 1);

  // Lacre dourado e rolha
  px(13, 5 + bob, 6, 3, '#8c5a0b');
  px(14, 6 + bob, 4, 2, '#f7c931');
  px(12, 8 + bob, 8, 3, '#e09f1f');
  px(13, 9 + bob, 6, 1, '#fff3b0');

  // Frasco lapidado (octogonal)
  px(11, 11 + bob, 10, 3, '#2b1c24');
  px(8, 14 + bob, 16, 10, '#2b1c24');
  px(10, 24 + bob, 12, 3, '#2b1c24');

  // Líquido rubi
  px(12, 12 + bob, 8, 2, '#d8e2dc');
  px(9, 15 + bob, 14, 8, '#c9184a');
  px(11, 23 + bob, 10, 3, '#a4133c');
  px(10, 15 + bob, 12, 3, '#ff4d6d');

  // Faceta e brilho
  px(10, 16 + bob, 2, 6, '#ff8fa3');
  px(10, 16 + bob, 1, 3, '#ffffff');
  px(15, 18 + bob, 2, 2, '#f7c931');

  // Partículas 1x1
  const by = 22 - ((t * 6) % 5);
  px(18, by + bob, 1, 1, '#ffb3c1');
}
