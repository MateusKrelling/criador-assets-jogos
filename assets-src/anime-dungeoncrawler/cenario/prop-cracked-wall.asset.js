export const meta = {
  id: 'prop-cracked-wall',
  name: 'Destructible Cracked Secret Wall',
  category: 'cenario',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: false,
  tags: ['cenario', 'prop', 'wall', 'cracked', 'secret', 'destructible', 'dungeon', 'catacumbas'],
  description:
    'Bloco de parede de pedra das catacumbas com rachaduras profundas e sutil brilho ciano vazando pelas frestas, sinalizando passagem secreta destrutível.',
};

const PALETTE = {
  mortar: '#090d16',
  stoneDeep: '#131c2e',
  stoneDark: '#1e293b',
  stoneMid: '#2c3b52',
  stoneLight: '#3d4f69',
  stoneRim: '#64748b',
  cyanCore: '#e0f2fe',
  cyanMid: '#38bdf8',
  cyanDeep: '#0284c7',
};

function drawStoneBlock(ctx, x, y, w, h, shade = 0) {
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (shade > 0) {
    grad.addColorStop(0, PALETTE.stoneLight);
    grad.addColorStop(0.55, PALETTE.stoneMid);
    grad.addColorStop(1, PALETTE.stoneDark);
  } else {
    grad.addColorStop(0, PALETTE.stoneMid);
    grad.addColorStop(0.55, PALETTE.stoneDark);
    grad.addColorStop(1, PALETTE.stoneDeep);
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 2);
  ctx.fill();

  // Top-left bevel highlight
  ctx.beginPath();
  ctx.moveTo(x + 1, y + h - 2);
  ctx.lineTo(x + 1, y + 1);
  ctx.lineTo(x + w - 2, y + 1);
  ctx.strokeStyle = shade > 0 ? 'rgba(148, 163, 184, 0.42)' : 'rgba(100, 116, 139, 0.30)';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Bottom-right bevel shadow
  ctx.beginPath();
  ctx.moveTo(x + w - 0.8, y + 2);
  ctx.lineTo(x + w - 0.8, y + h - 0.8);
  ctx.lineTo(x + 2, y + h - 0.8);
  ctx.strokeStyle = 'rgba(5, 8, 17, 0.72)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

export function render2D(ctx, helpers, state) {
  const w = state?.width || meta.width;
  const h = state?.height || meta.height;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Dark mortar backdrop
  ctx.fillStyle = PALETTE.mortar;
  ctx.fillRect(0, 0, w, h);

  // Masonry brick layout matching dungeon walls
  const rows = [
    { y: 1, h: 14, blocks: [[1, 20, 1], [23, 22, 0], [47, 16, 1]] },
    { y: 17, h: 15, blocks: [[1, 13, 0], [16, 24, 1], [42, 21, 0]] },
    { y: 34, h: 14, blocks: [[1, 22, 1], [25, 19, 0], [46, 17, 1]] },
    { y: 50, h: 13, blocks: [[1, 15, 0], [18, 25, 1], [45, 18, 0]] },
  ];

  for (const row of rows) {
    for (const [bx, bw, shade] of row.blocks) {
      drawStoneBlock(ctx, bx, row.y, bw, row.h, shade);
    }
  }

  // Subtle cyan light aura leaking from the center fissure
  const auraGrad = ctx.createRadialGradient(33, 31, 2, 33, 31, 24);
  auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
  auraGrad.addColorStop(0.55, 'rgba(2, 132, 199, 0.14)');
  auraGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
  ctx.fillStyle = auraGrad;
  ctx.fillRect(0, 0, w, h);

  // Fracture paths radiating from weak central point
  const cracks = [
    [
      [33, 30],
      [27, 22],
      [22, 18],
      [19, 9],
      [14, 4],
    ],
    [
      [33, 30],
      [41, 25],
      [48, 20],
      [55, 13],
    ],
    [
      [33, 30],
      [38, 39],
      [43, 46],
      [49, 57],
    ],
    [
      [33, 30],
      [24, 36],
      [18, 43],
      [11, 52],
    ],
    [
      [27, 22],
      [16, 26],
      [9, 24],
    ],
    [
      [38, 39],
      [51, 38],
      [58, 42],
    ],
  ];

  const tracePath = (pts) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
  };

  // Layer 1: Deep jagged dark fissure cavity
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let idx = 0; idx < cracks.length; idx++) {
    tracePath(cracks[idx]);
    ctx.strokeStyle = '#04070e';
    ctx.lineWidth = idx < 4 ? 4.2 : 2.6;
    ctx.stroke();
  }

  // Layer 2: Cyan energy seeping along the inner crack walls
  for (let idx = 0; idx < cracks.length; idx++) {
    tracePath(cracks[idx]);
    ctx.strokeStyle = idx < 4 ? 'rgba(56, 189, 248, 0.78)' : 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = idx < 4 ? 2.0 : 1.1;
    ctx.stroke();
  }

  // Layer 3: Bright pale-cyan core glint near central impact junction
  const coreCracks = [
    [
      [27, 22],
      [33, 30],
      [41, 25],
    ],
    [
      [24, 36],
      [33, 30],
      [38, 39],
    ],
  ];
  for (const pts of coreCracks) {
    tracePath(pts);
    ctx.strokeStyle = PALETTE.cyanCore;
    ctx.lineWidth = 1.05;
    ctx.stroke();
  }

  // Central chipped stone hole revealing secret light
  ctx.beginPath();
  ctx.moveTo(33, 26.5);
  ctx.lineTo(36.5, 30.2);
  ctx.lineTo(32.5, 34.2);
  ctx.lineTo(29.2, 30.5);
  ctx.closePath();
  ctx.fillStyle = PALETTE.cyanMid;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(33, 30.2, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Small loose stone rubble chips along the bottom edge
  const chips = [
    [20, 59, 4, 2.5],
    [35, 60, 5, 2.8],
    [43, 59, 3.5, 2.2],
  ];
  for (const [cx, cy, cw, ch] of chips) {
    ctx.fillStyle = PALETTE.stoneLight;
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, ch, 1);
    ctx.fill();
    ctx.strokeStyle = PALETTE.mortar;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();
}
