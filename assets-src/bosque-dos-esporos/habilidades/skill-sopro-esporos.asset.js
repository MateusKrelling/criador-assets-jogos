export const meta = {
  id: 'skill-sopro-esporos',
  name: 'Sopro de Esporos',
  category: 'skills',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'cute', 'skill', 'spores', 'heal', 'bosque-dos-esporos'],
  description: 'Rajada de esporos verdes e dourados de cura.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t || 0;
  const a = t * Math.PI * 2;

  // Linhas de vento/sopro em arco (pixel art)
  const wave = Math.sin(a) * 1.5;
  px(4, 16, 4, 2, '#2d7a47');
  px(7, 14 + wave * 0.4, 5, 2, '#52c46b');
  px(11, 12 + wave * 0.6, 6, 2, '#95f285');
  px(9, 18 - wave * 0.5, 6, 2, '#52c46b');
  px(14, 20 - wave * 0.6, 5, 2, '#95f285');

  // Esporos maiores (bolinhas 3x3 com contorno e brilho)
  const orbs = [
    { bx: 18, by: 10, phase: 0.0, c1: '#ffe066', c2: '#fff7cc', out: '#8c6211' },
    { bx: 23, by: 16, phase: 0.33, c1: '#70e070', c2: '#d9ffd9', out: '#1e5c2e' },
    { bx: 19, by: 22, phase: 0.66, c1: '#ffe066', c2: '#fff7cc', out: '#8c6211' }
  ];
  for (const o of orbs) {
    const ox = o.bx + Math.sin(a + o.phase * 6) * 2;
    const oy = o.by + Math.cos(a + o.phase * 6) * 1.5;
    px(ox - 1, oy - 1, 4, 4, o.out);
    px(ox, oy, 2, 2, o.c1);
    px(ox, oy, 1, 1, o.c2);
  }

  // Partículas 1x1 de esporos voando
  for (let i = 0; i < 8; i++) {
    const p = (t + i * 0.125) % 1;
    const x = 6 + p * 22;
    const y = 16 + Math.sin(p * Math.PI * 3 + i) * (4 + p * 6);
    px(x, y, 1, 1, i % 2 === 0 ? '#ffe066' : '#b8ff9e');
  }
}
