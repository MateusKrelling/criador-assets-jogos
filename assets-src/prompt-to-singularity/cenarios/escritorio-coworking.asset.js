import {
  gdtBg,
  gdtBookshelf,
  gdtBox,
  gdtCorkboard,
  gdtCutawayWalls,
  gdtFloor,
  gdtIso,
  gdtPlant,
  gdtPoly,
  gdtWindow,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'escritorio-coworking',
  name: 'Escritório Coworking (Estilo Tycoon)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'tycoon', 'isometrico', 'escritorio', 'coworking'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 178;
  const s = 2.3;

  gdtBg(ctx, W, H, '#fffaf0', '#f3e5c0');

  const sx = 112;
  const sy = 104;
  const wallH = 44;

  // Turquoise carpet main floor (Ref 2 signature!)
  gdtFloor(ctx, ox, oy, s, sx, sy, 6, {
    top: '#3cb5a7',
    left: '#8e969e',
    right: '#6c737a',
    gridColor: 'rgba(255,255,255,0.08)',
    gridStep: 14,
  });

  // Meeting room wooden floor area on the right wing (gx: 72..112, gy: 42..104)
  const meetFloor = [
    gdtIso(72, 42, 0.3, ox, oy, s),
    gdtIso(sx, 42, 0.3, ox, oy, s),
    gdtIso(sx, sy, 0.3, ox, oy, s),
    gdtIso(72, sy, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, meetFloor, '#d9a05b', '#a87439', 1.2);

  // Butter-yellow / warm beige cutaway walls (Ref 2!)
  gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, 4, {
    cap: '#9aa0a6',
    leftWall: '#ebe0be',
    rightWall: '#dfd2ab',
    baseboard: '#b8aa82',
  });

  // High sky-blue windows along both back walls
  gdtWindow(ctx, ox, oy, s, 10, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 38, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 66, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 0.3, 12, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 40, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 68, 24, 22, 14, 'right');

  // Half-wall partition separating meeting room
  gdtBox(ctx, ox, oy, s, 70, 42, 0, 3, 44, 28, {
    top: '#9aa0a6',
    left: '#e6dbb8',
    right: '#d6c89e',
    shadow: true,
  });
  gdtCorkboard(ctx, ox, oy, s, 73.2, 48, 12, 16, 12, 'right');

  // Potted plants, Bookshelves & Water Cooler
  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtPlant(ctx, ox, oy, s, 4, 92, 0);
  gdtBookshelf(ctx, ox, oy, s, 16, 4, 0, 'left');
  gdtBookshelf(ctx, ox, oy, s, 34, 4, 0, 'left');
  // Water cooler
  gdtBox(ctx, ox, oy, s, 62, 5, 0, 6, 6, 14, {
    top: '#f8fafc',
    left: '#e2e8f0',
    right: '#cbd5e1',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 63, 6, 14, 4, 4, 6, {
    top: '#7dd3fc',
    left: '#38bdf8',
    right: '#0284c7',
  });
  // Coffee & Microwave counter
  gdtBox(ctx, ox, oy, s, 82, 6, 0, 22, 10, 13, {
    top: '#fef3c7',
    left: '#e5d5a7',
    right: '#c9b785',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 88, 7, 13, 9, 7, 6, {
    top: '#f8fafc',
    left: '#334155',
    right: '#1e293b',
  });

  // Central Mahogany Desk Island with 4 Animated Developers!
  gdtWorkstation(ctx, ox, oy, s, 22, 34, 0, { w: 22, d: 12, woodTop: '#a3572a', woodLeft: '#87451f', woodRight: '#693416', retro: true }, frame);
  gdtWorker(ctx, ox, oy, s, 29, 48, 0, { shirt: '#2563eb', hair: '#2d1e17', phase: 0 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 46, 34, 0, { w: 22, d: 12, woodTop: '#a3572a', woodLeft: '#87451f', woodRight: '#693416', retro: true }, frame + 2);
  gdtWorker(ctx, ox, oy, s, 53, 48, 0, { shirt: '#10b981', hair: '#6b3e26', phase: 1.5 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 22, 66, 0, { w: 22, d: 12, woodTop: '#a3572a', woodLeft: '#87451f', woodRight: '#693416', dual: true }, frame + 4);
  gdtWorker(ctx, ox, oy, s, 29, 80, 0, { shirt: '#ec4899', hair: '#1e1b18', phase: 3 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 46, 66, 0, { w: 22, d: 12, woodTop: '#a3572a', woodLeft: '#87451f', woodRight: '#693416', dual: true }, frame + 6);
  gdtWorker(ctx, ox, oy, s, 53, 80, 0, { shirt: '#f59e0b', hair: '#92400e', phase: 4.5 }, frame);

  // Meeting room conference table + chairs
  gdtBox(ctx, ox, oy, s, 82, 58, 0, 20, 28, 11, {
    top: '#b36b32',
    left: '#915424',
    right: '#703e18',
    shadow: true,
  });
  for (let i = 0; i < 3; i++) {
    gdtBox(ctx, ox, oy, s, 76, 60 + i * 9, 0, 5, 5, 7, {
      top: '#d97706',
      left: '#b45309',
      right: '#92400e',
    });
    gdtBox(ctx, ox, oy, s, 103, 60 + i * 9, 0, 5, 5, 7, {
      top: '#d97706',
      left: '#b45309',
      right: '#92400e',
    });
  }
}
