export const meta = {
  id: 'vfx-death-shatter',
  name: 'Aincrad Death Shatter',
  category: 'vfx',
  type: '2d',
  width: 96,
  height: 96,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 8,
  tags: ['vfx', 'death', 'shatter', 'polygons', 'sao', 'aincrad', 'dissolve'],
  description:
    'Efeito icônico estilo SAO/Aincrad de inimigo se desfazendo em dezenas de polígonos e triângulos luminosos (ciano, prata e violeta) que se expandem, giram e desaparecem ao longo de state.t.',
};

const SHARD_COLORS = [
  { fill: '#22d3ee', rim: '#cffafe' }, // bright cyan
  { fill: '#38bdf8', rim: '#e0f2fe' }, // sky cyan
  { fill: '#e2e8f0', rim: '#ffffff' }, // bright silver
  { fill: '#cbd5e1', rim: '#f8fafc' }, // cool silver
  { fill: '#a855f7', rim: '#f3e8ff' }, // aincrad violet
  { fill: '#c084fc', rim: '#faf5ff' }, // luminous lavender
];

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  const k = 1 - clamp(t, 0, 1);
  return 1 - k * k * k;
}

// Deterministic seeded PRNG (Mulberry32) so every frame is 100% reproducible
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

// Build 34 crystalline polygon/triangle shards deterministically
const SHARDS = (() => {
  const rng = createRng(0x5a0a1bc7);
  const list = [];
  const count = 34;

  for (let i = 0; i < count; i++) {
    const baseAngle = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.28;
    // Initial cluster shaped like a compact enemy torso/core
    const startR = 2 + rng() * 14;
    const ox = Math.cos(baseAngle) * startR * 0.82;
    const oy = Math.sin(baseAngle) * startR * 1.15;

    // Outward shatter trajectory with gentle upward Aincrad disintegration drift
    const travel = 16 + rng() * 25;
    const vx = Math.cos(baseAngle) * travel;
    const vy = Math.sin(baseAngle) * travel - (4 + rng() * 9);

    // Triangle or 4-sided crystal shard vertices around local origin
    const isQuad = i % 5 === 0;
    const size = 3.2 + rng() * 4.8;
    const pts = [];
    if (isQuad) {
      pts.push([0, -size]);
      pts.push([size * (0.55 + rng() * 0.35), -size * 0.1]);
      pts.push([0, size * (0.75 + rng() * 0.3)]);
      pts.push([-size * (0.5 + rng() * 0.3), size * 0.1]);
    } else {
      const a0 = rng() * Math.PI * 2;
      const a1 = a0 + 1.65 + rng() * 0.9;
      const a2 = a1 + 1.65 + rng() * 0.9;
      pts.push([Math.cos(a0) * size, Math.sin(a0) * size]);
      pts.push([Math.cos(a1) * size * (0.7 + rng() * 0.45), Math.sin(a1) * size * (0.7 + rng() * 0.45)]);
      pts.push([Math.cos(a2) * size * (0.65 + rng() * 0.45), Math.sin(a2) * size * (0.65 + rng() * 0.45)]);
    }

    list.push({
      ox,
      oy,
      vx,
      vy,
      pts,
      rot0: rng() * Math.PI * 2,
      spin: (rng() - 0.5) * 6.5,
      flipPhase: rng() * Math.PI * 2,
      flipSpeed: 3.2 + rng() * 4.5,
      delay: rng() * 0.14,
      fadeEnd: 0.72 + rng() * 0.28,
      palette: SHARD_COLORS[i % SHARD_COLORS.length],
    });
  }
  return list;
})();

// Deterministic fine glitter motes trailing behind the shattering shards
const MOTES = (() => {
  const rng = createRng(0x91e4f021);
  const list = [];
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + (rng() - 0.5) * 0.4;
    list.push({
      ox: Math.cos(ang) * (4 + rng() * 10),
      oy: Math.sin(ang) * (4 + rng() * 12),
      vx: Math.cos(ang) * (18 + rng() * 22),
      vy: Math.sin(ang) * (16 + rng() * 20) - (5 + rng() * 8),
      size: 1.1 + rng() * 1.6,
      delay: 0.1 + rng() * 0.22,
      color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#22d3ee' : '#c084fc',
    });
  }
  return list;
})();

