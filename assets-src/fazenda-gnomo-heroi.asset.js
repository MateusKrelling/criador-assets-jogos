export const meta = {
  id: 'fazenda-gnomo-heroi',
  name: 'Gnomo Fazendeiro (Bosque dos Esporos)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 16,
  tags: ['pixel-art', 'retro', 'cute', 'gnome', 'fazenda-de-fungos'],
  description: 'Gnomo fofo com chapéu pontudo vermelho, barba branca e cachimbo soltando fumaça em loop suave.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const t = state.t ?? (state.frameIndex / 16);
  const tau = Math.PI * 2;
  const bob = Math.round(Math.sin(t * tau * 2) * 0.6);
  const stepL = Math.sin(t * tau) > 0.35 ? -1 : 0;
  const stepR = Math.sin(t * tau + Math.PI) > 0.35 ? -1 : 0;
  const emberGlow = Math.sin(t * tau * 2) > 0 ? '#ffb35c' : '#ff7b33';

  // Sombra no chão
  px(9, 28, 14, 2, 'rgba(12, 20, 14, 0.45)');

  // Botinhas
  px(10, 25 + stepL, 4, 3, '#3b2314');
  px(11, 25 + stepL, 2, 1, '#6b4226');
  px(18, 25 + stepR, 4, 3, '#3b2314');
  px(19, 25 + stepR, 2, 1, '#6b4226');

  // Túnica musgo + cinto dourado
  px(10, 18 + bob, 12, 7, '#22472e');
  px(11, 18 + bob, 10, 6, '#3b7a4f');
  px(12, 19 + bob, 3, 4, '#56a36c');
  px(10, 22 + bob, 12, 2, '#5c3a21');
  px(15, 22 + bob, 2, 2, '#f2c14e');

  // Rosto fofo + bochechas
  px(11, 12 + bob, 10, 6, '#e8b082');
  px(12, 13 + bob, 8, 4, '#f7cba4');
  px(13, 14 + bob, 1, 2, '#1f1612');
  px(18, 14 + bob, 1, 2, '#1f1612');
  px(12, 15 + bob, 1, 1, '#e87a7a');
  px(19, 15 + bob, 1, 1, '#e87a7a');

  // Barba branca fofa
  px(10, 16 + bob, 12, 3, '#d9dfd8');
  px(11, 16 + bob, 10, 3, '#f6f8f5');
  px(12, 19 + bob, 8, 2, '#f6f8f5');
  px(14, 21 + bob, 4, 1, '#d9dfd8');

  // Chapéu pontudo vermelho-terracota com contorno escuro
  px(9, 11 + bob, 14, 2, '#6e1f1c');
  px(10, 10 + bob, 12, 2, '#c84238');
  px(11, 8 + bob, 10, 2, '#c84238');
  px(12, 6 + bob, 8, 2, '#df5c4f');
  px(13, 4 + bob, 6, 2, '#df5c4f');
  px(14, 2 + bob, 4, 2, '#f07b6c');
  px(15, 1 + bob, 2, 1, '#c84238');
  px(12, 7 + bob, 2, 2, '#f7a194');

  // Cachimbo + brasa + fumacinha em loop perfeito
  px(20, 16 + bob, 4, 1, '#6b4226');
  px(23, 15 + bob, 2, 2, '#8c5832');
  px(23, 14 + bob, 2, 1, emberGlow);

  for (let i = 0; i < 3; i++) {
    const p = (t + i / 3) % 1;
    const sx = 24 + Math.sin(p * tau) * 1.4 + p * 1.5;
    const sy = 13 - p * 9;
    const alpha = Math.sin(p * Math.PI) * 0.85;
    const size = p < 0.55 ? 2 : 1;
    px(sx, sy, size, size, `rgba(235, 248, 240, ${alpha.toFixed(2)})`);
  }
}
