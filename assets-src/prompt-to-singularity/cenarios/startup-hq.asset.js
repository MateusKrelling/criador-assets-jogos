import { PALETTE, px, drawDither, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'startup-hq',
  name: 'Cenário: Sede da Startup (Era 3)',
  category: 'backgrounds',
  type: '2d',
  width: 320,
  height: 180,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['pixel-art', 'background', 'startup', 'loft', 'era-3', 'animated'],
  description: 'Loft de startup ao entardecer: janelões com skyline, letreiro neon, telão de métricas, estações de trabalho e sala de servidores envidraçada.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  // Janelões ao entardecer (fundo inteiro)
  px(ctx, 0, 0, 320, 30, PALETTE.sunsetTop);
  drawDither(ctx, 0, 28, 320, 14, PALETTE.sunsetMid, PALETTE.sunsetTop, 0.5);
  px(ctx, 0, 40, 320, 18, PALETTE.sunsetMid);
  drawDither(ctx, 0, 56, 320, 14, PALETTE.sunsetLow, PALETTE.sunsetMid, 0.5);
  px(ctx, 0, 68, 320, 30, PALETTE.sunsetLow);
  for (let b = 0; b < 32; b++) {
    const bh = 18 + ((b * 29) % 40);
    px(ctx, b * 10, 100 - bh, 9, bh, b % 3 ? '#3b2747' : '#2c1d38');
    for (let wy = 100 - bh + 3; wy < 98; wy += 5) if ((wy + b + f) % 4) px(ctx, b * 10 + 2, wy, 2, 2, PALETTE.goldBright);
  }
  // Estrutura das janelas (vigas)
  for (let x = 0; x <= 320; x += 40) px(ctx, x, 0, 3, 100, '#1c1424');
  px(ctx, 0, 0, 320, 4, '#1c1424');
  px(ctx, 0, 48, 320, 2, '#1c1424');

  // Piso de concreto polido
  drawDither(ctx, 0, 100, 320, 80, '#4a4652', '#3e3a46', 0.25);
  px(ctx, 0, 100, 320, 3, '#26222e');
  for (let x = 0; x < 320; x += 64) px(ctx, x, 103, 1, 77, '#3a3642');
  // Reflexo no chão
  drawDither(ctx, 0, 104, 320, 10, 'rgba(242,140,56,0.10)', 'rgba(0,0,0,0)', 0.5);

  // Sala de servidores envidraçada (esquerda)
  drawPixelBorder(ctx, 6, 40, 72, 84, '#101826', PALETTE.ink, PALETTE.steelLight);
  for (let r = 0; r < 3; r++) {
    drawPixelBorder(ctx, 12 + r * 22, 46, 18, 74, PALETTE.steelDark, PALETTE.ink);
    for (let s = 0; s < 12; s++) {
      px(ctx, 14 + r * 22, 49 + s * 6, 14, 4, PALETTE.void);
      px(ctx, 24 + r * 22, 50 + s * 6, 2, 2, (s + r + f) % 3 === 0 ? PALETTE.cyanBright : PALETTE.cyanDark);
      px(ctx, 21 + r * 22, 50 + s * 6, 2, 2, (s * 2 + f) % 5 === 0 ? PALETTE.redBright : PALETTE.mintDark);
    }
  }
  drawDither(ctx, 7, 41, 70, 82, 'rgba(76,243,255,0.06)', 'rgba(0,0,0,0)', 0.25);

  // Letreiro neon "PROMPT AI"
  drawPixelBorder(ctx, 112, 8, 96, 16, '#14101c', PALETTE.ink);
  const neon = f % 6 === 5 ? PALETTE.cyanDark : PALETTE.cyanBright;
  const glyphs = [0b111, 0b101, 0b111, 0b100, 0b100];
  for (let c = 0; c < 9; c++) {
    if (c === 6) continue;
    for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 3; gx++) {
      if ((glyphs[(gy + c) % 5] >> (2 - gx)) & 1) px(ctx, 120 + c * 9 + gx * 2, 11 + gy * 2, 2, 2, c > 6 ? PALETTE.goldBright : neon);
    }
  }

  // Telão central de métricas (ponto de clique principal)
  drawPixelBorder(ctx, 118, 30, 84, 48, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  px(ctx, 122, 34, 76, 40, '#0b1a33');
  for (let i = 0; i < 12; i++) {
    const h = 6 + ((i * 7 + f * 3) % 22);
    px(ctx, 126 + i * 6, 70 - h, 4, h, i % 3 ? PALETTE.mintBright : PALETTE.cyanBright);
  }
  px(ctx, 126, 38, 30, 2, PALETTE.goldBright);
  px(ctx, 126, 42, 18, 2, PALETTE.metalWhite);
  px(ctx, 158, 78, 4, 22, PALETTE.steelMid);

  // Ilhas de mesas com monitores
  for (const dx of [96, 196]) {
    drawPixelBorder(ctx, dx, 104, 74, 8, PALETTE.metalWhite, PALETTE.ink, '#ffffff', PALETTE.steelHi);
    for (let m = 0; m < 3; m++) {
      const mx = dx + 6 + m * 23;
      drawPixelBorder(ctx, mx, 88, 18, 14, PALETTE.ink, PALETTE.ink);
      px(ctx, mx + 2, 90, 14, 10, m === 1 ? '#1d2f52' : '#152442');
      px(ctx, mx + 4, 92, 6 + ((m + f) % 6), 2, [PALETTE.cyanBright, PALETTE.goldBright, PALETTE.mintBright][m]);
      px(ctx, mx + 8, 102, 2, 2, PALETTE.steelMid);
    }
    px(ctx, dx + 4, 112, 3, 18, PALETTE.ink);
    px(ctx, dx + 67, 112, 3, 18, PALETTE.ink);
  }
  // Sofá & pufes (lounge à direita)
  drawPixelBorder(ctx, 280, 112, 36, 18, PALETTE.redMid, PALETTE.ink, PALETTE.redBright, PALETTE.redDark);
  drawPixelBorder(ctx, 286, 104, 26, 10, PALETTE.redMid, PALETTE.ink, PALETTE.redBright);
  drawPixelBorder(ctx, 262, 124, 12, 10, PALETTE.goldMid, PALETTE.ink, PALETTE.goldBright);
  // Plantas
  for (const pxx of [84, 182]) {
    drawPixelBorder(ctx, pxx, 116, 10, 12, PALETTE.steelMid, PALETTE.ink);
    for (let l = 0; l < 5; l++) px(ctx, pxx - 3 + l * 3, 100 + (l % 2) * 5, 3, 16 - (l % 2) * 5, l % 2 ? PALETTE.mintMid : PALETTE.mintDark);
  }
  // Luzes pendentes industriais
  for (const lx of [100, 150, 220, 270]) {
    px(ctx, lx, 0, 1, 26, PALETTE.ink);
    drawPixelBorder(ctx, lx - 5, 26, 11, 6, '#22202a', PALETTE.ink);
    px(ctx, lx - 3, 31, 7, 2, PALETTE.goldGlow);
  }
}