export function render2D(ctx, helpers, state) {
  if (helpers && typeof helpers.clear === 'function') {
    helpers.clear();
  } else {
    ctx.clearRect(0, 0, meta.width, meta.height);
  }

  const t = typeof state?.t === 'number' ? clamp(state.t, 0, 1) : 0.35;
  const cx = 48;
  const cy = 50;

  ctx.save();
  ctx.lineJoin = 'miter';

  // 1. Initial crystalline shatter flash & expanding polygon-wave ring (early frames)
  if (t < 0.48) {
    const flashT = t / 0.48;
    const flashAlpha = (1 - flashT) * 0.85;
    const flashR = lerp(14, 34, easeOutCubic(flashT));

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, flashR);
    grad.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha})`);
    grad.addColorStop(0.45, `rgba(34, 211, 238, ${flashAlpha * 0.65})`);
    grad.addColorStop(0.8, `rgba(168, 85, 247, ${flashAlpha * 0.35})`);
    grad.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, flashR, 0, Math.PI * 2);
    ctx.fill();

    // Crisp octagonal crystal shockwave
    ctx.save();
    ctx.globalAlpha = flashAlpha * 0.9;
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = lerp(2.2, 0.6, flashT);
    ctx.beginPath();
    const octR = lerp(12, 36, easeOutCubic(flashT));
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t * 0.35;
      const px = cx + Math.cos(a) * octR;
      const py = cy + Math.sin(a) * octR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  // 2. Shattering SAO/Aincrad luminous polygon/triangle shards
  for (const s of SHARDS) {
    const lt = clamp((t - s.delay) / (s.fadeEnd - s.delay + 0.001), 0, 1);
    if (lt >= 0.995) continue;

    const ease = easeOutCubic(lt);
    const px = cx + s.ox + s.vx * ease;
    const py = cy + s.oy + s.vy * ease;

    // Fake-3D tumbling facet flip
    const flipCos = Math.cos(s.flipPhase + s.flipSpeed * lt);
    const scaleX = (Math.abs(flipCos) * 0.85 + 0.15) * lerp(1.0, 0.28, lt * lt);
    const scaleY = lerp(1.0, 0.32, lt * lt);
    const rot = s.rot0 + s.spin * lt;

    // Bright specular flash when facet turns edge-on toward the viewer
    const isGlinting = Math.abs(flipCos) < 0.28;
    const alpha = lt < 0.12 ? lerp(0.82, 1.0, lt / 0.12) : lerp(1.0, 0.0, Math.pow((lt - 0.12) / 0.88, 1.35));

    if (alpha <= 0.01) continue;

    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);

    ctx.beginPath();
    ctx.moveTo(s.pts[0][0], s.pts[0][1]);
    for (let j = 1; j < s.pts.length; j++) {
      ctx.lineTo(s.pts[j][0], s.pts[j][1]);
    }
    ctx.closePath();

    ctx.fillStyle = isGlinting ? '#ffffff' : s.palette.fill;
    ctx.fill();

    ctx.strokeStyle = isGlinting ? '#ffffff' : s.palette.rim;
    ctx.lineWidth = 0.85;
    ctx.stroke();

    ctx.restore();
  }

  // 3. Sparkling diamond dust motes lingering in the wake
  for (const m of MOTES) {
    const lt = clamp((t - m.delay) / (1 - m.delay + 0.001), 0, 1);
    if (lt <= 0.01 || lt >= 0.99) continue;

    const ease = easeOutCubic(lt);
    const px = cx + m.ox + m.vx * ease;
    const py = cy + m.oy + m.vy * ease;
    const alpha = Math.sin(lt * Math.PI) * 0.92;
    const r = m.size * lerp(1.1, 0.45, lt);

    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.translate(px, py);
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.3);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r * 1.3);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}
