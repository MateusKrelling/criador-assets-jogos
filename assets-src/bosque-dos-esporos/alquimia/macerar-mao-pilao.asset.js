export const meta = {
  id: 'macerar-mao-pilao',
  name: 'Mão de Pilão de Madeira e Pedra (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 32,
  height: 48,
  pixelArt: true,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['pixel-art', '16-bit', 'alchemy', 'pestle', 'wood', 'stone', 'bosque-dos-esporos'],
  description: 'Mão de pilão (pestle) separada em madeira nobre polida com anel dourado e ponta de pedra polida.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Perfil ergonômico vertical centralizado em x = 16
  // Retorna meia-largura do pilão para cada y (3..44)
  const halfWidthAt = (y) => {
    if (y < 4 || y > 44) return 0;
    if (y === 4) return 3;
    if (y === 5) return 5;
    if (y <= 9) return 6;        // pomo arredondado no topo
    if (y <= 12) return 5;       // afinamento superior
    if (y <= 22) return 4;       // empunhadura
    if (y <= 26) return 5;       // transição para o anel
    if (y <= 29) return 6;       // anel dourado
    if (y <= 34) return 6;       // início da ponta de pedra
    if (y <= 40) return 7;       // base larga de pedra
    if (y === 41) return 7;
    if (y === 42) return 6;
    if (y === 43) return 5;
    return 3;                    // ponta arredondada (y = 44)
  };

  // 1. Contorno externo limpo
  for (let y = 3; y <= 45; y++) {
    const hw = Math.max(halfWidthAt(y), halfWidthAt(y - 1), halfWidthAt(y + 1));
    if (hw > 0) {
      px(16 - hw - 1, y, (hw + 1) * 2, 1, '#191412');
    }
  }

  // 2. Preenchimento por seção (madeira nobre -> anel dourado -> pedra polida)
  for (let y = 4; y <= 44; y++) {
    const hw = halfWidthAt(y);
    if (hw <= 0) continue;
    const left = 16 - hw;
    const w = hw * 2;

    if (y <= 26) {
      // Cabo em madeira nobre quente
      px(left, y, w, 1, '#8f5732');
      // Luz à esquerda
      px(left + 1, y, Math.max(2, Math.round(w * 0.32)), 1, '#b87649');
      px(left + 2, y, Math.max(1, Math.round(w * 0.14)), 1, '#d99a6a');
      // Sombra à direita
      const sw = Math.max(2, Math.round(w * 0.34));
      px(left + w - sw, y, sw, 1, '#63391e');
      const dw = Math.max(1, Math.round(w * 0.16));
      px(left + w - dw, y, dw, 1, '#452512');
    } else if (y <= 29) {
      // Anel metálico dourado decorativo
      px(left, y, w, 1, '#c9973e');
      px(left + 1, y, Math.max(2, Math.round(w * 0.35)), 1, '#f0c869');
      px(left + 2, y, 2, 1, '#fff0b3');
      px(left + w - 3, y, 3, 1, '#8a601e');
      if (y === 27) {
        px(left, y, w, 1, '#ffe494');
        px(left + w - 3, y, 3, 1, '#a67629');
      }
      if (y === 29) {
        px(left, y, w, 1, '#6e4914');
      }
    } else {
      // Ponta de pedra polida cinza-azulada
      px(left, y, w, 1, '#6c7d87');
      // Luz especular à esquerda
      px(left + 1, y, Math.max(2, Math.round(w * 0.34)), 1, '#8fa3ad');
      px(left + 2, y, Math.max(1, Math.round(w * 0.16)), 1, '#b8cbd4');
      // Sombra à direita
      const sw = Math.max(3, Math.round(w * 0.35));
      px(left + w - sw, y, sw, 1, '#495760');
      const dw = Math.max(2, Math.round(w * 0.18));
      px(left + w - dw, y, dw, 1, '#313b42');
    }
  }

  // Brilhos pontuais no topo do pomo e na ponta de pedra
  px(13, 6, 2, 2, '#f0ba8d');
  px(12, 34, 2, 4, '#d9e9f0');
  px(13, 41, 2, 1, '#a4b9c4');
}
