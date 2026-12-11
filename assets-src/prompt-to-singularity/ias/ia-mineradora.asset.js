import { PALETTE, px, drawPixelBorder, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'ia-mineradora',
  name: 'IA Mineradora (Scraper)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'drone', 'scraper', 'data', 'animated'],
  description: 'Drone coletor de dados em pixel art com antena parabólica, lente scanner ciano e feixe de extração de pacotes.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 2);

  // Feixe de varredura coletando dados do solo
  for (let y = 38 + bob; y < 56; y += 2) {
    const spread = Math.floor((y - (36 + bob)) * 0.65);
    px(ctx, 32 - spread, y, spread * 2, 1, 'rgba(76, 243, 255, 0.35)');
  }
  // Pacotes de dados subindo no feixe
  const p1y = 54 - ((f * 3) % 16);
  const p2y = 54 - (((f + 4) * 3) % 16);
  px(ctx, 29, p1y, 3, 3, PALETTE.cyanGlow);
  px(ctx, 34, p2y, 2, 2, PALETTE.mintBright);

  // Braços/Rotores laterais
  px(ctx, 8, 22 + bob, 12, 3, PALETTE.steelDark);
  px(ctx, 44, 22 + bob, 12, 3, PALETTE.steelDark);
  const rotorW = f % 2 === 0 ? 12 : 6;
  px(ctx, 12 - Math.floor(rotorW / 2), 18 + bob, rotorW, 2, PALETTE.cyanBright);
  px(ctx, 52 - Math.floor(rotorW / 2), 18 + bob, rotorW, 2, PALETTE.cyanBright);

  // Antena parabólica superior
  px(ctx, 31, 8 + bob, 2, 8, PALETTE.steelHi);
  drawPixelBorder(ctx, 24, 6 + bob, 16, 6, PALETTE.steelLight, PALETTE.ink, PALETTE.metalWhite);
  px(ctx, 31, 4 + bob, 2, 2, f % 2 === 0 ? PALETTE.cyanGlow : PALETTE.cyanMid);

  // Chassi principal do Drone Scraper
  drawPixelBorder(ctx, 18, 16 + bob, 28, 22, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi, PALETTE.steelDark);
  // Lente óptica central
  drawPixelCircle(ctx, 32, 27 + bob, 7, PALETTE.void, PALETTE.ink);
  drawPixelCircle(ctx, 32, 27 + bob, 5, PALETTE.cyanDark);
  drawPixelCircle(ctx, 32 + (f % 3) - 1, 27 + bob, 3, PALETTE.cyanBright);
  px(ctx, 31, 25 + bob, 2, 2, PALETTE.cyanGlow);
}
