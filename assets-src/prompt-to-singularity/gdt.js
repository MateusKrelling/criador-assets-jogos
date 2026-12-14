/**
 * Motor Isométrico Ilustrado Dark Mode (estilo Game Dev Tycoon noturno) — 100% determinístico.
 * Cores chapadas (sem gradientes contínuos no fundo/chão) para ZERO flicker na quantização GIF.
 * Apenas monitores e NPCs são animados.
 */

export function gdtIso(gx, gy, gz, ox, oy, s = 2.4) {
  return [ox + (gx - gy) * s * 1.15, oy + (gx + gy) * s * 0.58 - gz * s * 0.92];
}

/** Solid dark-mode background with subtle static concentric rings (zero GIF palette flicker) */
export function gdtBg(ctx, w, h, base = '#0b1120', ring = '#111a2e') {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = ring;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.52, w * 0.42, h * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function gdtPoly(ctx, pts, fill, stroke = null, lw = 1.2) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function gdtLine(ctx, a, b, color, lw = 1.4) {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function gdtBox(ctx, ox, oy, s, gx, gy, gz, w, d, h, c) {
  const p000 = gdtIso(gx, gy, gz, ox, oy, s);
  const p100 = gdtIso(gx + w, gy, gz, ox, oy, s);
  const p010 = gdtIso(gx, gy + d, gz, ox, oy, s);
  const p110 = gdtIso(gx + w, gy + d, gz, ox, oy, s);
  const p001 = gdtIso(gx, gy, gz + h, ox, oy, s);
  const p101 = gdtIso(gx + w, gy, gz + h, ox, oy, s);
  const p011 = gdtIso(gx, gy + d, gz + h, ox, oy, s);
  const p111 = gdtIso(gx + w, gy + d, gz + h, ox, oy, s);

  const st = c.stroke ?? '#070b14';
  const lw = c.lw ?? 1.1;

  if (c.shadow && gz <= 1) {
    const sh = [
      gdtIso(gx - 1, gy + 1, 0, ox, oy, s),
      gdtIso(gx + w + 2, gy + 1, 0, ox, oy, s),
      gdtIso(gx + w + 2, gy + d + 2, 0, ox, oy, s),
      gdtIso(gx - 1, gy + d + 2, 0, ox, oy, s),
    ];
    gdtPoly(ctx, sh, 'rgba(2, 6, 15, 0.32)');
  }

  gdtPoly(ctx, [p010, p110, p111, p011], c.left, st, lw);
  gdtPoly(ctx, [p100, p110, p111, p101], c.right, st, lw);
  gdtPoly(ctx, [p001, p101, p111, p011], c.top, st, lw);

  return { p000, p100, p010, p110, p001, p101, p011, p111 };
}

/** Static isometric floor slab (solid colors, zero flicker) */
export function gdtFloor(ctx, ox, oy, s, sx, sy, slabH, colors) {
  const sh = [
    gdtIso(2, 2, -slabH - 3, ox, oy, s),
    gdtIso(sx + 3, 2, -slabH - 3, ox, oy, s),
    gdtIso(sx + 3, sy + 3, -slabH - 3, ox, oy, s),
    gdtIso(2, sy + 3, -slabH - 3, ox, oy, s),
  ];
  gdtPoly(ctx, sh, '#050811');

  gdtBox(ctx, ox, oy, s, 0, 0, -slabH, sx, sy, slabH, {
    top: colors.top,
    left: colors.left ?? '#243044',
    right: colors.right ?? '#172030',
    stroke: '#070b14',
    lw: 1.4,
  });

  if (colors.gridColor) {
    const step = colors.gridStep ?? 14;
    for (let x = step; x < sx; x += step) {
      gdtLine(ctx, gdtIso(x, 0, 0, ox, oy, s), gdtIso(x, sy, 0, ox, oy, s), colors.gridColor, 0.9);
    }
    for (let y = step; y < sy; y += step) {
      gdtLine(ctx, gdtIso(0, y, 0, ox, oy, s), gdtIso(sx, y, 0, ox, oy, s), colors.gridColor, 0.9);
    }
  }
}

/** Static thick cutaway walls in dark mode */
export function gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, thick, colors) {
  gdtBox(ctx, ox, oy, s, -thick, -thick, 0, sx + thick, thick, wallH, {
    top: colors.cap ?? '#334155',
    left: colors.leftWall,
    right: colors.edgeRight ?? '#1e293b',
    stroke: '#070b14',
    lw: 1.3,
  });
  gdtBox(ctx, ox, oy, s, -thick, 0, 0, thick, sy, wallH, {
    top: colors.cap ?? '#334155',
    left: colors.edgeLeft ?? '#293548',
    right: colors.rightWall,
    stroke: '#070b14',
    lw: 1.3,
  });

  if (colors.baseboard) {
    gdtLine(ctx, gdtIso(0, 0, 1.5, ox, oy, s), gdtIso(sx, 0, 1.5, ox, oy, s), colors.baseboard, 2.2);
    gdtLine(ctx, gdtIso(0, 0, 1.5, ox, oy, s), gdtIso(0, sy, 1.5, ox, oy, s), colors.baseboard, 2.2);
  }
}

/** Empty swivel chair (filled dynamically when an employee is hired!) */
export function gdtChair(ctx, ox, oy, s, gx, gy, gz = 0) {
  // Seat cushion
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 6.5, 6.5, 4.5, {
    top: '#334155',
    left: '#1e293b',
    right: '#0f172a',
    shadow: true,
  });
  // Backrest
  gdtBox(ctx, ox, oy, s, gx, gy + 4.8, gz + 4.5, 6.5, 1.7, 6.2, {
    top: '#475569',
    left: '#334155',
    right: '#1e293b',
  });
}

