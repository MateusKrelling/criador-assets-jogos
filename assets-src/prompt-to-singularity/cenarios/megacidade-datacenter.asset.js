import {
  gdtBg,
  gdtBox,
  gdtCutawayWalls,
  gdtFloor,
  gdtFoosball,
  gdtIso,
  gdtLine,
  gdtPlant,
  gdtRack,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'megacidade-datacenter',
  name: 'Mega-Nacional HQ Noturno — Rede Neural Central',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: false,
  fps: 1,
  frames: 1,
  tags: ['cenario', 'tycoon-dark', 'isometrico', 'meganacional', 'rede-neural'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 148;
  const s = 2.18;

  // Deep midnight corporate backdrop (solid colors, zero GIF flicker)
  gdtBg(ctx, W, H, '#070b14', '#0f172a');

  const size = 128;
  const wallH = 38;

  // Night Skyscraper Glass Facade below the office floor
  gdtBox(ctx, ox, oy, s, 0, 0, -56, size, size, 52, {
    top: '#1e3a5f',
    left: '#152a45',
    right: '#0d1b2e',
    stroke: '#070b14',
    lw: 1.4,
  });
  for (let z = -48; z <= -12; z += 12) {
    gdtLine(ctx, gdtIso(0, size, z, ox, oy, s), gdtIso(size, size, z, ox, oy, s), '#254a73', 1.2);
    gdtLine(ctx, gdtIso(size, 0, z, ox, oy, s), gdtIso(size, size, z, ox, oy, s), '#1c3a5c', 1.2);
  }
  for (let i = 16; i < size; i += 16) {
    gdtLine(ctx, gdtIso(i, size, -56, ox, oy, s), gdtIso(i, size, -4, ox, oy, s), '#0a1424', 1.1);
    gdtLine(ctx, gdtIso(size, i, -56, ox, oy, s), gdtIso(size, i, -4, ox, oy, s), '#0a1424', 1.1);
  }

  // Rich Dark-Walnut Executive Hardwood Floor (static, zero flicker!)
  gdtFloor(ctx, ox, oy, s, size, size, 4, {
    top: '#3b2b20',
    left: '#2b1f17',
    right: '#1f1610',
    gridColor: '#4a3729',
    gridStep: 14,
  });

  // Sleek Slate/Charcoal Corporate Walls
  gdtCutawayWalls(ctx, ox, oy, s, size, size, wallH, 3.5, {
    cap: '#475569',
    leftWall: '#1e293b',
    rightWall: '#151f2e',
    baseboard: '#0f172a',
  });

  // Corner Server Monoliths + Plants + Lounge Foosball
  gdtRack(ctx, ox, oy, s, 4, 4, 0);
  gdtRack(ctx, ox, oy, s, 114, 4, 0);
  gdtPlant(ctx, ox, oy, s, 6, 112, 0);
  gdtFoosball(ctx, ox, oy, s, 98, 96, 0);

  // Back-row staff (animated NPCs + animated monitors)
  const backStaff = [
    [18, 10, '#3b82f6', '#2b1d14'],
    [48, 10, '#10b981', '#6b3e26'],
    [78, 10, '#f59e0b', '#1e1b18'],
    [10, 36, '#ec4899', '#92400e'],
    [10, 66, '#8b5cf6', '#2b1d14'],
    [94, 34, '#06b6d4', '#1e1b18'],
    [94, 64, '#ef4444', '#713f12'],
  ];

  for (let i = 0; i < backStaff.length; i++) {
    const [dx, dy, shirt, hair] = backStaff[i];
    gdtWorkstation(
      ctx,
      ox,
      oy,
      s,
      dx,
      dy,
      0,
      { w: 22, d: 11, woodTop: '#334155', woodLeft: '#1e293b', woodRight: '#0f172a', dual: true, screenColor: '#38bdf8' },
      frame + i,
    );
    gdtWorker(ctx, ox, oy, s, dx + 8, dy + 12, 0, { shirt, hair, phase: i }, frame);
  }

  // ================= CENTERPIECE: FLOATING ANIMATED 3D NEURAL NETWORK =================
  gdtBox(ctx, ox, oy, s, 46, 46, 0, 36, 36, 5, {
    top: '#334155',
    left: '#1e293b',
    right: '#0f172a',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 52, 52, 5, 24, 24, 2.5, {
    top: '#0891b2',
    left: '#0e7490',
    right: '#155e75',
  });

  const center = gdtIso(64, 64, 32, ox, oy, s);
  const pedTop = gdtIso(64, 64, 8, ox, oy, s);

  // Static subtle ring on emitter dais
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(pedTop[0], pedTop[1], 34, 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  const angle = (frame / 8) * Math.PI * 2;
  const bob = Math.sin(angle) * 3;

  const nodes = [
    { x: center[0], y: center[1] + bob, r: 9.5, fill: '#fef08a', stroke: '#f59e0b' },
  ];
  for (let i = 0; i < 6; i++) {
    const a = angle + (i * Math.PI) / 3;
    nodes.push({
      x: center[0] + Math.cos(a) * 54,
      y: center[1] + Math.sin(a) * 23 + Math.sin(a * 2 + angle) * 5 + bob,
      r: 6,
      fill: i % 2 === 0 ? '#67e8f9' : '#6ee7b7',
      stroke: i % 2 === 0 ? '#0284c7' : '#059669',
    });
  }
  for (let i = 0; i < 6; i++) {
    const a = -angle * 0.5 + (i * Math.PI) / 3 + 0.35;
    const zOff = i % 2 === 0 ? -26 : 24;
    nodes.push({
      x: center[0] + Math.cos(a) * 82,
      y: center[1] + Math.sin(a) * 24 + zOff + bob * 0.5,
      r: 4.5,
      fill: i % 2 === 0 ? '#f9a8d4' : '#bae6fd',
      stroke: i % 2 === 0 ? '#db2777' : '#0284c7',
    });
  }

  for (let i = 1; i <= 6; i++) {
    const active = (i + frame) % 3 === 0;
    gdtLine(ctx, [nodes[0].x, nodes[0].y], [nodes[i].x, nodes[i].y], active ? '#fbbf24' : '#0891b2', active ? 2 : 1.2);
    const nextIn = i === 6 ? 1 : i + 1;
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[nextIn].x, nodes[nextIn].y], '#22d3ee', 1.1);
    const outA = 7 + (i - 1);
    const outB = 7 + (i % 6);
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[outA].x, nodes[outA].y], active ? '#38bdf8' : '#7c3aed', 1.3);
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[outB].x, nodes[outB].y], '#475569', 0.9);
  }

  for (const n of nodes) {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = n.fill;
    ctx.fill();
    ctx.strokeStyle = n.stroke;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // Front-row staff
  const frontStaff = [
    [28, 96, '#2563eb', '#1e1b18'],
    [60, 96, '#10b981', '#78350f'],
  ];
  for (let i = 0; i < frontStaff.length; i++) {
    const [dx, dy, shirt, hair] = frontStaff[i];
    gdtWorkstation(
      ctx,
      ox,
      oy,
      s,
      dx,
      dy,
      0,
      { w: 22, d: 11, woodTop: '#334155', woodLeft: '#1e293b', woodRight: '#0f172a', dual: true, screenColor: '#38bdf8' },
      frame + i + 2,
    );
    gdtWorker(ctx, ox, oy, s, dx + 8, dy + 12, 0, { shirt, hair, phase: i + 2 }, frame);
  }
}
