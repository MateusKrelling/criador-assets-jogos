export const meta = {
  id: 'fazenda-ponte-madeira',
  name: 'Ponte de Madeira (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 32,
  pixelArt: true,
  animated: false,
  tags: ['pixel-art', 'retro', 'cute', 'bridge', 'wood', 'fazenda-de-fungos'],
  description: 'Pontezinha de tábuas de madeira rústica com corrimão.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Corrimão traseiro (superior)
  px(3, 5, 42, 3, '#2b180e');
  px(4, 6, 40, 1, '#9c633b');
  // Postes traseiros
  const posts = [4, 22, 40];
  for (const x of posts) {
    px(x, 3, 4, 8, '#2b180e');
    px(x + 1, 4, 2, 6, '#7a4b2c');
    px(x + 1, 4, 2, 1, '#b5784c');
  }

  // Plataforma de tábuas (contorno)
  px(2, 10, 44, 15, '#2b180e');
  // Tábuas verticais lado a lado
  for (let i = 0; i < 7; i++) {
    const tx = 3 + i * 6;
    const isAlt = i % 2 === 0;
    px(tx, 11, 5, 13, isAlt ? '#825030' : '#734528');
    px(tx, 11, 5, 2, isAlt ? '#a66b42' : '#945d38');
    px(tx, 22, 5, 2, '#4f2e19');
    // Preguinhos
    px(tx + 2, 12, 1, 1, '#362115');
    px(tx + 2, 21, 1, 1, '#362115');
  }

  // Vigas inferiores sob a ponte
  px(4, 25, 40, 3, '#2b180e');
  px(5, 25, 38, 2, '#4a2b17');

  // Corrimão frontal (inferior)
  px(3, 21, 42, 3, '#2b180e');
  px(4, 22, 40, 1, '#a66b42');
  // Postes frontais
  for (const x of posts) {
    px(x, 19, 4, 10, '#2b180e');
    px(x + 1, 20, 2, 8, '#855130');
    px(x + 1, 20, 2, 1, '#c48758');
  }

  // Toque de musgo rústico no poste esquerdo
  px(5, 26, 2, 2, '#3b7a4f');
  px(6, 25, 1, 1, '#6abf69');
}
