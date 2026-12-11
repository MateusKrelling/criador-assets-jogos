import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'recurso-compute',
  name: 'Ícone: Processador Compute (FLOPS)',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'icon', 'scifi', 'cpu', 'compute', 'flops', 'animated'],
  description: 'Processador quântico/GPU em pixel art com pinos dourados, dissipador metálico e trilhas ciano energizadas.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  // Pinos nas 4 bordas
  for (let i = 0; i < 6; i++) {
    const p = 15 + i * 6;
    px(ctx, p, 7, 3, 6, PALETTE.goldBright);
    px(ctx, p, 51, 3, 6, PALETTE.goldBright);
    px(ctx, 7, p, 6, 3, PALETTE.goldBright);
    px(ctx, 51, p, 6, 3, PALETTE.goldBright);
  }

  // Substrato PCB azul-escuro
  drawPixelBorder(ctx, 12, 12, 40, 40, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight, PALETTE.void);
  // Dissipador metálico interno
  drawPixelBorder(ctx, 18, 18, 28, 28, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi, PALETTE.steelDark);

  // Núcleo central energizado
  drawPixelBorder(ctx, 24, 24, 16, 16, PALETTE.void, PALETTE.ink);
  const pulseCol = f % 2 === 0 ? PALETTE.cyanBright : PALETTE.cyanMid;
  px(ctx, 26, 26, 12, 12, pulseCol);
  px(ctx, 29, 29, 6, 6, PALETTE.cyanGlow);

  // Pulsos percorrendo as trilhas
  const step = f % 4;
  px(ctx, 14 + step * 3, 21, 3, 2, PALETTE.cyanBright);
  px(ctx, 47 - step * 3, 41, 3, 2, PALETTE.goldBright);
  px(ctx, 21, 47 - step * 3, 2, 3, PALETTE.mintBright);
  px(ctx, 41, 14 + step * 3, 2, 3, PALETTE.cyanBright);
}
