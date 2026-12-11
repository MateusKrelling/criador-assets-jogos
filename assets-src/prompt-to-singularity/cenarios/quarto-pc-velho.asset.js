import { PALETTE, px, drawDither, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'quarto-pc-velho',
  name: 'Cenário: Quarto & PC Velho (Era 1)',
  category: 'backgrounds',
  type: '2d',
  width: 320,
  height: 180,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['pixel-art', 'background', 'retro', 'bedroom', 'era-1', 'animated'],
  description: 'Quarto retrô ao pôr do sol com PC antigo, monitor CRT animado, abajur quente, pôsteres e hardware na escrivaninha.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const flicker = f % 2 === 0 ? 1 : 0;

  // Paredes (canto esquerdo mais escuro, parede frontal quente)
  drawDither(ctx, 0, 0, 125, 130, PALETTE.wallDark, PALETTE.inkWarm, 0.25);
  drawDither(ctx, 125, 0, 195, 130, PALETTE.wallMid, PALETTE.wallDark, 0.25);
  px(ctx, 124, 0, 2, 130, PALETTE.inkWarm);

  // Rodapé e assoalho de madeira em perspectiva
  px(ctx, 0, 126, 320, 4, PALETTE.woodDark);
  for (let y = 130; y < 180; y += 6) {
    const shade = ((y - 130) / 6) % 2 === 0 ? PALETTE.woodMid : PALETTE.woodDark;
    drawDither(ctx, 0, y, 320, 6, shade, PALETTE.woodDark, 0.25);
    px(ctx, 0, y, 320, 1, PALETTE.inkWarm);
  }

  // Janela do Pôr do Sol (centro-direita)
  const wx = 176;
  const wy = 14;
  const ww = 74;
  const wh = 62;
  drawPixelBorder(ctx, wx - 2, wy - 2, ww + 4, wh + 4, PALETTE.woodDark, PALETTE.inkWarm);
  // Céu dithered
  px(ctx, wx, wy, ww, 14, PALETTE.sunsetTop);
  drawDither(ctx, wx, wy + 12, ww, 14, PALETTE.sunsetMid, PALETTE.sunsetTop, 0.5);
  px(ctx, wx, wy + 24, ww, 14, PALETTE.sunsetMid);
  drawDither(ctx, wx, wy + 34, ww, 14, PALETTE.sunsetLow, PALETTE.sunsetMid, 0.5);
  px(ctx, wx, wy + 46, ww, 16, PALETTE.sunsetSun);
  // Nuvens em movimento lento
  const cloudShift = f % 8;
  px(ctx, wx + 8 + cloudShift, wy + 20, 22, 3, PALETTE.sunsetLow);
  px(ctx, wx + 40 - Math.floor(cloudShift / 2), wy + 34, 24, 3, PALETTE.sunsetSun);
  // Grades da janela
  px(ctx, wx + Math.floor(ww / 2) - 1, wy, 3, wh, PALETTE.woodDark);
  px(ctx, wx, wy + Math.floor(wh / 2), ww, 3, PALETTE.woodDark);

  // Cortinas retrô nas laterais da janela
  px(ctx, wx - 16, wy - 5, ww + 32, 3, PALETTE.woodDark);
  for (let cx of [wx - 15, wx + ww - 2]) {
    drawPixelBorder(ctx, cx, wy - 2, 18, wh + 14, PALETTE.beigeMid, PALETTE.inkWarm, PALETTE.beigeLight, PALETTE.beigeDark);
    for (let fold = 4; fold < 15; fold += 4) {
      px(ctx, cx + fold, wy, 1, wh + 10, PALETTE.beigeDark);
    }
  }

  // Pôsteres na parede esquerda (estilo retrô)
  const posters = [
    { x: 10, y: 16, w: 30, h: 46, bg: '#213463', art: PALETTE.redMid, accent: PALETTE.goldBright },
    { x: 46, y: 14, w: 30, h: 46, bg: PALETTE.goldBright, art: PALETTE.redDark, accent: PALETTE.mintMid },
    { x: 82, y: 12, w: 28, h: 44, bg: '#1e3a5f', art: PALETTE.sunsetLow, accent: PALETTE.cyanBright },
    { x: 274, y: 16, w: 34, h: 48, bg: PALETTE.beigeLight, art: PALETTE.redMid, accent: PALETTE.woodDark },
  ];
  for (const p of posters) {
    drawPixelBorder(ctx, p.x, p.y, p.w, p.h, p.bg, PALETTE.inkWarm);
    px(ctx, p.x + 3, p.y + 3, p.w - 6, 5, p.art);
    px(ctx, p.x + 5, p.y + 12, p.w - 10, p.h - 22, p.accent);
    px(ctx, p.x + 8, p.y + 16, p.w - 16, 10, p.art);
    px(ctx, p.x + 4, p.y + p.h - 7, p.w - 8, 3, PALETTE.inkWarm);
  }

  // Cama retrô (canto inferior esquerdo)
  drawPixelBorder(ctx, 14, 74, 58, 36, PALETTE.woodMid, PALETTE.inkWarm, PALETTE.woodHi, PALETTE.woodDark);
  drawPixelBorder(ctx, 18, 96, 86, 44, PALETTE.beigeLight, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  // Travesseiro
  drawPixelBorder(ctx, 26, 90, 34, 16, PALETTE.beigeHi, PALETTE.inkWarm, '#ffffff', PALETTE.beigeMid);
  // Detalhe tipo console/cobertor retrô
  px(ctx, 42, 108, 46, 10, PALETTE.steelDark);
  px(ctx, 46, 111, 24, 4, PALETTE.redMid);
  px(ctx, 18, 126, 86, 14, PALETTE.steelDark);

  // Escrivaninha de madeira longa
  drawPixelBorder(ctx, 102, 82, 174, 14, PALETTE.woodLight, PALETTE.inkWarm, PALETTE.woodHi, PALETTE.woodDark);
  // Gaveteiro esquerdo e direito
  drawPixelBorder(ctx, 108, 96, 36, 52, PALETTE.woodMid, PALETTE.inkWarm, PALETTE.woodLight, PALETTE.woodDark);
  drawPixelBorder(ctx, 224, 96, 44, 62, PALETTE.woodMid, PALETTE.inkWarm, PALETTE.woodLight, PALETTE.woodDark);
  for (let gy = 104; gy <= 136; gy += 16) {
    drawPixelBorder(ctx, 229, gy, 34, 12, PALETTE.woodDark, PALETTE.inkWarm);
    px(ctx, 242, gy + 5, 8, 2, PALETTE.goldBright);
  }

  // Abajur quente à esquerda da mesa (com brilho suave dithered)
  drawDither(ctx, 94, 52, 34, 34, 'rgba(247, 197, 72, 0.14)', 'rgba(247, 197, 72, 0.04)', 0.5);
  px(ctx, 108, 72, 4, 12, PALETTE.woodDark);
  px(ctx, 104, 82, 12, 3, PALETTE.woodDark);
  drawPixelBorder(ctx, 101, 56, 18, 16, PALETTE.goldBright, PALETTE.inkWarm, PALETTE.goldGlow, PALETTE.goldMid);

  // Monitor CRT Principal (rodando prompt/código!)
  drawPixelBorder(ctx, 128, 54, 38, 30, PALETTE.beigeMid, PALETTE.inkWarm, PALETTE.beigeLight, PALETTE.beigeDark);
  drawPixelBorder(ctx, 132, 58, 30, 21, '#10244a', PALETTE.inkWarm);
  // Linhas de código animadas no CRT
  const codeColors = [PALETTE.cyanBright, PALETTE.mintBright, PALETTE.goldBright, PALETTE.cyanMid];
  for (let row = 0; row < 5; row++) {
    const len = 8 + ((row * 7 + f * 3) % 16);
    px(ctx, 135, 61 + row * 3, len, 2, codeColors[(row + f) % codeColors.length]);
  }
  // Cursor piscando
  if (flicker) {
    px(ctx, 135 + ((f * 5) % 14), 74, 3, 2, PALETTE.mintGlow);
  }
  // LED de energia do monitor
  px(ctx, 159, 80, 2, 2, PALETTE.mintBright);
  // Teclado retrô na frente
  drawPixelBorder(ctx, 132, 85, 32, 7, PALETTE.beigeLight, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  for (let kx = 135; kx < 161; kx += 3) {
    px(ctx, kx, 87, 2, 1, PALETTE.beigeDark);
    px(ctx, kx, 89, 2, 1, PALETTE.beigeDark);
  }

  // Computador Retrô / Terminal Secundário ao centro-direita
  drawPixelBorder(ctx, 178, 66, 38, 22, PALETTE.beigeLight, PALETTE.inkWarm, PALETTE.beigeHi, PALETTE.beigeDark);
  px(ctx, 182, 70, 22, 6, PALETTE.steelDark);
  px(ctx, 184, 72, 14, 2, f % 4 < 2 ? PALETTE.mintBright : PALETTE.cyanBright);
  px(ctx, 207, 71, 6, 3, PALETTE.redMid);

  // Servidor improvisado / Módulo de fita à direita
  drawPixelBorder(ctx, 222, 64, 34, 24, PALETTE.steelMid, PALETTE.inkWarm, PALETTE.steelLight, PALETTE.steelDark);
  for (let lx = 0; lx < 6; lx++) {
    const on = (f + lx) % 3 === 0;
    px(ctx, 226 + lx * 4, 70, 2, 2, on ? PALETTE.mintBright : PALETTE.steelDark);
    px(ctx, 226 + lx * 4, 75, 2, 2, (f + lx) % 4 === 0 ? PALETTE.goldBright : PALETTE.redDark);
  }

  // Criado-mudo à direita com TV/Monitor de logs + rack embaixo
  drawPixelBorder(ctx, 272, 92, 46, 68, PALETTE.woodMid, PALETTE.inkWarm, PALETTE.woodLight, PALETTE.woodDark);
  drawPixelBorder(ctx, 280, 70, 30, 24, PALETTE.steelDark, PALETTE.inkWarm, PALETTE.steelMid);
  px(ctx, 284, 74, 22, 15, '#1b3154');
  px(ctx, 286, 77, 14, 2, PALETTE.cyanGlow);
  px(ctx, 286, 81, 10 + (f % 6), 2, PALETTE.cyanBright);
  px(ctx, 286, 85, 8, 2, PALETTE.mintBright);
  // Rack embutido no móvel
  drawPixelBorder(ctx, 277, 114, 36, 38, PALETTE.void, PALETTE.inkWarm);
  for (let ry = 118; ry < 148; ry += 6) {
    px(ctx, 280, ry, 28, 4, PALETTE.steelDark);
    px(ctx, 302, ry + 1, 2, 2, (ry + f) % 2 === 0 ? PALETTE.mintBright : PALETTE.redBright);
    px(ctx, 298, ry + 1, 2, 2, PALETTE.goldBright);
  }

  // Cadeira giratória laranja retrô
  drawPixelBorder(ctx, 152, 102, 28, 26, PALETTE.sunsetLow, PALETTE.inkWarm, PALETTE.goldBright, PALETTE.woodMid);
  drawPixelBorder(ctx, 154, 128, 30, 8, PALETTE.woodLight, PALETTE.inkWarm);
  px(ctx, 166, 136, 4, 18, PALETTE.inkWarm);
  px(ctx, 154, 152, 28, 3, PALETTE.inkWarm);
}
