import {
  PALETTE,
  bayerGlow,
  fillPoly,
  iso,
  isoBox,
  isoScreen,
  pixelLine,
  px,
} from '../palette.js';

export const meta = {
  id: 'megacidade-datacenter',
  name: 'Megacidade Cyberpunk Data Center Isométrico',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'megacidade', 'cyberpunk', 'datacenter'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 118;

  // Deep cyberpunk night sky + subtle clouds
  px(ctx, 0, 0, W, H, '#080e1a');
  bayerGlow(ctx, 240, 80, 220, 95, '#132238', 0.5);

  // Isometric City Asphalt Road Grid (base plane)
  const roadPts = [
    iso(-40, -40, 0, ox, oy),
    iso(140, -40, 0, ox, oy),
    iso(140, 140, 0, ox, oy),
    iso(-40, 140, 0, ox, oy),
  ];
  fillPoly(ctx, roadPts, '#0d1524', '#131f33', 0.2);

  // Glowing wet-asphalt street reflections (Reference 1 signature look!)
  const ref1 = iso(38, 100, 0, ox, oy);
  bayerGlow(ctx, ref1[0], ref1[1], 52, 22, PALETTE.cyanMid, 0.35);
  const ref2 = iso(102, 56, 0, ox, oy);
  bayerGlow(ctx, ref2[0], ref2[1], 48, 20, PALETTE.magentaMid, 0.32);

  // Dashed lane lines along both avenues
  for (let i = -20; i < 126; i += 14) {
    const a1 = iso(i, 102, 0, ox, oy);
    const a2 = iso(i + 7, 102, 0, ox, oy);
    pixelLine(ctx, a1[0], a1[1], a2[0], a2[1], PALETTE.steelLight);
    const b1 = iso(102, i, 0, ox, oy);
    const b2 = iso(102, i + 7, 0, ox, oy);
    pixelLine(ctx, b1[0], b1[1], b2[0], b2[1], PALETTE.steelLight);
  }

  // Background Skyscraper Top-Left (NEO-TECH style)
  isoBox(ctx, ox, oy, -26, -30, 0, 32, 34, 128, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.cyanMid,
  });
  for (let z = 14; z < 118; z += 10) {
    isoScreen(ctx, ox, oy, -22, 4, z, 24, 5, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + z);
  }

  // Background Skyscraper Top-Right
  isoBox(ctx, ox, oy, 82, -36, 0, 34, 34, 122, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.magentaBright,
  });
  for (let z = 18; z < 112; z += 12) {
    isoScreen(ctx, ox, oy, 84, -2, z, 26, 6, 'left', PALETTE.purpleDark, PALETTE.magentaBright, PALETTE.cyanBright, frame + z);
  }

  // Central Sidewalk Platform (gx: 2..86, gy: 2..86)
  isoBox(ctx, ox, oy, 2, 2, 0, 84, 84, 4, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.steelLight,
  });

  // Main Center Mega Data Center HQ Building (Reference 1 centerpiece!)
  // Base floors
  isoBox(ctx, ox, oy, 10, 10, 4, 66, 66, 78, {
    top: PALETTE.steelDark,
    left: '#1c2b42',
    right: '#111b2b',
    hi: PALETTE.steelLight,
  });

  // Glowing cyan horizontal window strips around top & mid floors
  isoScreen(ctx, ox, oy, 14, 76, 66, 58, 7, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame);
  isoScreen(ctx, ox, oy, 76, 14, 66, 58, 7, 'right', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + 2);
  isoScreen(ctx, ox, oy, 14, 76, 46, 26, 12, 'left', PALETTE.cyanDark, PALETTE.mintBright, PALETTE.cyanGlow, frame + 1);
  isoScreen(ctx, ox, oy, 46, 76, 46, 26, 12, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + 3);
  isoScreen(ctx, ox, oy, 76, 20, 34, 20, 24, 'right', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + 4);

  // Main Entrance glowing sign & glass doors (left-front face)
  const entGlow = iso(42, 78, 16, ox, oy);
  bayerGlow(ctx, entGlow[0], entGlow[1], 36, 22, PALETTE.cyanBright, 0.45);
  isoScreen(ctx, ox, oy, 22, 76, 22, 42, 14, 'left', '#072230', PALETTE.cyanBright, PALETTE.cyanGlow, frame);
  isoScreen(ctx, ox, oy, 26, 76, 5, 34, 14, 'left', PALETTE.cyanMid, PALETTE.cyanGlow, PALETTE.mintGlow, frame + 1);

  // Neon Vertical Signs on Right Facade (Magenta + Cyan like Reference 1)
  const magGlow = iso(78, 60, 30, ox, oy);
  bayerGlow(ctx, magGlow[0], magGlow[1], 24, 26, PALETTE.magentaBright, 0.45);
  isoScreen(ctx, ox, oy, 76, 52, 16, 16, 28, 'right', PALETTE.magentaDark, PALETTE.magentaBright, PALETTE.magentaGlow, frame + 2);

  // Rooftop Parapet + Helipad 'H' (Reference 1 rooftop!)
  isoBox(ctx, ox, oy, 40, 34, 82, 28, 28, 3, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.cyanBright,
  });
  // Helipad 'H' in cyan
  const h1 = iso(48, 42, 85, ox, oy);
  const h2 = iso(48, 54, 85, ox, oy);
  const h3 = iso(60, 42, 85, ox, oy);
  const h4 = iso(60, 54, 85, ox, oy);
  const hm1 = iso(48, 48, 85, ox, oy);
  const hm2 = iso(60, 48, 85, ox, oy);
  pixelLine(ctx, h1[0], h1[1], h2[0], h2[1], PALETTE.cyanBright);
  pixelLine(ctx, h3[0], h3[1], h4[0], h4[1], PALETTE.cyanBright);
  pixelLine(ctx, hm1[0], hm1[1], hm2[0], hm2[1], PALETTE.cyanBright);

  // Rooftop AC units, Skylight & Antennas
  isoBox(ctx, ox, oy, 16, 16, 82, 12, 12, 9, {
    top: PALETTE.steelLight,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
  });
  isoBox(ctx, ox, oy, 30, 16, 82, 12, 12, 9, {
    top: PALETTE.steelLight,
    left: PALETTE.steelMid,
    right: PALETTE.steelDark,
  });
  isoBox(ctx, ox, oy, 16, 36, 82, 18, 16, 7, {
    top: PALETTE.cyanBright,
    left: PALETTE.cyanDark,
    right: PALETTE.steelDark,
  });
  // Blinking rooftop antenna
  const antB = iso(22, 14, 91, ox, oy);
  const antT = iso(22, 14, 114, ox, oy);
  pixelLine(ctx, antB[0], antB[1], antT[0], antT[1], PALETTE.steelHi);
  px(ctx, antT[0] - 1, antT[1] - 1, 3, 3, frame % 2 === 0 ? PALETTE.redBright : PALETTE.redDark);

  // Street-level Noodle/Data Kiosk & Vending Machines on corner
  isoBox(ctx, ox, oy, 68, 72, 4, 14, 12, 14, {
    top: PALETTE.magentaMid,
    left: PALETTE.goldBright,
    right: PALETTE.magentaDark,
    hi: PALETTE.goldGlow,
  });
  isoBox(ctx, ox, oy, 12, 78, 4, 8, 6, 12, {
    top: PALETTE.cyanBright,
    left: PALETTE.cyanMid,
    right: PALETTE.cyanDark,
  });

  // Animated Cyberpunk Cars & Neon Bikes on the wet isometric streets!
  const car1X = ((frame * 14) % 110) - 10;
  isoBox(ctx, ox, oy, car1X, 98, 1, 14, 8, 6, {
    top: PALETTE.steelHi,
    left: PALETTE.cyanMid,
    right: PALETTE.steelDark,
    hi: PALETTE.cyanGlow,
  });
  const hl1 = iso(car1X + 15, 102, 2, ox, oy);
  bayerGlow(ctx, hl1[0], hl1[1], 14, 7, PALETTE.cyanBright, 0.55);

  const car2Y = 110 - ((frame * 15) % 115);
  isoBox(ctx, ox, oy, 98, car2Y, 1, 8, 14, 6, {
    top: PALETTE.magentaBright,
    left: PALETTE.purpleMid,
    right: PALETTE.magentaDark,
    hi: PALETTE.magentaGlow,
  });
  const hl2 = iso(102, car2Y - 2, 2, ox, oy);
  bayerGlow(ctx, hl2[0], hl2[1], 14, 7, PALETTE.magentaBright, 0.55);
}
