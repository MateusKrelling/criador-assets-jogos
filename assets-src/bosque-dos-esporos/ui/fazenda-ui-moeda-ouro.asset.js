export const meta = {
  id: 'fazenda-ui-moeda-ouro',
  name: 'Ícone Moeda de Ouro (UI)',
  category: 'ui',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'ui', 'coin', 'gold', 'fazenda-de-fungos'],
  description: 'Moeda de ouro retro girando suavemente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const scaleX = Math.abs(Math.cos(phase));
  const w = Math.max(4, Math.round(18 * scaleX));
  const x = Math.round(16 - w / 2);

  // Contorno externo escuro da moeda
  px(x, 7, w, 18, '#4a2b0d');
  if (w >= 6) {
    px(x + 1, 6, w - 2, 20, '#4a2b0d');
  }

  // Corpo dourado
  px(x + 1, 8, Math.max(2, w - 2), 16, '#e6a825');
  if (w >= 8) {
    px(x + 2, 7, w - 4, 18, '#f7c948');
    // Borda interna mais escura
    px(x + 3, 9, w - 6, 14, '#d18e19');
    px(x + 4, 10, Math.max(1, w - 8), 12, '#ffd966');
  }

  // Símbolo central (estrela/esporo brilhante quando de frente)
  if (w >= 12) {
    px(15, 12, 2, 8, '#fff4b8');
    px(14, 15, 4, 2, '#fff4b8');
  } else if (w <= 6) {
    // Brilho na borda quando de lado
    px(x + 1, 9, 1, 14, '#fff4b8');
  }

  // 2 brilhos 1x1 cintilantes
  if (Math.sin(phase * 2) > 0.2) {
    px(24, 8, 1, 1, '#fff7cc');
    px(7, 22, 1, 1, '#ffe066');
  }
}
