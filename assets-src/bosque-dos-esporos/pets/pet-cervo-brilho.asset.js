export const meta = {
  id: 'pet-cervo-brilho',
  name: 'Cervo Brilho (Pet)',
  category: 'pets',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'pet', 'deer', 'glow', 'bosque-dos-esporos'],
  description: 'Filhote de cervo bege com pintinhas claras e chifrinhos brilhando suavemente.'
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
  const glow = Math.sin(phase * 2) > 0 ? '#fff7b2' : '#ffe066';

  // Sombra
  px(9, 27, 14, 2, '#2b2016');

  // Perninhas finas
  px(11, 22, 2, 6, '#593922');
  px(14, 23, 2, 5, '#422918');
  px(19, 22, 2, 6, '#593922');
  px(21, 23, 2, 5, '#422918');
  // Casquinhos
  px(11, 27, 2, 1, '#26170d');
  px(19, 27, 2, 1, '#26170d');

  // Corpo bege
  px(10, 16 + bob, 13, 7, '#4d311d');
  px(11, 17 + bob, 11, 5, '#c99763');
  px(12, 17 + bob, 8, 2, '#deb17e');
  // Pintinhas de filhote
  px(15, 18 + bob, 1, 1, '#fff2db');
  px(18, 19 + bob, 1, 1, '#fff2db');
  px(20, 18 + bob, 1, 1, '#fff2db');
  // Rabinho branco
  px(23, 17 + bob, 2, 2, '#fff2db');

  // Pescoço e cabeça
  px(8, 10 + bob, 8, 8, '#4d311d');
  px(9, 11 + bob, 6, 6, '#c99763');
  px(7, 13 + bob, 3, 3, '#deb17e'); // focinho
  px(7, 13 + bob, 1, 1, '#26170d'); // nariz

  // Orelhas
  px(13, 9 + bob, 3, 2, '#4d311d');
  px(14, 10 + bob, 1, 1, '#f2c2a2');

  // Olhinho doce
  px(10, 12 + bob, 2, 2, '#1f1510');
  px(10, 12 + bob, 1, 1, '#ffffff');

  // Chifrinhos brilhantes
  px(10, 6 + bob, 1, 4, glow);
  px(9, 7 + bob, 1, 1, glow);
  px(13, 6 + bob, 1, 4, glow);
  px(14, 7 + bob, 1, 1, glow);

  // Partículas 1x1 de brilho ao redor dos chifres
  px(8, 5 + bob - Math.round((t * 3) % 2), 1, 1, '#ffffff');
  px(15, 5 + bob - Math.round(((t + 0.5) * 3) % 2), 1, 1, '#fff7b2');
}
