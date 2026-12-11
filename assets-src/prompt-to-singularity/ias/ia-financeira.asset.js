import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'ia-financeira',
  name: 'IA Financeira (Trading)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'trading', 'finance', 'quant', 'animated'],
  description: 'Terminal algorítmico de trading em pixel art com gráfico candlestick animado e acabamento em ouro e aço.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  px(ctx, 14, 56, 36, 3, 'rgba(8, 11, 18, 0.45)');

  // Moldura dourada e aço do módulo Quant
  drawPixelBorder(ctx, 10, 10, 44, 38, PALETTE.steelMid, PALETTE.ink, PALETTE.goldBright, PALETTE.steelDark);
  drawPixelBorder(ctx, 14, 14, 36, 26, PALETTE.void, PALETTE.ink);

  // Grade discreta de gráfico
  for (let gy = 20; gy < 38; gy += 6) {
    px(ctx, 16, gy, 32, 1, '#122238');
  }

  // Candlesticks animados
  const heights = [6, 10, 8, 14, 12, 18, 15, 20];
  for (let i = 0; i < 6; i++) {
    const h = heights[(i + f) % heights.length];
    const up = (i + f) % 3 !== 0;
    const cx = 17 + i * 5;
    const cy = 37 - h;
    px(ctx, cx + 1, cy - 2, 1, h + 3, up ? PALETTE.mintGlow : PALETTE.redBright);
    px(ctx, cx, cy, 3, Math.max(4, Math.floor(h * 0.65)), up ? PALETTE.mintBright : PALETTE.redMid);
  }

  // Ticker luminoso na base da moldura
  px(ctx, 15, 42, 34, 4, PALETTE.ink);
  for (let tx = 0; tx < 6; tx++) {
    px(ctx, 17 + ((tx * 6 + f * 2) % 30), 43, 3, 2, tx % 2 === 0 ? PALETTE.goldBright : PALETTE.mintBright);
  }

  // Pedestal
  drawPixelBorder(ctx, 22, 48, 20, 7, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
}
