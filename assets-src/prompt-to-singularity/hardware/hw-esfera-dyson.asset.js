import { PALETTE, px, drawPixelCircle, drawPixelRing } from '../palette.js';

export const meta = {
  id: 'hw-esfera-dyson',
  name: 'Hardware: Esfera de Dyson Computacional',
  category: 'props',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 10,
  tags: ['pixel-art', 'hardware', 'dyson', 'megastructure', 'endgame', 'animated'],
  description: 'Megaestrutura estelar em pixel art: estrela dourada envolta por anéis coletores de computação e feixes de energia ciano.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = state.t * Math.PI * 2;
  const f = state.frameIndex;
  const cx = 32;
  const cy = 32;

  // Estrelas de fundo
  for (let i = 0; i < 12; i++) {
    px(ctx, 4 + ((i * 19) % 56), 4 + ((i * 23) % 56), 1, 1, (i + f) % 3 === 0 ? PALETTE.cyanGlow : PALETTE.steelLight);
  }

  // Anéis traseiros da Esfera de Dyson
  drawPixelRing(ctx, cx, cy, 24, 11, PALETTE.steelMid, 0.08);
  drawPixelRing(ctx, cx, cy, 12, 24, PALETTE.steelMid, 0.08);

  // Estrela central pulsando
  drawPixelCircle(ctx, cx, cy, 13, PALETTE.sunsetLow, PALETTE.goldDark);
  drawPixelCircle(ctx, cx, cy, 10, PALETTE.goldBright);
  drawPixelCircle(ctx, cx - 2, cy - 2, 6, PALETTE.goldGlow);

  // Grade metálica envolvente sobre a estrela
  for (let i = -8; i <= 8; i += 4) {
    px(ctx, cx - 10, cy + i, 20, 1, PALETTE.steelDark);
    px(ctx, cx + i, cy - 10, 1, 20, PALETTE.steelDark);
  }
  // Pontos de energia ciano nos cruzamentos
  px(ctx, cx - 4, cy - 4, 2, 2, PALETTE.cyanGlow);
  px(ctx, cx + 4, cy + 4, 2, 2, PALETTE.cyanGlow);

  // Satélites coletores orbitando os anéis
  for (let i = 0; i < 4; i++) {
    const ang = a + (i * Math.PI) / 2;
    const sx = Math.round(cx + Math.cos(ang) * 24);
    const sy = Math.round(cy + Math.sin(ang) * 11);
    px(ctx, sx - 2, sy - 2, 5, 5, PALETTE.ink);
    px(ctx, sx - 1, sy - 1, 3, 3, i % 2 === 0 ? PALETTE.steelHi : PALETTE.cyanBright);
  }
}
