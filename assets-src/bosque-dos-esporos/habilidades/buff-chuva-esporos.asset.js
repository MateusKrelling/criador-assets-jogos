export const meta = {
  id: 'buff-chuva-esporos',
  name: 'Chuva de Esporos',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'buff', 'cloud', 'bosque-dos-esporos'],
  description: 'Nuvem fofa derramando gotinhas verdes luminosas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const bob = Math.round(Math.sin(t * Math.PI * 2) * 1);

  // Nuvem fofa com contorno azulado-suave
  px(8, 7 + bob, 16, 10, '#3a5a6e');
  px(6, 10 + bob, 20, 6, '#3a5a6e');
  px(11, 5 + bob, 10, 4, '#3a5a6e');

  px(9, 8 + bob, 14, 8, '#d9eef7');
  px(7, 11 + bob, 18, 4, '#d9eef7');
  px(12, 6 + bob, 8, 3, '#ffffff');
  px(10, 9 + bob, 12, 4, '#ffffff');
  px(8, 14 + bob, 16, 2, '#b0d5e6');

  // Rostinho fofo na nuvem
  px(12, 12 + bob, 1, 1, '#243b4a');
  px(19, 12 + bob, 1, 1, '#243b4a');
  px(15, 13 + bob, 2, 1, '#f28482');

  // Gotinhas verdes luminosas caindo
  const drops = [
    { x: 9, phase: 0.0 },
    { x: 14, phase: 0.35 },
    { x: 19, phase: 0.7 },
    { x: 23, phase: 0.15 }
  ];
  for (const d of drops) {
    const p = (t + d.phase) % 1;
    const y = 17 + p * 12;
    px(d.x, y, 2, 2, '#2d9e53');
    px(d.x, y, 1, 1, '#a8ff9e');
  }

  // Partículas 1x1 extras
  for (let i = 0; i < 4; i++) {
    const p = (t + i * 0.25 + 0.1) % 1;
    px(11 + i * 3, 18 + p * 11, 1, 1, '#d9ffd1');
  }
}
