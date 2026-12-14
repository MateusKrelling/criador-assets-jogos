import {
  PALETTE,
  bayerGlow,
  drawPixelCircle,
  drawPixelRing,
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
  id: 'megacidade-datacenter',
  name: 'Mega-Nacional HQ — Rede Neural Central Isométrica',
  type: '2d',
  width: 480,
  height: 270,
  pixelArt: true,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'isometrico', 'meganacional', 'escritorio', 'rede-neural', 'pixel-art'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 480;
  const H = 270;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 240;
  const oy = 96;

  // Deep void backdrop
  px(ctx, 0, 0, W, H, PALETTE.void);
  bayerGlow(ctx, 240, 145, 245, 130, PALETTE.steelAbyss, 0.5);

  const size = 130;
  const wallH = 90;

  // Back-left wall (panoramic skyscraper glass wall)
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(size, 0, 0, ox, oy), iso(size, 0, wallH, ox, oy), iso(0, 0, wallH, ox, oy)],
    '#0a1324',
  );
  // Back-right wall (panoramic skyscraper glass wall)
  fillPoly(
    ctx,
    [iso(0, 0, 0, ox, oy), iso(0, size, 0, ox, oy), iso(0, size, wallH, ox, oy), iso(0, size, wallH, ox, oy)],
    '#070e1c',
  );

  // Night megacity skyline visible outside both panoramic glass walls
  for (let gx = 8; gx < size - 8; gx += 12) {
    const bh = 18 + ((gx * 7) % 44);
    fillPoly(
      ctx,
      [
        iso(gx, 0, 10, ox, oy),
        iso(gx + 9, 0, 10, ox, oy),
        iso(gx + 9, 0, 10 + bh, ox, oy),
        iso(gx, 0, 10 + bh, ox, oy),
      ],
      '#111d33',
    );
    for (let wz = 14; wz < 8 + bh; wz += 6) {
      const dot = iso(gx + 3, 0, wz, ox, oy);
      const lit = (gx + wz + frame) % 3 !== 0;
      if (lit) px(ctx, dot[0], dot[1], 3, 1, (gx + wz) % 4 === 0 ? PALETTE.cyanBright : PALETTE.goldBright);
    }
  }
  for (let gy = 8; gy < size - 8; gy += 12) {
    const bh = 16 + ((gy * 5) % 42);
    fillPoly(
      ctx,
      [
        iso(0, gy, 10, ox, oy),
        iso(0, gy + 9, 10, ox, oy),
        iso(0, gy + 9, 10 + bh, ox, oy),
        iso(0, gy, 10 + bh, ox, oy),
      ],
      '#0e182b',
    );
    for (let wz = 14; wz < 8 + bh; wz += 6) {
      const dot = iso(0, gy + 3, wz, ox, oy);
      const lit = (gy + wz + frame) % 3 !== 0;
      if (lit) px(ctx, dot[0], dot[1], 3, 1, (gy + wz) % 4 === 0 ? PALETTE.magentaBright : PALETTE.cyanBright);
    }
  }

  // Steel glass mullions + top cyan LED crown along both walls
  for (let i = 0; i <= size; i += 26) {
    const a1 = iso(i, 0, 0, ox, oy);
    const a2 = iso(i, 0, wallH, ox, oy);
    pixelLine(ctx, a1[0], a1[1], a2[0], a2[1], PALETTE.steelMid);
    const b1 = iso(0, i, 0, ox, oy);
    const b2 = iso(0, i, wallH, ox, oy);
    pixelLine(ctx, b1[0], b1[1], b2[0], b2[1], PALETTE.steelDark);
  }
  const topC = iso(0, 0, wallH, ox, oy);
  const topL = iso(size, 0, wallH, ox, oy);
  const topR = iso(0, size, wallH, ox, oy);
  pixelLine(ctx, topC[0], topC[1], topL[0], topL[1], PALETTE.cyanMid);
  pixelLine(ctx, topC[0], topC[1], topR[0], topR[1], PALETTE.cyanDark);

  // Wall-mounted executive telemetry screens
  isoScreen(ctx, ox, oy, 20, 0, 56, 36, 20, 'left', '#051a24', PALETTE.cyanBright, PALETTE.cyanGlow, frame);
  isoScreen(ctx, ox, oy, 74, 0, 56, 36, 20, 'left', '#061c16', PALETTE.mintBright, PALETTE.mintGlow, frame + 3);
  isoScreen(ctx, ox, oy, 0, 26, 56, 38, 20, 'right', '#170a24', PALETTE.magentaBright, PALETTE.magentaGlow, frame + 5);

  // Main Floor Slab + Checkered Corporate Tech Grid
  isoBox(ctx, ox, oy, 0, 0, -8, size, size, 8, {
    top: PALETTE.steelAbyss,
    left: PALETTE.steelDark,
    right: PALETTE.void,
  });
  isoCheckerFloor(ctx, ox, oy, 10, 10, 13, '#0b1426', '#122038', PALETTE.ink);

  // Glowing Fiber-Optic Conduits on floor feeding the central Neural Core
  const mid = iso(65, 65, 1, ox, oy);
  const f1 = iso(65, 6, 1, ox, oy);
  const f2 = iso(65, 124, 1, ox, oy);
  const f3 = iso(6, 65, 1, ox, oy);
  const f4 = iso(124, 65, 1, ox, oy);
  pixelLine(ctx, f1[0], f1[1], f2[0], f2[1], PALETTE.cyanDark);
  pixelLine(ctx, f3[0], f3[1], f4[0], f4[1], PALETTE.cyanDark);
  // Animated data pulses sliding inward along conduits
  const pOff = (frame * 7) % 48;
  const pA = iso(65, 10 + pOff, 1, ox, oy);
  const pB = iso(10 + pOff, 65, 1, ox, oy);
  const pC = iso(65, 120 - pOff, 1, ox, oy);
  const pD = iso(120 - pOff, 65, 1, ox, oy);
  px(ctx, pA[0], pA[1], 3, 2, PALETTE.cyanBright);
  px(ctx, pB[0], pB[1], 3, 2, PALETTE.mintBright);
  px(ctx, pC[0], pC[1], 3, 2, PALETTE.cyanBright);
  px(ctx, pD[0], pD[1], 3, 2, PALETTE.goldBright);

  // Corner Server Monoliths along back walls
  isoServerRack(ctx, ox, oy, 4, 4, 0, 14, 14, 44, frame, PALETTE.cyanBright, PALETTE.mintBright);
  isoServerRack(ctx, ox, oy, 112, 4, 0, 14, 14, 44, frame + 2, PALETTE.cyanBright, PALETTE.goldBright);
  isoServerRack(ctx, ox, oy, 4, 112, 0, 14, 14, 44, frame + 4, PALETTE.magentaBright, PALETTE.cyanBright);

  // Back-row workstations (behind the central neural network, drawn first for z-order!)
  const backDesks = [
    [24, 12, '#38bdf8'],
    [54, 12, '#34d399'],
    [84, 12, '#fbbf24'],
    [12, 34, '#f472b6'],
    [12, 64, '#a78bfa'],
    [12, 90, '#22d3ee'],
  ];

  for (let i = 0; i < backDesks.length; i++) {
    const [dx, dy, shirt] = backDesks[i];
    isoBox(ctx, ox, oy, dx, dy, 0, 20, 11, 12, {
      top: PALETTE.steelMid,
      left: PALETTE.steelDark,
      right: PALETTE.steelAbyss,
      hi: PALETTE.steelLight,
    });
    isoScreen(ctx, ox, oy, dx + 2, dy + 2, 13, 16, 6, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + i);
    isoWorker(ctx, ox, oy, dx + 7, dy + 12, 0, shirt, frame + i);
  }

  // Right-side workstations
  const sideDesks = [
    [98, 34, '#10b981'],
    [98, 64, '#60a5fa'],
    [98, 92, '#f59e0b'],
  ];
  for (let i = 0; i < sideDesks.length; i++) {
    const [dx, dy, shirt] = sideDesks[i];
    isoBox(ctx, ox, oy, dx, dy, 0, 20, 11, 12, {
      top: PALETTE.steelMid,
      left: PALETTE.steelDark,
      right: PALETTE.steelAbyss,
      hi: PALETTE.steelLight,
    });
    isoScreen(ctx, ox, oy, dx + 2, dy + 2, 13, 16, 6, 'left', PALETTE.mintDark, PALETTE.mintBright, PALETTE.mintGlow, frame + i + 2);
    isoWorker(ctx, ox, oy, dx + 7, dy + 12, 0, shirt, frame + i + 3);
  }

  // ================= CENTERPIECE: FLOATING ANIMATED NEURAL NETWORK =================
  // Central holographic emitter pedestal
  isoBox(ctx, ox, oy, 48, 48, 0, 34, 34, 7, {
    top: PALETTE.steelDark,
    left: PALETTE.steelMid,
    right: PALETTE.steelAbyss,
    hi: PALETTE.cyanBright,
  });
  isoBox(ctx, ox, oy, 54, 54, 7, 22, 22, 3, {
    top: PALETTE.cyanDark,
    left: PALETTE.cyanMid,
    right: PALETTE.steelDark,
    hi: PALETTE.cyanGlow,
  });

  // Glowing holographic projection cone & ambient Bayer aura
  const netCenter = iso(65, 65, 42, ox, oy);
  const pulse = 0.52 + Math.sin((frame / 8) * Math.PI * 2) * 0.12;
  bayerGlow(ctx, netCenter[0], netCenter[1], 76, 52, PALETTE.cyanMid, pulse);
  bayerGlow(ctx, netCenter[0], netCenter[1], 44, 30, PALETTE.magentaMid, pulse * 0.65);

  // Emitter light beam rings rising from pedestal
  const pedTop = iso(65, 65, 11, ox, oy);
  drawPixelRing(ctx, pedTop[0], pedTop[1], 24, 11, PALETTE.cyanBright, 0.08);
  drawPixelRing(ctx, pedTop[0], pedTop[1] - 12 - (frame % 4) * 2, 18, 8, PALETTE.cyanMid, 0.1);

  // 3D Animated Neural Network Nodes (3 layers + orbiting outer neurons)
  const bob = Math.sin((frame / 8) * Math.PI * 2) * 2.5;
  const angle = (frame / 8) * Math.PI * 2;

  const nodes = [];
  // Center core neuron (index 0)
  nodes.push({ x: netCenter[0], y: Math.round(netCenter[1] + bob), r: 5, col: PALETTE.goldGlow, out: PALETTE.goldBright });

  // Inner ring of 6 neurons rotating smoothly in 3D isometric ellipse (indices 1..6)
  for (let i = 0; i < 6; i++) {
    const a = angle + (i * Math.PI) / 3;
    const nx = Math.round(netCenter[0] + Math.cos(a) * 34);
    const ny = Math.round(netCenter[1] + Math.sin(a) * 16 + Math.sin(a * 2 + angle) * 4 + bob);
    nodes.push({
      x: nx,
      y: ny,
      r: 3,
      col: i % 2 === 0 ? PALETTE.cyanGlow : PALETTE.mintGlow,
      out: i % 2 === 0 ? PALETTE.cyanBright : PALETTE.mintBright,
    });
  }

  // Outer upper & lower layer neurons (indices 7..12)
  for (let i = 0; i < 6; i++) {
    const a = -angle * 0.5 + (i * Math.PI) / 3 + 0.3;
    const zOff = i % 2 === 0 ? -18 : 16;
    const nx = Math.round(netCenter[0] + Math.cos(a) * 52);
    const ny = Math.round(netCenter[1] + Math.sin(a) * 18 + zOff + bob * 0.6);
    nodes.push({
      x: nx,
      y: ny,
      r: 2,
      col: i % 2 === 0 ? PALETTE.magentaGlow : PALETTE.cyanGlow,
      out: i % 2 === 0 ? PALETTE.magentaBright : PALETTE.cyanMid,
    });
  }

  // Draw glowing synaptic connections between layers
  for (let i = 1; i <= 6; i++) {
    const active = (i + frame) % 3 === 0;
    pixelLine(ctx, nodes[0].x, nodes[0].y, nodes[i].x, nodes[i].y, active ? PALETTE.goldBright : PALETTE.cyanDark);
    const nextInner = i === 6 ? 1 : i + 1;
    pixelLine(ctx, nodes[i].x, nodes[i].y, nodes[nextInner].x, nodes[nextInner].y, PALETTE.cyanMid);
    const outerA = 7 + (i - 1);
    const outerB = 7 + (i % 6);
    pixelLine(ctx, nodes[i].x, nodes[i].y, nodes[outerA].x, nodes[outerA].y, active ? PALETTE.cyanBright : PALETTE.purpleLight);
    pixelLine(ctx, nodes[i].x, nodes[i].y, nodes[outerB].x, nodes[outerB].y, PALETTE.steelLight);

    // Animated signal spark traveling along active synapse
    if (active) {
      const tSpark = ((frame % 4) + 1) / 5;
      const sx = Math.round(nodes[0].x + (nodes[outerA].x - nodes[0].x) * tSpark);
      const sy = Math.round(nodes[0].y + (nodes[outerA].y - nodes[0].y) * tSpark);
      px(ctx, sx - 1, sy - 1, 2, 2, PALETTE.goldGlow);
    }
  }

  // Draw all neuron spheres on top of synapse lines
  for (const n of nodes) {
    drawPixelCircle(ctx, n.x, n.y, n.r, n.col, n.out);
  }

  // Front-row workstations (in front of central neural core for rich depth!)
  const frontDesks = [
    [34, 98, '#ec4899'],
    [66, 98, '#3b82f6'],
  ];
  for (let i = 0; i < frontDesks.length; i++) {
    const [dx, dy, shirt] = frontDesks[i];
    isoBox(ctx, ox, oy, dx, dy, 0, 20, 11, 12, {
      top: PALETTE.steelMid,
      left: PALETTE.steelDark,
      right: PALETTE.steelAbyss,
      hi: PALETTE.steelLight,
    });
    isoScreen(ctx, ox, oy, dx + 2, dy + 2, 13, 16, 6, 'left', PALETTE.cyanDark, PALETTE.cyanBright, PALETTE.cyanGlow, frame + i + 4);
    isoWorker(ctx, ox, oy, dx + 7, dy + 12, 0, shirt, frame + i + 1);
  }
}
