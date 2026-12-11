import { PALETTE, px, drawPixelBorder } from '../palette.js';

export const meta = {
  id: 'ia-assistente',
  name: 'IA Assistente (Chatbot)',
  category: 'characters',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 8,
  tags: ['pixel-art', 'ai', 'chatbot', 'robot', 'assistant', 'animated'],
  description: 'Robo-terminal assistente em pixel art com tela CRT esmeralda, expressão amigável piscante e antena de sinal.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const f = state.frameIndex;
  const bob = Math.round(Math.sin(state.t * Math.PI * 2) * 2);
  const blink = f === 7;

  // Sombra no chão
  px(ctx, 18, 56, 28, 3, 'rgba(8, 11, 18, 0.45)');

  // Antena no topo
  px(ctx, 31, 6 + bob, 2, 8, PALETTE.steelHi);
  px(ctx, 29, 4 + bob, 6, 4, PALETTE.ink);
  px(ctx, 30, 5 + bob, 4, 2, f % 2 === 0 ? PALETTE.mintBright : PALETTE.cyanBright);

  // Cabeça / Monitor CRT
  drawPixelBorder(ctx, 12, 14 + bob, 40, 28, PALETTE.steelMid, PALETTE.ink, PALETTE.steelHi, PALETTE.steelDark);
  drawPixelBorder(ctx, 16, 18 + bob, 32, 20, '#092420', PALETTE.ink);

  // Olhos expressivos em pixel art
  if (blink) {
    px(ctx, 22, 27 + bob, 6, 2, PALETTE.mintBright);
    px(ctx, 36, 27 + bob, 6, 2, PALETTE.mintBright);
  } else {
    px(ctx, 23, 24 + bob, 5, 6, PALETTE.mintBright);
    px(ctx, 24, 25 + bob, 2, 2, PALETTE.mintGlow);
    px(ctx, 36, 24 + bob, 5, 6, PALETTE.mintBright);
    px(ctx, 37, 25 + bob, 2, 2, PALETTE.mintGlow);
  }
  // Sorriso de prompt
  px(ctx, 27, 33 + bob, 10, 2, PALETTE.mintMid);
  px(ctx, 26, 32 + bob, 2, 1, PALETTE.mintMid);
  px(ctx, 36, 32 + bob, 2, 1, PALETTE.mintMid);

  // Base flutuante com propulsor ciano
  drawPixelBorder(ctx, 20, 42 + bob, 24, 8, PALETTE.steelDark, PALETTE.ink, PALETTE.steelLight);
  px(ctx, 26, 45 + bob, 12, 2, PALETTE.mintBright);
  // Jato de levitação
  px(ctx, 26, 50 + bob, 12, 2 + (f % 2), PALETTE.cyanBright);
  px(ctx, 29, 52 + bob, 6, 2, PALETTE.cyanGlow);

  // Balão de chat pixelado à direita
  if (f % 4 < 3) {
    drawPixelBorder(ctx, 48, 8 + bob, 13, 10, PALETTE.metalWhite, PALETTE.ink);
    px(ctx, 50, 12 + bob, 2, 2, PALETTE.mintDark);
    px(ctx, 53, 12 + bob, 2, 2, f % 2 === 0 ? PALETTE.mintDark : PALETTE.cyanMid);
    px(ctx, 56, 12 + bob, 2, 2, PALETTE.mintDark);
  }
}
