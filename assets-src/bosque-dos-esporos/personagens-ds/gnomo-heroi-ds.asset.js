export const meta = {
  id: 'gnomo-heroi-ds',
  name: 'Gnomo Herói (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'hero', 'gnome', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Gnomo Herói do Bosque dos Esporos em estilo Don\'t Starve ink cel-shading com rigging 2D estilo Cult of the Lamb.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.14 : 1;

  // Sombra de contato orgânica no chão
  helpers.drawSoftShadow(128, 226, 46 - breath * 2.5, 11, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -32 })
    // Pernas (botinhas de couro)
    .addBone('pelvis', {
      id: 'legBack',
      x: -11,
      y: 2,
      zIndex: -2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-7, 0, 14, 24, 6);
        }, { fill: '#4a3525', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 11,
      y: 2,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-7, 0, 14, 24, 6);
        }, { fill: '#5c402c', stroke: '#141118', lineWidth: 5 });
      },
    })
    // Capa de musgo atrás
    .addBone('pelvis', {
      id: 'cloak',
      x: 0,
      y: -26,
      zIndex: -3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-22, 0);
          p.quadraticCurveTo(-40, 28, -32, 50);
          p.quadraticCurveTo(0, 58, 32, 50);
          p.quadraticCurveTo(40, 28, 22, 0);
          p.closePath();
        }, { fill: '#2d4a36', stroke: '#141118', lineWidth: 5 });
      },
    })
    // Tronco / Túnica
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -16,
      zIndex: 1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-22, -22);
          p.quadraticCurveTo(-28, 10, -24, 24);
          p.quadraticCurveTo(0, 30, 24, 24);
          p.quadraticCurveTo(28, 10, 22, -22);
          p.closePath();
        }, { fill: '#4f7748', stroke: '#141118', lineWidth: 5 });

        // Cinto de couro e fivela
        h.drawInkShape((p) => {
          p.roundRect(-24, 6, 48, 9, 3);
        }, { fill: '#5c402c', stroke: '#141118', lineWidth: 4 });
        h.drawInkShape((p) => {
          p.roundRect(-6, 5, 12, 11, 2);
        }, { fill: '#eab308', stroke: '#141118', lineWidth: 3 });
      },
    })
    // Braço de trás com cajado de esporo luminoso
    .addBone('torso', {
      id: 'armBack',
      x: -22,
      y: -14,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(-6, 12, 7, 14, 0.25, 0, Math.PI * 2);
        }, { fill: '#3d5e37', stroke: '#141118', lineWidth: 4.5 });

        // Cajado de madeira orgânica
        h.drawInkShape((p) => {
          p.roundRect(-14, -36, 6, 74, 3);
        }, { fill: '#6b4c35', stroke: '#141118', lineWidth: 4 });

        // Esporo brilhante na ponta do cajado
        h.drawInkShape((p) => {
          p.arc(-11, -40, 9, 0, Math.PI * 2);
        }, { fill: '#a3e635', stroke: '#141118', lineWidth: 4 });
      },
    })
    // Braço da frente
    .addBone('torso', {
      id: 'armFront',
      x: 22,
      y: -14,
      zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(5, 12, 7, 14, -0.25, 0, Math.PI * 2);
        }, { fill: '#4f7748', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    // Cabeça estilo Don't Starve
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -44,
      zIndex: 2,
      draw: (c, h) => {
        // Rosto
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 30, 26, 0, 0, Math.PI * 2);
        }, { fill: '#f3d5b5', stroke: '#141118', lineWidth: 5 });

        // Barba fofa estilizada
        h.drawInkShape((p) => {
          p.moveTo(-22, 8);
          p.quadraticCurveTo(-20, 28, 0, 32);
          p.quadraticCurveTo(20, 28, 22, 8);
          p.quadraticCurveTo(0, 14, -22, 8);
          p.closePath();
        }, { fill: '#e2e8f0', stroke: '#141118', lineWidth: 4.5 });

        // Olhos expressivos estilo Don't Starve (grandes, com contorno escuro)
        c.fillStyle = '#ffffff';
        c.strokeStyle = '#141118';
        c.lineWidth = 3.5;
        for (const ex of [-11, 11]) {
          c.beginPath();
          c.ellipse(ex, -2, 7.5, 9.5 * blink, 0, 0, Math.PI * 2);
          c.fill();
          c.stroke();

          if (blink > 0.3) {
            c.fillStyle = '#141118';
            c.beginPath();
            c.arc(ex + 1, -1, 3.2, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#ffffff';
          }
        }

        // Narizinho rosado
        h.drawInkShape((p) => {
          p.ellipse(0, 5, 5.5, 4, 0, 0, Math.PI * 2);
        }, { fill: '#e07a5f', stroke: '#141118', lineWidth: 3 });
      },
    })
    // Chapéu pontudo de cogumelo/musgo
    .addBone('head', {
      id: 'hat',
      x: 0,
      y: -16,
      zIndex: 4,
      draw: (c, h) => {
        // Copa do chapéu pontudo
        h.drawInkShape((p) => {
          p.moveTo(-38, 4);
          p.quadraticCurveTo(-34, -28, -4, -56);
          p.quadraticCurveTo(4, -62, 10, -52);
          p.quadraticCurveTo(36, -24, 38, 4);
          p.quadraticCurveTo(0, 12, -38, 4);
          p.closePath();
        }, { fill: '#b91c1c', stroke: '#141118', lineWidth: 5 });

        // Pintinhas creme de cogumelo
        c.fillStyle = '#fef3c7';
        c.strokeStyle = '#141118';
        c.lineWidth = 2.5;
        for (const [sx, sy, sr] of [[-16, -12, 5.5], [14, -18, 6], [-2, -32, 4.5]]) {
          c.beginPath();
          c.arc(sx, sy, sr, 0, Math.PI * 2);
          c.fill();
          c.stroke();
        }

        // Folhinha de musgo no topo
        h.drawInkShape((p) => {
          p.moveTo(4, -55);
          p.quadraticCurveTo(18, -68, 22, -56);
          p.quadraticCurveTo(12, -48, 4, -55);
          p.closePath();
        }, { fill: '#65a30d', stroke: '#141118', lineWidth: 3.5 });
      },
    });

  // Animação fluida (respiração, squash & stretch, follow-through)
  rig.setPose({
    pelvis: { y: breath * 1.5 },
    torso: {
      scaleX: 1 + breath * 0.04,
      scaleY: 1 - breath * 0.04,
      rotation: breath * 0.03,
    },
    head: {
      y: breath * 1.2,
      rotation: -breath * 0.04,
    },
    hat: {
      rotation: follow * 0.07,
    },
    cloak: {
      rotation: follow * 0.06,
      scaleX: 1 + follow * 0.03,
    },
    armBack: {
      rotation: -0.08 + follow * 0.08,
    },
    armFront: {
      rotation: 0.08 - breath * 0.08,
    },
  });

  rig.render(ctx, helpers, state);
}
