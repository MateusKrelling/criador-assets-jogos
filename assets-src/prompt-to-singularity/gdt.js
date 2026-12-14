/**
 * Motor Isométrico Ilustrado (estilo Game Dev Tycoon) em Canvas 2D — 100% determinístico.
 * Renderiza dioramas isométricos limpos, claros e coloridos em 960x540 (pixelArt: false).
 */

export function gdtIso(gx, gy, gz, ox, oy, s = 2.4) {
  return [ox + (gx - gy) * s * 1.15, oy + (gx + gy) * s * 0.58 - gz * s * 0.92];
}

export function gdtBg(ctx, w, h, inner = '#fff9e8', outer = '#f5e7c4') {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.1, w * 0.5, h * 0.5, w * 0.68);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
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

  const st = c.stroke ?? 'rgba(30, 35, 45, 0.28)';
  const lw = c.lw ?? 1.1;

  // Optional soft ground shadow
  if (c.shadow && gz <= 1) {
    const sh = [
      gdtIso(gx - 1, gy + 1, 0, ox, oy, s),
      gdtIso(gx + w + 2, gy + 1, 0, ox, oy, s),
      gdtIso(gx + w + 2, gy + d + 2, 0, ox, oy, s),
      gdtIso(gx - 1, gy + d + 2, 0, ox, oy, s),
    ];
    gdtPoly(ctx, sh, 'rgba(18, 24, 38, 0.14)');
  }

  gdtPoly(ctx, [p010, p110, p111, p011], c.left, st, lw);
  gdtPoly(ctx, [p100, p110, p111, p101], c.right, st, lw);
  gdtPoly(ctx, [p001, p101, p111, p011], c.top, st, lw);

  return { p000, p100, p010, p110, p001, p101, p011, p111 };
}

/** Draws the isometric floor slab with drop shadow + subtle tile grid */
export function gdtFloor(ctx, ox, oy, s, sx, sy, slabH, colors) {
  // Drop shadow beneath diorama
  const sh = [
    gdtIso(2, 2, -slabH - 3, ox, oy, s),
    gdtIso(sx + 3, 2, -slabH - 3, ox, oy, s),
    gdtIso(sx + 3, sy + 3, -slabH - 3, ox, oy, s),
    gdtIso(2, sy + 3, -slabH - 3, ox, oy, s),
  ];
  gdtPoly(ctx, sh, 'rgba(40, 35, 25, 0.13)');

  gdtBox(ctx, ox, oy, s, 0, 0, -slabH, sx, sy, slabH, {
    top: colors.top,
    left: colors.left ?? '#7a7d82',
    right: colors.right ?? '#5e6268',
    stroke: 'rgba(40,45,55,0.35)',
    lw: 1.4,
  });

  if (colors.gridColor) {
    const step = colors.gridStep ?? 12;
    for (let x = step; x < sx; x += step) {
      gdtLine(ctx, gdtIso(x, 0, 0, ox, oy, s), gdtIso(x, sy, 0, ox, oy, s), colors.gridColor, 0.8);
    }
    for (let y = step; y < sy; y += step) {
      gdtLine(ctx, gdtIso(0, y, 0, ox, oy, s), gdtIso(sx, y, 0, ox, oy, s), colors.gridColor, 0.8);
    }
  }
}

/** Draws thick isometric cutaway back-left and back-right walls */
export function gdtCutawayWalls(ctx, ox, oy, s, sx, sy, wallH, thick, colors) {
  // Back-left wall (along gx, gy = -thick..0)
  gdtBox(ctx, ox, oy, s, -thick, -thick, 0, sx + thick, thick, wallH, {
    top: colors.cap ?? '#9aa0a6',
    left: colors.leftWall,
    right: colors.edgeRight ?? '#6e737a',
    stroke: 'rgba(35,40,50,0.38)',
    lw: 1.3,
  });
  // Back-right wall (along gy, gx = -thick..0)
  gdtBox(ctx, ox, oy, s, -thick, 0, 0, thick, sy, wallH, {
    top: colors.cap ?? '#9aa0a6',
    left: colors.edgeLeft ?? '#81878f',
    right: colors.rightWall,
    stroke: 'rgba(35,40,50,0.38)',
    lw: 1.3,
  });

  // Baseboard trim
  if (colors.baseboard) {
    gdtLine(ctx, gdtIso(0, 0, 1.5, ox, oy, s), gdtIso(sx, 0, 1.5, ox, oy, s), colors.baseboard, 2.4);
    gdtLine(ctx, gdtIso(0, 0, 1.5, ox, oy, s), gdtIso(0, sy, 1.5, ox, oy, s), colors.baseboard, 2.4);
  }
}

