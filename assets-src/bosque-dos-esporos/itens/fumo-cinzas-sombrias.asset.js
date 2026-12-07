export const meta = {
  id: 'fumo-cinzas-sombrias',
  name: 'Fumo Cinzas Sombrias',
  category: 'items',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  frames: 16,
  fps: 10,
  tags: ['pixel-art', 'retro', 'herb', 'pipe', 'item', 'bosque-dos-esporos'],
  description: 'Pote escuro selado com ervas cinza-douradas e brasa sutil.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? 0;
  const tau = Math.PI * 2;
  const glow = Math.sin(t * tau) > 0;

  // Pote escuro selado
  px(9, 13, 14, 14, '#121017');
  px(10, 14, 12, 12, '#2d2938');
  px(11, 15, 3, 10, '#4a4459');

  // Janelinha com ervas cinza-douradas
  px(12, 17, 8, 6, '#1a1721');
  px(13, 18, 6, 4, '#7d7870');
  px(14, 19, 2, 2, '#d4b259');
  px(17, 18, 2, 2, '#b89640');
  // Brasa sutil pulsando
  px(15, 20, 1, 1, glow ? '#ff7b33' : '#c94318');
  px(16, 19, 1, 1, glow ? '#ffd266' : '#ff7b33');

  // Rolha/selo escuro no topo
  px(11, 10, 10, 4, '#121017');
  px(12, 11, 8, 2, '#5e4b3c');
  px(13, 11, 4, 1, '#856b56');
  // Selo de cera dourada na frente
  px(15, 13, 2, 2, '#e6b84c');

  // Fagulhas 1x1 sutis
  const y1 = (t * 7) % 7;
  px(13, 9 - y1, 1, 1, glow ? '#ff944d' : '#a8a29e');
  px(19, 10 - ((t + 0.5) * 7 % 7), 1, 1, '#ffd266');
}
