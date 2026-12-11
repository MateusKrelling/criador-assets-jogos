import { PALETTE, px, drawDither, drawPixelBorder, drawPixelCircle } from '../palette.js';

export const meta = {
  id: 'ponte-orbital-singularidade',
  name: 'Cenário: Ponte Orbital da Singularidade (Endgame)',
  category: 'backgrounds',
  type: '2d',
  width: 320,
  height: 180,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'background', 'scifi', 'space', 'command-center', 'endgame', 'animated'],
  description: 'Ponte de comando espacial de data center orbital com janela panorâmica para planeta ciano, racks de LEDs pulsantes e monitores.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;

  // Fundo espacial pela janela panorâmica
  px(ctx, 24, 34, 272, 76, '#071a33');
  drawDither(ctx, 24, 34, 272, 76, '#0a2b52', '#071a33', 0.25);

  // Estrelas cintilantes
  for (let i = 0; i < 36; i++) {
    const sx = 30 + ((i * 37) % 260);
    const sy = 38 + ((i * 19) % 62);
    const bright = (i + f) % 5 === 0;
    px(ctx, sx, sy, 1, 1, bright ? PALETTE.cyanGlow : PALETTE.steelHi);
  }

  // Grande planeta ciano brilhante ao centro-direita (estilo referência 3)
  drawPixelCircle(ctx, 212, 108, 66, PALETTE.cyanMid);
  drawPixelCircle(ctx, 215, 112, 62, PALETTE.cyanBright);
  drawPixelCircle(ctx, 224, 120, 56, PALETTE.cyanGlow);
  // Nuvens / continentes no planeta
  drawDither(ctx, 168, 64, 54, 22, PALETTE.cyanMid, PALETTE.cyanDark, 0.5);
  px(ctx, 180, 74, 34, 6, PALETTE.cyanDark);

  // Nave / Estação orbital cruzando lentamente
  const shipX = 236 + Math.round(Math.sin(state.t * Math.PI * 2) * 3);
  px(ctx, shipX, 58, 30, 5, PALETTE.steelDark);
  px(ctx, shipX + 6, 54, 16, 4, PALETTE.steelMid);
  px(ctx, shipX + 10, 52, 8, 2, PALETTE.steelLight);
  px(ctx, shipX + 2, 60, 4, 2, PALETTE.cyanGlow);

  // Estrutura superior do teto com painéis de controle e LEDs laranja
  drawPixelBorder(ctx, 0, 0, 320, 36, PALETTE.steelDark, PALETTE.ink);
  px(ctx, 0, 34, 320, 3, PALETTE.ink);
  for (let lx = 24; lx < 296; lx += 36) {
    px(ctx, lx, 6, 14, 3, PALETTE.goldBright);
    px(ctx, lx + 2, 7, 10, 1, PALETTE.goldGlow);
  }
  // Painéis de telemetria suspensos no teto
  for (let bx = 28; bx < 280; bx += 42) {
    drawPixelBorder(ctx, bx, 14, 36, 18, PALETTE.void, PALETTE.steelMid);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        const active = (bx + r + c + f) % 4 === 0;
        px(ctx, bx + 4 + c * 5, 18 + r * 4, 3, 2, active ? PALETTE.redBright : PALETTE.steelDark);
      }
    }
  }

  // Pilares laterais da ponte de comando
  drawPixelBorder(ctx, 0, 34, 28, 146, PALETTE.steelDark, PALETTE.ink, PALETTE.steelMid);
  drawPixelBorder(ctx, 292, 34, 28, 146, PALETTE.steelDark, PALETTE.ink, PALETTE.steelMid);
  // Luzes laterais
  px(ctx, 4, 70, 18, 4, PALETTE.cyanGlow);
  px(ctx, 298, 70, 18, 4, PALETTE.cyanGlow);

  // Piso metálico da ponte
  drawPixelBorder(ctx, 0, 144, 320, 36, PALETTE.steelMid, PALETTE.ink, PALETTE.steelLight, PALETTE.steelDark);
  for (let gx = 40; gx < 300; gx += 60) {
    px(ctx, gx, 146, 2, 34, PALETTE.steelDark);
  }
  px(ctx, 18, 164, 284, 3, PALETTE.steelHi);

  // Console principal panorâmico com fileiras de LEDs vermelhos/ciano
  drawPixelBorder(ctx, 12, 106, 296, 40, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  // Painéis de LEDs embaixo do console
  for (let px0 = 18; px0 < 292; px0 += 22) {
    px(ctx, px0, 122, 18, 18, PALETTE.void);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const blink = (px0 + row * 3 + col + f) % 5;
        const colLed =
          blink === 0 ? PALETTE.redBright : blink === 1 ? PALETTE.goldBright : blink === 2 ? PALETTE.cyanBright : '#1c2638';
        px(ctx, px0 + 2 + col * 4, 124 + row * 4, 2, 2, colLed);
      }
    }
  }

  // Telas holográficas esquerda e direita no console
  const screens = [
    { x: 22, y: 84, w: 36, h: 24, bg: '#152c4f' },
    { x: 256, y: 84, w: 36, h: 24, bg: '#2b1b38' },
  ];
  for (const s of screens) {
    drawPixelBorder(ctx, s.x, s.y, s.w, s.h, s.bg, PALETTE.ink, PALETTE.steelLight);
    for (let r = 0; r < 5; r++) {
      const wBar = 8 + ((r * 9 + f * 4) % 20);
      px(ctx, s.x + 4, s.y + 4 + r * 4, wBar, 2, r % 2 === 0 ? PALETTE.cyanBright : PALETTE.goldBright);
    }
  }

  // Dois operadores em traje espacial observando a Singularidade (de costas, estilo ref 3)
  const drawOperator = (ox, oy, bob) => {
    // Capacete
    drawPixelBorder(ctx, ox + 3, oy + bob, 12, 11, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi);
    px(ctx, ox + 5, oy + 2 + bob, 8, 2, PALETTE.cyanBright);
    // Mochila de suporte vital
    drawPixelBorder(ctx, ox + 2, oy + 11 + bob, 14, 15, PALETTE.woodMid, PALETTE.ink, PALETTE.woodLight);
    drawPixelBorder(ctx, ox + 4, oy + 13 + bob, 10, 10, PALETTE.steelDark, PALETTE.ink);
    px(ctx, ox + 7, oy + 16 + bob, 4, 2, f % 2 === 0 ? PALETTE.mintBright : PALETTE.cyanBright);
    // Pernas
    drawPixelBorder(ctx, ox + 3, oy + 26, 5, 16, PALETTE.woodDark, PALETTE.ink);
    drawPixelBorder(ctx, ox + 10, oy + 26, 5, 16, PALETTE.woodDark, PALETTE.ink);
  };

  drawOperator(66, 104, f % 4 === 0 ? 1 : 0);
  drawOperator(234, 104, (f + 2) % 4 === 0 ? 1 : 0);
}
