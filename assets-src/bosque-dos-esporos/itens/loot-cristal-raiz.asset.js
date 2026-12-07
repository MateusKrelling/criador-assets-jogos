export const meta = {
  id: 'loot-cristal-raiz',
  name: 'Cristal de Raiz',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'loot', 'crystal', 'bosque-dos-esporos'],
  description: 'Gema âmbar e esmeralda envolta por raízes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 1);

  // Gema central (contorno + facetas esmeralda e âmbar)
  px(14, 6 + bob, 4, 2, '#1b4332');
  px(11, 8 + bob, 10, 4, '#1b4332');
  px(10, 12 + bob, 12, 8, '#1b4332');
  px(12, 20 + bob, 8, 4, '#1b4332');
  px(14, 24 + bob, 4, 2, '#1b4332');

  px(12, 9 + bob, 8, 4, '#2d9e53');
  px(11, 13 + bob, 10, 7, '#40c057');
  px(13, 20 + bob, 6, 3, '#2d9e53');

  // Miolo âmbar brilhante
  px(13, 12 + bob, 6, 6, '#f59f00');
  px(14, 13 + bob, 4, 4, '#ffd43b');
  px(14, 13 + bob, 2, 2, '#fff9db');

  // Raízes envolvendo a base e laterais
  px(9, 17 + bob, 3, 6, '#5c3a21');
  px(20, 16 + bob, 3, 7, '#5c3a21');
  px(10, 22 + bob, 12, 3, '#4a2c16');
  px(11, 18 + bob, 10, 2, '#7a4e2d');

  // Partículas 1x1 brilhando
  if (Math.sin(a) > 0) px(10, 9 + bob, 1, 1, '#fff9db');
  if (Math.cos(a) > 0) px(22, 11 + bob, 1, 1, '#a8ff9e');
  px(16 + Math.sin(a) * 8, 6, 1, 1, '#ffd43b');
}
