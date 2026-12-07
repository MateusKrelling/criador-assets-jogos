export const meta = {
  id: 'skill-anel-fumaca',
  name: 'Anel de Fumaça',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'skill', 'smoke', 'bosque-dos-esporos'],
  description: 'Anel mágico de fumaça turquesa em espiral.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a0 = t * Math.PI * 2;
  const cx = 16;
  const cy = 16;

  // Anel externo em espiral turquesa (pixel art nítido)
  for (let i = 0; i < 24; i++) {
    const ang = a0 + (i / 24) * Math.PI * 2;
    const rad = 9.5 + Math.sin(ang * 2 + a0) * 1.2;
    const x = cx + Math.cos(ang) * rad;
    const y = cy + Math.sin(ang) * rad * 0.85;
    const c = i % 3 === 0 ? '#a8f9f1' : i % 3 === 1 ? '#45d6c8' : '#1f8a88';
    px(x - 1, y - 1, 2, 2, '#134e54');
    px(x, y, 2, 2, c);
  }

  // Espiral interna
  for (let i = 0; i < 14; i++) {
    const ang = -a0 * 1.5 + (i / 14) * Math.PI * 2;
    const rad = 4.5 + (i % 2) * 0.8;
    const x = cx + Math.cos(ang) * rad;
    const y = cy + Math.sin(ang) * rad * 0.85;
    px(x, y, 2, 2, i % 2 === 0 ? '#74e8dc' : '#d6fffb');
  }

  // Centro mágico
  px(15, 15, 2, 2, '#ffffff');
  px(14, 15, 1, 1, '#a8f9f1');
  px(17, 16, 1, 1, '#a8f9f1');

  // Partículas 1x1 orbitando
  for (let p = 0; p < 6; p++) {
    const pa = a0 + p * (Math.PI / 3);
    const pr = 12.5 + Math.sin(a0 * 2 + p) * 1.5;
    px(cx + Math.cos(pa) * pr, cy + Math.sin(pa) * pr, 1, 1, p % 2 === 0 ? '#d6fffb' : '#45d6c8');
  }
}
