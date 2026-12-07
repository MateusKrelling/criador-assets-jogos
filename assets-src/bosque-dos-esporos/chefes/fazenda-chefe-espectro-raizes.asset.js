export const meta = {
  id: 'fazenda-chefe-espectro-raizes',
  name: 'Espectro das Raízes Profundas (Chefe)',
  category: 'bosses',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'boss', 'roots', 'specter', 'bosque-dos-esporos'],
  description: 'Chefe corrompido gigante feito de raízes retorcidas com núcleo e olhos turquesa brilhantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const hover = Math.round(Math.sin(phase) * 2);
  const rootWave = Math.round(Math.cos(phase) * 1);
  const glow = Math.sin(phase * 2) > 0 ? '#2dd4bf' : '#5eead4';

  // Sombra larga no chão
  px(10, 43, 28, 3, '#0f1c1a');
  px(14, 42, 20, 1, '#0f1c1a');

  const y = hover;

  // Raízes laterais retorcidas (braços)
  px(5, 18 + y + rootWave, 9, 14, '#1b1421');
  px(6, 19 + y + rootWave, 7, 12, '#402c3d');
  px(4, 28 + y + rootWave, 5, 7, '#1b1421');
  px(5, 29 + y + rootWave, 3, 5, '#593d54');

  px(34, 18 + y - rootWave, 9, 14, '#1b1421');
  px(35, 19 + y - rootWave, 7, 12, '#402c3d');
  px(39, 28 + y - rootWave, 5, 7, '#1b1421');
  px(40, 29 + y - rootWave, 3, 5, '#593d54');

  // Corpo central massivo de raízes corrompidas
  px(12, 11 + y, 24, 26, '#1b1421');
  px(14, 8 + y, 20, 4, '#1b1421');
  px(13, 12 + y, 22, 24, '#362333');
  px(15, 9 + y, 18, 4, '#4d3348');
  // Nervuras/raízes iluminadas
  px(15, 13 + y, 4, 20, '#593d54');
  px(29, 13 + y, 4, 20, '#593d54');
  // Raízes pendentes na base
  px(13 + rootWave, 36 + y, 4, 6, '#1b1421');
  px(21 - rootWave, 37 + y, 6, 6, '#1b1421');
  px(31 + rootWave, 36 + y, 4, 6, '#1b1421');
  px(22 - rootWave, 37 + y, 4, 4, '#402c3d');

  // Chifres de galhos no topo
  px(11, 4 + y, 4, 6, '#1b1421');
  px(12, 5 + y, 2, 4, '#593d54');
  px(33, 4 + y, 4, 6, '#1b1421');
  px(34, 5 + y, 2, 4, '#593d54');

  // Rosto oco sombrio + olhos turquesa intensos
  px(16, 15 + y, 16, 8, '#0c0812');
  px(18, 17 + y, 4, 3, glow);
  px(26, 17 + y, 4, 3, glow);
  px(19, 17 + y, 2, 1, '#ffffff');
  px(27, 17 + y, 2, 1, '#ffffff');

  // Núcleo turquesa pulsante no peito
  px(20, 26 + y, 8, 6, '#0c0812');
  px(21, 27 + y, 6, 4, glow);
  px(23, 28 + y, 2, 2, '#ccfbf1');

  // Esporos turquesa 1x1 flutuando
  const p1y = 14 - Math.round((t * 10) % 10);
  const p2y = 24 - Math.round(((t + 0.33) * 10) % 10);
  const p3y = 18 - Math.round(((t + 0.66) * 10) % 10);
  px(8, p1y, 1, 1, '#5eead4');
  px(40, p2y, 1, 1, '#2dd4bf');
  px(24, p3y, 1, 1, '#ccfbf1');
}
