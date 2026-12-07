export const meta = {
  id: 'casa-npc-ancioes',
  name: 'Estufa dos Anciões (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'house', 'greenhouse', 'npc', 'bosque-dos-esporos'],
  description: 'Estufa dos Anciões com chapéu terracota, musgo e brilho quente nas vidraças.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const warm = Math.sin(t * Math.PI * 2) > 0 ? '#ffe58f' : '#f5c453';

  // Sombra no chão
  px(9, 42, 30, 3, 'rgba(14, 22, 16, 0.38)');

  // Base de pedra e vidraças da estufa
  px(12, 25, 24, 18, '#4a3a32');
  px(13, 26, 22, 16, '#877d75');
  // Vidraças com brilho quente interno
  px(14, 28, 6, 9, warm);
  px(28, 28, 6, 9, warm);
  px(14, 32, 6, 1, '#5c4b42');
  px(28, 32, 6, 1, '#5c4b42');
  px(17, 28, 1, 9, '#5c4b42');
  px(31, 28, 1, 9, '#5c4b42');

  // Porta central de madeira antiga
  px(21, 31, 6, 11, '#4a2c18');
  px(22, 32, 4, 10, '#784829');
  px(25, 37, 1, 1, '#f2c14e');

  // Chapéu terracota (#b86843)
  px(6, 22, 36, 5, '#66341e');
  px(7, 18, 34, 8, '#965132');
  px(9, 14, 30, 11, '#b86843');
  px(13, 10, 22, 5, '#b86843');
  px(17, 8, 14, 3, '#d17f58');
  px(12, 14, 18, 3, '#d17f58');

  // Musgo verde crescendo no telhado terracota
  px(10, 20, 5, 3, '#4f7a46');
  px(11, 20, 3, 1, '#6ea362');
  px(26, 12, 6, 3, '#4f7a46');
  px(27, 12, 4, 1, '#6ea362');
  px(33, 21, 4, 2, '#4f7a46');
}
