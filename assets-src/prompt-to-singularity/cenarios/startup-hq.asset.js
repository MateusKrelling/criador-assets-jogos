import {
  gdtBg,
  gdtBookshelf,
  gdtBox,
  gdtCutawayWalls,
  gdtFloor,
  gdtFoosball,
  gdtIso,
  gdtLine,
  gdtPlant,
  gdtPoly,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'startup-hq',
  name: 'Startup HQ R&D Lab (Estilo Tycoon)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'tycoon', 'isometrico', 'startup', 'lab'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 176;
  const s = 2.3;

  gdtBg(ctx, W, H, '#fff8eb', '#f5e2c4');

  const sx = 114;
  const sy = 108;
  const wallH = 46;

  // Sunny honey-yellow main floor (Ref 3 R&D Lab!)
  gdtFloor(ctx, ox, oy, s, sx, sy, 6, {
    top: '#f7c552',
    left: '#8d949e',
    right: '#6b727c',
    gridColor: 'rgba(180, 110, 20, 0.1)',
    gridStep: 14,
  });

  // Green lounge zone on front-left (gx: 0..38, gy: 52..108)
  const greenFloor = [
    gdtIso(0, 52, 0.3, ox, oy, s),
    gdtIso(38, 52, 0.3, ox, oy, s),
    gdtIso(38, sy, 0.3, ox, oy, s),
    gdtIso(0, sy, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, greenFloor, '#6bc784', '#4da364', 1.2);

  // Vibrant coral-red cutaway walls (Ref 3!)
  gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, 4, {
    cap: '#8c9299',
    leftWall: '#ef5b6c',
    rightWall: '#d94859',
    baseboard: '#b83546',
  });

  // Orange half-wall divider separating lounge
  gdtBox(ctx, ox, oy, s, 0, 50, 0, 36, 3, 24, {
    top: '#9aa0a6',
    left: '#f59e42',
    right: '#d97c26',
    shadow: true,
  });

  // Giant Whiteboard on back-left wall
  const wbPts = [
    gdtIso(44, 0.4, 12, ox, oy, s),
    gdtIso(88, 0.4, 12, ox, oy, s),
    gdtIso(88, 0.4, 38, ox, oy, s),
    gdtIso(44, 0.4, 38, ox, oy, s),
  ];
  gdtPoly(ctx, wbPts, '#f8fafc', '#94a3b8', 2.4);
  gdtLine(ctx, gdtIso(48, 0.5, 30, ox, oy, s), gdtIso(78, 0.5, 30, ox, oy, s), '#3b82f6', 2);
  gdtLine(ctx, gdtIso(48, 0.5, 24, ox, oy, s), gdtIso(82, 0.5, 24, ox, oy, s), '#ef4444', 2);
  gdtLine(ctx, gdtIso(48, 0.5, 18, ox, oy, s), gdtIso(70, 0.5, 18, ox, oy, s), '#10b981', 2);

  // R&D Lab sign on back-right wall
  const signPts = [
    gdtIso(0.4, 14, 28, ox, oy, s),
    gdtIso(0.4, 38, 28, ox, oy, s),
    gdtIso(0.4, 38, 38, ox, oy, s),
    gdtIso(0.4, 14, 38, ox, oy, s),
  ];
  gdtPoly(ctx, signPts, '#f8fafc', '#64748b', 2);

  // Bookshelf + Server Core Hub in upper-center
  gdtBookshelf(ctx, ox, oy, s, 26, 4, 0, 'left');
  gdtBox(ctx, ox, oy, s, 14, 16, 0, 14, 14, 22, {
    top: '#f1f5f9',
    left: '#38bdf8',
    right: '#0284c7',
    shadow: true,
  });

  // Colorful Lounge Foosball Table + Beanbag Cubes!
  gdtFoosball(ctx, ox, oy, s, 10, 74, 0);
  gdtBox(ctx, ox, oy, s, 44, 28, 0, 7, 7, 7, { top: '#4ade80', left: '#22c55e', right: '#16a34a', shadow: true });
  gdtBox(ctx, ox, oy, s, 44, 38, 0, 7, 7, 7, { top: '#60a5fa', left: '#3b82f6', right: '#2563eb', shadow: true });
  gdtBox(ctx, ox, oy, s, 96, 86, 0, 7, 7, 7, { top: '#f87171', left: '#ef4444', right: '#dc2626', shadow: true });

  // Modern Startup Desks (Red & Blue themed islands like Ref 3!)
  gdtWorkstation(ctx, ox, oy, s, 48, 22, 0, { w: 24, d: 12, woodTop: '#f87171', woodLeft: '#dc2626', woodRight: '#b91c1c', dual: true }, frame);
  gdtWorker(ctx, ox, oy, s, 56, 36, 0, { shirt: '#0ea5e9', hair: '#1e1b18', phase: 0 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 78, 22, 0, { w: 24, d: 12, woodTop: '#f87171', woodLeft: '#dc2626', woodRight: '#b91c1c', dual: true }, frame + 2);
  gdtWorker(ctx, ox, oy, s, 86, 36, 0, { shirt: '#a855f7', hair: '#92400e', phase: 1.4 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 48, 56, 0, { w: 24, d: 12, woodTop: '#60a5fa', woodLeft: '#2563eb', woodRight: '#1d4ed8', dual: true }, frame + 4);
  gdtWorker(ctx, ox, oy, s, 56, 70, 0, { shirt: '#f59e0b', hair: '#451a03', phase: 2.8 }, frame);

  gdtWorkstation(ctx, ox, oy, s, 78, 56, 0, { w: 24, d: 12, woodTop: '#60a5fa', woodLeft: '#2563eb', woodRight: '#1d4ed8', dual: true }, frame + 6);
  gdtWorker(ctx, ox, oy, s, 86, 70, 0, { shirt: '#10b981', hair: '#facc15', phase: 4.1 }, frame);

  // Green Screen Studio corner on right (Ref 3!)
  const gsPts = [
    gdtIso(108, 20, 0, ox, oy, s),
    gdtIso(108, 44, 0, ox, oy, s),
    gdtIso(108, 44, 24, ox, oy, s),
    gdtIso(108, 20, 24, ox, oy, s),
  ];
  gdtPoly(ctx, gsPts, '#22c55e', '#15803d', 2);

  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtPlant(ctx, ox, oy, s, 102, 4, 0);
}
