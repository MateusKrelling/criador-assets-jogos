import {
  gdtBg,
  gdtBookshelf,
  gdtBox,
  gdtCorkboard,
  gdtCutawayWalls,
  gdtFloor,
  gdtIso,
  gdtLine,
  gdtPoly,
  gdtRack,
  gdtWindow,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'quarto-pc-velho',
  name: 'Quarto Dev Noturno (Tycoon Dark)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['cenario', 'tycoon-dark', 'isometrico', 'quarto'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 188;
  const s = 2.45;

  gdtBg(ctx, W, H, '#080c17', '#0e1629');

  const size = 96;
  const wallH = 48;

  // Static dark slate floor
  gdtFloor(ctx, ox, oy, s, size, size, 6, {
    top: '#1e293b',
    left: '#131b2b',
    right: '#0c121f',
    gridColor: '#263348',
    gridStep: 16,
  });

  // Dark olive/teal cozy bedroom walls
  gdtCutawayWalls(ctx, ox, oy, s, size, size, wallH, 4, {
    cap: '#334155',
    leftWall: '#253a38',
    rightWall: '#1b2c2b',
    edgeLeft: '#263244',
    edgeRight: '#1a2332',
    baseboard: '#132020',
  });

  // Night window on back-left wall
  gdtWindow(ctx, ox, oy, s, 56, 0.3, 18, 30, 20, 'left');

  // Door on back-right wall
  const doorPts = [
    gdtIso(0.2, 58, 0, ox, oy, s),
    gdtIso(0.2, 76, 0, ox, oy, s),
    gdtIso(0.2, 76, 34, ox, oy, s),
    gdtIso(0.2, 58, 34, ox, oy, s),
  ];
  gdtPoly(ctx, doorPts, '#334155', '#0f172a', 2);

  // Corkboard & Chalkboard (static!)
  gdtCorkboard(ctx, ox, oy, s, 0.4, 30, 18, 16, 13, 'right');
  const cbPts = [
    gdtIso(12, 0.4, 18, ox, oy, s),
    gdtIso(36, 0.4, 18, ox, oy, s),
    gdtIso(36, 0.4, 35, ox, oy, s),
    gdtIso(12, 0.4, 35, ox, oy, s),
  ];
  gdtPoly(ctx, cbPts, '#0f172a', '#475569', 2);
  gdtLine(ctx, gdtIso(16, 0.5, 29, ox, oy, s), gdtIso(31, 0.5, 29, ox, oy, s), '#38bdf8', 1.6);
  gdtLine(ctx, gdtIso(16, 0.5, 24, ox, oy, s), gdtIso(27, 0.5, 24, ox, oy, s), '#34d399', 1.6);

  // Deep teal rug under desk
  const rugOuter = [
    gdtIso(16, 22, 0.3, ox, oy, s),
    gdtIso(52, 22, 0.3, ox, oy, s),
    gdtIso(52, 60, 0.3, ox, oy, s),
    gdtIso(16, 60, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, rugOuter, '#134e4a', '#0f766e', 1.2);
  const rugInner = [
    gdtIso(22, 28, 0.4, ox, oy, s),
    gdtIso(46, 28, 0.4, ox, oy, s),
    gdtIso(46, 54, 0.4, ox, oy, s),
    gdtIso(22, 54, 0.4, ox, oy, s),
  ];
  gdtPoly(ctx, rugInner, '#115e59');

  // Bookshelf + Mini home-server rack in corner
  gdtBookshelf(ctx, ox, oy, s, 2, 10, 0, 'right');
  gdtRack(ctx, ox, oy, s, 80, 6, 0);

  // Cozy dark bed on the right side
  gdtBox(ctx, ox, oy, s, 60, 44, 0, 30, 44, 10, {
    top: '#473022',
    left: '#3b261a',
    right: '#2b1b12',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 62, 46, 10, 26, 40, 4.5, {
    top: '#312e81',
    left: '#3730a3',
    right: '#1e1b4b',
  });
  gdtBox(ctx, ox, oy, s, 64, 48, 14.5, 20, 10, 3.5, {
    top: '#94a3b8',
    left: '#64748b',
    right: '#475569',
  });

  // Main Dev Desk + Retro PC (animated monitor!) + Founder NPC (animated!)
  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    22,
    26,
    0,
    { w: 24, d: 13, retro: true, screenBg: '#083344', screenColor: '#38bdf8' },
    frame,
  );
  // Warm desk lamp on corner
  gdtBox(ctx, ox, oy, s, 24, 28, 12.2, 3.5, 3.5, 8, {
    top: '#fbbf24',
    left: '#d97706',
    right: '#b45309',
  });
  // Founder typing
  gdtWorker(
    ctx,
    ox,
    oy,
    s,
    30,
    41,
    0,
    { shirt: '#2563eb', hair: '#c2410c', skin: '#e8b896', phase: 0 },
    frame,
  );
}
