export const meta = {
  id: 'skill-brasa-cachimbo',
  name: 'Brasa do Cachimbo',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'skill', 'fire', 'bosque-dos-esporos'],
  description: 'Chama laranja-dourada fofa com fagulhas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;
  const sway = Math.round(Math.sin(a) * 1.2);
  const bob = Math.round(Math.cos(a * 2) * 0.8);

  // Contorno externo da chama
  px(11, 24, 10, 2, '#7a1c12');
  px(9, 19, 14, 5, '#7a1c12');
  px(10, 14, 12, 5, '#7a1c12');
  px(12 + sway, 9 + bob, 8, 5, '#7a1c12');
  px(14 + sway, 6 + bob, 4, 3, '#7a1c12');

  // Corpo vermelho-laranja
  px(10, 19, 12, 5, '#d93d1a');
  px(11, 14, 10, 5, '#f26419');
  px(13 + sway, 10 + bob, 6, 4, '#f26419');
  px(15 + sway, 7 + bob, 2, 3, '#ff9f1c');

  // Miolo dourado
  px(12, 18, 8, 5, '#ff9f1c');
  px(13, 14, 6, 4, '#ffcf33');
  px(14 + sway, 12 + bob, 4, 2, '#ffcf33');
  px(14, 19, 4, 3, '#fff3b0');

  // Olhinhos fofos na chama
  px(13, 20, 1, 2, '#4a1208');
  px(18, 20, 1, 2, '#4a1208');

  // Fagulhas 1x1 subindo
  const sparks = [
    { x: 9, phase: 0.0, c: '#ffcf33' },
    { x: 22, phase: 0.35, c: '#ff9f1c' },
    { x: 12, phase: 0.65, c: '#fff3b0' },
    { x: 20, phase: 0.85, c: '#ffcf33' }
  ];
  for (const s of sparks) {
    const p = (t + s.phase) % 1;
    const sy = 22 - p * 18;
    const sx = s.x + Math.sin(p * Math.PI * 4) * 1.5;
    px(sx, sy, 1, 1, s.c);
  }
}
