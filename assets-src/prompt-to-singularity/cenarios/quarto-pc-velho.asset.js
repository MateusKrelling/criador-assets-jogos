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
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'quarto-pc-velho',
  name: 'Garagem & Quarto Inicial (Estilo Tycoon)',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'tycoon', 'isometrico', 'quarto', 'garagem'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 188;
  const s = 2.45;

  gdtBg(ctx, W, H, '#fffaf0', '#f4e6c1');

  const size = 96;
  const wallH = 48;

  // Floor slab (light concrete garage/room floor)
  gdtFloor(ctx, ox, oy, s, size, size, 6, {
    top: '#cfd3d8',
    left: '#9aa0a8',
    right: '#767c85',
  });

  // Subtle concrete speckles
  ctx.fillStyle = 'rgba(100, 108, 120, 0.14)';
  for (let i = 0; i < 42; i++) {
    const gx = (i * 23 + 7) % (size - 8);
    const gy = (i * 37 + 11) % (size - 8);
    const p = gdtIso(gx, gy, 0.2, ox, oy, s);
    ctx.beginPath();
    ctx.ellipse(p[0], p[1], 4 + (i % 5), 2 + (i % 3), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cutaway sage-green walls (Game Dev Tycoon Garage vibe!)
  gdtCutawayWalls(ctx, ox, oy, s, size, size, wallH, 4, {
    cap: '#8c9299',
    leftWall: '#a9c47a',
    rightWall: '#93b064',
    edgeLeft: '#7c828a',
    edgeRight: '#636970',
    baseboard: '#7f9954',
  });

  // White paneled door on back-right wall (gx = 0, gy = 54..72)
  const doorPts = [
    gdtIso(0.2, 54, 0, ox, oy, s),
    gdtIso(0.2, 72, 0, ox, oy, s),
    gdtIso(0.2, 72, 34, ox, oy, s),
    gdtIso(0.2, 54, 34, ox, oy, s),
  ];
  gdtPoly(ctx, doorPts, '#e8ebef', '#7b818a', 2);
  // Door panels
  const dp1 = [
    gdtIso(0.3, 57, 19, ox, oy, s),
    gdtIso(0.3, 69, 19, ox, oy, s),
    gdtIso(0.3, 69, 31, ox, oy, s),
    gdtIso(0.3, 57, 31, ox, oy, s),
  ];
  gdtPoly(ctx, dp1, '#dce0e6', '#a4abb5', 1.2);

  // Corkboard on back-right wall
  gdtCorkboard(ctx, ox, oy, s, 0.4, 30, 18, 16, 13, 'right');

  // Chalkboard on back-left wall (Pong / Neural doodle)
  const cbPts = [
    gdtIso(10, 0.4, 18, ox, oy, s),
    gdtIso(34, 0.4, 18, ox, oy, s),
    gdtIso(34, 0.4, 35, ox, oy, s),
    gdtIso(10, 0.4, 35, ox, oy, s),
  ];
  gdtPoly(ctx, cbPts, '#232933', '#eef2f6', 2);
  gdtLine(ctx, gdtIso(22, 0.5, 19, ox, oy, s), gdtIso(22, 0.5, 34, ox, oy, s), 'rgba(255,255,255,0.6)', 1.5);
  const ballPos = gdtIso(16 + (frame % 4) * 3, 0.6, 25 + (frame % 2) * 3, ox, oy, s);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(ballPos[0], ballPos[1], 3, 3);

  // Toolboard / Diagram frame on back-left wall right side
  const tbPts = [
    gdtIso(62, 0.4, 18, ox, oy, s),
    gdtIso(88, 0.4, 18, ox, oy, s),
    gdtIso(88, 0.4, 36, ox, oy, s),
    gdtIso(62, 0.4, 36, ox, oy, s),
  ];
  gdtPoly(ctx, tbPts, '#f8fafc', '#854d27', 2.4);
  gdtLine(ctx, gdtIso(66, 0.5, 28, ox, oy, s), gdtIso(84, 0.5, 28, ox, oy, s), '#3b82f6', 2);
  gdtLine(ctx, gdtIso(66, 0.5, 23, ox, oy, s), gdtIso(80, 0.5, 23, ox, oy, s), '#10b981', 2);

  // Turquoise layered rug under the workspace (Ref 1 signature!)
  const rugOuter = [
    gdtIso(16, 24, 0.3, ox, oy, s),
    gdtIso(52, 24, 0.3, ox, oy, s),
    gdtIso(52, 62, 0.3, ox, oy, s),
    gdtIso(16, 62, 0.3, ox, oy, s),
  ];
  gdtPoly(ctx, rugOuter, '#65cfc2', '#47a89c', 1.2);
  const rugInner = [
    gdtIso(22, 30, 0.4, ox, oy, s),
    gdtIso(46, 30, 0.4, ox, oy, s),
    gdtIso(46, 56, 0.4, ox, oy, s),
    gdtIso(22, 56, 0.4, ox, oy, s),
  ];
  gdtPoly(ctx, rugInner, '#49b5a8');

  // Wooden Bookshelf against back-right corner
  gdtBookshelf(ctx, ox, oy, s, 2, 10, 0, 'right');

  // Garage Workbench Cabinets along back-left wall
  gdtBox(ctx, ox, oy, s, 44, 4, 0, 44, 14, 15, {
    top: '#d48d46',
    left: '#b87330',
    right: '#8f551e',
    shadow: true,
  });

  // Draped Blue Tarp over Retro Car / Server Prototype on right (Ref 1 homage!)
  gdtBox(ctx, ox, oy, s, 58, 36, 0, 30, 46, 13, {
    top: '#2b4594',
    left: '#21367a',
    right: '#17275c',
    shadow: true,
  });
  // Metallic front bumper peeking out
  gdtBox(ctx, ox, oy, s, 60, 79, 0, 26, 7, 9, {
    top: '#cbd5e1',
    left: '#94a3b8',
    right: '#64748b',
  });

  // Main Retro Workstation Desk on the turquoise rug
  gdtWorkstation(
    ctx,
    ox,
    oy,
    s,
    22,
    28,
    0,
    { w: 24, d: 13, retro: true, screenColor: '#38bdf8' },
    frame,
  );
  // Blue Trash Bin next to desk
  gdtBox(ctx, ox, oy, s, 14, 36, 0, 5, 5, 7, {
    top: '#e2e8f0',
    left: '#2563eb',
    right: '#1d4ed8',
    shadow: true,
  });
  // Ginger-haired indie founder typing at the PC!
  gdtWorker(
    ctx,
    ox,
    oy,
    s,
    30,
    43,
    0,
    { shirt: '#2b6cb0', hair: '#d9531e', skin: '#f6cca8' },
    frame,
  );
}
