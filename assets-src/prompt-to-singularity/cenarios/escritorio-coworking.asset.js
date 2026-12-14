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
  gdtRack,
  gdtWindow,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'escritorio-coworking',
  name: 'Escritório Coworking Noturno (Tycoon Dark)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['cenario', 'tycoon-dark', 'isometrico', 'escritorio'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 178;
  const s = 2.3;

  gdtBg(ctx, W, H, '#080d18', '#0f192d');

  const sx = 112;
  const sy = 104;
  const wallH = 44;

  // Deep petrol-teal office carpet floor (static, zero flicker)
  gdtFloor(ctx, ox, oy, s, sx, sy, 6, {
    top: '#163840',
    left: '#111b2b',
    right: '#0a101c',
    gridColor: '#1d4952',
    gridStep: 14,
  });

  // Dark walnut meeting room floor on right wing
  const meetFloor = [
    gdtIso(72, 42, 0.3, ox, oy, s),
    gdtIso(sx, 42, 0.3, ox, oy, s),
    gdtIso(sx, sy, 0.3, ox, oy, s),
    gdtIso(72, sy, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, meetFloor, '#422c1d', '#2b1b12', 1.2);

  // Dark slate-navy walls
  gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, 4, {
    cap: '#334155',
    leftWall: '#233044',
    rightWall: '#192436',
    baseboard: '#0f172a',
  });

  // High night-sky windows
  gdtWindow(ctx, ox, oy, s, 10, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 38, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 66, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 0.3, 12, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 40, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 68, 24, 22, 14, 'right');

  // Half-wall partition
  gdtBox(ctx, ox, oy, s, 70, 42, 0, 3, 44, 26, {
    top: '#475569',
    left: '#273549',
    right: '#1c2738',
    shadow: true,
  });
  gdtCorkboard(ctx, ox, oy, s, 73.2, 48, 11, 16, 12, 'right');

  // Plants, Bookshelves, GPU Racks & Coffee Counter
  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtPlant(ctx, ox, oy, s, 4, 92, 0);
  gdtBookshelf(ctx, ox, oy, s, 16, 4, 0, 'left');
  gdtRack(ctx, ox, oy, s, 36, 4, 0);
  gdtRack(ctx, ox, oy, s, 50, 4, 0);

  // Coffee counter
  gdtBox(ctx, ox, oy, s, 82, 6, 0, 22, 10, 13, {
    top: '#475569',
    left: '#334155',
    right: '#1e293b',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 88, 7, 13, 9, 7, 6, {
    top: '#64748b',
    left: '#1e293b',
    right: '#0f172a',
  });

  // Central Dark-Wood Desk Island with 4 Animated NPCs + Animated Monitors
  gdtWorkstation(ctx, ox, oy, s, 22, 34, 0, { w: 22, d: 12, dual: true, screenColor: '#38bdf8' }, frame);
  gdtWorker(ctx, ox, oy, s, 29, 48, 0, { shirt: '#2563eb', hair: '#2d1e17', phase: 0 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 46, 34, 0, { w: 22, d: 12, dual: true, screenColor: '#34d399' }, frame + 1);
  gdtWorker(ctx, ox, oy, s, 53, 48, 0, { shirt: '#10b981', hair: '#6b3e26', phase: 1 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 22, 66, 0, { w: 22, d: 12, dual: true, screenColor: '#38bdf8' }, frame + 2);
  gdtWorker(ctx, ox, oy, s, 29, 80, 0, { shirt: '#db2777', hair: '#1e1b18', phase: 2 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 46, 66, 0, { w: 22, d: 12, dual: true, screenColor: '#a78bfa' }, frame + 3);
  gdtWorker(ctx, ox, oy, s, 53, 80, 0, { shirt: '#d97706', hair: '#78350f', phase: 3 }, frame);

  // Conference table + dark chairs
  gdtBox(ctx, ox, oy, s, 82, 58, 0, 20, 28, 11, {
    top: '#5c3a21',
    left: '#452b18',
    right: '#301d10',
    shadow: true,
  });
  for (let i = 0; i < 3; i++) {
    gdtBox(ctx, ox, oy, s, 76, 60 + i * 9, 0, 5, 5, 7, { top: '#334155', left: '#1e293b', right: '#0f172a' });
    gdtBox(ctx, ox, oy, s, 103, 60 + i * 9, 0, 5, 5, 7, { top: '#334155', left: '#1e293b', right: '#0f172a' });
  }
}
