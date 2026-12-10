export const meta = {
  id: 'pet-sapo-ds',
  name: 'Sapo-Cogumelo (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'frog', 'mushroom', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Sapo-Cogumelo pet da fazenda em estilo Don\'t Starve ink cel-shading com chapéu de cogumelo, papo inflando e squash & stretch Spine-style.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const hop = Math.max(0, Math.sin(a)) * 8;
  const papoScale = 1 + Math.max(0, Math.sin(a - 0.5)) * 0.28;
  const squashX = 1 + breath * 0.05;
  const squashY = 1 - breath * 0.05;
  const blink = state.t > 0.85 && state.t < 0.95 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 224, 42 - hop * 0.8, 10, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 214 - hop });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -20, scaleX: squashX, scaleY: squashY })
    // Patinhas traseiras
    .addBone('pelvis', {
      id: 'legBackL',
      x: -26,
      y: 4,
      zIndex: -2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 8, 13, 9, -0.2, 0, Math.PI * 2);
        }, { fill: '#4b7344', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'legBackR',
      x: 26,
      y: 4,
      zIndex: -2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 8, 13, 9, 0.2, 0, Math.PI * 2);
        }, { fill: '#4b7344', stroke: '#141118', lineWidth: 5 });
      },
    })
    // Corpo gordinho do sapo
    .addBone('pelvis', {
      id: 'body',
      x: 0,
      y: -14,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 36, 28, 0, 0, Math.PI * 2);
        }, { fill: '#649456', stroke: '#141118', lineWidth: 5 });
        // Barriga clara
        h.drawInkShape((p) => {
          p.ellipse(0, 7, 24, 16, 0, 0, Math.PI * 2);
        }, { fill: '#c8d9a3', stroke: '#141118', lineWidth: 3 });
      },
    })
    // Papo inflando
    .addBone('body', {
      id: 'papo',
      x: 0,
      y: 2,
      zIndex: 1,
      scaleX: papoScale,
      scaleY: papoScale,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2);
        }, { fill: '#e8deb5', stroke: '#141118', lineWidth: 3.5 });
      },
    })
    // Patinhas dianteiras
    .addBone('body', {
      id: 'armL',
      x: -20,
      y: 12,
      zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 11, 20, 5);
        }, { fill: '#75a865', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('body', {
      id: 'armR',
      x: 20,
      y: 12,
      zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-5, 0, 11, 20, 5);
        }, { fill: '#75a865', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    // Cabeça + Olhos expressivos
    .addBone('body', {
      id: 'head',
      x: 0,
      y: -26,
      zIndex: 3,
      draw: (c, h) => {
        // Olhos saltados de sapo
        h.drawInkShape((p) => {
          p.arc(-18, -4, 13, 0, Math.PI * 2);
        }, { fill: '#649456', stroke: '#141118', lineWidth: 5 });
        h.drawInkShape((p) => {
          p.arc(18, -4, 13, 0, Math.PI * 2);
        }, { fill: '#649456', stroke: '#141118', lineWidth: 5 });

        // Esclera e pupila
        ctx.save();
        ctx.translate(-18, -4);
        ctx.scale(1, blink);
        h.drawInkShape((p) => {
          p.arc(0, 0, 8, 0, Math.PI * 2);
        }, { fill: '#f5efd8', stroke: '#141118', lineWidth: 3 });
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.arc(2, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(3.5, -1.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.translate(18, -4);
        ctx.scale(1, blink);
        h.drawInkShape((p) => {
          p.arc(0, 0, 8, 0, Math.PI * 2);
        }, { fill: '#f5efd8', stroke: '#141118', lineWidth: 3 });
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.arc(-2, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-0.5, -1.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Boquinha fofa
        ctx.strokeStyle = '#141118';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-12, 8);
        ctx.quadraticCurveTo(0, 13, 12, 8);
        ctx.stroke();
      },
    })
    // Chapéu de cogumelo vermelho/musgo na cabeça
    .addBone('head', {
      id: 'mushroomCap',
      x: 0,
      y: -18,
      zIndex: 4,
      rotation: breath * 0.06,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-36, 4);
          p.quadraticCurveTo(-34, -26, 0, -28);
          p.quadraticCurveTo(34, -26, 36, 4);
          p.quadraticCurveTo(0, 12, -36, 4);
          p.closePath();
        }, { fill: '#b83d35', stroke: '#141118', lineWidth: 5 });

        // Pintinhas creme e musgo
        ctx.fillStyle = '#f2e8cf';
        ctx.beginPath();
        ctx.ellipse(-14, -12, 6, 4.5, -0.3, 0, Math.PI * 2);
        ctx.ellipse(15, -10, 5, 4, 0.3, 0, Math.PI * 2);
        ctx.ellipse(2, -20, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Detalhe de musgo na borda
        h.drawInkShape((p) => {
          p.ellipse(-20, 3, 9, 4, -0.1, 0, Math.PI * 2);
        }, { fill: '#578049', stroke: '#141118', lineWidth: 3 });
      },
    });

  rig.render();
}
