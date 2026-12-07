export const meta = {
  id: 'tile-dungeon-wall',
  name: 'Dungeon Stone Wall (3/4 Top-Down)',
  category: 'cenario',
  type: '2d',
  width: 128,
  height: 128,
  pixelArt: false,
  animated: false,
  tags: ['cenario', 'tile', 'dungeon', 'wall', 'masonry', 'aincrad', 'top-down'],
  description:
    'Parede espessa de pedra antiga em perspectiva top-down 3/4 com topo chanfrado escuro, blocos de alvenaria com iluminação anime azul-fria e friso rúnico sutil.',
};

const PALETTE = {
  voidDark: '#060911',
  mortar: '#090d16',
  capDark: '#0d1422',
  capMid: '#152033',
  capEdge: '#28364d',
  capHighlight: '#475569',
  stoneShadow: '#131c2e',
  stoneDark: '#1a2538',
  stoneBase: '#233147',
  stoneLight: '#33445e',
  stoneRim: '#64748b',
  runeRecess: '#0a101d',
  runeCyan: '#38bdf8',
  runeGlow: 'rgba(56, 189, 248, 0.35)',
  mossDark: '#0b4f4a',
  mossBase: '#0f766e',
};

function createRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawChamferBlock(ctx, x, y, w, h, cut = 2.4) {
  const c = Math.min(cut, w * 0.2, h * 0.25);
  ctx.beginPath();
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + w - c, y);
  ctx.lineTo(x + w, y + c);
  ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h);
  ctx.lineTo(x + c, y + h);
  ctx.lineTo(x, y + h - c);
  ctx.lineTo(x, y + c);
  ctx.closePath();
}

function drawMasonryBlock(ctx, x, y, w, h, tone, rng) {
  ctx.save();
  drawChamferBlock(ctx, x, y, w, h, 2.2);

  const grad = ctx.createLinearGradient(x, y, x, y + h);
  if (tone > 0) {
    grad.addColorStop(0, PALETTE.stoneLight);
    grad.addColorStop(0.6, PALETTE.stoneBase);
    grad.addColorStop(1, PALETTE.stoneDark);
  } else if (tone < 0) {
    grad.addColorStop(0, PALETTE.stoneBase);
    grad.addColorStop(0.55, PALETTE.stoneDark);
    grad.addColorStop(1, PALETTE.stoneShadow);
  } else {
    grad.addColorStop(0, '#2c3c54');
    grad.addColorStop(0.65, PALETTE.stoneBase);
    grad.addColorStop(1, PALETTE.stoneShadow);
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Anime cool-blue top-left rim light
  ctx.beginPath();
  ctx.moveTo(x + 1, y + h - 2.5);
  ctx.lineTo(x + 1, y + 2.5);
  ctx.lineTo(x + 2.5, y + 1);
  ctx.lineTo(x + w - 2.5, y + 1);
  ctx.strokeStyle = tone > 0 ? '#7488a3' : PALETTE.stoneRim;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Bottom-right cel shadow bevel
  ctx.beginPath();
  ctx.moveTo(x + w - 1, y + 2.5);
  ctx.lineTo(x + w - 1, y + h - 2.5);
  ctx.lineTo(x + w - 2.5, y + h - 1);
  ctx.lineTo(x + 2.5, y + h - 1);
  ctx.strokeStyle = 'rgba(6, 9, 17, 0.78)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Stone grain & mineral flecks
  drawChamferBlock(ctx, x + 1, y + 1, w - 2, h - 2, 1.5);
  ctx.clip();
  const specks = Math.max(4, Math.floor((w * h) / 60));
  for (let i = 0; i < specks; i++) {
    const sx = x + 2 + rng() * Math.max(1, w - 4);
    const sy = y + 2 + rng() * Math.max(1, h - 4);
    const r = 0.45 + rng() * 0.8;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(148, 163, 184, 0.18)' : 'rgba(6, 9, 17, 0.32)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawWallCrack(ctx, pts) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0] + 0.8, pts[0][1] + 0.5);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + 0.8, pts[i][1] + 0.5);
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = PALETTE.mortar;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

