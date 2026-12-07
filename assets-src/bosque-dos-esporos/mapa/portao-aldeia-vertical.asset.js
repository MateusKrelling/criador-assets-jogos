export const meta = {
  id: 'portao-aldeia-vertical',
  name: 'Portão da Aldeia (Vertical)',
  category: 'buildings',
  type: '2d',
  width: 40,
  height: 64,
  pixelArt: true,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['pixel-art', '16-bit', 'retro', 'gate', 'village', 'bosque-dos-esporos', 'mapa'],
  description: 'Portão rústico de entrada da aldeia de gnomos em orientação vertical (perspectiva 3/4 lateral) para estradas horizontais, com pilares de pedra e madeira, arco com musgo e lanterna dourada.'
};

export function render2D(ctx, helpers) {
  helpers.clear();

  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Paleta 16-bit coerente com portao-aldeia e ponte-madeira
  const W_OUT = '#2b180d';
  const W_DRK = '#4a2c18';
  const W_MID = '#6e4326';
  const W_LIT = '#915c36';
  const W_HI  = '#b57b4e';

  const S_OUT = '#283136';
  const S_DRK = '#455259';
  const S_MID = '#667780';
  const S_LIT = '#8a9ca6';
  const S_HI  = '#b0c2cc';

  const M_DRK = '#1e4728';
  const M_MID = '#357843';
  const M_LIT = '#56a85d';
  const M_HI  = '#85d17b';

  const I_DRK = '#202429';
  const I_MID = '#424a52';
  const I_LIT = '#6c7782';

  // --- SOMBRAS NO CHÃO (perspectiva 3/4) ---
  // Sombra da base do pilar norte (superior)
  px(12, 23, 18, 4, 'rgba(12, 18, 14, 0.38)');
  px(14, 22, 14, 2, 'rgba(12, 18, 14, 0.25)');
  // Sombra sutil do arco projetada no chão da passagem
  px(18, 27, 10, 26, 'rgba(12, 18, 14, 0.16)');
  // Sombra da base do pilar sul (inferior)
  px(10, 57, 20, 5, 'rgba(12, 18, 14, 0.44)');
  px(12, 56, 16, 2, 'rgba(12, 18, 14, 0.28)');

  // --- PILAR NORTE (SUPERIOR, mais ao fundo) ---
  // Base de pedra do pilar norte
  px(13, 16, 13, 8, S_OUT);
  px(14, 17, 11, 6, S_DRK);
  px(14, 17, 7, 5, S_MID);
  px(15, 17, 4, 3, S_LIT);
  px(15, 17, 2, 1, S_HI);
  // Rachadura/divisão das pedras
  px(18, 17, 1, 6, S_OUT);
  px(14, 20, 11, 1, S_OUT);
  px(20, 18, 4, 2, S_MID);
  px(19, 21, 5, 2, S_DRK);
  // Tufos de musgo na pedra norte
  px(13, 19, 3, 2, M_DRK);
  px(13, 18, 3, 2, M_MID);
  px(14, 18, 2, 1, M_LIT);
  px(23, 20, 3, 2, M_DRK);
  px(23, 19, 2, 2, M_MID);

  // Poste de madeira do pilar norte (sobe de y=6 até y=17)
  px(15, 5, 9, 13, W_OUT);
  px(16, 6, 7, 11, W_DRK);
  px(16, 6, 5, 11, W_MID);
  px(17, 6, 2, 11, W_LIT);
  px(17, 7, 1, 8, W_HI);
  // Veios da madeira
  px(19, 9, 1, 4, W_DRK);
  px(21, 12, 1, 3, W_OUT);
  // Cinta de ferro no pilar norte
  px(15, 14, 9, 2, I_DRK);
  px(16, 14, 6, 1, I_MID);
  px(17, 14, 1, 1, I_LIT);
  px(21, 14, 1, 1, I_LIT);

  // Capitel/topo de madeira do pilar norte
  px(13, 3, 13, 4, W_OUT);
  px(14, 4, 11, 2, W_MID);
  px(14, 4, 7, 1, W_LIT);
  px(15, 4, 3, 1, W_HI);

  // --- VIGA / ARCO VERTICAL LIGANDO PILAR NORTE AO PILAR SUL ---
  // Em perspectiva 3/4 lateral, a viga superior conecta o topo do pilar norte (y=4..10)
  // ao topo do pilar sul (y=34..40), passando ligeiramente à frente (x=15..25)
  // garantindo que o centro da estrada (y=24..44) fique aberto por baixo!

  // Sombra/espessura traseira da viga-arco
  px(15, 6, 11, 34, W_OUT);
  // Face lateral esquerda (mais iluminada) e face frontal da viga
  px(16, 7, 9, 32, W_DRK);
  px(16, 7, 6, 32, W_MID);
  px(17, 7, 3, 32, W_LIT);
  px(17, 8, 1, 30, W_HI);

  // Ripas/telhadinho rústico inclinado sobre a viga (dando volume 3/4 de cobertura)
  px(13, 5, 14, 36, W_OUT);
  px(14, 6, 12, 34, W_DRK);
  px(14, 6, 8, 34, W_MID);
  px(15, 6, 4, 34, W_LIT);
  px(15, 7, 2, 32, W_HI);

  // Divisórias horizontais das telhas/tábuas ao longo do arco
  for (let ty = 10; ty <= 36; ty += 5) {
    px(14, ty, 12, 1, W_OUT);
    px(15, ty + 1, 5, 1, W_HI);
  }

  // Traves de reforço de ferro no topo e base do arco
  px(13, 7, 14, 2, I_DRK);
  px(14, 7, 9, 1, I_MID);
  px(16, 7, 2, 1, I_LIT);

  px(13, 37, 14, 2, I_DRK);
  px(14, 37, 9, 1, I_MID);
  px(16, 37, 2, 1, I_LIT);

  // Musgo fofo crescendo sobre a cobertura do arco
  // Tufo superior
  px(13, 4, 6, 3, M_DRK);
  px(13, 3, 5, 3, M_MID);
  px(14, 3, 3, 2, M_LIT);
  px(15, 3, 1, 1, M_HI);
  // Tufo central
  px(21, 14, 6, 5, M_DRK);
  px(22, 14, 4, 4, M_MID);
  px(22, 14, 3, 2, M_LIT);
  px(23, 14, 1, 1, M_HI);
  // Tufo esquerdo
  px(12, 23, 5, 6, M_DRK);
  px(12, 23, 4, 5, M_MID);
  px(13, 23, 2, 3, M_LIT);
  px(13, 24, 1, 1, M_HI);
  // Tufo próximo ao pilar sul
  px(21, 31, 5, 4, M_DRK);
  px(22, 31, 4, 3, M_MID);
  px(22, 31, 2, 2, M_LIT);

  // --- LANTERNA DOURADA PENDURADA NO ARCO ---
  // Suporte/braço de ferro saindo para a direita (lado da estrada)
  px(25, 20, 7, 2, I_DRK);
  px(25, 20, 6, 1, I_MID);
  px(30, 21, 2, 3, I_DRK);
  px(30, 22, 1, 2, I_LIT);

  // Halo de luz quente ao redor da lanterna
  px(25, 22, 12, 12, 'rgba(255, 214, 102, 0.14)');
  px(27, 24, 8, 8, 'rgba(255, 228, 130, 0.24)');

  // Corpo da lanterna
  px(28, 24, 6, 1, I_DRK); // topo
  px(29, 23, 4, 1, I_MID);
  px(28, 25, 6, 6, '#3d2817'); // moldura
  px(29, 25, 4, 5, '#e08e26'); // vidro âmbar
  px(29, 26, 4, 3, '#ffd166'); // chama dourada
  px(30, 26, 2, 2, '#fff7cc'); // núcleo brilhante
  px(28, 31, 6, 1, I_DRK); // base
  px(29, 32, 4, 1, I_MID);

  // --- PILAR SUL (INFERIOR, em primeiro plano na perspectiva 3/4) ---
  // Capitel/topo de madeira do pilar sul
  px(12, 38, 14, 4, W_OUT);
  px(13, 39, 12, 2, W_MID);
  px(13, 39, 7, 1, W_LIT);
  px(14, 39, 3, 1, W_HI);

  // Poste de madeira do pilar sul (desce de y=41 até y=52)
  px(14, 41, 10, 11, W_OUT);
  px(15, 42, 8, 10, W_DRK);
  px(15, 42, 6, 10, W_MID);
  px(16, 42, 3, 10, W_LIT);
  px(16, 43, 1, 8, W_HI);
  // Veios da madeira
  px(19, 44, 1, 4, W_DRK);
  px(21, 47, 1, 3, W_OUT);
  // Cinta de ferro no pilar sul
  px(14, 48, 10, 2, I_DRK);
  px(15, 48, 7, 1, I_MID);
  px(16, 48, 1, 1, I_LIT);
  px(21, 48, 1, 1, I_LIT);

  // Base de pedra robusta do pilar sul
  px(11, 51, 16, 9, S_OUT);
  px(12, 52, 14, 7, S_DRK);
  px(12, 52, 9, 6, S_MID);
  px(13, 52, 5, 3, S_LIT);
  px(13, 52, 3, 1, S_HI);
  // Divisões dos blocos de pedra
  px(18, 52, 1, 7, S_OUT);
  px(12, 55, 14, 1, S_OUT);
  px(20, 53, 5, 2, S_MID);
  px(19, 56, 6, 3, S_DRK);
  px(13, 56, 4, 2, S_LIT);

  // Tufos de musgo na base do pilar sul
  px(11, 54, 4, 3, M_DRK);
  px(11, 53, 3, 3, M_MID);
  px(12, 53, 2, 1, M_LIT);
  px(23, 55, 4, 3, M_DRK);
  px(24, 54, 3, 3, M_MID);
  px(24, 54, 2, 1, M_LIT);
  px(25, 54, 1, 1, M_HI);
}
