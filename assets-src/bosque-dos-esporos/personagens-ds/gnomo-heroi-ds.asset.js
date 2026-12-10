export const meta = {
  id: 'gnomo-heroi-ds',
  name: 'Gnomo Herói (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'hero', 'gnome', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Gnomo Herói do Bosque dos Esporos em estilo autêntico Don\'t Starve: proporções Edward Gorey, nanquim rabiscado, hachuras cruzadas e paleta pergaminho.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.12 : 1;

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';
  const SKIN = '#e8dec8';
  const SKIN_SHADE = '#cbbba0';
  const MOSS = '#586342';
  const MOSS_DARK = '#3d452d';
  const BROWN = '#4a3b2c';
  const RED_DRY = '#8c3b32';
  const RED_DARK = '#5e241e';
  const BEARD = '#dfd7c5';
  const EYE_WHITE = '#f2ebd9';

  // Helper de hachuras suaves dentro de um path clipado
  function drawHatch(c, clipFn, x0, y0, x1, y1, step = 7, cross = false) {
    c.save();
    c.beginPath();
    clipFn(c);
    c.clip();
    c.strokeStyle = HATCH;
    c.lineWidth = 0.85;
    c.lineCap = 'round';
    const w = x1 - x0;
    const h = y1 - y0;
    // Linhas diagonais principais
    c.beginPath();
    for (let d = -h; d < w + h; d += step) {
      c.moveTo(x0 + d, y0);
      c.lineTo(x0 + d - h * 0.65, y1);
    }
    c.stroke();
    // Linhas cruzadas secundárias (apenas quando explicitamente pedido)
    if (cross) {
      c.beginPath();
      for (let d = -h; d < w + h; d += step * 1.6) {
        c.moveTo(x0 + d, y1);
        c.lineTo(x0 + d - h * 0.45, y0);
      }
      c.stroke();
    }
    c.restore();
  }

  // Helper de traço de nanquim rabiscado (contorno irregular)
  function inkPath(c, pathFn, fill, stroke = INK, lw = 2.8) {
    c.save();
    c.beginPath();
    pathFn(c);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke();
    }
    c.restore();
  }

  // Sombra rabiscada no chão
  ctx.save();
  ctx.translate(128, 228);
  ctx.scale(1 - breath * 0.04, 1);
  inkPath(ctx, (c) => {
    c.moveTo(-38, 0);
    c.bezierCurveTo(-22, -7, 24, -6, 40, 1);
    c.bezierCurveTo(26, 8, -20, 9, -38, 0);
  }, 'rgba(20, 17, 24, 0.28)', null, 0);
  drawHatch(ctx, (c) => {
    c.moveTo(-36, 0);
    c.bezierCurveTo(-20, -6, 22, -5, 38, 1);
    c.bezierCurveTo(24, 7, -18, 8, -36, 0);
  }, -40, -10, 42, 10, 5, false);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 222 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -26 })
    // Pernas finíssimas como gravetos de nanquim
    .addBone('pelvis', {
      id: 'legBack',
      x: -9,
      y: 2,
      zIndex: -2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-2, 12, -1, 22);
        }, null, INK, 4.2);
        // Botinha pontuda rabiscada
        inkPath(c, (p) => {
          p.moveTo(-4, 20);
          p.lineTo(3, 21);
          p.quadraticCurveTo(5, 25, -7, 25);
          p.quadraticCurveTo(-9, 22, -4, 20);
        }, BROWN, INK, 2.4);
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 9,
      y: 2,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(2, 12, 1, 22);
        }, null, INK, 4.2);
        // Botinha pontuda rabiscada
        inkPath(c, (p) => {
          p.moveTo(-3, 20);
          p.lineTo(5, 20);
          p.quadraticCurveTo(10, 24, 6, 26);
          p.lineTo(-4, 25);
          p.closePath();
        }, BROWN, INK, 2.4);
      },
    })
    // Capa de musgo esfarrapada atrás
    .addBone('pelvis', {
      id: 'cloak',
      x: 0,
      y: -28,
      zIndex: -3,
      draw: (c) => {
        const cloakShape = (p) => {
          p.moveTo(-14, 0);
          p.bezierCurveTo(-26, 14, -30, 32, -24, 44);
          p.lineTo(-14, 39);
          p.lineTo(-4, 45);
          p.lineTo(7, 40);
          p.lineTo(22, 44);
          p.bezierCurveTo(28, 30, 23, 12, 14, 0);
          p.closePath();
        };
        inkPath(c, cloakShape, MOSS_DARK, INK, 2.8);
        drawHatch(c, cloakShape, -30, 0, 30, 46, 5, true);
      },
    })
    // Tronco pequeno e afilado
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -20,
      zIndex: 1,
      draw: (c) => {
        const torsoShape = (p) => {
          p.moveTo(-13, -12);
          p.bezierCurveTo(-18, 2, -16, 16, -15, 24);
          p.quadraticCurveTo(0, 27, 15, 24);
          p.bezierCurveTo(17, 15, 16, 2, 13, -12);
          p.closePath();
        };
        inkPath(c, torsoShape, MOSS, INK, 3.0);
        // Sombra com hachura no lado direito da túnica
        drawHatch(c, (p) => {
          p.moveTo(2, -12);
          p.lineTo(14, -12);
          p.bezierCurveTo(17, 2, 16, 16, 15, 24);
          p.lineTo(1, 25);
          p.closePath();
        }, 0, -12, 18, 26, 4.5, true);
        // Cinto de couro carvão
        inkPath(c, (p) => {
          p.moveTo(-16, 11);
          p.quadraticCurveTo(0, 14, 16, 11);
          p.lineTo(16, 17);
          p.quadraticCurveTo(0, 20, -16, 17);
          p.closePath();
        }, BROWN, INK, 2.4);
        // Fivela rabiscada
        inkPath(c, (p) => {
          p.moveTo(-4, 11);
          p.lineTo(4, 11);
          p.lineTo(3, 18);
          p.lineTo(-4, 18);
          p.closePath();
        }, SKIN_SHADE, INK, 2.2);
      },
    })
    // Braço esquerdo (forma preenchida com contorno de nanquim)
    .addBone('torso', {
      id: 'armBack',
      x: -14,
      y: -6,
      zIndex: -1,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(2, -3);
          p.quadraticCurveTo(-8, 7, -11, 20);
          p.lineTo(-17, 19);
          p.quadraticCurveTo(-13, 5, -3, -5);
          p.closePath();
        }, MOSS_DARK, INK, 2.8);
        // Mãozinha preenchida
        inkPath(c, (p) => {
          p.arc(-14, 22, 4.2, 0, Math.PI * 2);
        }, SKIN_SHADE, INK, 2.2);
      },
    })
    // Braço direito (forma preenchida com contorno de nanquim)
    .addBone('torso', {
      id: 'armFront',
      x: 14,
      y: -6,
      zIndex: 3,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(-2, -3);
          p.quadraticCurveTo(8, 6, 10, 19);
          p.lineTo(16, 18);
          p.quadraticCurveTo(13, 4, 3, -5);
          p.closePath();
        }, MOSS, INK, 2.8);
        // Mãozinha preenchida
        inkPath(c, (p) => {
          p.arc(13, 21, 4.2, 0, Math.PI * 2);
        }, SKIN, INK, 2.2);
      },
    })
    // Cabeça ENORME (~55% da altura total com chapéu)
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -26,
      zIndex: 4,
      draw: (c) => {
        // Rosto irregular estilo Edward Gorey
        const faceShape = (p) => {
          p.moveTo(-36, -24);
          p.bezierCurveTo(-40, 2, -32, 26, -2, 29);
          p.bezierCurveTo(30, 28, 39, 4, 35, -24);
          p.bezierCurveTo(22, -36, -22, -36, -36, -24);
          p.closePath();
        };
        inkPath(c, faceShape, SKIN, INK, 3.4);

        // Sombra suave sob a aba do chapéu
        drawHatch(c, (p) => {
          p.moveTo(-36, -24);
          p.bezierCurveTo(-20, -14, 20, -14, 35, -24);
          p.bezierCurveTo(37, -10, 36, 12, 22, 24);
          p.bezierCurveTo(26, 2, 20, -12, -36, -14);
          p.closePath();
        }, -38, -30, 38, 28, 7, false);

        // Orelha esquerda pontuda
        inkPath(c, (p) => {
          p.moveTo(-35, -8);
          p.bezierCurveTo(-48, -14, -49, 2, -34, 4);
        }, SKIN_SHADE, INK, 2.8);

        // Olhos grandes, levemente assimétricos, estilo Don't Starve
        const drawEye = (ex, ey, rx, ry, tilt) => {
          c.save();
          c.translate(ex, ey);
          c.rotate(tilt);
          // Olheira / sombra escura ao redor
          inkPath(c, (p) => {
            p.moveTo(-rx - 3, 2);
            p.quadraticCurveTo(0, ry + 7, rx + 3, 2);
          }, null, 'rgba(20, 17, 24, 0.55)', 1.8);

          c.scale(1, blink);
          // Globo ocular branco-pergaminho irregular
          inkPath(c, (p) => {
            p.moveTo(-rx, 0);
            p.bezierCurveTo(-rx, -ry * 1.15, rx, -ry * 1.05, rx, 0);
            p.bezierCurveTo(rx, ry * 1.05, -rx, ry * 1.15, -rx, 0);
            p.closePath();
          }, EYE_WHITE, INK, 2.6);

          // Pupila pequena
          if (blink > 0.3) {
            inkPath(c, (p) => {
              p.arc(1, 0, 2.6, 0, Math.PI * 2);
            }, INK, null, 0);
          }
          c.restore();
        };

        drawEye(-14, -4, 10.5, 11.5, -0.06);
        drawEye(13, -3, 9.5, 10.5, 0.08);

        // Nariz batatinha rabiscado
        inkPath(c, (p) => {
          p.moveTo(-5, 3);
          p.bezierCurveTo(-8, 12, 7, 13, 5, 3);
        }, SKIN_SHADE, INK, 2.6);

        // Barba grande e desgrenhada com hachuras
        const beardShape = (p) => {
          p.moveTo(-30, 8);
          p.bezierCurveTo(-34, 24, -24, 38, -16, 44);
          p.lineTo(-9, 36);
          p.lineTo(-2, 47);
          p.lineTo(6, 37);
          p.lineTo(15, 45);
          p.bezierCurveTo(26, 36, 33, 22, 29, 8);
          p.quadraticCurveTo(0, 16, -30, 8);
          p.closePath();
        };
        inkPath(c, beardShape, BEARD, INK, 3.0);
        drawHatch(c, (p) => {
          p.moveTo(2, 12);
          p.lineTo(29, 8);
          p.bezierCurveTo(33, 22, 26, 36, 15, 45);
          p.lineTo(-2, 47);
          p.closePath();
        }, -4, 8, 34, 48, 7, false);

        // Fios de barba rabiscados
        inkPath(c, (p) => {
          p.moveTo(-16, 18);
          p.quadraticCurveTo(-18, 28, -14, 35);
          p.moveTo(-4, 20);
          p.quadraticCurveTo(-3, 30, -2, 38);
          p.moveTo(11, 18);
          p.quadraticCurveTo(13, 28, 11, 35);
        }, null, INK, 1.8);

        // Chapéu pontudo grande, torto e amassado (vermelho seco)
        const hatShape = (p) => {
          p.moveTo(-44, -18);
          p.quadraticCurveTo(0, -10, 44, -18);
          p.bezierCurveTo(36, -34, 22, -54, 14, -76);
          p.bezierCurveTo(10, -86, 22, -96, 28, -94);
          p.bezierCurveTo(14, -104, -6, -98, -14, -74);
          p.bezierCurveTo(-24, -50, -36, -32, -44, -18);
          p.closePath();
        };
        inkPath(c, hatShape, RED_DRY, INK, 3.4);

        // Sombra suave do chapéu
        drawHatch(c, (p) => {
          p.moveTo(4, -98);
          p.bezierCurveTo(18, -96, 28, -94, 28, -94);
          p.bezierCurveTo(18, -82, 16, -68, 22, -50);
          p.bezierCurveTo(30, -34, 38, -24, 44, -18);
          p.quadraticCurveTo(12, -13, -4, -15);
          p.bezierCurveTo(2, -42, 4, -70, 4, -98);
          p.closePath();
        }, -6, -102, 46, -12, 7, false);

        // Dobras rabiscadas no chapéu
        inkPath(c, (p) => {
          p.moveTo(-18, -38);
          p.quadraticCurveTo(-2, -33, 12, -39);
          p.moveTo(-10, -58);
          p.quadraticCurveTo(3, -54, 11, -60);
        }, null, INK, 2.2);
      },
    });

  // Pose animada Spine-style
  rig.setPose({
    pelvis: { y: -26 + breath * 1.4, rot: breath * 0.02 },
    torso: { rot: breath * 0.03 },
    cloak: { rot: -0.05 + follow * 0.08 },
    armBack: { rot: 0.14 + follow * 0.12 },
    armFront: { rot: -0.16 - follow * 0.12 },
    head: { rot: -0.03 + follow * 0.04, y: -26 + follow * 1.2 },
  });

  rig.render(ctx, helpers, state);
}

