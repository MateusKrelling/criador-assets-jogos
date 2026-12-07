export const meta = {
  id: 'criatura-sapo-alquimista',
  name: 'Sapo Alquimista',
  category: 'creatures',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'creature', 'frog', 'alchemist', 'bosque-dos-esporos'],
  description: 'Sapo sábio de óculos redondos segurando um frasco de poção verde borbulhante.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const phase = t * Math.PI * 2;
  const bob = Math.round(Math.sin(phase) * 1);

  // Sombra
  px(8, 27, 16, 2, '#182b1d');

  // Avental/túnica e corpo do sapo
  px(8, 12 + bob, 15, 14, '#1a3821');
  px(9, 13 + bob, 13, 12, '#4ba354');
  // Túnica roxa de alquimista
  px(9, 19 + bob, 13, 6, '#5c3c78');
  px(10, 20 + bob, 11, 4, '#7d55a1');
  px(9, 21 + bob, 13, 1, '#3d2452'); // cinto
  px(14, 21 + bob, 2, 1, '#f5c542'); // fivela

  // Olhos altos com óculos redondos dourados
  px(9, 9 + bob, 5, 5, '#d9a036');
  px(17, 9 + bob, 5, 5, '#d9a036');
  px(14, 11 + bob, 3, 1, '#d9a036'); // ponte do óculos
  px(10, 10 + bob, 3, 3, '#d9f7ff'); // lente
  px(18, 10 + bob, 3, 3, '#d9f7ff');
  px(11, 11 + bob, 1, 1, '#1a1a1a'); // pupila
  px(19, 11 + bob, 1, 1, '#1a1a1a');

  // Sorriso
  px(12, 16 + bob, 6, 1, '#1a3821');

  // Frasco verde na mão direita
  px(22, 15 + bob, 6, 7, '#1d3629');
  px(24, 13 + bob, 2, 2, '#8c5832'); // rolha
  px(23, 16 + bob, 4, 5, '#4ee378');
  px(23, 16 + bob, 2, 2, '#a8ffbf'); // brilho do vidro

  // Bolhinhas 1x1 subindo do frasco
  const b1y = 12 + bob - Math.round((t * 6) % 5);
  const b2y = 13 + bob - Math.round(((t + 0.5) * 6) % 5);
  px(24, b1y, 1, 1, '#a8ffbf');
  px(26, b2y, 1, 1, '#6ef291');

  // Pezinhos
  px(9, 25, 4, 2, '#4ba354');
  px(18, 25, 4, 2, '#4ba354');
}
