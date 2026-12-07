export const meta = {
  id: 'fazenda-inimigo-morcego',
  name: 'Morcego Sombrio',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'enemy', 'bat', 'fazenda-de-fungos'],
  description: 'Morcego sombrio fofo batendo asas suavemente em 16 frames.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 2);
  const wingY = Math.round(Math.cos(t * 2) * 3);

  // Sombra pequena bem abaixo
  px(12, 27, 8, 2, 'rgba(10, 8, 18, 0.32)');

  const by = 13 + bob;

  // Asas esquerda e direita
  // Asa esquerda
  px(4, by + 1 + wingY, 7, 4, '#1b132b');
  px(5, by + 2 + wingY, 6, 3, '#3c2a5e');
  px(3, by + 2 + wingY, 3, 2, '#2a1d42');
  // Asa direita
  px(21, by + 1 + wingY, 7, 4, '#1b132b');
  px(21, by + 2 + wingY, 6, 3, '#3c2a5e');
  px(26, by + 2 + wingY, 3, 2, '#2a1d42');

  // Orelhinhas pontudas
  px(12, by - 3, 2, 3, '#1b132b');
  px(18, by - 3, 2, 3, '#1b132b');
  px(13, by - 2, 1, 2, '#6b4c9a');
  px(18, by - 2, 1, 2, '#6b4c9a');

  // Corpinho fofo
  px(11, by, 10, 9, '#1b132b');
  px(12, by + 1, 8, 7, '#352454');
  px(13, by + 2, 6, 5, '#4b3475');

  // Olhinhos brilhantes + presinhas
  px(13, by + 3, 2, 2, '#ffd166');
  px(17, by + 3, 2, 2, '#ffd166');
  px(13, by + 3, 1, 1, '#ffffff');
  px(17, by + 3, 1, 1, '#ffffff');
  px(14, by + 6, 1, 1, '#ffffff');
  px(17, by + 6, 1, 1, '#ffffff');
}
