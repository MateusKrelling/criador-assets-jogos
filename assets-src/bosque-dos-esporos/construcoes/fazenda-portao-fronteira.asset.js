export const meta = {
  id: 'fazenda-portao-fronteira',
  name: 'Portão da Fronteira (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'gate', 'arch', 'fazenda-de-fungos'],
  description: 'Arco/portão de madeira da fronteira da aldeia com musgo e plaquinha.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Pilares esquerdo e direito
  px(6, 12, 8, 33, '#2b180e');
  px(7, 13, 6, 31, '#6e4226');
  px(7, 13, 2, 31, '#945d38');
  px(11, 13, 2, 31, '#4f2e19');

  px(34, 12, 8, 33, '#2b180e');
  px(35, 13, 6, 31, '#6e4226');
  px(35, 13, 2, 31, '#945d38');
  px(39, 13, 2, 31, '#4f2e19');

  // Bases de pedra nos pilares
  px(5, 41, 10, 4, '#2b2826');
  px(6, 42, 8, 2, '#736c65');
  px(33, 41, 10, 4, '#2b2826');
  px(34, 42, 8, 2, '#736c65');

  // Viga superior arqueada / telhadinho rústico
  px(3, 8, 42, 7, '#2b180e');
  px(4, 9, 40, 5, '#7a4b2c');
  px(5, 9, 38, 2, '#a66b42');
  px(6, 6, 36, 3, '#2b180e');
  px(7, 7, 34, 2, '#8c5835');

  // Musgo fofo pendurado no topo e nos pilares
  px(7, 7, 7, 3, '#2f693e');
  px(8, 7, 5, 2, '#56a360');
  px(9, 10, 2, 3, '#56a360');
  px(32, 8, 8, 3, '#2f693e');
  px(33, 8, 6, 2, '#56a360');
  px(36, 11, 2, 3, '#7ac977');
  px(7, 36, 3, 4, '#3b7a4f');
  px(8, 36, 1, 2, '#6abf69');

  // Plaquinha pendurada no centro do arco
  px(19, 14, 1, 3, '#3d3835');
  px(28, 14, 1, 3, '#3d3835');
  px(16, 16, 16, 8, '#2b180e');
  px(17, 17, 14, 6, '#c79a63');
  px(17, 17, 14, 1, '#e3be8a');
  // "Escrita" pixelada na plaquinha
  px(19, 19, 4, 1, '#59341d');
  px(24, 19, 5, 1, '#59341d');
  px(20, 21, 8, 1, '#59341d');
}
