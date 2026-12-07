export const meta = {
  id: 'fazenda-bau-tesouro',
  name: 'Baú do Poço (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'chest', 'treasure', 'fazenda-de-fungos'],
  description: 'Baú do Poço de madeira e ouro com partículas cintilantes flutuando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const gleam = Math.sin(t * tau * 2) > 0.3 ? '#fff7bd' : '#f2c14e';

  // Sombra
  px(6, 26, 20, 3, 'rgba(10, 14, 12, 0.5)');

  // Corpo de madeira do baú
  px(7, 14, 18, 12, '#4a2b14');
  px(8, 15, 16, 10, '#7a4924');
  // Tampa arredondada
  px(7, 11, 18, 5, '#5c361a');
  px(8, 12, 16, 4, '#945b2f');
  px(9, 12, 14, 1, '#b57441');

  // Faixas douradas
  px(8, 11, 2, 15, '#c99324');
  px(22, 11, 2, 15, '#c99324');
  px(7, 16, 18, 2, '#d9a42e');

  // Fechadura de ouro
  px(14, 15, 4, 4, '#8f6210');
  px(15, 16, 2, 2, gleam);

  // Partículas cintilantes ao redor do baú
  const glints = [
    { bx: 6, by: 10, phase: 0.0, star: true },
    { bx: 25, by: 11, phase: 0.3, star: false },
    { bx: 16, by: 7, phase: 0.6, star: true },
    { bx: 26, by: 18, phase: 0.85, star: false }
  ];
  for (const g of glints) {
    const p = (t + g.phase) % 1;
    const x = g.bx + Math.sin(p * tau) * 1.1;
    const y = g.by - p * 3.5;
    const pulse = Math.sin(p * Math.PI);
    if (pulse > 0.25) {
      px(x, y, 1, 1, pulse > 0.7 ? '#ffffff' : '#ffe066');
      if (g.star && pulse > 0.7) {
        px(x - 1, y, 1, 1, 'rgba(255, 232, 130, 0.75)');
        px(x + 1, y, 1, 1, 'rgba(255, 232, 130, 0.75)');
        px(x, y - 1, 1, 1, 'rgba(255, 232, 130, 0.75)');
        px(x, y + 1, 1, 1, 'rgba(255, 232, 130, 0.75)');
      }
    }
  }
}
