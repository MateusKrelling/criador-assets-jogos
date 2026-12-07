export const meta = {
  id: 'fazenda-inimigo-limo',
  name: 'Limo Fúngico',
  category: 'enemies',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'enemy', 'slime', 'fazenda-de-fungos'],
  description: 'Slime verde-musgo fofo com cogumelinho na cabeça e animação de squash-and-stretch.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const f = state.frameIndex;
  const t = (f / 16) * Math.PI * 2;
  const sq = Math.round(Math.sin(t) * 1);

  // Sombra
  px(7 - sq, 26, 18 + sq * 2, 2, 'rgba(10, 20, 12, 0.45)');

  // Corpo do slime (contorno + preenchimento)
  const sy = 15 + sq;
  const sh = 11 - sq;
  px(7 - sq, sy + 2, 18 + sq * 2, sh - 2, '#1f3b24');
  px(9 - sq, sy, 14 + sq * 2, sh, '#1f3b24');
  px(8 - sq, sy + 2, 16 + sq * 2, sh - 3, '#3f7d47');
  px(10 - sq, sy + 1, 12 + sq * 2, sh - 3, '#5da862');
  // Brilho gelatinoso
  px(10 - sq, sy + 2, 4, 2, '#9ee09e');
  px(11 - sq, sy + 4, 2, 1, '#c9f5c9');

  // Olhinhos fofos
  px(11, sy + 5, 2, 2, '#142416');
  px(19, sy + 5, 2, 2, '#142416');
  px(11, sy + 5, 1, 1, '#ffffff');
  px(19, sy + 5, 1, 1, '#ffffff');

  // Cogumelinho fofo na cabeça
  px(14, sy - 3, 4, 4, '#3a2b20');
  px(15, sy - 2, 2, 3, '#f2e6cf');
  px(11, sy - 6, 10, 4, '#4a1418');
  px(12, sy - 5, 8, 3, '#d94148');
  px(14, sy - 5, 2, 1, '#fff5db');
  px(18, sy - 4, 1, 1, '#fff5db');
}
