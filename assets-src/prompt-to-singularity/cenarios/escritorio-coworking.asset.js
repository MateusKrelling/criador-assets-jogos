import {
  gdtBg,
  gdtBookshelf,
  gdtBox,
  gdtChair,
  gdtCorkboard,
  gdtCutawayWalls,
  gdtFloor,
  gdtIso,
  gdtPlant,
  gdtPoly,
  gdtRack,
  gdtWindow,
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
  const frame = state.frameIndex ?? 0;
  const ox = 480;
  const oy = 178;
  const s = 2.3;

  gdtBg(ctx, W, H, '#080d18', '#0f192d');

  const sx = 112;
  const sy = 104;
  const wallH = 44;

  // 1. Floor + meeting room wood floor on right wing
  gdtFloor(ctx, ox, oy, s, sx, sy, 6, {
    top: '#163840',
    left: '#111b2b',
    right: '#0a101c',
    gridColor: '#1d4952',
    gridStep: 14,
  });

  const meetFloor = [
    gdtIso(78, 48, 0.3, ox, oy, s),
    gdtIso(sx, 48, 0.3, ox, oy, s),
    gdtIso(sx, sy, 0.3, ox, oy, s),
    gdtIso(78, sy, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, meetFloor, '#422c1d', '#2b1b12', 1.2);

  // 2. Cutaway back walls + night windows
  gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, 4, {
    cap: '#334155',
    leftWall: '#233044',
    rightWall: '#192436',
    baseboard: '#0f172a',
  });

  gdtWindow(ctx, ox, oy, s, 10, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 38, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 66, 0.3, 24, 22, 14, 'left');
  gdtWindow(ctx, ox, oy, s, 0.3, 12, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 40, 24, 22, 14, 'right');
  gdtWindow(ctx, ox, oy, s, 0.3, 68, 24, 22, 14, 'right');

  // 3. Back-wall furniture (lowest gx + gy first)
  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtBookshelf(ctx, ox, oy, s, 16, 4, 0, 'left');
  gdtRack(ctx, ox, oy, s, 36, 4, 0);
  gdtRack(ctx, ox, oy, s, 50, 4, 0);

  // Coffee counter on back-right wall
  gdtBox(ctx, ox, oy, s, 84, 6, 0, 22, 10, 13, {
    top: '#475569',
    left: '#334155',
    right: '#1e293b',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 90, 7, 13, 9, 7, 6, {
    top: '#64748b',
    left: '#1e293b',
    right: '#0f172a',
  });

  // 4. Back row of desks (well clear of the half-wall at gx=76!)
  // Desk 0: Player (Founder)
  gdtWorkstation(ctx, ox, oy, s, 14, 28, 0, { w: 22, d: 12, dual: true, screenColor: '#38bdf8' }, frame);
  gdtChair(ctx, ox, oy, s, 21, 42, 0);

  // Desk 1: Staff #1
  gdtWorkstation(ctx, ox, oy, s, 42, 28, 0, { w: 22, d: 12, dual: true, screenColor: '#34d399' }, frame);
  gdtChair(ctx, ox, oy, s, 49, 42, 0);

  // 5. Front-left desk (Staff #2) + corner plant
  gdtWorkstation(ctx, ox, oy, s, 14, 64, 0, { w: 22, d: 12, dual: true, screenColor: '#a78bfa' }, frame);
  gdtChair(ctx, ox, oy, s, 21, 78, 0);
  gdtPlant(ctx, ox, oy, s, 4, 92, 0);

  // 6. Half-wall partition (drawn AFTER all desks behind it, zero clipping!)
  gdtBox(ctx, ox, oy, s, 76, 48, 0, 3, 44, 24, {
    top: '#475569',
    left: '#273549',
    right: '#1c2738',
    shadow: true,
  });
  gdtCorkboard(ctx, ox, oy, s, 79.2, 54, 10, 16, 11, 'right');

  // 7. Meeting room conference table + chairs (in front of half-wall)
  gdtBox(ctx, ox, oy, s, 85, 62, 0, 18, 26, 11, {
    top: '#5c3a21',
    left: '#452b18',
    right: '#301d10',
    shadow: true,
  });
  for (let i = 0; i < 3; i++) {
    gdtBox(ctx, ox, oy, s, 80, 64 + i * 8, 0, 4.5, 4.5, 6.5, { top: '#334155', left: '#1e293b', right: '#0f172a' });
    gdtBox(ctx, ox, oy, s, 104, 64 + i * 8, 0, 4.5, 4.5, 6.5, { top: '#334155', left: '#1e293b', right: '#0f172a' });
  }
}
