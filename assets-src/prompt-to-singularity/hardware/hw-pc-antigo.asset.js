import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'hw-pc-antigo',
  name: 'Hardware: PC Antigo',
  category: 'props',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 6,
  tags: ['pixel-art', 'hardware', 'retro', 'pc', 'crt', 'animated'],
  description: 'Computador bege retrô estilo anos 90 com monitor CRT, drive de disquete, teclado e tela de terminal animada.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const vib = f % 2 === 0 ? 0 : 1;

  px(ctx, 10, 56, 44, 3, 'rgba(8, 11, 18, 0.45)');

  // Monitor CRT bege retrô
  drawPixelBorder(ctx, 14, 7, 36, 28, PALETTE.beigeLight, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  drawPixelBorder(ctx, 18, 11, 28, 19, '#0f203d', PALETTE.inkWarm);
  // Texto verde/ciano no CRT
  px(ctx, 20, 14, 14, 2, PALETTE.mintBright);
  px(ctx, 20, 18, 10 + (f % 6) * 2, 2, PALETTE.cyanBright);
  px(ctx, 20, 22, 8, 2, PALETTE.goldBright);
  if (f % 2 === 0) {
    px(ctx, 20, 26, 4, 2, PALETTE.mintGlow);
  }
  px(ctx, 43, 31, 2, 2, PALETTE.mintBright);

  // Gabinete desktop horizontal embaixo do monitor
  drawPixelBorder(ctx, 10, 36, 44, 14, PALETTE.beigeMid, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  // Drive de disquete e botão turbo
  px(ctx, 14, 40, 14, 3, PALETTE.inkWarm);
  px(ctx, 16, 41, 10, 1, PALETTE.steelLight);
  px(ctx, 32, 40, 8, 6, PALETTE.beigeDark);
  px(ctx, 44, 40, 4, 4, f % 3 === 0 ? PALETTE.goldBright : PALETTE.mintBright);
  // Ventoinha lateral vibrando
  px(ctx, 49, 41 + vib, 2, 5, PALETTE.inkWarm);

  // Teclado retrô na base
  drawPixelBorder(ctx, 12, 51, 40, 6, PALETTE.beigeLight, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  for (let kx = 15; kx < 49; kx += 4) {
    px(ctx, kx, 53, 2, 2, PALETTE.beigeDark);
  }
}
