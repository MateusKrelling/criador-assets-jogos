/**
 * Exemplo 1 (2D Pixel Art Animado): Slime Esmeralda em loop de respiração/pulo.
 */

export const meta = {
  id: 'slime-idle',
  name: 'Emerald Slime (Idle)',
  category: 'characters',
  type: '2d',
  width: 32,
  height: 32,
  pixelArt: true,
  animated: true,
  fps: 8,
  frames: 6,
  tags: ['pixel-art', 'rpg', 'enemy', 'slime', 'animated'],
  description: 'Slime RPG 32x32 em pixel art com animação squash-and-stretch e piscar de olhos.',
};

const PALETTE = {
  '.': null,
  'O': '#0f2e1e', // contorno escuro
  'D': '#1b6e42', // sombra
  'G': '#2ecc71', // corpo principal
  'L': '#7bed9f', // brilho médio
  'H': '#eafff2', // especular
  'E': '#0b1914', // olho
  'S': 'rgba(15, 46, 30, 0.35)', // sombra no chão
};

const FRAME_NEUTRAL = [
  '................',
  '................',
  '.....OOOOOO.....',
  '...OOGGGGGGOO...',
  '..OGGLLGGGGGO...',
  '.OGGLHGGGGGGGO..',
  '.OGGLLGGGGGGGO..',
  '.OGGGGGGGGGGGGO.',
  '.OGGEGGGGGEGGGO.',
  '.OGGEGGGGGEGGGO.',
  '.OGGGGGGGGGGGGO.',
  '.ODGGGGGGGGGGDO.',
  '..ODDDDDDDDDDO..',
  '...OOOOOOOOOO...',
  '..SSSSSSSSSSSS..',
  '................',
];

const FRAME_SQUASH = [
  '................',
  '................',
  '................',
  '................',
  '....OOOOOOOO....',
  '..OOGGGGGGGGOO..',
  '.OGGLLGGGGGGGGO.',
  'OGGLHGGGGGGGGGGO',
  'OGGGEGGGGGEGGGGO',
  'OGGGGGGGGGGGGGGO',
  'ODGGGGGGGGGGGGDO',
  '.ODDDDDDDDDDDDO.',
  '..OOOOOOOOOOOO..',
  '.SSSSSSSSSSSSSS.',
  '................',
  '................',
];

const FRAME_STRETCH = [
  '.....OOOOOO.....',
  '....OGGGGGGO....',
  '...OGGLLGGGGO...',
  '..OGGLHGGGGGGO..',
  '..OGGLLGGGGGGO..',
  '..OGGGGGGGGGGO..',
  '..OGGEGGGGEGGO..',
  '..OGGEGGGGEGGO..',
  '..OGGGGGGGGGGO..',
  '..OGGGGGGGGGGO..',
  '..ODGGGGGGGGDO..',
  '...ODDDDDDDDO...',
  '....OOOOOOOO....',
  '................',
  '....SSSSSSSS....',
  '................',
];

const FRAME_BLINK = [
  '................',
  '................',
  '.....OOOOOO.....',
  '...OOGGGGGGOO...',
  '..OGGLLGGGGGO...',
  '.OGGLHGGGGGGGO..',
  '.OGGLLGGGGGGGO..',
  '.OGGGGGGGGGGGGO.',
  '.OGGGGGGGGGGGGO.',
  '.OGGEEGGGGEGGGO.',
  '.OGGGGGGGGGGGGO.',
  '.ODGGGGGGGGGGDO.',
  '..ODDDDDDDDDDO..',
  '...OOOOOOOOOO...',
  '..SSSSSSSSSSSS..',
  '................',
];

const SEQUENCE = [
  FRAME_NEUTRAL,
  FRAME_SQUASH,
  FRAME_NEUTRAL,
  FRAME_STRETCH,
  FRAME_NEUTRAL,
  FRAME_BLINK,
];

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const matrix = SEQUENCE[state.frameIndex % SEQUENCE.length];
  helpers.drawPixelMatrix(matrix, PALETTE, {
    offsetX: 0,
    offsetY: 0,
    scale: 2, // 16x16 * 2 = 32x32 pixel-perfect
  });
}
