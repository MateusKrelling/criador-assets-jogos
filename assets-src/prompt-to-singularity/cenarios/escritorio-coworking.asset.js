import {
  PALETTE,
  bayerGlow,
  fillPoly,
  iso,
  isoBox,
  isoCheckerFloor,
  isoScreen,
  isoServerRack,
  isoWorker,
  pixelLine,
  px,
} from '../palette.js';

export const meta = {
  id: 'escritorio-coworking',
  name: 'Escritório Coworking Isométrico',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'escritorio', 'coworking', 'pixel-art'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 98;

  px(ctx, 0, 0, W, H, PALETTE.void);
  bayerGlow(ctx, 240, 145, 240, 130, PALETTE.steelAbyss, 0.55);

  const size = 120;
  const wallH = 92;

  // Back-left wall (dark paneled tech office)
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(size, 0, 0, ox, oy), iso(size, 0, wallH, ox, oy), iso(0, 0, wallH, ox, oy)],
    PALETTE.steelDark,
  );
  // Wall panels + red/cyan accent strips (Reference 2 style)
  for (let gx = 10; gx < size; gx += 20) {
    const a = iso(gx, 0, 0, ox, oy);
    const b = iso(gx, 0, wallH, ox, oy);
    pixelLine(ctx, a[0], a[1], b[0], b[1], PALETTE.steelAbyss);
    const led = iso(gx + 6, 0, wallH - 12, ox, oy);
    px(ctx, led[0], led[1], 4, 2, PALETTE.cyanBright);
  }

  // Back-right wall
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(0, size, 0, ox, oy), iso(0, size, wallH, ox, oy), iso(0, 0, wallH, ox, oy)],
    PALETTE.steelAbyss,
  );

  // Large panoramic night-city windows on back-left wall
  for (let wx = 12; wx <= 84; wx += 36) {
    const wp = [
      iso(wx, 0, 28, ox, oy),
      iso(wx + 28, 0, 28, ox, oy),
      iso(wx + 28, 0, 74, ox, oy),
      iso(wx, 0, 74, ox, oy),
    ];
    fillPoly(ctx, wp, '#091124', PALETTE.cyanDark, 0.2);
    for (let bx = wx + 2; bx < wx + 24; bx += 6) {
      const bh = 10 + ((bx * 3) % 24);
      fillPoly(
        ctx,
        [
          iso(bx, 0, 29, ox, oy),
          iso(bx + 4, 0, 29, ox, oy),
          iso(bx + 4, 0, 29 + bh, ox, oy),
          iso(bx, 0, 29 + bh, ox, oy),
        ],
        PALETTE.void,
      );
      const dot = iso(bx + 1, 0, 33 + (bh % 9), ox, oy);
      px(ctx, dot[0], dot[1], 2, 1, (bx + frame) % 3 === 0 ? PALETTE.cyanBright : PALETTE.mintBright);
    }
    pixelLine(ctx, wp[0][0], wp[0][1], wp[1][0], wp[1][1], PALETTE.steelLight);
    pixelLine(ctx, wp[1][0], wp[1][1], wp[2][0], wp[2][1], PALETTE.steelLight);
    pixelLine(ctx, wp[2][0], wp[2][1], wp[3][0], wp[3][1], PALETTE.steelLight);
    pixelLine(ctx, wp[3][0], wp[3][1], wp[0][0], wp[0][1], PALETTE.steelLight);
  }

  // Whiteboard & analytics display on back-right wall
  isoScreen(ctx, ox, oy, 0, 24, 34, 46, 30, 'right', PALETTE.steelDark, PALETTE.mintBright, PALETTE.cyanBright, frame);

  // Floor slab + checkered dark-slate floor
  isoBox(ctx, ox, oy, 0, 0, -8, size, size, 8, {
    top: PALETTE.steelAbyss,
    left: PALETTE.steelDark,
    right: PALETTE.void,
  });
  isoCheckerFloor(ctx, ox, oy, 10, 10, 12, '#0d1628', '#142138', PALETTE.ink);

  // Ambient cyan pools under workstation rows
  const g1 = iso(44, 44, 10, ox, oy);
  bayerGlow(ctx, g1[0], g1[1], 70, 42, PALETTE.cyanMid, 0.35);
  const g2 = iso(72, 72, 10, ox, oy);
  bayerGlow(ctx, g2[0], g2[1], 65, 38, PALETTE.cyanMid, 0.3);

  // Row 1 of Coworking Desks (back row) with dual cyan monitors + workers
  const deskCoords = [
    [16, 20, '#3b82f6'],
    [46, 20, '#10b981'],
    [16, 54, '#f59e0b'],
    [46, 54, '#ec4899'],
    [16, 86, '#a78bfa'],
    [46, 86, '#22d3ee'],
  ];

  for (let i = 0; i < deskCoords.length; i++) {
    const [dx, dy, shirt] = deskCoords[i];
    // Desk body
    isoBox(ctx, ox, oy, dx, dy, 0, 22, 12, 14, {
      top: PALETTE.steelMid,
      left: PALETTE.steelDark,
      right: PALETTE.steelAbyss,
      hi: PALETTE.steelLight,
    });
    // Dual glowing monitors
    isoBox(ctx, ox, oy, dx + 2, dy + 2, 14, 8, 2, 8, {
      top: PALETTE.steelLight,
      left: PALETTE.cyanBright,
      right: PALETTE.cyanDark,
    });
    isoBox(ctx, ox, oy, dx + 12, dy + 2, 14, 8, 2, 8, {
      top: PALETTE.steelLight,
      left: PALETTE.cyanBright,
      right: PALETTE.cyanDark,
    });
    isoScreen(ctx, ox, oy, dx + 2, dy + 4, 15, 8, 6, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + i);
    isoScreen(ctx, ox, oy, dx + 12, dy + 4, 15, 8, 6, 'left', PALETTE.cyanDark, PALETTE.mintBright, PALETTE.cyanGlow, frame + i + 2);
    // Worker sitting at desk
    isoWorker(ctx, ox, oy, dx + 8, dy + 13, 0, shirt, frame + i);
  }

  // GPU Server Racks lined up on the right side (gx: 86..114, gy: 12..82)
  isoServerRack(ctx, ox, oy, 92, 12, 0, 16, 14, 42, frame, PALETTE.cyanBright, PALETTE.mintBright);
  isoServerRack(ctx, ox, oy, 92, 32, 0, 16, 14, 42, frame + 2, PALETTE.cyanBright, PALETTE.goldBright);
  isoServerRack(ctx, ox, oy, 92, 52, 0, 16, 14, 42, frame + 4, PALETTE.mintBright, PALETTE.cyanBright);

  // Coffee bar & lounge table in front-right corner
  isoBox(ctx, ox, oy, 86, 82, 0, 22, 18, 16, {
    top: PALETTE.woodLight,
    left: PALETTE.woodMid,
    right: PALETTE.woodDark,
    hi: PALETTE.woodHi,
  });
  // Espresso machine
  isoBox(ctx, ox, oy, 90, 86, 16, 8, 8, 9, {
    top: PALETTE.metalWhite,
    left: PALETTE.redMid,
    right: PALETTE.redDark,
  });
}
