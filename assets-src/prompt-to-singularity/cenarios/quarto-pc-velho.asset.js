import {
  PALETTE,
  bayerGlow,
  fillPoly,
  iso,
  isoBox,
  isoCheckerFloor,
  isoScreen,
  isoServerRack,
  pixelLine,
  px,
} from '../palette.js';

export const meta = {
  id: 'quarto-pc-velho',
  name: 'Quarto Retrô Isométrico',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'quarto', 'retro', 'pixel-art'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 116;

  // Deep atmospheric void background
  px(ctx, 0, 0, W, H, PALETTE.void);

  // Subtle ambient room vignette
  bayerGlow(ctx, 240, 145, 230, 130, PALETTE.steelAbyss, 0.55);

  const wallH = 98;
  const roomSize = 108;

  // Back-left wall (gx: 0..roomSize, gy: 0)
  const lw0 = iso(0, 0, 0, ox, oy);
  const lw1 = iso(roomSize, 0, 0, ox, oy);
  const lw2 = iso(roomSize, 0, wallH, ox, oy);
  const lw3 = iso(0, 0, wallH, ox, oy);
  fillPoly(ctx, [lw0, lw1, lw2, lw3], PALETTE.tealDark);

  // Vertical striped wallpaper on back-left wall (Reference 3 style)
  for (let gx = 4; gx < roomSize; gx += 6) {
    const a = iso(gx, 0, 4, ox, oy);
    const b = iso(gx + 2, 0, 4, ox, oy);
    const c = iso(gx + 2, 0, wallH - 2, ox, oy);
    const d = iso(gx, 0, wallH - 2, ox, oy);
    fillPoly(ctx, [a, b, c, d], PALETTE.tealMid, PALETTE.tealAbyss, 0.25);
  }

  // Back-right wall (gx: 0, gy: 0..roomSize)
  const rw0 = iso(0, 0, 0, ox, oy);
  const rw1 = iso(0, roomSize, 0, ox, oy);
  const rw2 = iso(0, roomSize, wallH, ox, oy);
  const rw3 = iso(0, 0, wallH, ox, oy);
  fillPoly(ctx, [rw0, rw1, rw2, rw3], PALETTE.tealAbyss);

  for (let gy = 4; gy < roomSize; gy += 6) {
    const a = iso(0, gy, 4, ox, oy);
    const b = iso(0, gy + 2, 4, ox, oy);
    const c = iso(0, gy + 2, wallH - 2, ox, oy);
    const d = iso(0, gy, wallH - 2, ox, oy);
    fillPoly(ctx, [a, b, c, d], PALETTE.tealDark, PALETTE.ink, 0.25);
  }

  // Wall corner & baseboard outlines
  pixelLine(ctx, lw0[0], lw0[1], lw3[0], lw3[1], PALETTE.ink);
  pixelLine(ctx, lw3[0], lw3[1], lw2[0], lw2[1], PALETTE.tealLight);
  pixelLine(ctx, rw3[0], rw3[1], rw2[0], rw2[1], PALETTE.tealMid);

  // Checkered dark isometric floor (Reference 3 style)
  isoCheckerFloor(ctx, ox, oy, 9, 9, 12, PALETTE.steelAbyss, PALETTE.steelDark, PALETTE.ink);

  // Floor slab thickness
  isoBox(ctx, ox, oy, 0, 0, -8, roomSize, roomSize, 8, {
    top: PALETTE.steelAbyss,
    left: PALETTE.steelDark,
    right: PALETTE.void,
    outline: PALETTE.ink,
  });
  // Re-draw checkered floor on top of slab
  isoCheckerFloor(ctx, ox, oy, 9, 9, 12, '#0c1526', '#16263d', PALETTE.ink);

  // Night city window on back-left wall (gx: 56..96, gz: 36..80)
  const winPts = [
    iso(56, 0, 36, ox, oy),
    iso(96, 0, 36, ox, oy),
    iso(96, 0, 80, ox, oy),
    iso(56, 0, 80, ox, oy),
  ];
  fillPoly(ctx, winPts, PALETTE.purpleDark);
  // Sunset/cyberpunk horizon bands inside window
  fillPoly(
    ctx,
    [
      iso(57, 0, 37, ox, oy),
      iso(95, 0, 37, ox, oy),
      iso(95, 0, 52, ox, oy),
      iso(57, 0, 52, ox, oy),
    ],
    PALETTE.magentaDark,
    PALETTE.goldMid,
    0.25,
  );
  // Tiny distant skyline silhouettes + glowing windows
  for (let bx = 59; bx < 92; bx += 7) {
    const bh = 12 + ((bx * 5) % 18);
    fillPoly(
      ctx,
      [
        iso(bx, 0, 37, ox, oy),
        iso(bx + 5, 0, 37, ox, oy),
        iso(bx + 5, 0, 37 + bh, ox, oy),
        iso(bx, 0, 37 + bh, ox, oy),
      ],
      PALETTE.steelAbyss,
    );
    const wDot = iso(bx + 2, 0, 41 + (bh % 8), ox, oy);
    px(ctx, wDot[0], wDot[1], 2, 1, (bx + frame) % 3 === 0 ? PALETTE.cyanBright : PALETTE.goldBright);
  }
  // Window frame & mullions
  pixelLine(ctx, winPts[0][0], winPts[0][1], winPts[1][0], winPts[1][1], PALETTE.steelLight);
  pixelLine(ctx, winPts[1][0], winPts[1][1], winPts[2][0], winPts[2][1], PALETTE.steelLight);
  pixelLine(ctx, winPts[2][0], winPts[2][1], winPts[3][0], winPts[3][1], PALETTE.steelLight);
  pixelLine(ctx, winPts[3][0], winPts[3][1], winPts[0][0], winPts[0][1], PALETTE.steelLight);
  const wm1 = iso(76, 0, 36, ox, oy);
  const wm2 = iso(76, 0, 80, ox, oy);
  pixelLine(ctx, wm1[0], wm1[1], wm2[0], wm2[1], PALETTE.steelMid);
  const wh1 = iso(56, 0, 58, ox, oy);
  const wh2 = iso(96, 0, 58, ox, oy);
  pixelLine(ctx, wh1[0], wh1[1], wh2[0], wh2[1], PALETTE.steelMid);

  // Posters on back-right wall
  const p1 = [iso(0, 14, 48, ox, oy), iso(0, 32, 48, ox, oy), iso(0, 32, 76, ox, oy), iso(0, 14, 76, ox, oy)];
  fillPoly(ctx, p1, PALETTE.magentaDark, PALETTE.magentaMid, 0.3);
  pixelLine(ctx, p1[0][0], p1[0][1], p1[1][0], p1[1][1], PALETTE.ink);
  pixelLine(ctx, p1[1][0], p1[1][1], p1[2][0], p1[2][1], PALETTE.ink);
  pixelLine(ctx, p1[2][0], p1[2][1], p1[3][0], p1[3][1], PALETTE.ink);
  pixelLine(ctx, p1[3][0], p1[3][1], p1[0][0], p1[0][1], PALETTE.ink);

  const p2 = [iso(0, 40, 50, ox, oy), iso(0, 58, 50, ox, oy), iso(0, 58, 78, ox, oy), iso(0, 40, 78, ox, oy)];
  fillPoly(ctx, p2, PALETTE.cyanDark, PALETTE.cyanMid, 0.35);
  pixelLine(ctx, p2[0][0], p2[0][1], p2[1][0], p2[1][1], PALETTE.ink);
  pixelLine(ctx, p2[1][0], p2[1][1], p2[2][0], p2[2][1], PALETTE.ink);
  pixelLine(ctx, p2[2][0], p2[2][1], p2[3][0], p2[3][1], PALETTE.ink);
  pixelLine(ctx, p2[3][0], p2[3][1], p2[0][0], p2[0][1], PALETTE.ink);

  // Warm Bayer dither glow behind CRT monitor (Reference 3 signature look!)
  const crtGlowCenter = iso(28, 12, 34, ox, oy);
  const pulse = 0.55 + Math.sin((frame / 8) * Math.PI * 2) * 0.08;
  bayerGlow(ctx, crtGlowCenter[0], crtGlowCenter[1], 56, 46, PALETTE.goldMid, pulse);
  bayerGlow(ctx, crtGlowCenter[0], crtGlowCenter[1], 34, 28, PALETTE.goldBright, pulse * 0.85);

  // Cyan dither glow near Data NAS on desk
  const nasGlow = iso(58, 12, 28, ox, oy);
  bayerGlow(ctx, nasGlow[0], nasGlow[1], 30, 24, PALETTE.cyanMid, 0.45);

  // Isometric Bed on back-right / left-front area (gx: 4..34, gy: 54..98)
  isoBox(ctx, ox, oy, 4, 54, 0, 32, 46, 12, {
    top: PALETTE.woodLight,
    left: PALETTE.woodMid,
    right: PALETTE.woodDark,
    hi: PALETTE.woodHi,
  });
  // Mattress + blanket
  isoBox(ctx, ox, oy, 6, 56, 12, 28, 42, 6, {
    top: PALETTE.steelMid,
    left: PALETTE.magentaDark,
    right: PALETTE.purpleDark,
    topDither: PALETTE.magentaMid,
    ditherDensity: 0.25,
  });
  // Pillow
  isoBox(ctx, ox, oy, 8, 58, 18, 22, 12, 5, {
    top: PALETTE.beigeHi,
    left: PALETTE.beigeLight,
    right: PALETTE.beigeMid,
  });

  // Main Desk along back-left wall (gx: 8..74, gy: 4..26)
  // Desk legs / drawers
  isoBox(ctx, ox, oy, 10, 6, 0, 14, 18, 20, {
    top: PALETTE.woodLight,
    left: PALETTE.woodMid,
    right: PALETTE.woodDark,
  });
  isoBox(ctx, ox, oy, 56, 6, 0, 16, 18, 20, {
    top: PALETTE.woodLight,
    left: PALETTE.woodMid,
    right: PALETTE.woodDark,
  });
  // PC Tower under desk with blinking LEDs (drawn before desk top for correct z-order)
  isoBox(ctx, ox, oy, 40, 8, 0, 10, 14, 19, {
    top: PALETTE.beigeMid,
    left: PALETTE.beigeLight,
    right: PALETTE.beigeDark,
  });
  const pcLed = iso(44, 22, 13, ox, oy);
  px(ctx, pcLed[0], pcLed[1], 2, 1, frame % 2 === 0 ? PALETTE.mintBright : PALETTE.mintDark);
  px(ctx, pcLed[0], pcLed[1] + 3, 2, 1, frame % 4 < 2 ? PALETTE.goldBright : PALETTE.redMid);

  // Desk top surface (magenta/amber rim lit like Reference 3)
  isoBox(ctx, ox, oy, 8, 4, 20, 66, 22, 4, {
    top: PALETTE.magentaMid,
    left: PALETTE.woodMid,
    right: PALETTE.woodDark,
    hi: PALETTE.goldBright,
    topDither: PALETTE.woodLight,
    ditherDensity: 0.4,
  });

  // Desk Lamp tucked at back-left end of desk
  isoBox(ctx, ox, oy, 9, 5, 24, 5, 5, 13, {
    top: PALETTE.goldGlow,
    left: PALETTE.goldBright,
    right: PALETTE.goldMid,
  });

  // Chunky Retro CRT Monitor on desk (gx: 18..40, gy: 6..20, gz: 24..44)
  // Rear CRT housing
  isoBox(ctx, ox, oy, 20, 6, 26, 18, 10, 16, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
  });
  // Front CRT bezel (magenta/indigo shaded like Reference 3)
  isoBox(ctx, ox, oy, 18, 10, 24, 22, 10, 20, {
    top: PALETTE.steelLight,
    left: PALETTE.magentaMid,
    right: PALETTE.steelDark,
    hi: PALETTE.cyanBright,
  });
  // Glowing warm CRT screen face (left-front face)
  isoScreen(ctx, ox, oy, 20, 20, 27, 17, 14, 'left', PALETTE.goldGlow, PALETTE.goldMid, PALETTE.cyanDark, frame);

  // Mechanical Keyboard + Mouse
  isoBox(ctx, ox, oy, 22, 21, 24, 14, 4, 2, {
    top: PALETTE.beigeHi,
    left: PALETTE.beigeMid,
    right: PALETTE.beigeDark,
  });
  isoBox(ctx, ox, oy, 38, 21, 24, 3, 3, 2, {
    top: PALETTE.beigeLight,
    left: PALETTE.beigeMid,
    right: PALETTE.beigeDark,
  });

  // Data NAS / Drive Array right next to CRT (gx: 50..66, gy: 8..18, gz: 24..36)
  isoBox(ctx, ox, oy, 50, 8, 24, 16, 12, 13, {
    top: PALETTE.steelLight,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
    hi: PALETTE.cyanBright,
  });
  isoScreen(ctx, ox, oy, 52, 20, 26, 12, 9, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.mintBright, frame + 2);

  // Office Chair in front of desk
  isoBox(ctx, ox, oy, 26, 32, 0, 12, 12, 11, {
    top: PALETTE.steelLight,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
  });
  isoBox(ctx, ox, oy, 26, 40, 11, 12, 4, 12, {
    top: PALETTE.magentaMid,
    left: PALETTE.magentaDark,
    right: PALETTE.purpleDark,
  });

  // Mini Server Rack in right corner (gx: 86..102, gy: 8..24)
  isoServerRack(ctx, ox, oy, 86, 8, 0, 16, 16, 46, frame, PALETTE.cyanBright, PALETTE.mintBright);

  // Cables snaking on the floor from desk to server rack
  const c1 = iso(54, 24, 1, ox, oy);
  const c2 = iso(72, 28, 1, ox, oy);
  const c3 = iso(86, 22, 1, ox, oy);
  pixelLine(ctx, c1[0], c1[1], c2[0], c2[1], PALETTE.cyanDark);
  pixelLine(ctx, c2[0], c2[1], c3[0], c3[1], PALETTE.cyanMid);
}
