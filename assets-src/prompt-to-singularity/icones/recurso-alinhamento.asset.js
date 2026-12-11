import { PALETTE, px, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'recurso-alinhamento',
  name: 'Ícone: Escudo de Alinhamento',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'icon', 'scifi', 'shield', 'alignment', 'safety', 'animated'],
  description: 'Escudo cibernético de alinhamento e estabilidade com núcleo azul-ciano e linha de varredura protetora.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 1.5);

  const cx = 32;
  const top = 10 + bob;

  // Silhueta do escudo em pixel art
  for (let row = 0; row < 42; row++) {
    const hw = row < 20 ? 18 : Math.max(0, Math.round(18 * (1 - (row - 20) / 22)));
    if (hw <= 0) continue;
    px(ctx, cx - hw - 1, top + row, hw * 2 + 2, 1, PALETTE.ink);
    px(ctx, cx - hw, top + row, hw * 2, 1, row < 4 ? PALETTE.steelHi : PALETTE.steelMid);
    if (hw > 3 && row > 2 && row < 38) {
      px(ctx, cx - hw + 3, top + row, (hw - 3) * 2, 1, PALETTE.steelDark);
    }
  }

  // Núcleo central de alinhamento
  drawPixelCircle(ctx, cx, top + 18, 8, PALETTE.cyanDark, PALETTE.ink);
  drawPixelCircle(ctx, cx, top + 18, 5, f % 2 === 0 ? PALETTE.cyanBright : PALETTE.cyanMid);
  px(ctx, cx - 1, top + 16, 3, 3, PALETTE.cyanGlow);

  // Linha de varredura holográfica
  const scanY = top + 6 + (f * 4) % 28;
  px(ctx, cx - 11, scanY, 22, 1, PALETTE.cyanGlow);
}
