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
  gdtRack,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'startup-hq',
  name: 'Startup HQ R&D Lab Noturno (Tycoon Dark)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['cenario', 'tycoon-dark', 'isometrico', 'startup'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? 0;
  const ox = 480;
  const oy = 176;
  const s = 2.3;

  gdtBg(ctx, W, H, '#0a0914', '#161329');

  const sx = 114;
  const sy = 108;
  const wallH = 46;

  // 1. Static floor + green lounge zone
  gdtFloor(ctx, ox, oy, s, sx, sy, 6, {
    top: '#242238',
    left: '#161424',
    right: '#0e0c18',
    gridColor: '#2f2c47',
    gridStep: 14,
  });

  const greenFloor = [
    gdtIso(0, 52, 0.3, ox, oy, s),
    gdtIso(38, 52, 0.3, ox, oy, s),
    gdtIso(38, sy, 0.3, ox, oy, s),
    gdtIso(0, sy, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, greenFloor, '#164236', '#103028', 1.2);

  // 2. Cutaway back walls
  gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, 4, {
    cap: '#475569',
    leftWall: '#592335',
    rightWall: '#421927',
    baseboard: '#290f18',
  });

  // 3. Wall-mounted whiteboard on back-left wall
  const wbPts = [
    gdtIso(44, 0.4, 14, ox, oy, s),
    gdtIso(88, 0.4, 14, ox, oy, s),
    gdtIso(88, 0.4, 38, ox, oy, s),
    gdtIso(44, 0.4, 38, ox, oy, s),
  ];
  gdtPoly(ctx, wbPts, '#0f172a', '#64748b', 2.2);
  gdtLine(ctx, gdtIso(48, 0.5, 31, ox, oy, s), gdtIso(78, 0.5, 31, ox, oy, s), '#38bdf8', 2);
  gdtLine(ctx, gdtIso(48, 0.5, 25, ox, oy, s), gdtIso(82, 0.5, 25, ox, oy, s), '#f472b6', 2);
  gdtLine(ctx, gdtIso(48, 0.5, 19, ox, oy, s), gdtIso(70, 0.5, 19, ox, oy, s), '#34d399', 2);

  // 4. Back-most objects (strict isometric back-to-front painter's order: lowest gx + gy first!)
  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtBookshelf(ctx, ox, oy, s, 20, 3, 0, 'left');
  gdtRack(ctx, ox, oy, s, 4, 18, 0);
  gdtRack(ctx, ox, oy, s, 4, 33, 0);
  gdtPlant(ctx, ox, oy, s, 102, 4, 0);

  // 5. Orange half-wall divider (drawn AFTER the racks behind it!)
  gdtBox(ctx, ox, oy, s, 0, 50, 0, 34, 3, 22, {
    top: '#475569',
    left: '#7c3f1d',
    right: '#5c2d13',
    shadow: true,
  });

  // 6. Row 1 desks (red R&D desks, clean spacing)
  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    44,
    18,
    0,
    { w: 24, d: 12, woodTop: '#7f1d1d', woodLeft: '#611616', woodRight: '#450f0f', dual: true, screenColor: '#f472b6' },
    frame,
  );
  gdtWorker(ctx, ox, oy, s, 52, 32, 0, { shirt: '#0ea5e9', hair: '#1e1b18', phase: 0 }, frame);

  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    76,
    18,
    0,
    { w: 24, d: 12, woodTop: '#7f1d1d', woodLeft: '#611616', woodRight: '#450f0f', dual: true, screenColor: '#38bdf8' },
    frame,
  );
  gdtWorker(ctx, ox, oy, s, 84, 32, 0, { shirt: '#a855f7', hair: '#92400e', phase: 1 }, frame);

  // 7. Green lounge area (foosball + neatly spaced beanbags, zero overlap!)
  gdtFoosball(ctx, ox, oy, s, 8, 64, 0);
  gdtBox(ctx, ox, oy, s, 10, 88, 0, 7, 7, 7, { top: '#10b981', left: '#059669', right: '#047857', shadow: true });
  gdtBox(ctx, ox, oy, s, 24, 88, 0, 7, 7, 7, { top: '#3b82f6', left: '#2563eb', right: '#1d4ed8', shadow: true });

  // 8. Row 2 desks (blue engineering desks, plenty of walkway space)
  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    44,
    58,
    0,
    { w: 24, d: 12, woodTop: '#1e3a8a', woodLeft: '#172554', woodRight: '#0f172a', dual: true, screenColor: '#34d399' },
    frame,
  );
  gdtWorker(ctx, ox, oy, s, 52, 72, 0, { shirt: '#f59e0b', hair: '#451a03', phase: 2 }, frame);

  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    76,
    58,
    0,
    { w: 24, d: 12, woodTop: '#1e3a8a', woodLeft: '#172554', woodRight: '#0f172a', dual: true, screenColor: '#38bdf8' },
    frame,
  );
  gdtWorker(ctx, ox, oy, s, 84, 72, 0, { shirt: '#10b981', hair: '#ca8a04', phase: 3 }, frame);

  // 9. Front accent beanbag in bottom-right corner
  gdtBox(ctx, ox, oy, s, 96, 92, 0, 7, 7, 7, { top: '#ec4899', left: '#db2777', right: '#be185d', shadow: true });
}
