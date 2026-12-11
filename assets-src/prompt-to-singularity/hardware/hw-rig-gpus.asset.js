import { PALETTE, px, drawPixelBorder, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'hw-rig-gpus',
  name: 'Hardware: Rig de GPUs',
  category: 'props',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 6,
  tags: ['pixel-art', 'hardware', 'gpu', 'mining', 'rig', 'animated'],
  description: 'Frame aberto com 4 placas aceleradoras GPU, ventoinhas girando em pixel art e LEDs de carga ciano e âmbar.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  px(ctx, 8, 56, 48, 3, 'rgba(8, 11, 18, 0.45)');

  // Estrutura metálica aberta do Rig
  drawPixelBorder(ctx, 8, 12, 48, 42, PALETTE.void, PALETTE.ink);
  px(ctx, 8, 12, 48, 3, PALETTE.steelHi);
  px(ctx, 8, 51, 48, 3, PALETTE.steelMid);
  px(ctx, 8, 12, 3, 42, PALETTE.steelLight);
  px(ctx, 53, 12, 3, 42, PALETTE.steelLight);
  px(ctx, 11, 37, 42, 2, PALETTE.steelMid);

  // 4 GPUs verticais lado a lado
  for (let i = 0; i < 4; i++) {
    const gx = 13 + i * 10;
    drawPixelBorder(ctx, gx, 16, 9, 21, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
    // Ventoinha girando
    drawPixelCircle(ctx, gx + 4, 24, 3, PALETTE.void);
    if ((f + i) % 2 === 0) {
      px(ctx, gx + 2, 24, 5, 1, PALETTE.steelHi);
      px(ctx, gx + 4, 22, 1, 5, PALETTE.steelHi);
    } else {
      px(ctx, gx + 3, 23, 3, 3, PALETTE.steelLight);
    }
    // LED de status RGB/ciano-âmbar no topo da placa
    const ledCol = (f + i) % 3 === 0 ? PALETTE.goldBright : PALETTE.cyanBright;
    px(ctx, gx + 2, 17, 5, 2, ledCol);
  }

  // Fonte de alimentação e cabos na base
  drawPixelBorder(ctx, 13, 40, 20, 10, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi);
  px(ctx, 16, 43, 14, 4, PALETTE.void);
  px(ctx, 36, 42, 14, 2, PALETTE.goldMid);
  px(ctx, 36, 46, 14, 2, PALETTE.cyanMid);
}