/** Animated NPC developer/worker typing at a desk */
export function gdtWorker(ctx, ox, oy, s, gx, gy, gz, opts, frame) {
  const shirt = opts.shirt ?? '#3b82f6';
  const hair = opts.hair ?? '#4a2a16';
  const skin = opts.skin ?? '#e8b896';
  const pants = opts.pants ?? '#1e293b';
  const phase = opts.phase ?? 0;
  const bob = ((frame + phase) % 4 < 2) ? 0 : 0.7;

  // Swivel chair
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 6.5, 6.5, 4.5, {
    top: '#334155',
    left: '#1e293b',
    right: '#0f172a',
    shadow: true,
  });
  // Legs
  gdtBox(ctx, ox, oy, s, gx + 1, gy + 1, gz + 4.5, 4.5, 4.5, 3, {
    top: pants,
    left: pants,
    right: '#0f172a',
  });
  // Torso
  gdtBox(ctx, ox, oy, s, gx + 1, gy + 1, gz + 7.5, 4.8, 4.5, 6.2, {
    top: shirt,
    left: shirt,
    right: '#0f172a',
    stroke: '#070b14',
  });
  // Rounded head + hair
  const headPos = gdtIso(gx + 3.4, gy + 3.2, gz + 16.8 + bob, ox, oy, s);
  const r = s * 3.1;
  ctx.beginPath();
  ctx.arc(headPos[0], headPos[1], r, 0, Math.PI * 2);
  ctx.fillStyle = skin;
  ctx.fill();
  ctx.strokeStyle = '#070b14';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(headPos[0], headPos[1] - r * 0.28, r * 0.96, Math.PI * 1.05, Math.PI * 2.05);
  ctx.fillStyle = hair;
  ctx.fill();
}

