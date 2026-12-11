import { PALETTE, px, drawPixelCircle, drawPixelRing } from '../palette.js';

export const meta = {
  id: 'ia-criativa',
  name: 'IA Criativa (Arte & Mídia)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'creative', 'prism', 'art', 'hype', 'animated'],
  description: 'Prisma multimodal levitante em pixel art irradiando partículas criativas e anel holográfico de Hype.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const a = state.t * Math.PI * 2;
  const bob = Math.round(Math.sin(a) * 3);

  px(ctx, 20, 56, 24, 3, 'rgba(8, 11, 18, 0.45)');

  const cx = 32;
  const cy = 30 + bob;

  // Anel de energia criativa
  drawPixelRing(ctx, cx, cy + 4, 21, 8, PALETTE.redBright, 0.12);

  // Prisma / Diamante central facetado
  for (let dy = -16; dy <= 16; dy++) {
    const hw = Math.max(0, Math.round(14 * (1 - Math.abs(dy) / 17)));
    px(ctx, cx - hw - 1, cy + dy, hw * 2 + 2, 1, PALETTE.ink);
    if (hw > 0) {
      px(ctx, cx - hw, cy + dy, hw, 1, dy < 0 ? PALETTE.redBright : PALETTE.redMid);
      px(ctx, cx, cy + dy, hw, 1, dy < 0 ? PALETTE.goldBright : PALETTE.sunsetLow);
    }
  }
  // Lente central ciano
  drawPixelCircle(ctx, cx, cy, 5, PALETTE.cyanBright, PALETTE.ink);
  px(ctx, cx - 1, cy - 1, 2, 2, PALETTE.cyanGlow);

  // Partículas criativas orbitando
  const colors = [PALETTE.cyanBright, PALETTE.goldBright, PALETTE.mintBright, PALETTE.redBright];
  for (let i = 0; i < 4; i++) {
    const ang = a + (i * Math.PI) / 2;
    const ox = Math.round(cx + Math.cos(ang) * 20);
    const oy = Math.round(cy + Math.sin(ang) * 14);
    px(ctx, ox - 1, oy - 1, 3, 3, colors[(i + f) % colors.length]);
  }
}
