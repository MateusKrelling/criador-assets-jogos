import { PALETTE, px, drawPixelBorder, drawPixelCircle, drawPixelRing } from '../palette.js';

export const meta = {
  id: 'ia-arquiteta',
  name: 'IA Arquiteta (Endgame)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 10,
  tags: ['pixel-art', 'ai', 'architect', 'endgame', 'singularity', 'animated'],
  description: 'Meta-IA Arquiteta de endgame: monólito dourado-ciano levitando com anel sináptico e sub-nós orbitando em pixel art.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 2);
  const cx = 32;
  const cy = 30 + bob;

  // Aura orbital dupla
  drawPixelRing(ctx, cx, cy, 25, 11, PALETTE.goldMid, 0.08);
  drawPixelRing(ctx, cx, cy, 20, 18, PALETTE.cyanDark, 0.09);

  // Monólito arquitetural dourado-aço
  drawPixelBorder(ctx, cx - 10, cy - 18, 20, 36, PALETTE.steelDark, PALETTE.ink, PALETTE.goldBright, PALETTE.void);
  // Filigrana dourada
  px(ctx, cx - 7, cy - 15, 14, 2, PALETTE.goldBright);
  px(ctx, cx - 7, cy + 13, 14, 2, PALETTE.goldBright);
  px(ctx, cx - 7, cy - 15, 2, 30, PALETTE.goldMid);
  px(ctx, cx + 5, cy - 15, 2, 30, PALETTE.goldMid);

  // Olho / Núcleo da Singularidade
  drawPixelCircle(ctx, cx, cy - 2, 6, PALETTE.cyanDark, PALETTE.ink);
  drawPixelCircle(ctx, cx, cy - 2, 4, PALETTE.goldBright);
  px(ctx, cx - 1, cy - 3, 2, 2, PALETTE.goldGlow);

  // 3 Sub-IAs orbitando
  for (let i = 0; i < 3; i++) {
    const ang = a + (i * Math.PI * 2) / 3;
    const sx = Math.round(cx + Math.cos(ang) * 24);
    const sy = Math.round(cy + Math.sin(ang) * 11);
    drawPixelCircle(ctx, sx, sy, 3, i === 0 ? PALETTE.cyanBright : PALETTE.goldBright, PALETTE.ink);
  }
}