function drawRunicFrieze(ctx, y, h) {
  ctx.save();

  // Recessed frieze channel
  ctx.fillStyle = PALETTE.runeRecess;
  ctx.fillRect(0, y, 128, h);

  // Top & bottom architectural trim rails
  ctx.fillStyle = PALETTE.stoneLight;
  ctx.fillRect(0, y, 128, 2);
  ctx.fillStyle = PALETTE.mortar;
  ctx.fillRect(0, y + 2, 128, 1.5);

  ctx.fillStyle = PALETTE.stoneDark;
  ctx.fillRect(0, y + h - 2.5, 128, 1.5);
  ctx.fillStyle = PALETTE.stoneRim;
  ctx.fillRect(0, y + h - 1, 128, 1);

  // Subtle repeating Aincrad geometric rune pattern (32px repeat = seamless across 128px)
  const midY = y + h * 0.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let ox = 0; ox < 128; ox += 32) {
    // Soft cyan halo behind etched rune
    ctx.strokeStyle = PALETTE.runeGlow;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ox + 3, midY);
    ctx.lineTo(ox + 9, midY);
    ctx.lineTo(ox + 16, midY - 4);
    ctx.lineTo(ox + 23, midY);
    ctx.lineTo(ox + 16, midY + 4);
    ctx.lineTo(ox + 9, midY);
    ctx.moveTo(ox + 23, midY);
    ctx.lineTo(ox + 29, midY);
    ctx.stroke();

    // Crisp etched core line
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.58)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Center diamond spark node
    ctx.fillStyle = PALETTE.runeCyan;
    ctx.beginPath();
    ctx.arc(ox + 16, midY, 1.15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const rng = createRng(77319);
  ctx.save();

  // Base mortar fill
  ctx.fillStyle = PALETTE.mortar;
  ctx.fillRect(0, 0, 128, 128);

  // =========================================================
  // 1. TOP-DOWN 3/4 DARK BEVELLED WALL CROWN (y: 0..42)
  // =========================================================
  const capGrad = ctx.createLinearGradient(0, 0, 0, 42);
  capGrad.addColorStop(0, PALETTE.voidDark);
  capGrad.addColorStop(0.55, PALETTE.capDark);
  capGrad.addColorStop(1, PALETTE.capMid);
  ctx.fillStyle = capGrad;
  ctx.fillRect(0, 0, 128, 42);

  // Carved capstone bevel segments across top face
  const capCuts = [0, 42, 86, 128];
  for (let i = 0; i < capCuts.length - 1; i++) {
    const cx = capCuts[i] + 1;
    const cw = capCuts[i + 1] - capCuts[i] - 2;
    drawChamferBlock(ctx, cx, 3, cw, 34, 3);
    const segGrad = ctx.createLinearGradient(cx, 3, cx, 37);
    segGrad.addColorStop(0, '#101829');
    segGrad.addColorStop(0.75, '#19253b');
    segGrad.addColorStop(1, '#24334d');
    ctx.fillStyle = segGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Overhanging chamfered front cornice lip (y: 36..44)
  const lipGrad = ctx.createLinearGradient(0, 36, 0, 44);
  lipGrad.addColorStop(0, PALETTE.capHighlight);
  lipGrad.addColorStop(0.35, PALETTE.capEdge);
  lipGrad.addColorStop(1, PALETTE.mortar);
  ctx.fillStyle = lipGrad;
  ctx.fillRect(0, 36, 128, 8);

  // Crisp anime cel rim light along the cornice ridge
  ctx.fillStyle = '#7c90ad';
  ctx.fillRect(0, 36.5, 128, 1.3);

  // =========================================================
  // 2. UPPER MASONRY WALL FACE (y: 44..75)
  // =========================================================
  // Row A (y: 45..59)
  drawMasonryBlock(ctx, 1, 45, 36, 14, 0, rng);
  drawMasonryBlock(ctx, 39, 45, 48, 14, 1, rng);
  drawMasonryBlock(ctx, 89, 45, 38, 14, -1, rng);

  // Row B (y: 61..74) - staggered joints
  drawMasonryBlock(ctx, 1, 61, 20, 13, -1, rng);
  drawMasonryBlock(ctx, 23, 61, 40, 13, 0, rng);
  drawMasonryBlock(ctx, 65, 61, 42, 13, 1, rng);
  drawMasonryBlock(ctx, 109, 61, 18, 13, 0, rng);

  // Drop shadow cast by overhanging cornice onto upper masonry
  const lipShadow = ctx.createLinearGradient(0, 44, 0, 53);
  lipShadow.addColorStop(0, 'rgba(6, 9, 17, 0.78)');
  lipShadow.addColorStop(1, 'rgba(6, 9, 17, 0)');
  ctx.fillStyle = lipShadow;
  ctx.fillRect(0, 44, 128, 9);

  // =========================================================
  // 3. SUBTLE RUNIC FRIEZE BAND (y: 76..90)
  // =========================================================
  drawRunicFrieze(ctx, 76, 14);

  // =========================================================
  // 4. LOWER MASONRY & PLINTH BASE (y: 91..128)
  // =========================================================
  // Row C (y: 92..108) - heavier foundation blocks
  drawMasonryBlock(ctx, 1, 92, 44, 16, 0, rng);
  drawMasonryBlock(ctx, 47, 92, 34, 16, -1, rng);
  drawMasonryBlock(ctx, 83, 92, 44, 16, 1, rng);

  // Base Plinth Row D (y: 110..126)
  drawMasonryBlock(ctx, 1, 110, 28, 16, -1, rng);
  drawMasonryBlock(ctx, 31, 110, 50, 16, 0, rng);
  drawMasonryBlock(ctx, 83, 110, 44, 16, -1, rng);

  // Weathering cracks across masonry blocks
  drawWallCrack(ctx, [
    [54, 48],
    [58, 54],
    [55, 58],
  ]);
  drawWallCrack(ctx, [
    [98, 94],
    [102, 101],
    [107, 105],
  ]);
  drawWallCrack(ctx, [
    [19, 112],
    [22, 118],
    [18, 123],
  ]);

  // Subtle catacomb moss creeping along the damp floor-wall joint
  const mossSpots = [
    [12, 124, 3.8],
    [46, 125, 4.5],
    [82, 124, 3.5],
    [114, 125, 4.0],
  ];
  for (const [mx, my, mr] of mossSpots) {
    for (let i = 0; i < 6; i++) {
      const ox = (rng() - 0.5) * mr * 2;
      const oy = -rng() * mr * 0.9;
      const r = 1.0 + rng() * 1.5;
      ctx.fillStyle = i % 2 === 0 ? PALETTE.mossDark : PALETTE.mossBase;
      ctx.beginPath();
      ctx.arc(mx + ox, my + oy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ground-contact ambient occlusion at bottom edge
  const baseAO = ctx.createLinearGradient(0, 116, 0, 128);
  baseAO.addColorStop(0, 'rgba(6, 9, 17, 0)');
  baseAO.addColorStop(1, 'rgba(6, 9, 17, 0.65)');
  ctx.fillStyle = baseAO;
  ctx.fillRect(0, 116, 128, 12);

  ctx.restore();
}
