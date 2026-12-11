import { PALETTE, px, drawPixelBorder, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'ia-guardia',
  name: 'IA Guardiã (Alinhamento)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'guardian', 'sentinel', 'alignment', 'animated'],
  description: 'Unidade sentinela de alinhamento blindada em pixel art com visor scanner celeste e placas de escudo laterais.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 2);

  px(ctx, 18, 56, 28, 3, 'rgba(8, 11, 18, 0.45)');

  // Placas de escudo flutuantes laterais
  drawPixelBorder(ctx, 7, 20 + bob, 9, 22, PALETTE.steelLight, PALETTE.ink, PALETTE.metalWhite, PALETTE.steelDark);
  px(ctx, 10, 24 + bob, 3, 14, PALETTE.cyanBright);
  drawPixelBorder(ctx, 48, 20 + bob, 9, 22, PALETTE.steelLight, PALETTE.ink, PALETTE.metalWhite, PALETTE.steelDark);
  px(ctx, 51, 24 + bob, 3, 14, PALETTE.cyanBright);

  // Elmo / Corpo blindado central
  drawPixelBorder(ctx, 18, 10 + bob, 28, 34, PALETTE.metalWhite, PALETTE.ink, '#ffffff', PALETTE.steelLight);
  drawPixelBorder(ctx, 21, 13 + bob, 22, 28, PALETTE.steelMid, PALETTE.ink);

  // Visor scanner horizontal
  px(ctx, 22, 19 + bob, 20, 6, PALETTE.void);
  const scanX = 23 + Math.round((Math.sin(state.t * Math.PI * 2) * 0.5 + 0.5) * 12);
  px(ctx, scanX, 20 + bob, 6, 4, PALETTE.cyanBright);
  px(ctx, scanX + 1, 21 + bob, 4, 2, PALETTE.cyanGlow);

  // Núcleo ético no peito
  drawPixelCircle(ctx, 32, 33 + bob, 5, PALETTE.cyanDark, PALETTE.ink);
  drawPixelCircle(ctx, 32, 33 + bob, 3, f % 2 === 0 ? PALETTE.cyanGlow : PALETTE.cyanBright);

  // Propulsor estável
  px(ctx, 26, 45 + bob, 12, 4, PALETTE.steelDark);
  px(ctx, 28, 49 + bob, 8, 3, PALETTE.cyanBright);
}
