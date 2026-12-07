export const meta = {
  id: 'cha-orvalho-sereno',
  name: 'Chá de Orvalho Sereno',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'tea', 'dew', 'item', 'bosque-dos-esporos'],
  description: 'Xícara translúcida azul-clara com brilho de vaga-lumes 1x1.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;

  // Pires de vidro azulado
  px(7, 25, 18, 2, '#244b66');
  px(8, 24, 16, 2, '#8cd3f5');
  px(10, 24, 8, 1, '#d9f4ff');

  // Alça delicada
  px(22, 16, 4, 6, '#244b66');
  px(22, 17, 3, 4, '#a6e1fa');
  ctx.clearRect(22, 18, 2, 2);

  // Corpo translúcido azul-claro
  px(8, 14, 15, 11, '#244b66');
  px(9, 15, 13, 9, '#6ec2eb');
  px(10, 16, 4, 7, '#b5ebff');
  px(11, 17, 1, 5, '#ffffff');
  px(19, 16, 3, 7, '#4998bf');

  // Líquido azul-sereno
  px(9, 13, 13, 2, '#244b66');
  px(10, 13, 11, 2, '#3da5d9');
  px(11, 13, 8, 1, '#9be8ff');

  // Vaga-lumes 1x1 flutuando suavemente
  const fx1 = 10 + Math.round(Math.sin(t * tau) * 3);
  const fy1 = 9 + Math.round(Math.cos(t * tau) * 2);
  const fx2 = 21 + Math.round(Math.cos(t * tau) * 2);
  const fy2 = 10 + Math.round(Math.sin(t * tau) * 2);
  const fx3 = 15 + Math.round(Math.sin(t * tau + 2) * 2);
  const fy3 = 7 + Math.round(Math.cos(t * tau + 1) * 1);

  px(fx1, fy1, 1, 1, '#e8ff80');
  px(fx2, fy2, 1, 1, '#b8ff9e');
  px(fx3, fy3, 1, 1, '#ffffff');
}
