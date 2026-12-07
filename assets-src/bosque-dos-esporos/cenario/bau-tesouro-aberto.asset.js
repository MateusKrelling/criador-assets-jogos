export const meta = {
  id: 'bau-tesouro-aberto',
  name: 'Baú de Tesouro Aberto',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'prop', 'chest', 'treasure', 'bosque-dos-esporos'],
  description: 'Baú de madeira aberto com brilho dourado interno e partículas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;

  // Tampa aberta atrás
  px(6, 7, 20, 8, '#3b2314');
  px(7, 8, 18, 6, '#7a4829');
  px(7, 8, 18, 2, '#a86b3e');
  px(9, 8, 2, 6, '#d4900f');
  px(21, 8, 2, 6, '#d4900f');

  // Interior com moedas e brilho dourado
  px(7, 14, 18, 4, '#e6a817');
  px(8, 13, 16, 4, '#ffd43b');
  px(10, 12, 12, 3, '#fff3b0');
  px(14, 13, 4, 2, '#ffffff');

  // Base do baú
  px(5, 17, 22, 11, '#3b2314');
  px(6, 18, 20, 9, '#8c5832');
  px(6, 18, 20, 2, '#a86b3e');

  // Detalhes metálicos e fechadura dourada
  px(8, 18, 2, 9, '#d4900f');
  px(22, 18, 2, 9, '#d4900f');
  px(14, 17, 4, 4, '#f7c931');
  px(15, 18, 2, 2, '#5c3a21');

  // Partículas 1x1 douradas subindo do tesouro
  for (let i = 0; i < 6; i++) {
    const p = (t + i * 0.16) % 1;
    const x = 9 + i * 3 + Math.sin(p * Math.PI * 2 + i) * 1;
    const y = 14 - p * 11;
    px(x, y, 1, 1, i % 2 === 0 ? '#ffffff' : '#ffd43b');
  }
}
