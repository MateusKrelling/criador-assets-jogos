export const meta = {
  id: 'fazenda-arvore-ancestral',
  name: 'Árvore Ancestral (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'tree', 'forest', 'fazenda-de-fungos'],
  description: 'Árvore ancestral da floresta secreta com copa cheia de tons de musgo e folhinhas balançando suavemente.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const swayTop = Math.round(Math.sin(phase));
  const swayMid = Math.round(Math.sin(phase - 0.8));

  // Sombra sólida suave no chão (sem aura atrás da copa)
  px(12, 43, 24, 3, '#1a2b1c');
  px(15, 42, 18, 1, '#1a2b1c');

  // Raízes e tronco robusto com contorno escuro
  px(15, 40, 18, 4, '#2e1b10');
  px(17, 36, 14, 7, '#2e1b10');
  px(19, 26, 10, 14, '#2e1b10');
  // Preenchimento do tronco
  px(20, 26, 8, 15, '#593620');
  px(18, 37, 12, 5, '#593620');
  px(16, 41, 16, 2, '#593620');
  // Luz no lado esquerdo do tronco
  px(20, 27, 3, 13, '#7a4b2c');
  px(18, 38, 3, 4, '#7a4b2c');
  px(21, 29, 1, 8, '#99633d');
  // Sombra no lado direito do tronco
  px(26, 27, 2, 14, '#422615');
  px(28, 38, 2, 4, '#422615');
  // Detalhe de oco na árvore + cogumelinho na raiz
  px(23, 33, 3, 4, '#26140b');
  px(24, 34, 1, 2, '#140a05');
  px(14, 40, 3, 2, '#c84238');
  px(15, 42, 1, 1, '#f2e6cf');
  px(15, 40, 1, 1, '#fff3db');

  // Copa Ancestral — camada base escura (contorno)
  px(10 + swayMid, 17, 28, 12, '#173320');
  px(7 + swayMid, 19, 34, 8, '#173320');
  px(12 + swayTop, 10, 24, 10, '#173320');
  px(16 + swayTop, 6, 16, 6, '#173320');

  // Copa — sombra musgo profundo
  px(11 + swayMid, 18, 26, 10, '#245232');
  px(8 + swayMid, 20, 32, 6, '#245232');
  px(13 + swayTop, 11, 22, 9, '#245232');
  px(17 + swayTop, 7, 14, 5, '#245232');

  // Copa — tom médio musgo vibrante
  px(10 + swayMid, 19, 14, 7, '#397a49');
  px(24 + swayMid, 19, 14, 6, '#397a49');
  px(14 + swayTop, 12, 20, 7, '#397a49');
  px(18 + swayTop, 8, 12, 5, '#397a49');

  // Copa — clusters claros de folhas (topo e esquerda)
  px(18 + swayTop, 8, 9, 3, '#5ea862');
  px(14 + swayTop, 12, 10, 4, '#5ea862');
  px(26 + swayTop, 13, 6, 3, '#5ea862');
  px(10 + swayMid, 20, 8, 3, '#5ea862');
  px(20 + swayMid, 18, 7, 3, '#5ea862');

  // Highlights luminosos 2x1 e 1x1
  px(19 + swayTop, 8, 4, 1, '#94d47d');
  px(15 + swayTop, 12, 4, 1, '#94d47d');
  px(27 + swayTop, 13, 3, 1, '#94d47d');
  px(11 + swayMid, 20, 3, 1, '#94d47d');
  px(22 + swayMid, 18, 3, 1, '#94d47d');

  // Folhinhas extras balançando nas bordas + cipó de musgo
  const leafY = Math.round(Math.cos(phase));
  px(6 + swayMid, 22 + leafY, 2, 2, '#397a49');
  px(40 + swayMid, 21 - leafY, 2, 2, '#397a49');
  px(13 + swayMid, 28, 2, 3, '#5ea862');
  px(13 + swayMid, 31 + leafY, 1, 2, '#94d47d');
  px(34 + swayMid, 27, 2, 3, '#397a49');
  px(35 + swayMid, 30 - leafY, 1, 2, '#5ea862');

  // 2 folhinhas caindo/flutuando em loop 1x1
  const drop1 = Math.floor(t * 16);
  const drop2 = Math.floor(((t + 0.5) % 1) * 16);
  px(9 + Math.round(Math.sin(phase) * 2), 27 + Math.floor(drop1 * 0.9), 1, 1, '#94d47d');
  px(37 + Math.round(Math.cos(phase) * 2), 26 + Math.floor(drop2 * 0.9), 1, 1, '#79bf6b');
}
