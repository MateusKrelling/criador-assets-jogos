import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'recurso-dinheiro',
  name: 'Ícone: Crédito Intergaláctico ($)',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'icon', 'scifi', 'currency', 'money', 'animated'],
  description: 'Placa de crédito cibernético estilo sci-fi em pixel art com chip dourado, borda chanfrada ciano-menta e brilho animado.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 2);

  // Sombra suave no chão
  px(ctx, 18, 56, 28, 3, 'rgba(8, 11, 18, 0.45)');

  const x = 15;
  const y = 8 + bob;
  const w = 34;
  const h = 44;

  // Corpo chanfrado estilo Intergalactic Credit (ref 2)
  px(ctx, x + 4, y, w - 8, h, PALETTE.ink);
  px(ctx, x, y + 4, w, h - 8, PALETTE.ink);
  px(ctx, x + 2, y + 2, w - 4, h - 4, PALETTE.ink);

  px(ctx, x + 5, y + 2, w - 10, h - 4, PALETTE.cyanMid);
  px(ctx, x + 2, y + 5, w - 4, h - 10, PALETTE.cyanMid);
  px(ctx, x + 4, y + 4, w - 8, h - 8, PALETTE.cyanDark);

  // Borda luminosa interna
  px(ctx, x + 6, y + 3, w - 12, 2, PALETTE.cyanBright);
  px(ctx, x + 3, y + 6, 2, h - 12, PALETTE.cyanBright);
  px(ctx, x + w - 5, y + 6, 2, h - 12, PALETTE.steelDark);
  px(ctx, x + 6, y + h - 5, w - 12, 2, PALETTE.steelDark);

  // Circuito superior + chip dourado
  drawPixelBorder(ctx, x + 8, y + 8, 18, 8, PALETTE.steelDark, PALETTE.ink);
  px(ctx, x + 10, y + 10, 5, 4, PALETTE.goldBright);
  px(ctx, x + 17, y + 10, 7, 2, PALETTE.mintBright);
  px(ctx, x + 17, y + 13, 5, 1, PALETTE.cyanBright);

  // Símbolo "$" em pixel art central
  const sx = x + 11;
  const sy = y + 20;
  px(ctx, sx + 5, sy - 1, 2, 18, PALETTE.mintGlow);
  px(ctx, sx + 2, sy + 1, 8, 3, PALETTE.mintBright);
  px(ctx, sx + 1, sy + 4, 3, 3, PALETTE.mintBright);
  px(ctx, sx + 2, sy + 7, 8, 3, PALETTE.mintBright);
  px(ctx, sx + 8, sy + 10, 3, 3, PALETTE.mintBright);
  px(ctx, sx + 2, sy + 13, 8, 3, PALETTE.mintBright);

  // Feixe de brilho diagonal animado
  const shine = (f * 6) % 52;
  for (let i = 0; i < 10; i++) {
    const px0 = x + 4 + shine - i;
    const py0 = y + 6 + i * 3;
    if (px0 > x + 4 && px0 < x + w - 5 && py0 < y + h - 5) {
      px(ctx, px0, py0, 2, 2, PALETTE.cyanGlow);
    }
  }
}
