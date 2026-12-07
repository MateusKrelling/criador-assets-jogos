export const meta = {
  id: 'fazenda-inimigo-aranha',
  name: 'Sombra Rastejante (Aranha)',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'enemy', 'spider', 'fazenda-de-fungos'],
  description: 'Aranha fofa sombria com olhinhos brilhantes e patinhas animadas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t * 2) * 1);
  const legA = f % 4 < 2 ? -1 : 1;
  const legB = -legA;

  // Sombra
  px(8, 25, 16, 2, 'rgba(10, 8, 16, 0.45)');

  // 8 Patinhas animadas
  // Esquerda
  px(6, 16 + legA, 4, 2, '#1d1529');
  px(4, 18 + legA, 2, 4, '#1d1529');
  px(7, 19 + legB, 4, 2, '#2d2040');
  px(5, 21 + legB, 2, 4, '#2d2040');
  px(8, 14 + legB, 3, 2, '#1d1529');
  px(6, 12 + legB, 2, 3, '#1d1529');

  // Direita
  px(22, 16 + legB, 4, 2, '#1d1529');
  px(26, 18 + legB, 2, 4, '#1d1529');
  px(21, 19 + legA, 4, 2, '#2d2040');
  px(25, 21 + legA, 2, 4, '#2d2040');
  px(21, 14 + legA, 3, 2, '#1d1529');
  px(24, 12 + legA, 2, 3, '#1d1529');

  // Corpo sombrio com contorno
  px(10, 12 + bob, 12, 10, '#140e1f');
  px(11, 11 + bob, 10, 12, '#140e1f');
  px(11, 12 + bob, 10, 10, '#2c1e42');
  px(12, 13 + bob, 8, 7, '#3f2b5e');
  // Brilho fofo no topo
  px(13, 13 + bob, 3, 2, '#5c4285');

  // Olhinhos brilhantes
  const glow = f % 8 < 4 ? '#ff4d6d' : '#ff8fa3';
  px(12, 17 + bob, 2, 2, glow);
  px(18, 17 + bob, 2, 2, glow);
  px(15, 16 + bob, 2, 1, '#ffd166');
  px(12, 17 + bob, 1, 1, '#ffffff');
  px(18, 17 + bob, 1, 1, '#ffffff');

  // Presinhas
  px(14, 21 + bob, 1, 2, '#e0d6eb');
  px(17, 21 + bob, 1, 2, '#e0d6eb');
}
