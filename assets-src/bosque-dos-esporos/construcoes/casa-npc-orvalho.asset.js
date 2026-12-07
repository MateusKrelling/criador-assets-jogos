export const meta = {
  id: 'casa-npc-orvalho',
  name: 'Abrigo do Orvalho (Casa NPC)',
  category: 'buildings',
  type: '2d',
  width: 48,
  height: 48,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'building', 'house', 'npc', 'bosque-dos-esporos'],
  description: '5a casa de NPC: Abrigo do Orvalho com chapeu azul-ardosia, chamine soltando fumaca e janelinha acesa.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state?.t ?? 0;
  const phase = (t % 1 + 1) % 1;
  const flicker = Math.sin(phase * Math.PI * 4) > 0.25;

  // Sombra base
  px(8, 43, 32, 3, 'rgba(12, 20, 18, 0.42)');
  px(10, 42, 28, 2, 'rgba(12, 20, 18, 0.30)');

  // Chamine de pedra a direita (atras do telhado)
  px(33, 9, 6, 12, '#2d3540');
  px(34, 10, 4, 10, '#6c7a89');
  px(34, 10, 2, 10, '#8d9baa');
  px(32, 8, 8, 2, '#2d3540');
  px(33, 8, 6, 1, '#a9b7c6');

  // Fumaca animada saindo da chamine
  const s1y = 6 - Math.floor(phase * 6);
  const s1x = 35 + Math.round(Math.sin(phase * Math.PI * 2) * 1.4);
  px(s1x, s1y, 3, 2, 'rgba(232, 242, 248, 0.85)');
  px(s1x + 1, s1y - 1, 2, 1, 'rgba(245, 250, 255, 0.70)');

  const p2 = (phase + 0.5) % 1;
  const s2y = 6 - Math.floor(p2 * 6);
  const s2x = 36 + Math.round(Math.sin(p2 * Math.PI * 2) * 1.5);
  px(s2x, s2y, 2, 2, 'rgba(220, 236, 246, 0.65)');

  // Corpo/parede creme-pedra da casa cogumelo
  px(12, 26, 24, 17, '#342c28');
  px(13, 27, 22, 15, '#d8d2c5');
  px(14, 27, 19, 14, '#ebe6da');
  px(30, 27, 5, 15, '#bfb7a6');

  // Base de pedrinhas e musgo
  px(12, 40, 24, 3, '#342c28');
  px(13, 40, 22, 2, '#7d8a86');
  px(14, 40, 6, 2, '#99a8a3');
  px(24, 40, 5, 2, '#99a8a3');
  px(12, 41, 3, 2, '#4a7c59');
  px(33, 41, 3, 2, '#4a7c59');

  // Porta arqueada de madeira a esquerda
  px(15, 31, 8, 11, '#3b2416');
  px(16, 30, 6, 1, '#3b2416');
  px(16, 32, 6, 10, '#7c4d2f');
  px(17, 31, 4, 1, '#7c4d2f');
  px(17, 32, 2, 10, '#99623e');
  px(20, 36, 1, 2, '#f2c14e');

  // Janelinha redonda acesa a direita
  px(26, 31, 7, 7, '#3b2416');
  px(27, 32, 5, 5, flicker ? '#ffe680' : '#f5c754');
  px(28, 33, 3, 3, flicker ? '#fff6bd' : '#ffe680');
  px(29, 32, 1, 5, '#593620');
  px(27, 34, 5, 1, '#593620');

  // Lamelas sob o chapeu
  px(9, 25, 30, 3, '#303b4a');
  px(10, 26, 28, 2, '#c9c1b0');
  for (let x = 12; x <= 35; x += 3) {
    px(x, 26, 1, 2, '#9c927f');
  }

  // Chapeu azul-ardosia (#5a7896) fofo e abaulado
  px(19, 10, 10, 2, '#243447');
  px(14, 12, 20, 2, '#243447');
  px(10, 14, 28, 3, '#243447');
  px(7, 17, 34, 4, '#243447');
  px(6, 21, 36, 5, '#243447');

  // Preenchimento principal azul-ardosia
  px(19, 11, 10, 2, '#5a7896');
  px(14, 13, 20, 2, '#5a7896');
  px(11, 15, 26, 3, '#5a7896');
  px(8, 18, 32, 3, '#5a7896');
  px(7, 21, 34, 4, '#4c6782');

  // Luz superior esquerda do chapeu
  px(18, 11, 8, 2, '#7898b8');
  px(14, 13, 12, 2, '#7898b8');
  px(11, 15, 11, 2, '#7898b8');
  px(16, 12, 5, 2, '#96b5d4');

  // Sombra direita do chapeu
  px(31, 18, 8, 3, '#3d546b');
  px(33, 21, 8, 4, '#34495e');

  // Gotas/pintinhas claras de orvalho no chapeu
  px(13, 19, 3, 2, '#d9eaf7');
  px(14, 19, 1, 1, '#ffffff');
  px(22, 14, 3, 2, '#d9eaf7');
  px(23, 14, 1, 1, '#ffffff');
  px(29, 18, 2, 2, '#c5dced');
  px(20, 21, 3, 2, '#d9eaf7');
  px(33, 21, 2, 2, '#b8d1e3');

  // Pequena gota de orvalho pingando da aba esquerda
  const dropY = 26 + Math.floor(phase * 14);
  if (dropY < 41) {
    px(9, dropY, 1, 2, '#8ed6ff');
    px(9, dropY, 1, 1, '#e8f8ff');
  }
}
