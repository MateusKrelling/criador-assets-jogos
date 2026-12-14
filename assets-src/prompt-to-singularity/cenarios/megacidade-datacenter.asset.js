import {
  gdtBg,
  gdtBox,
  gdtCutawayWalls,
  gdtFloor,
  gdtFoosball,
  gdtIso,
  gdtLine,
  gdtPlant,
  gdtPoly,
  gdtWorker,
  gdtWorkstation,
} from '../gdt.js';

export const meta = {
  id: 'megacidade-datacenter',
  name: 'Mega-Nacional HQ — Escritório com Rede Neural Central',
  type: '2d',
  width: 960,
  height: 540,
  pixelArt: false,
  animated: true,
  fps: 6,
  frames: 8,
  tags: ['cenario', 'tycoon', 'isometrico', 'meganacional', 'rede-neural'],
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const W = 960;
  const H = 540;
  const frame = state.frameIndex ?? Math.floor((state.t ?? 0) * meta.frames);
  const ox = 480;
  const oy = 148;
  const s = 2.18;

  // Soft periwinkle/sky corporate background (Ref 4!)
  gdtBg(ctx, W, H, '#7c8cf5', '#4c5bd4');

  const size = 128;
  const wallH = 38;

  // Skyscraper glass tower facade visible BELOW the office floor (Ref 4 signature!)
  gdtBox(ctx, ox, oy, s, 0, 0, -56, size, size, 52, {
    top: '#60a5fa',
    left: '#4ea3bd',
    right: '#357991',
    stroke: 'rgba(15, 35, 55, 0.35)',
    lw: 1.4,
  });
  // Glass window grid on skyscraper facade
  for (let z = -48; z <= -12; z += 12) {
    gdtLine(ctx, gdtIso(0, size, z, ox, oy, s), gdtIso(size, size, z, ox, oy, s), 'rgba(220,245,255,0.45)', 1.2);
    gdtLine(ctx, gdtIso(size, 0, z, ox, oy, s), gdtIso(size, size, z, ox, oy, s), 'rgba(220,245,255,0.35)', 1.2);
  }
  for (let i = 16; i < size; i += 16) {
    gdtLine(ctx, gdtIso(i, size, -56, ox, oy, s), gdtIso(i, size, -4, ox, oy, s), 'rgba(15,40,65,0.3)', 1.1);
    gdtLine(ctx, gdtIso(size, i, -56, ox, oy, s), gdtIso(size, i, -4, ox, oy, s), 'rgba(15,40,65,0.3)', 1.1);
  }

  // Warm Light-Oak Hardwood Office Floor (Ref 4!)
  gdtFloor(ctx, ox, oy, s, size, size, 4, {
    top: '#e3b26f',
    left: '#b88749',
    right: '#8f6530',
    gridColor: 'rgba(130, 82, 28, 0.14)',
    gridStep: 12,
  });

  // Modern Coral/White Corporate Cutaway Walls
  gdtCutawayWalls(ctx, ox, oy, s, size, size, wallH, 3.5, {
    cap: '#f1f5f9',
    leftWall: '#e06c64',
    rightWall: '#cc5c55',
    baseboard: '#f8fafc',
  });

  // Back-row workstations (behind central neural network)
  const backStaff = [
    [16, 10, '#3b82f6', '#2b1d14'],
    [46, 10, '#10b981', '#6b3e26'],
    [76, 10, '#f59e0b', '#1e1b18'],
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
      { w: 22, d: 11, woodTop: '#f8fafc', woodLeft: '#cbd5e1', woodRight: '#94a3b8', dual: true, screenColor: '#38bdf8' },
      frame + i,
    );
    gdtWorker(ctx, ox, oy, s, dx + 8, dy + 12, 0, { shirt, hair, phase: i * 0.9 }, frame);
  }

  // Potted plants & lounge foosball on right-front
  gdtPlant(ctx, ox, oy, s, 4, 4, 0);
  gdtPlant(ctx, ox, oy, s, 114, 6, 0);
  gdtPlant(ctx, ox, oy, s, 6, 112, 0);
  gdtFoosball(ctx, ox, oy, s, 98, 96, 0);

  // ================= CENTERPIECE: FLOATING ANIMATED 3D NEURAL NETWORK =================
  // Sleek white-and-cyan circular/square holographic emitter dais in the exact center
  gdtBox(ctx, ox, oy, s, 46, 46, 0, 36, 36, 5, {
    top: '#f8fafc',
    left: '#cbd5e1',
    right: '#94a3b8',
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, 52, 52, 5, 24, 24, 2.5, {
    top: '#06b6d4',
    left: '#0891b2',
    right: '#0e7490',
  });

  const center = gdtIso(64, 64, 32, ox, oy, s);
  const pedTop = gdtIso(64, 64, 8, ox, oy, s);

  // Soft glowing holographic projection cone
  const coneGrad = ctx.createRadialGradient(center[0], center[1], 10, center[0], center[1], 115);
  coneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
  coneGrad.addColorStop(0.55, 'rgba(139, 92, 246, 0.22)');
  coneGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.ellipse(center[0], center[1], 112, 74, 0, 0, Math.PI * 2);
  ctx.fill();

  // Emitter rings rising smoothly
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(pedTop[0], pedTop[1], 36, 17, 0, 0, Math.PI * 2);
  ctx.stroke();

  const angle = (frame / 8) * Math.PI * 2;
  const bob = Math.sin(angle) * 4;

  // Build 13 floating 3D neurons (core + inner ring + outer upper/lower rings)
  const nodes = [
    { x: center[0], y: center[1] + bob, r: 10, fill: '#fef08a', stroke: '#f59e0b' },
  ];
  for (let i = 0; i < 6; i++) {
    const a = angle + (i * Math.PI) / 3;
    nodes.push({
      x: center[0] + Math.cos(a) * 56,
      y: center[1] + Math.sin(a) * 24 + Math.sin(a * 2 + angle) * 6 + bob,
      r: 6.5,
      fill: i % 2 === 0 ? '#67e8f9' : '#6ee7b7',
      stroke: i % 2 === 0 ? '#0284c7' : '#059669',
    });
  }
  for (let i = 0; i < 6; i++) {
    const a = -angle * 0.5 + (i * Math.PI) / 3 + 0.35;
    const zOff = i % 2 === 0 ? -28 : 26;
    nodes.push({
      x: center[0] + Math.cos(a) * 86,
      y: center[1] + Math.sin(a) * 26 + zOff + bob * 0.6,
      r: 5,
      fill: i % 2 === 0 ? '#f9a8d4' : '#bae6fd',
      stroke: i % 2 === 0 ? '#db2777' : '#0284c7',
    });
  }

  // Animated synaptic connections + traveling light pulses
  for (let i = 1; i <= 6; i++) {
    const active = (i + frame) % 3 === 0;
    gdtLine(ctx, [nodes[0].x, nodes[0].y], [nodes[i].x, nodes[i].y], active ? '#fbbf24' : 'rgba(56,189,248,0.65)', active ? 2.2 : 1.3);
    const nextIn = i === 6 ? 1 : i + 1;
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[nextIn].x, nodes[nextIn].y], 'rgba(34,211,238,0.55)', 1.2);
    const outA = 7 + (i - 1);
    const outB = 7 + (i % 6);
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[outA].x, nodes[outA].y], active ? '#38bdf8' : 'rgba(167,139,250,0.6)', 1.4);
    gdtLine(ctx, [nodes[i].x, nodes[i].y], [nodes[outB].x, nodes[outB].y], 'rgba(148,163,184,0.4)', 1.0);

    if (active) {
      const tP = ((frame % 4) + 1) / 5;
      const px0 = nodes[0].x + (nodes[outA].x - nodes[0].x) * tP;
      const py0 = nodes[0].y + (nodes[outA].y - nodes[0].y) * tP;
      ctx.beginPath();
      ctx.arc(px0, py0, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
  }

  // Draw glowing neuron spheres
  for (const n of nodes) {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = n.fill;
    ctx.fill();
    ctx.strokeStyle = n.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Front-row workstations (in front of central neural core for rich 3D depth)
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
      { w: 22, d: 11, woodTop: '#f8fafc', woodLeft: '#cbd5e1', woodRight: '#94a3b8', dual: true, screenColor: '#38bdf8' },
      frame + i + 3,
    );
    gdtWorker(ctx, ox, oy, s, dx + 8, dy + 12, 0, { shirt, hair, phase: i * 1.7 }, frame);
  }
}
