import { PALETTE, px, drawPixelCircle, drawPixelRing } from '../palette.js';

export const meta = {
  id: 'nucleo-quantico',
  name: 'Ícone: Núcleo Quântico (Singularidade)',
  category: 'icons',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 10,
  tags: ['pixel-art', 'icon', 'scifi', 'quantum', 'prestige', 'singularity', 'animated'],
  description: 'Moeda permanente de prestígio da Singularidade: esfera quântica dourada e ciano com anéis orbitais animados em pixel art.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const cx = 32;
  const cy = 32;

  // Anel orbital externo
  drawPixelRing(ctx, cx, cy, 22, 10, PALETTE.cyanMid, 0.09);
  drawPixelRing(ctx, cx, cy, 10, 22, PALETTE.goldMid, 0.09);

  // Núcleo central
  drawPixelCircle(ctx, cx, cy, 11, PALETTE.goldDark, PALETTE.ink);
  drawPixelCircle(ctx, cx, cy, 8, PALETTE.goldBright);
  drawPixelCircle(ctx, cx - 2, cy - 2, 4, PALETTE.goldGlow);

  // Elétrons / Qubits orbitando
  const q1x = Math.round(cx + Math.cos(a) * 22);
  const q1y = Math.round(cy + Math.sin(a) * 10);
  const q2x = Math.round(cx + Math.cos(a + Math.PI) * 10);
  const q2y = Math.round(cy + Math.sin(a + Math.PI) * 22);
  drawPixelCircle(ctx, q1x, q1y, 3, PALETTE.cyanGlow, PALETTE.ink);
  drawPixelCircle(ctx, q2x, q2y, 3, PALETTE.goldGlow, PALETTE.ink);

  // Brilho cintilante
  if (state.frameIndex % 2 === 0) {
    px(ctx, cx, cy - 16, 1, 4, PALETTE.cyanGlow);
    px(ctx, cx, cy + 13, 1, 4, PALETTE.cyanGlow);
  }
}
