import { PALETTE, px, drawIsoCard, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'recurso-dados',
  name: 'Ícone: Data Chip (TB)',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'icon', 'scifi', 'data', 'chip', 'isometric', 'animated'],
  description: 'Data Chip isométrico em pixel art com pinos dourados, carcaça azul-aço e núcleo de memória verde-ciano pulsante.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 2);
  const pulse = f % 4 < 2;

  px(ctx, 16, 54, 32, 4, 'rgba(8, 11, 18, 0.45)');

  const cx = 32;
  const cy = 28 + bob;

  // Pinos dourados laterais (inspirados no Data Chip da ref 2)
  for (let i = -2; i <= 2; i++) {
    const ox = i * 5;
    const oy = Math.abs(i) * 2;
    // Pinos superiores direitos
    px(ctx, cx + 10 + ox, cy - 13 + oy, 4, 4, PALETTE.ink);
    px(ctx, cx + 11 + ox, cy - 12 + oy, 2, 2, PALETTE.goldBright);
    // Pinos inferiores esquerdos
    px(ctx, cx - 14 + ox, cy + 9 - oy, 4, 4, PALETTE.ink);
    px(ctx, cx - 13 + ox, cy + 10 - oy, 2, 2, PALETTE.goldBright);
  }

  // Corpo isométrico do chip
  drawIsoCard(ctx, cx, cy, 20, 12, 7, PALETTE.steelMid, PALETTE.steelDark, PALETTE.steelLight, PALETTE.ink);
  // Borda superior clara
  drawIsoCard(ctx, cx, cy - 1, 15, 9, 2, PALETTE.steelLight, PALETTE.steelDark, PALETTE.steelMid, PALETTE.steelDark);

  // Núcleo de dados luminoso no centro
  drawPixelCircle(ctx, cx, cy - 1, 7, PALETTE.mintDark, PALETTE.ink);
  drawPixelCircle(ctx, cx, cy - 1, 5, pulse ? PALETTE.mintBright : PALETTE.cyanBright);
  drawPixelCircle(ctx, cx - 1, cy - 2, 2, PALETTE.mintGlow);

  // Pacotes de dados subindo
  const py1 = cy - 14 - (f % 4) * 3;
  px(ctx, cx - 3, py1, 2, 2, PALETTE.cyanBright);
  px(ctx, cx + 4, py1 + 4, 2, 2, PALETTE.mintBright);
}
