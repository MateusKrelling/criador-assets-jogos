import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'hw-rack-servidores',
  name: 'Hardware: Rack de Servidores',
  category: 'props',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'hardware', 'server', 'rack', 'datacenter', 'animated'],
  description: 'Rack industrial 42U de data center com lâminas de servidores, LEDs de tráfego pulsantes e dutos de refrigeração.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  px(ctx, 15, 57, 34, 3, 'rgba(8, 11, 18, 0.45)');

  // Gabinete principal 42U
  drawPixelBorder(ctx, 16, 6, 32, 50, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight, PALETTE.void);
  // Trilhos laterais
  px(ctx, 18, 8, 2, 46, PALETTE.steelMid);
  px(ctx, 44, 8, 2, 46, PALETTE.steelMid);

  // 7 lâminas de servidor
  for (let s = 0; s < 7; s++) {
    const sy = 9 + s * 6;
    drawPixelBorder(ctx, 20, sy, 24, 5, PALETTE.void, PALETTE.steelMid);
    // Grade de ventilação esquerda
    for (let vx = 22; vx < 33; vx += 2) {
      px(ctx, vx, sy + 2, 1, 2, PALETTE.steelDark);
    }
    // LEDs de atividade piscando
    const c1 = (f + s) % 3 === 0 ? PALETTE.cyanBright : PALETTE.cyanDark;
    const c2 = (f + s * 2) % 4 === 0 ? PALETTE.mintBright : PALETTE.steelDark;
    const c3 = (f + s) % 5 === 0 ? PALETTE.redBright : PALETTE.goldMid;
    px(ctx, 35, sy + 2, 2, 1, c1);
    px(ctx, 38, sy + 2, 2, 1, c2);
    px(ctx, 41, sy + 2, 1, 1, c3);
  }

  // Barra de status térmica na base
  px(ctx, 20, 52, 24, 2, PALETTE.cyanMid);
  px(ctx, 20 + ((f * 3) % 18), 52, 6, 2, PALETTE.cyanGlow);
}