/** Draws a cute Game Dev Tycoon style seated developer/worker */
export function gdtWorker(ctx, ox, oy, s, gx, gy, gz, opts, frame) {
  const shirt = opts.shirt ?? '#3b82f6';
  const hair = opts.hair ?? '#5a3218';
  const skin = opts.skin ?? '#f4c7a1';
  const pants = opts.pants ?? '#334155';
  const bob = Math.sin((frame / 8) * Math.PI * 2 + (opts.phase ?? 0)) * 0.7;

  // Swivel chair
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 6.5, 6.5, 4.5, {
    top: '#475569',
    left: '#334155',
    right: '#1e293b',
    shadow: true,
  });
  // Legs / pants
  gdtBox(ctx, ox, oy, s, gx + 1, gy + 1, gz + 4.5, 4.5, 4.5, 3, {
    top: pants,
    left: pants,
    right: '#1e293b',
  });
  // Torso
  gdtBox(ctx, ox, oy, s, gx + 1, gy + 1, gz + 7.5, 4.8, 4.5, 6.2, {
    top: shirt,
    left: shirt,
    right: 'rgba(0,0,0,0.22)',
    stroke: 'rgba(20,25,35,0.35)',
  });
  // Rounded head + hair
  const headPos = gdtIso(gx + 3.4, gy + 3.2, gz + 16.8 + bob, ox, oy, s);
  const r = s * 3.1;
  ctx.beginPath();
  ctx.arc(headPos[0], headPos[1], r, 0, Math.PI * 2);
  ctx.fillStyle = skin;
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,25,20,0.35)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Hair cap
  ctx.beginPath();
  ctx.arc(headPos[0], headPos[1] - r * 0.28, r * 0.96, Math.PI * 1.05, Math.PI * 2.05);
  ctx.fillStyle = hair;
  ctx.fill();
}