/** Static potted plant */
export function gdtPlant(ctx, ox, oy, s, gx, gy, gz = 0) {
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 5.5, 5.5, 5.5, {
    top: '#5c3824',
    left: '#8c4e2e',
    right: '#69371e',
    shadow: true,
  });
  const top = gdtIso(gx + 2.8, gy + 2.8, gz + 9.5, ox, oy, s);
  const leaves = [
    [-6, 1, 7, '#1e6b45'],
    [6, 1, 7, '#185437'],
    [0, -4, 8, '#268556'],
    [-3, -2, 6, '#32a86d'],
    [4, -3, 6, '#268556'],
  ];
  for (const [dx, dy, rad, col] of leaves) {
    ctx.beginPath();
    ctx.arc(top[0] + dx * (s / 2.4), top[1] + dy * (s / 2.4), rad * (s / 2.4), 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = '#070b14';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** Static wooden bookshelf */
export function gdtBookshelf(ctx, ox, oy, s, gx, gy, gz, facing = 'left') {
  const w = facing === 'left' ? 14 : 6;
  const d = facing === 'left' ? 6 : 14;
  gdtBox(ctx, ox, oy, s, gx, gy, gz, w, d, 24, {
    top: '#784c2c',
    left: '#5c381f',
    right: '#422714',
    shadow: true,
  });
  const colors = ['#c53030', '#2b6cb0', '#2f855a', '#b7791f', '#6b46c1', '#c05621'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const z = gz + 3 + shelf * 7;
    for (let b = 0; b < 5; b++) {
      const col = colors[(shelf * 3 + b) % colors.length];
      if (facing === 'left') {
        gdtBox(ctx, ox, oy, s, gx + 1.2 + b * 2.3, gy + 1, z, 2.0, 4.8, 5, {
          top: col,
          left: col,
          right: '#0f172a',
          lw: 0.7,
        });
      } else {
        gdtBox(ctx, ox, oy, s, gx + 1, gy + 1.2 + b * 2.3, z, 4.8, 2.0, 5, {
          top: col,
          left: '#0f172a',
          right: col,
          lw: 0.7,
        });
      }
    }
  }
}

/** Static night-sky office window (solid dark navy + static stars/city lights, zero flicker) */
export function gdtWindow(ctx, ox, oy, s, gx, gy, gz, len, h, wall = 'left') {
  const pts =
    wall === 'left'
      ? [
          gdtIso(gx, gy, gz, ox, oy, s),
          gdtIso(gx + len, gy, gz, ox, oy, s),
          gdtIso(gx + len, gy, gz + h, ox, oy, s),
          gdtIso(gx, gy, gz + h, ox, oy, s),
        ]
      : [
          gdtIso(gx, gy, gz, ox, oy, s),
          gdtIso(gx, gy + len, gz, ox, oy, s),
          gdtIso(gx, gy + len, gz + h, ox, oy, s),
          gdtIso(gx, gy, gz + h, ox, oy, s),
        ];
  gdtPoly(ctx, pts, '#0c182e', '#475569', 2.2);
  // Subtle static city skyline silhouette inside window
  const s1 = wall === 'left' ? gdtIso(gx + 2, gy, gz + 1, ox, oy, s) : gdtIso(gx, gy + 2, gz + 1, ox, oy, s);
  const s2 = wall === 'left' ? gdtIso(gx + len - 2, gy, gz + 1, ox, oy, s) : gdtIso(gx, gy + len - 2, gz + 1, ox, oy, s);
  const s3 = wall === 'left' ? gdtIso(gx + len - 2, gy, gz + h * 0.45, ox, oy, s) : gdtIso(gx, gy + len - 2, gz + h * 0.45, ox, oy, s);
  const s4 = wall === 'left' ? gdtIso(gx + 2, gy, gz + h * 0.45, ox, oy, s) : gdtIso(gx, gy + 2, gz + h * 0.45, ox, oy, s);
  gdtPoly(ctx, [s1, s2, s3, s4], '#172542');
  // Static glass glint
  const r1 = wall === 'left' ? gdtIso(gx + len * 0.25, gy, gz + 2, ox, oy, s) : gdtIso(gx, gy + len * 0.25, gz + 2, ox, oy, s);
  const r2 = wall === 'left' ? gdtIso(gx + len * 0.48, gy, gz + h - 2, ox, oy, s) : gdtIso(gx, gy + len * 0.48, gz + h - 2, ox, oy, s);
  gdtLine(ctx, r1, r2, 'rgba(148, 197, 255, 0.25)', 2.4);
}

/** Workstation desk with animated glowing monitors (only monitor code lines animate!) */
export function gdtWorkstation(ctx, ox, oy, s, gx, gy, gz, opts, frame) {
  const deskW = opts.w ?? 20;
  const deskD = opts.d ?? 11;
  const woodTop = opts.woodTop ?? '#6e472b';
  const woodLeft = opts.woodLeft ?? '#54351f';
  const woodRight = opts.woodRight ?? '#3d2515';

  gdtBox(ctx, ox, oy, s, gx + 1, gy + 1, gz, 2, deskD - 2, 10, {
    top: woodLeft,
    left: woodLeft,
    right: woodRight,
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, gx + deskW - 3, gy + 1, gz, 2, deskD - 2, 10, {
    top: woodLeft,
    left: woodLeft,
    right: woodRight,
    shadow: true,
  });
  gdtBox(ctx, ox, oy, s, gx, gy, gz + 10, deskW, deskD, 2.2, {
    top: woodTop,
    left: woodLeft,
    right: woodRight,
  });

  const dual = opts.dual ?? false;
  const monPositions = dual ? [gx + 3, gx + 11] : [gx + deskW / 2 - 4];
  const screenBg = opts.screenBg ?? '#0c4a6e';
  const screenBar = opts.screenColor ?? '#38bdf8';

  for (let i = 0; i < monPositions.length; i++) {
    const mx = monPositions[i];
    gdtBox(ctx, ox, oy, s, mx, gy + 2, gz + 12.2, 7.5, 2.5, 6.5, {
      top: opts.retro ? '#64748b' : '#334155',
      left: opts.retro ? '#475569' : '#1e293b',
      right: '#0f172a',
    });
    const scr = [
      gdtIso(mx + 0.7, gy + 4.6, gz + 13.1, ox, oy, s),
      gdtIso(mx + 6.8, gy + 4.6, gz + 13.1, ox, oy, s),
      gdtIso(mx + 6.8, gy + 4.6, gz + 17.9, ox, oy, s),
      gdtIso(mx + 0.7, gy + 4.6, gz + 17.9, ox, oy, s),
    ];
    gdtPoly(ctx, scr, screenBg, '#070b14', 0.8);
    // Animated code lines on monitor screen
    for (let ln = 0; ln < 3; ln++) {
      const lenFrac = 0.35 + (((frame + i + ln * 2) % 4) * 0.16);
      const zLine = gz + 16.8 - ln * 1.4;
      const a = gdtIso(mx + 1.2, gy + 4.7, zLine, ox, oy, s);
      const b = gdtIso(mx + 1.2 + 5.0 * lenFrac, gy + 4.7, zLine, ox, oy, s);
      gdtLine(ctx, a, b, ln === 0 ? '#7dd3fc' : screenBar, 1.4);
    }
  }
  // Keyboard
  gdtBox(ctx, ox, oy, s, gx + deskW / 2 - 4, gy + 6.5, gz + 12.2, 8, 2.6, 0.8, {
    top: '#475569',
    left: '#334155',
    right: '#1e293b',
  });
}

/** Static corkboard */
export function gdtCorkboard(ctx, ox, oy, s, gx, gy, gz, len, h, wall = 'left') {
  const pts =
    wall === 'left'
      ? [
          gdtIso(gx, gy, gz, ox, oy, s),
          gdtIso(gx + len, gy, gz, ox, oy, s),
          gdtIso(gx + len, gy, gz + h, ox, oy, s),
          gdtIso(gx, gy, gz + h, ox, oy, s),
        ]
      : [
          gdtIso(gx, gy, gz, ox, oy, s),
          gdtIso(gx, gy + len, gz, ox, oy, s),
          gdtIso(gx, gy + len, gz + h, ox, oy, s),
          gdtIso(gx, gy, gz + h, ox, oy, s),
        ];
  gdtPoly(ctx, pts, '#7a5233', '#3d2515', 2);
  const notes = ['#eab308', '#ec4899', '#38bdf8', '#22c55e'];
  for (let i = 0; i < 4; i++) {
    const o = 2 + i * (len / 4.6);
    const nz = gz + 2 + (i % 2) * (h * 0.42);
    const nPts =
      wall === 'left'
        ? [
            gdtIso(gx + o, gy, nz, ox, oy, s),
            gdtIso(gx + o + 2.4, gy, nz, ox, oy, s),
            gdtIso(gx + o + 2.4, gy, nz + 2.8, ox, oy, s),
            gdtIso(gx + o, gy, nz + 2.8, ox, oy, s),
          ]
        : [
            gdtIso(gx, gy + o, nz, ox, oy, s),
            gdtIso(gx, gy + o + 2.4, nz, ox, oy, s),
            gdtIso(gx, gy + o + 2.4, nz + 2.8, ox, oy, s),
            gdtIso(gx, gy + o, nz + 2.8, ox, oy, s),
          ];
    gdtPoly(ctx, nPts, notes[i], '#070b14', 0.6);
  }
}

/** Static foosball table */
export function gdtFoosball(ctx, ox, oy, s, gx, gy, gz = 0) {
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 16, 10, 10, {
    top: '#1e6b45',
    left: '#6e3419',
    right: '#4d220f',
    shadow: true,
  });
  for (let r = 3; r <= 13; r += 3.2) {
    gdtLine(
      ctx,
      gdtIso(gx + r, gy - 1.5, gz + 10.2, ox, oy, s),
      gdtIso(gx + r, gy + 11.5, gz + 10.2, ox, oy, s),
      '#cbd5e1',
      1.3,
    );
  }
}

/** Static server rack with subtle static LEDs */
export function gdtRack(ctx, ox, oy, s, gx, gy, gz = 0) {
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 10, 10, 26, {
    top: '#334155',
    left: '#1e293b',
    right: '#0f172a',
    shadow: true,
  });
  for (let z = 4; z <= 22; z += 4.5) {
    const a = gdtIso(gx + 1.5, gy + 10.1, gz + z, ox, oy, s);
    const b = gdtIso(gx + 8.5, gy + 10.1, gz + z, ox, oy, s);
    gdtLine(ctx, a, b, '#0f172a', 1.6);
    const led = gdtIso(gx + 7.5, gy + 10.2, gz + z + 1.2, ox, oy, s);
    ctx.fillStyle = z % 9 < 4.5 ? '#22d3ee' : '#10b981';
    ctx.fillRect(led[0], led[1], 3, 2);
  }
}
