export const meta = {
  id: 'fazenda-inimigo-besouro',
  name: 'Besouro de Esporo',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'enemy', 'beetle', 'fazenda-de-fungos'],
  description: 'Besouro estilizado com carapaça brilhante, esporo nas costas e anteninhas animadas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const step = f % 4 < 2 ? 0 : 1;
  const ant = Math.round(Math.sin(t * 2) * 1);

  // Sombra
  px(7, 25, 18, 2, 'rgba(10, 14, 18, 0.45)');

  // Patinhas
  px(9, 23 + step, 2, 3, '#1a202c');
  px(14, 23 + (1 - step), 2, 3, '#1a202c');
  px(19, 23 + step, 2, 3, '#1a202c');

  // Anteninhas
  px(23, 14 + ant, 2, 1, '#263849');
  px(25, 12 + ant, 2, 2, '#5ce1e6');
  px(21, 13 - ant, 2, 1, '#263849');
  px(23, 11 - ant, 1, 2, '#5ce1e6');

  // Carapaça com contorno
  px(7, 14, 17, 10, '#16202e');
  px(9, 12, 13, 12, '#16202e');
  px(8, 15, 15, 8, '#23495d');
  px(10, 13, 11, 8, '#2f6b82');
  // Brilho metálico na carapaça
  px(11, 14, 5, 2, '#5ce1e6');
  px(12, 16, 3, 1, '#9bf6ff');

  // Esporo brilhante nas costas
  px(13, 10, 4, 3, '#52381c');
  px(14, 11, 2, 2, '#ffd166');
  px(14, 9 - (f % 4 === 0 ? 1 : 0), 1, 1, '#fff3a8');

  // Cabeça e olhinho
  px(21, 17, 4, 5, '#16202e');
  px(22, 18, 3, 3, '#233447');
  px(23, 18, 2, 2, '#ffbe0b');
  px(24, 18, 1, 1, '#ffffff');
}
