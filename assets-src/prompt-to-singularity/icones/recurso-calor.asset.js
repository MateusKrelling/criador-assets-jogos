import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'recurso-calor',
  name: 'Ícone: Célula de Energia & Calor',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'icon', 'scifi', 'battery', 'heat', 'energy', 'animated'],
  description: 'Célula de energia / módulo térmico estilo sci-fi em pixel art com medidor de carga e temperatura pulsante.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 1);

  px(ctx, 20, 56, 24, 3, 'rgba(8, 11, 18, 0.45)');

  const x = 18;
  const y = 12 + bob;

  // Terminal superior da bateria
  drawPixelBorder(ctx, x + 8, y - 5, 12, 6, PALETTE.steelLight, PALETTE.ink, PALETTE.metalWhite);
  // Carcaça metálica
  drawPixelBorder(ctx, x, y, 28, 42, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi, PALETTE.steelDark);
  // Visor interno
  drawPixelBorder(ctx, x + 5, y + 6, 18, 30, PALETTE.void, PALETTE.ink);

  // Barras de energia/temperatura animadas
  const level = 2 + (f % 4);
  for (let i = 0; i < 5; i++) {
    const by = y + 30 - i * 5;
    if (i < level) {
      const col = i >= 4 ? PALETTE.redBright : i >= 2 ? PALETTE.goldBright : PALETTE.mintBright;
      px(ctx, x + 7, by, 14, 3, col);
      px(ctx, x + 7, by, 4, 1, '#ffffff');
    } else {
      px(ctx, x + 7, by, 14, 3, PALETTE.steelDark);
    }
  }

  // Faísca de calor no topo quando alto
  if (level >= 4) {
    px(ctx, x + 22, y - 6 - (f % 3), 2, 2, PALETTE.goldBright);
    px(ctx, x + 2, y - 4 - (f % 2), 2, 2, PALETTE.redBright);
  }
}