/** Draws a potted office plant */
export function gdtPlant(ctx, ox, oy, s, gx, gy, gz = 0) {
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 5.5, 5.5, 5.5, {
    top: '#7c4a2d',
    left: '#b86239',
    right: '#8f4725',
    shadow: true,
  });
  const top = gdtIso(gx + 2.8, gy + 2.8, gz + 9.5, ox, oy, s);
  const leaves = [
    [-6, 1, 7, '#2f855a'],
    [6, 1, 7, '#276749'],
    [0, -4, 8, '#38a169'],
    [-3, -2, 6, '#48bb78'],
    [4, -3, 6, '#38a169'],
  ];
  for (const [dx, dy, rad, col] of leaves) {
    ctx.beginPath();
    ctx.arc(top[0] + dx * (s / 2.4), top[1] + dy * (s / 2.4), rad * (s / 2.4), 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,45,25,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** Draws a wooden bookshelf filled with colorful books */
export function gdtBookshelf(ctx, ox, oy, s, gx, gy, gz, facing = 'left') {
  const w = facing === 'left' ? 14 : 6;
  const d = facing === 'left' ? 6 : 14;
  gdtBox(ctx, ox, oy, s, gx, gy, gz, w, d, 24, {
    top: '#c98e54',
    left: '#a86e3b',
    right: '#7d4f28',
    shadow: true,
  });
  const colors = ['#e53e3e', '#3182ce', '#38a169', '#d69e2e', '#805ad5', '#dd6b20'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const z = gz + 3 + shelf * 7;
    for (let b = 0; b < 5; b++) {
      const col = colors[(shelf * 3 + b) % colors.length];
      if (facing === 'left') {
        gdtBox(ctx, ox, oy, s, gx + 1.2 + b * 2.3, gy + 1, z, 2.0, 4.8, 5, {
          top: col,
          left: col,
          right: 'rgba(0,0,0,0.2)',
          lw: 0.7,
        });
      } else {
        gdtBox(ctx, ox, oy, s, gx + 1, gy + 1.2 + b * 2.3, z, 4.8, 2.0, 5, {
          top: col,
          left: 'rgba(0,0,0,0.18)',
          right: col,
          lw: 0.7,
        });
      }
    }
  }
}

/** Draws a high office window with blue sky gradient */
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
  const grad = ctx.createLinearGradient(pts[3][0], pts[3][1], pts[0][0], pts[0][1]);
  grad.addColorStop(0, '#7dd3fc');
  grad.addColorStop(0.65, '#bae6fd');
  grad.addColorStop(1, '#e0f2fe');
  gdtPoly(ctx, pts, grad, '#525866', 2.4);
  // Reflection diagonal stripe
  const r1 = wall === 'left' ? gdtIso(gx + len * 0.2, gy, gz + 1, ox, oy, s) : gdtIso(gx, gy + len * 0.2, gz + 1, ox, oy, s);
  const r2 = wall === 'left' ? gdtIso(gx + len * 0.45, gy, gz + h - 1, ox, oy, s) : gdtIso(gx, gy + len * 0.45, gz + h - 1, ox, oy, s);
  gdtLine(ctx, r1, r2, 'rgba(255,255,255,0.55)', 3);
}

/** Draws a clean modern or retro workstation desk with glowing monitor(s) */
export function gdtWorkstation(ctx, ox, oy, s, gx, gy, gz, opts, frame) {
  const deskW = opts.w ?? 20;
  const deskD = opts.d ?? 11;
  const woodTop = opts.woodTop ?? '#c68642';
  const woodLeft = opts.woodLeft ?? '#a1662f';
  const woodRight = opts.woodRight ?? '#7d4d22';

  // Legs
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
  // Tabletop
  gdtBox(ctx, ox, oy, s, gx, gy, gz + 10, deskW, deskD, 2.2, {
    top: woodTop,
    left: woodLeft,
    right: woodRight,
  });

  // Monitor(s)
  const dual = opts.dual ?? false;
  const monPositions = dual ? [gx + 3, gx + 11] : [gx + deskW / 2 - 4];
  const screenGlow = opts.screenColor ?? '#38bdf8';
  for (let i = 0; i < monPositions.length; i++) {
    const mx = monPositions[i];
    gdtBox(ctx, ox, oy, s, mx, gy + 2, gz + 12.2, 7.5, 2.5, 6.5, {
      top: opts.retro ? '#e5dec9' : '#334155',
      left: opts.retro ? '#d6ccb2' : '#1e293b',
      right: opts.retro ? '#b5aa8f' : '#0f172a',
    });
    // Screen face
    const scr = [
      gdtIso(mx + 0.8, gy + 4.6, gz + 13.2, ox, oy, s),
      gdtIso(mx + 6.7, gy + 4.6, gz + 13.2, ox, oy, s),
      gdtIso(mx + 6.7, gy + 4.6, gz + 17.8, ox, oy, s),
      gdtIso(mx + 0.8, gy + 4.6, gz + 17.8, ox, oy, s),
    ];
    gdtPoly(ctx, scr, (frame + i) % 4 === 0 ? '#7dd3fc' : screenGlow, 'rgba(15,23,42,0.4)', 0.8);
  }
  // Keyboard
  gdtBox(ctx, ox, oy, s, gx + deskW / 2 - 4, gy + 6.5, gz + 12.2, 8, 2.6, 0.8, {
    top: '#f1f5f9',
    left: '#cbd5e1',
    right: '#94a3b8',
  });
}

/** Draws a corkboard with colorful post-it notes */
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
  gdtPoly(ctx, pts, '#c68b59', '#7d4f28', 2.2);
  const notes = ['#fef08a', '#fda4af', '#bae6fd', '#bbf7d0'];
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
    gdtPoly(ctx, nPts, notes[i], 'rgba(0,0,0,0.18)', 0.6);
  }
}

/** Draws a foosball table (Startup / Mega lounge) */
export function gdtFoosball(ctx, ox, oy, s, gx, gy, gz = 0) {
  gdtBox(ctx, ox, oy, s, gx, gy, gz, 16, 10, 10, {
    top: '#2f855a',
    left: '#9c4221',
    right: '#7b341e',
    shadow: true,
  });
  // White pitch markings & rods
  for (let r = 3; r <= 13; r += 3.2) {
    gdtLine(
      ctx,
      gdtIso(gx + r, gy - 1.5, gz + 10.2, ox, oy, s),
      gdtIso(gx + r, gy + 11.5, gz + 10.2, ox, oy, s),
      '#e2e8f0',
      1.3,
    );
  }
}
