export const meta = {
  id: 'macerar-tigela-pilao',
  name: 'Tigela de Pedra do Pilão (Bosque dos Esporos)',
  category: 'props',
  type: '2d',
  width: 64,
  height: 48,
  pixelArt: true,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['pixel-art', '16-bit', 'alchemy', 'mortar', 'bowl', 'stone', 'bosque-dos-esporos'],
  description: 'Tigela (almofariz) de pedra escura artesanal com borda grossa bem definida e faixa de relevo alquímico dourado.'
};

export function render2D(ctx, helpers) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const drawEllipse = (cx, cy, rx, ry, color) => {
    ctx.fillStyle = color;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1) {
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  };

  // Sombra de contato na bancada
  drawEllipse(32, 43, 21, 3.5, 'rgba(10, 12, 16, 0.45)');

  // Pé / base da tigela (contorno + pedra escura)
  px(17, 38, 30, 5, '#13171b');
  px(18, 39, 28, 3, '#333e47');
  px(19, 39, 10, 3, '#4c5b66');
  px(38, 39, 8, 3, '#252e36');

  // Corpo arredondado da tigela (contorno escuro)
  for (let y = 16; y <= 39; y++) {
    const t = (y - 16) / 23;
    const halfW = Math.round(27 - Math.pow(t, 1.75) * 12);
    px(32 - halfW, y, halfW * 2, 1, '#13171b');
  }

  // Preenchimento do corpo da tigela com sombreamento 3D curvo
  for (let y = 17; y <= 38; y++) {
    const t = (y - 16) / 23;
    const halfW = Math.round(26 - Math.pow(t, 1.75) * 12);
    const left = 32 - halfW;
    const width = halfW * 2;

    // Base cinza-ardósia
    px(left, y, width, 1, '#435059');
    // Luz à esquerda
    px(left + 1, y, Math.max(3, Math.round(width * 0.28)), 1, '#5e6f7a');
    px(left + 3, y, Math.max(2, Math.round(width * 0.12)), 1, '#778b96');
    // Sombra à direita
    const shadowW = Math.max(4, Math.round(width * 0.34));
    px(left + width - shadowW, y, shadowW, 1, '#2d3740');
    const deepW = Math.max(2, Math.round(width * 0.16));
    px(left + width - deepW, y, deepW, 1, '#1f272e');
  }

  // Faixa de relevo alquímico no meio do corpo (y = 26..30)
  for (let y = 26; y <= 30; y++) {
    const t = (y - 16) / 23;
    const halfW = Math.round(26 - Math.pow(t, 1.75) * 12);
    const left = 32 - halfW;
    const width = halfW * 2;
    if (y === 26 || y === 30) {
      px(left + 1, y, width - 2, 1, '#222a30');
    } else {
      px(left + 1, y, width - 2, 1, '#343f47');
    }
  }

  // Detalhes dourados / runas sutis na faixa central
  const runesX = [14, 20, 26, 32, 38, 44, 50];
  for (const rx of runesX) {
    const isLight = rx < 30;
    const isDark = rx > 42;
    const cMain = isLight ? '#e8c468' : isDark ? '#8f6929' : '#c79a44';
    const cHi = isLight ? '#fff0b3' : '#deb45b';
    px(rx - 1, 28, 3, 1, cMain);
    px(rx, 27, 1, 3, cMain);
    if (!isDark) px(rx, 27, 1, 1, cHi);
  }

  // Borda superior grossa (elipse externa)
  drawEllipse(32, 16, 28, 8.5, '#13171b');
  drawEllipse(32, 16, 26.5, 7.2, '#647682');
  // Realce superior esquerdo da borda
  drawEllipse(28, 15, 19, 5.2, '#8296a3');
  // Borda inferior externa (espessura do lábio)
  for (let x = 8; x <= 56; x++) {
    const dx = (x - 32) / 26.5;
    if (Math.abs(dx) <= 1) {
      const y = Math.round(16 + Math.sqrt(1 - dx * dx) * 7.2);
      px(x, y, 1, 2, x < 28 ? '#7b8f9c' : x > 40 ? '#36424a' : '#536470');
    }
  }

  // Cavidade interna da tigela (pronta para receber pasta e pilão)
  drawEllipse(32, 15.5, 22, 5.2, '#171c21');
  drawEllipse(32, 16.5, 20.5, 4.3, '#232b33');
  drawEllipse(32, 17.5, 16, 3.0, '#2e3842');

  // Pequenos brilhos especulares na borda de pedra
  px(12, 13, 4, 1, '#a9bdc9');
  px(16, 12, 3, 1, '#c3d6e0');
  px(49, 13, 3, 1, '#6c7f8c');
}
