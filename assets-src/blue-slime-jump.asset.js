/**
 * Asset 2D Pixel Art Animado: Slime Azul pulando (8 frames em loop perfeito).
 */

export const meta = {
  id: 'blue-slime-jump',
  name: 'Blue Slime (Jump)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 10,
  frames: 8,
  tags: ['pixel-art', 'rpg', 'enemy', 'slime', 'blue', 'jump', 'animated'],
  description: 'Slime azul 32x32 em pixel art com animação completa de pulo (squash, salto, ápice, queda e aterrissagem).',
};

const PALETTE = {
  '.': null,
  'O': '#0c2340', // contorno azul escuro
  'D': '#1d4ed8', // sombra
  'B': '#3b82f6', // azul principal
  'L': '#93c5fd', // brilho médio
  'H': '#eff6ff', // especular
  'E': '#091526', // olho
  'W': '#ffffff', // brilho do olho
};

const SPRITE_SQUASH = [
  '....OOOOOOOO....',
  '..OOBBBBBBBBOO..',
  '.OBBLLBBBBBBBBO.',
  'OBBLHBBBBBBBBBBO',
  'OBBBEWBBBBEWBBBO',
  'OBBBBBBBBBBBBBBO',
  'ODBBBBBBBBBBBBDO',
  '.ODDDDDDDDDDDDO.',
  '..OOOOOOOOOOOO..',
];

const SPRITE_NEUTRAL = [
  '.....OOOOOO.....',
  '...OOBBBBBBOO...',
  '..OBBLLBBBBBO...',
  '.OBBLHBBBBBBBO..',
  '.OBBLLBBBBBBBO..',
  '.OBBBBBBBBBBBBO.',
  '.OBBEWBBBBEWBBO.',
  '.OBBEBBBBBEBBBO.',
  '.ODBBBBBBBBBBDO.',
  '..ODDDDDDDDDDO..',
  '...OOOOOOOOOO...',
];

const SPRITE_STRETCH = [
  '.....OOOOOO.....',
  '....OBBBBBBO....',
  '...OBBLLBBBO....',
  '..OBBLHBBBBBO...',
  '..OBBLLBBBBBO...',
  '..OBBBBBBBBBO...',
  '..OBBEWBBEWBO...',
  '..OBBEBBBEBBO...',
  '..OBBBBBBBBBO...',
  '..ODBBBBBBBDO...',
  '...ODDDDDDDO....',
  '....OOOOOOOO....',
];

const SPRITE_AIR = [
  '....OOOOOOOO....',
  '..OOBBBBBBBBOO..',
  '.OBBLLBBBBBBBBO.',
  '.OBBLHBBBBBBBBO.',
  '.OBBBBBBBBBBBBO.',
  '.OBBEWBBBBEWBBO.',
  '.OBBEBBBBBEBBBO.',
  '.ODBBBBBBBBBBDO.',
  '..ODDDDDDDDDDO..',
  '...OOOOOOOOOO...',
];

// Sequência de 8 frames: [sprite, offsetY (em pixels 16x16), largura da sombra]
const KEYFRAMES = [
  { sprite: SPRITE_NEUTRAL, y: 4, shadowW: 10 },
  { sprite: SPRITE_SQUASH,  y: 6, shadowW: 12 }, // antecipação
  { sprite: SPRITE_STRETCH, y: 2, shadowW: 8 },  // impulso
  { sprite: SPRITE_AIR,     y: 0, shadowW: 6 },  // subindo
  { sprite: SPRITE_AIR,     y: 0, shadowW: 5 },  // ápice
  { sprite: SPRITE_STRETCH, y: 2, shadowW: 7 },  // caindo
  { sprite: SPRITE_SQUASH,  y: 6, shadowW: 13 }, // aterrissagem
  { sprite: SPRITE_NEUTRAL, y: 4, shadowW: 10 }, // recuperação
];

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const kf = KEYFRAMES[state.frameIndex % KEYFRAMES.length];
  const scale = 2; // grid base 16x16 -> 32x32

  // Sombra dinâmica no chão (diminui quando o slime está no ar)
  const sw = kf.shadowW * scale;
  const sx = Math.round((state.width - sw) / 2);
  ctx.fillStyle = 'rgba(12, 35, 64, 0.35)';
  ctx.fillRect(sx, 28, sw, 2);

  // Desenha o slime
  helpers.drawPixelMatrix(kf.sprite, PALETTE, {
    offsetX: 0,
    offsetY: kf.y * scale,
    scale,
  });
}
