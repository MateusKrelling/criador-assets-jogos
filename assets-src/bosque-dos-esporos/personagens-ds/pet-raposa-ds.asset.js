export const meta = {
  id: 'pet-raposa-ds',
  name: 'Raposa-Esporo (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'fox', 'spore', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Raposa-Esporo pet da fazenda em estilo Don\'t Starve ink cel-shading com pelagem laranja-esporo, cauda felpuda com follow-through e orelhas atentas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const tailFollow = Math.sin(a - 0.75) * 0.28;
  const earAlert = Math.sin(a * 2) * 0.08;
  const blink = state.t > 0.85 && state.t < 0.95 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 224, 44, 10, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 214 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -26 + breath * 2 })
    // Cauda felpuda articulada com follow-through
    .addBone('pelvis', {
      id: 'tail',
      x: -24,
      y: -4,
      zIndex: -2,
      rotation: -0.3 + tailFollow,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-36, -24, -44, -4);
          p.quadraticCurveTo(-34, 16, 0, 8);
          p.closePath();
        }, { fill: '#d96b38', stroke: '#141118', lineWidth: 5 });
        // Ponta branca da cauda
        h.drawInkShape((p) => {
          p.ellipse(-36, -3, 10, 7, -0.2, 0, Math.PI * 2);
        }, { fill: '#f5efe0', stroke: '#141118', lineWidth: 3.5 });
      },
    })
    // Patinhas
    .addBone('pelvis', {
      id: 'legs',
      x: 0,
      y: 10,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-18, 0, 10, 18, 4);
          p.roundRect(8, 0, 10, 18, 4);
        }, { fill: '#332622', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    // Corpo laranja-esporo
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -6,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 28, 22, 0, 0, Math.PI * 2);
        }, { fill: '#d96b38', stroke: '#141118', lineWidth: 5 });
        // Peito creme
        h.drawInkShape((p) => {
          p.ellipse(8, 4, 14, 14, 0, 0, Math.PI * 2);
        }, { fill: '#f5efe0', stroke: '#141118', lineWidth: 3 });
      },
    })
    // Cabeça + Orelhas atentas
    .addBone('torso', {
      id: 'head',
      x: 12,
      y: -26,
      zIndex: 2,
      rotation: breath * 0.05,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 23, 19, 0, 0, Math.PI * 2);
        }, { fill: '#d96b38', stroke: '#141118', lineWidth: 5 });

        // Bochechas creme
        h.drawInkShape((p) => {
          p.ellipse(4, 6, 15, 9, 0, 0, Math.PI * 2);
        }, { fill: '#f5efe0', stroke: '#141118', lineWidth: 3 });

        // Olhos expressivos
        [-4, 12].forEach((ex) => {
          ctx.save();
          ctx.translate(ex, -2);
          ctx.scale(1, blink);
          ctx.fillStyle = '#141118';
          ctx.beginPath();
          ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(1.2, -1.2, 1.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // Narizinho
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.arc(18, 4, 3.5, 0, Math.PI * 2);
        ctx.fill();
      },
    })
    .addBone('head', {
      id: 'earL',
      x: -10,
      y: -16,
      zIndex: 1,
      rotation: -0.15 + earAlert,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-8, 4);
          p.lineTo(0, -18);
          p.lineTo(8, 4);
          p.closePath();
        }, { fill: '#d96b38', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('head', {
      id: 'earR',
      x: 10,
      y: -16,
      zIndex: 1,
      rotation: 0.15 - earAlert,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-8, 4);
          p.lineTo(0, -18);
          p.lineTo(8, 4);
          p.closePath();
        }, { fill: '#d96b38', stroke: '#141118', lineWidth: 4.5 });
      },
    });

  rig.render();
}
