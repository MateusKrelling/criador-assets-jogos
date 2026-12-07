export const meta = {
  id: 'fazenda-barraca-mercado',
  name: 'Barraca do Mercado (Bosque dos Esporos)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'market', 'shop', 'fazenda-de-fungos'],
  description: 'Barraca do Mercado Externo com toldo listrado âmbar/creme, balcão com frascos e lanterninha balançando.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const sway = Math.round(Math.sin(t * tau) * 1.1);
  const lanternGlow = Math.sin(t * tau * 2) > 0 ? '#ffe98a' : '#ffcb47';

  // Sombra
  px(6, 42, 36, 3, 'rgba(10, 16, 12, 0.45)');

  // Postes de madeira
  px(10, 17, 3, 25, '#4d2f1a');
  px(35, 17, 3, 25, '#4d2f1a');

  // Balcão de madeira
  px(8, 29, 32, 13, '#5c3820');
  px(9, 30, 30, 11, '#855331');
  px(8, 28, 32, 3, '#a86e43');
  px(9, 28, 30, 1, '#c78c5c');
  // Detalhes de tábuas
  px(16, 31, 1, 10, '#694024');
  px(24, 31, 1, 10, '#694024');
  px(32, 31, 1, 10, '#694024');

  // Frascos de poções e esporos sobre o balcão
  // Frasco vermelho
  px(13, 24, 3, 4, '#d9483b');
  px(14, 23, 1, 1, '#c9b393');
  px(14, 25, 1, 1, '#ff9c94');
  // Frasco verde
  px(19, 25, 3, 3, '#47b86e');
  px(20, 24, 1, 1, '#c9b393');
  px(20, 26, 1, 1, '#a6f7c1');
  // Frasco azul
  px(25, 24, 3, 4, '#38a3c7');
  px(26, 23, 1, 1, '#c9b393');
  px(26, 25, 1, 1, '#9ef0ff');

  // Toldo listrado âmbar / creme
  px(6, 11, 36, 8, '#6e3a12');
  for (let i = 0; i < 6; i++) {
    const x = 7 + i * 6;
    const isAmber = i % 2 === 0;
    px(x, 10, 6, 8, isAmber ? '#d9822b' : '#f5ebd6');
    px(x, 10, 6, 2, isAmber ? '#f0a248' : '#ffffff');
    // Borda ondulada do toldo
    px(x + 1, 18, 4, 2, isAmber ? '#b86418' : '#e0d3b8');
  }

  // Lanterninha pendurada no canto direito balançando suavemente
  px(36, 18, 1, 2, '#3d2514');
  px(35 + sway, 20, 3, 4, '#4d331d');
  px(36 + sway, 21, 1, 2, lanternGlow);
  // Brilhinho sutil ao redor da lanterna
  if (Math.sin(t * tau * 2) > -0.2) {
    px(34 + sway, 21, 1, 1, 'rgba(255, 230, 128, 0.55)');
    px(38 + sway, 22, 1, 1, 'rgba(255, 230, 128, 0.55)');
  }
}
