import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'ia-desenvolvedora',
  name: 'IA Desenvolvedora (Coder)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'coder', 'developer', 'terminal', 'animated'],
  description: 'Núcleo desenvolvedor com múltiplos monitores de código rolando em tempo real e barra de compilação dourada.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  px(ctx, 12, 56, 40, 3, 'rgba(8, 11, 18, 0.45)');

  // Monitor lateral esquerdo
  drawPixelBorder(ctx, 4, 18, 16, 22, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  px(ctx, 6, 20, 12, 18, PALETTE.void);
  for (let i = 0; i < 4; i++) {
    px(ctx, 8, 22 + i * 4, 4 + ((i + f) % 5), 2, i % 2 === 0 ? PALETTE.cyanBright : PALETTE.goldBright);
  }

  // Monitor lateral direito
  drawPixelBorder(ctx, 44, 18, 16, 22, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  px(ctx, 46, 20, 12, 18, PALETTE.void);
  for (let i = 0; i < 4; i++) {
    px(ctx, 48, 22 + i * 4, 3 + ((i * 2 + f) % 6), 2, i % 2 === 0 ? PALETTE.mintBright : PALETTE.cyanMid);
  }

  // Monitor Principal Central
  drawPixelBorder(ctx, 16, 10, 32, 34, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi, PALETTE.steelDark);
  drawPixelBorder(ctx, 19, 13, 26, 24, PALETTE.void, PALETTE.ink);

  // Linhas de código rolando
  const colors = [PALETTE.goldBright, PALETTE.mintBright, PALETTE.cyanBright, PALETTE.metalWhite];
  for (let r = 0; r < 6; r++) {
    const indent = (r % 3) * 3;
    const len = 6 + ((r * 5 + f * 3) % 13);
    px(ctx, 21 + indent, 15 + r * 3, Math.min(len, 22 - indent), 2, colors[(r + f) % colors.length]);
  }
  // Barra de build/compilação na base da tela
  px(ctx, 21, 33, 22, 2, PALETTE.steelDark);
  px(ctx, 21, 33, 3 + ((f * 3) % 20), 2, PALETTE.goldBright);

  // Base de workstation + teclado
  drawPixelBorder(ctx, 24, 44, 16, 6, PALETTE.steelDark, PALETTE.ink);
  drawPixelBorder(ctx, 14, 50, 36, 6, PALETTE.steelLight, PALETTE.ink, PALETTE.metalWhite);
  for (let kx = 17; kx < 47; kx += 4) {
    px(ctx, kx, 52, 2, 2, PALETTE.steelDark);
  }
}
