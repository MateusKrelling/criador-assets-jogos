import { PALETTE, px, drawDither, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'escritorio-coworking',
  name: 'Cenário: Escritório Coworking (Era 2)',
  category: 'backgrounds',
  type: '2d',
  width: 320,
  height: 180,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['pixel-art', 'background', 'office', 'era-2', 'animated'],
  description: 'Pequeno escritório alugado: janelas com a cidade de dia, mesas com monitores, quadro branco, máquina de café e armário de servidores.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  // Parede e piso
  drawDither(ctx, 0, 0, 320, 120, '#3a4a5e', '#33424f', 0.25);
  px(ctx, 0, 116, 320, 4, PALETTE.steelDark);
  for (let y = 120; y < 180; y += 8) {
    drawDither(ctx, 0, y, 320, 8, ((y / 8) | 0) % 2 ? '#5a4a3c' : '#4d3f33', '#3d3229', 0.25);
    px(ctx, 0, y, 320, 1, '#2a221c');
  }
  // Tapete
  drawPixelBorder(ctx, 70, 146, 180, 26, '#2f5d6b', '#1d3a44', '#3d7585', '#244a55');

  // Janelas com cidade diurna
  for (const wx of [14, 92, 236]) {
    drawPixelBorder(ctx, wx, 12, 70, 52, PALETTE.skyMid, PALETTE.steelDark);
    px(ctx, wx + 1, 13, 68, 18, PALETTE.skyTop);
    drawDither(ctx, wx + 1, 28, 68, 8, PALETTE.skyMid, PALETTE.skyTop, 0.5);
    for (let b = 0; b < 7; b++) {
      const bh = 10 + ((b * 13 + wx) % 18);
      px(ctx, wx + 2 + b * 10, 63 - bh, 8, bh, b % 2 ? PALETTE.cityMid : PALETTE.cityFar);
      for (let wy = 63 - bh + 2; wy < 61; wy += 4) px(ctx, wx + 4 + b * 10, wy, 3, 1, PALETTE.skyLow);
    }
    const cx = wx + 4 + ((f * 2 + wx) % 50);
    px(ctx, cx, 18, 14, 3, PALETTE.cloud);
    px(ctx, wx + 34, 12, 2, 52, PALETTE.steelDark);
    px(ctx, wx, 64, 70, 3, PALETTE.steelMid);
  }

  // Quadro branco com diagramas de rede neural
  drawPixelBorder(ctx, 168, 16, 60, 40, PALETTE.metalWhite, PALETTE.steelDark, '#ffffff', PALETTE.steelHi);
  const nodes = [[178, 26], [178, 44], [196, 22], [196, 36], [196, 48], [214, 34]];
  ctx.fillStyle = PALETTE.cyanDark;
  for (const [ax, ay] of nodes.slice(0, 2)) for (const [bx, by] of nodes.slice(2, 5)) {
    for (let i = 0; i <= 8; i++) ctx.fillRect(Math.round(ax + (bx - ax) * i / 8), Math.round(ay + (by - ay) * i / 8), 1, 1);
  }
  for (const [nx, ny] of nodes) px(ctx, nx - 1, ny - 1, 3, 3, PALETTE.redMid);
  px(ctx, 174, 52, 20, 1, PALETTE.mintMid);

  // Armário de servidores (direita)
  drawPixelBorder(ctx, 284, 50, 32, 74, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  for (let r = 0; r < 8; r++) {
    px(ctx, 287, 54 + r * 8, 26, 6, PALETTE.void);
    px(ctx, 306, 56 + r * 8, 2, 2, (r + f) % 3 === 0 ? PALETTE.mintBright : PALETTE.cyanDark);
    px(ctx, 309, 56 + r * 8, 2, 2, (r + f) % 4 === 0 ? PALETTE.goldBright : PALETTE.steelDark);
  }

  // Máquina de café e planta (esquerda)
  drawPixelBorder(ctx, 8, 86, 30, 34, PALETTE.woodMid, PALETTE.ink, PALETTE.woodLight);
  drawPixelBorder(ctx, 12, 70, 20, 18, '#2a2f38', PALETTE.ink, '#454c58');
  px(ctx, 18, 80, 8, 6, PALETTE.metalWhite);
  if (f % 4 < 2) px(ctx, 21, 74 - (f % 2), 2, 3, 'rgba(235,240,245,0.6)');
  drawPixelBorder(ctx, 46, 104, 14, 16, PALETTE.woodLight, PALETTE.ink);
  for (let l = 0; l < 6; l++) px(ctx, 44 + l * 3, 88 + (l % 2) * 4, 4, 16 - (l % 2) * 4, l % 2 ? PALETTE.mintMid : PALETTE.mintDark);

  // Mesas de trabalho (3) com monitores
  const desks = [
    { x: 66, main: false },
    { x: 132, main: true },
    { x: 206, main: false },
  ];
  for (const d of desks) {
    drawPixelBorder(ctx, d.x, 98, 66, 8, PALETTE.woodLight, PALETTE.ink, PALETTE.woodHi, PALETTE.woodDark);
    px(ctx, d.x + 4, 106, 4, 22, PALETTE.ink);
    px(ctx, d.x + 58, 106, 4, 22, PALETTE.ink);
    const mw = d.main ? 44 : 28;
    const mx = d.x + Math.floor((66 - mw) / 2);
    const my = d.main ? 62 : 74;
    const mh = d.main ? 32 : 22;
    drawPixelBorder(ctx, mx, my, mw, mh, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
    px(ctx, mx + 3, my + 3, mw - 6, mh - 7, '#0e2140');
    for (let r = 0; r < (d.main ? 6 : 3); r++) {
      const len = 6 + ((r * 7 + f * 3 + d.x) % (mw - 14));
      px(ctx, mx + 5, my + 5 + r * 4, len, 2, [PALETTE.cyanBright, PALETTE.mintBright, PALETTE.goldBright][(r + f) % 3]);
    }
    px(ctx, mx + Math.floor(mw / 2) - 2, my + mh, 4, 98 - my - mh, PALETTE.steelMid);
    drawPixelBorder(ctx, d.x + 18, 95, 30, 4, PALETTE.steelLight, PALETTE.ink);
    // Cadeira
    drawPixelBorder(ctx, d.x + 24, 112, 18, 16, '#2b3a55', PALETTE.ink, '#3d5275');
    px(ctx, d.x + 32, 128, 2, 10, PALETTE.ink);
    px(ctx, d.x + 26, 137, 14, 2, PALETTE.ink);
  }
  // Luminárias pendentes
  for (const lx of [99, 165, 239]) {
    px(ctx, lx, 0, 1, 8, PALETTE.ink);
    drawPixelBorder(ctx, lx - 6, 8, 13, 5, PALETTE.goldMid, PALETTE.ink, PALETTE.goldBright);
  }
}
