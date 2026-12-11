import {
  PALETTE,
  bayerGlow,
  fillPoly,
  iso,
  isoBox,
  isoCheckerFloor,
  isoHologramCube,
  isoScreen,
  isoServerRack,
  isoWorker,
  pixelLine,
  px,
} from '../palette.js';

export const meta = {
  id: 'startup-hq',
  name: 'Startup HQ Command Deck Isométrico',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'startup', 'holograma', 'pixel-art'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 114;

  px(ctx, 0, 0, W, H, PALETTE.void);
  bayerGlow(ctx, 240, 140, 230, 130, PALETTE.steelAbyss, 0.55);

  const size = 118;
  const wallH = 104;

  // Back walls (dark cyberpunk steel with red accent strip lights like Reference 2)
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(size, 0, 0, ox, oy), iso(size, 0, wallH, ox, oy), iso(0, 0, wallH, ox, oy)],
    PALETTE.steelAbyss,
  );
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(0, size, 0, ox, oy), iso(0, size, wallH, ox, oy), iso(0, 0, wallH, ox, oy)],
    '#090e1a',
  );

  // Red security strip lights along pillars (Reference 2 motif)
  for (let z = 14; z < wallH - 12; z += 22) {
    const r1 = iso(size - 6, 0, z, ox, oy);
    const r2 = iso(0, size - 6, z, ox, oy);
    bayerGlow(ctx, r1[0], r1[1], 14, 9, PALETTE.redMid, 0.5);
    bayerGlow(ctx, r2[0], r2[1], 14, 9, PALETTE.redMid, 0.5);
    px(ctx, r1[0] - 2, r1[1], 5, 2, PALETTE.redBright);
    px(ctx, r2[0] - 2, r2[1], 5, 2, PALETTE.redBright);
  }

  // Giant Matrix / Analytics Wall Screens on upper back walls (Reference 2 top level!)
  const scrGlow = iso(48, 0, 74, ox, oy);
  bayerGlow(ctx, scrGlow[0], scrGlow[1], 68, 34, PALETTE.mintMid, 0.4);
  isoScreen(ctx, ox, oy, 10, 0, 56, 90, 38, 'left', '#051a14', PALETTE.mintBright, PALETTE.mintGlow, frame);

  const scrGlow2 = iso(0, 48, 74, ox, oy);
  bayerGlow(ctx, scrGlow2[0], scrGlow2[1], 56, 30, PALETTE.cyanMid, 0.35);
  isoScreen(ctx, ox, oy, 0, 12, 56, 86, 38, 'right', '#061524', PALETTE.cyanBright, PALETTE.cyanGlow, frame + 3);

  // Main Lower Floor Slab + Checkered Steel Grid
  isoBox(ctx, ox, oy, 0, 0, -8, size, size, 8, {
    top: PALETTE.steelAbyss,
    left: PALETTE.steelDark,
    right: PALETTE.void,
  });
  isoCheckerFloor(ctx, ox, oy, 10, 10, 11.8, '#0b1324', '#132036', PALETTE.ink);

  // Raised Upper Command Deck / Catwalk (gx: 0..64, gy: 0..64, gz: 26)
  isoBox(ctx, ox, oy, 2, 2, 24, 62, 62, 5, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.steelLight,
  });

  // Catwalk railings along front edges of raised deck
  for (let i = 4; i <= 62; i += 10) {
    const p1 = iso(i, 64, 29, ox, oy);
    const p2 = iso(i, 64, 38, ox, oy);
    pixelLine(ctx, p1[0], p1[1], p2[0], p2[1], PALETTE.steelLight);
    const q1 = iso(64, i, 29, ox, oy);
    const q2 = iso(64, i, 38, ox, oy);
    pixelLine(ctx, q1[0], q1[1], q2[0], q2[1], PALETTE.steelLight);
  }
  const railA = iso(2, 64, 38, ox, oy);
  const railB = iso(64, 64, 38, ox, oy);
  const railC = iso(64, 2, 38, ox, oy);
  pixelLine(ctx, railA[0], railA[1], railB[0], railB[1], PALETTE.steelHi);
  pixelLine(ctx, railB[0], railB[1], railC[0], railC[1], PALETTE.steelHi);

  // Server racks flanking upper deck
  isoServerRack(ctx, ox, oy, 4, 4, 29, 14, 12, 26, frame, PALETTE.cyanBright, PALETTE.mintBright);
  isoServerRack(ctx, ox, oy, 20, 4, 29, 14, 12, 26, frame + 2, PALETTE.mintBright, PALETTE.cyanBright);
  isoServerRack(ctx, ox, oy, 4, 20, 29, 12, 14, 26, frame + 4, PALETTE.cyanBright, PALETTE.redBright);

  // Dual Hologram Pedestals + Floating Cyan Wireframe Cubes (Reference 2 middle floor!)
  // Left Hologram (PROMPT core)
  isoBox(ctx, ox, oy, 24, 34, 29, 16, 16, 6, {
    top: PALETTE.cyanDark,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
    hi: PALETTE.cyanBright,
  });
  isoHologramCube(ctx, ox, oy, 26, 36, 38, 12, frame, PALETTE.cyanBright);

  // Right Hologram (DADOS core)
  isoBox(ctx, ox, oy, 44, 18, 29, 14, 14, 6, {
    top: PALETTE.mintDark,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
    hi: PALETTE.mintBright,
  });
  isoHologramCube(ctx, ox, oy, 46, 20, 38, 10, frame + 4, PALETTE.mintBright);

  // Lower Deck Dev Workstations (front-left and front-right)
  const stations = [
    [16, 76, '#38bdf8'],
    [44, 76, '#f472b6'],
    [78, 24, '#34d399'],
    [78, 54, '#fbbf24'],
    [78, 82, '#a78bfa'],
  ];
  for (let i = 0; i < stations.length; i++) {
    const [dx, dy, shirt] = stations[i];
    isoBox(ctx, ox, oy, dx, dy, 0, 20, 12, 13, {
      top: PALETTE.steelMid,
      left: PALETTE.steelDark,
      right: PALETTE.steelAbyss,
      hi: PALETTE.steelLight,
    });
    isoScreen(ctx, ox, oy, dx + 2, dy + 3, 14, 16, 7, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + i);
    isoWorker(ctx, ox, oy, dx + 7, dy + 13, 0, shirt, frame + i);
  }
}
