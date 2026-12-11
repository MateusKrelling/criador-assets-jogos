import {
  PALETTE,
  bayerGlow,
  drawPixelCircle,
  drawPixelRing,
  fillPoly,
  iso,
  isoBox,
  isoCheckerFloor,
  isoHologramCube,
  isoScreen,
  pixelLine,
  px,
} from '../palette.js';

export const meta = {
  id: 'ponte-orbital-singularidade',
  name: 'Ponte Orbital da Singularidade Isométrica',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'orbital', 'singularidade', 'pixel-art'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 128;

  // Deep space starfield
  px(ctx, 0, 0, W, H, '#04060d');
  for (let i = 0; i < 65; i++) {
    const sx = (i * 73 + 17) % W;
    const sy = (i * 41 + 9) % 150;
    const bright = (i + frame) % 5 === 0;
    px(ctx, sx, sy, 1, 1, bright ? PALETTE.cyanGlow : PALETTE.steelHi);
  }

  // Distant Planet & Dyson Ring in upper space viewport
  bayerGlow(ctx, 240, 56, 130, 58, PALETTE.cyanDark, 0.45);
  drawPixelCircle(ctx, 240, 74, 48, '#0c2742', PALETTE.cyanMid);
  bayerGlow(ctx, 224, 58, 36, 26, PALETTE.cyanBright, 0.4);
  drawPixelRing(ctx, 240, 72, 86, 20, PALETTE.goldBright, 0.04);
  drawPixelRing(ctx, 240, 72, 92, 22, PALETTE.goldMid, 0.05);

  // Isometric Orbital Command Bridge Deck
  const size = 104;
  isoBox(ctx, ox, oy, 0, 0, -8, size, size, 8, {
    top: PALETTE.steelAbyss,
    left: PALETTE.steelDark,
    right: PALETTE.void,
    hi: PALETTE.cyanMid,
  });
  isoCheckerFloor(ctx, ox, oy, 8, 8, 13, '#0b1426', '#13223c', PALETTE.ink);

  // Glowing golden-cyan power conduits on the deck leading to center core
  const cMid = iso(52, 52, 1, ox, oy);
  const cN = iso(52, 6, 1, ox, oy);
  const cS = iso(52, 98, 1, ox, oy);
  const cW = iso(6, 52, 1, ox, oy);
  const cE = iso(98, 52, 1, ox, oy);
  pixelLine(ctx, cN[0], cN[1], cS[0], cS[1], PALETTE.goldBright);
  pixelLine(ctx, cW[0], cW[1], cE[0], cE[1], PALETTE.cyanBright);

  // Central Quantum Singularity Pedestal & Floating Core
  isoBox(ctx, ox, oy, 36, 36, 0, 32, 32, 10, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.goldBright,
  });

  const corePos = iso(52, 52, 34, ox, oy);
  const pulse = 0.6 + Math.sin((frame / 8) * Math.PI * 2) * 0.12;
  bayerGlow(ctx, corePos[0], corePos[1], 68, 48, PALETTE.goldMid, pulse);
  bayerGlow(ctx, corePos[0], corePos[1], 40, 28, PALETTE.cyanBright, pulse * 0.8);

  // Floating Golden-Cyan Singularity Sphere + Orbiting Rings
  const floatY = Math.round(Math.sin((frame / 8) * Math.PI * 2) * 3);
  drawPixelRing(ctx, corePos[0], corePos[1] + floatY, 32, 12, PALETTE.cyanBright, 0.06);
  drawPixelRing(ctx, corePos[0], corePos[1] + floatY, 24, 18, PALETTE.goldBright, 0.07);
  drawPixelCircle(ctx, corePos[0], corePos[1] + floatY, 12, PALETTE.goldGlow, PALETTE.goldBright);
  drawPixelCircle(ctx, corePos[0], corePos[1] + floatY, 7, PALETTE.cyanGlow, null);

  // Flanking Holographic Consoles
  isoBox(ctx, ox, oy, 10, 42, 0, 14, 22, 14, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.cyanBright,
  });
  isoScreen(ctx, ox, oy, 12, 64, 15, 10, 10, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame);

  isoBox(ctx, ox, oy, 42, 10, 0, 22, 14, 14, {
    top: PALETTE.steelMid,
    left: PALETTE.steelDark,
    right: PALETTE.steelAbyss,
    hi: PALETTE.mintBright,
  });
  isoScreen(ctx, ox, oy, 44, 24, 15, 18, 10, 'left', PALETTE.mintDark, PALETTE.mintBright, PALETTE.mintGlow, frame + 2);

  // Secondary Data Hologram Cube
  isoHologramCube(ctx, ox, oy, 74, 38, 14, 14, frame + 3, PALETTE.cyanBright);
}
