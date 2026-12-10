export const meta = {
  id: 'npc-lumi-ds',
  name: 'Tia Lumi (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'lumi', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Tia Lumi em estilo Don\'t Starve ink cel-shading com chapéu azul-esverdeado com pintas claras, xale acolhedor e lanterna brilhante pendurada.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.75);
  const lanternSwing = Math.sin(a - 1.1);
  const blink = state.t > 0.82 && state.t < 0.92 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 226, 46 - breath * 2, 11, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -32 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -10,
      y: 2,
      zIndex: -2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 24, 5);
        }, { fill: '#352b38', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 10,
      y: 2,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 24, 5);
        }, { fill: '#47394a', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -16,
      zIndex: 1,
      draw: (c, h) => {
        // Vestido/túnica acolhedora
        h.drawInkShape((p) => {
          p.moveTo(-21, -22);
          p.quadraticCurveTo(-29, 12, -27, 29);
          p.quadraticCurveTo(0, 35, 27, 29);
          p.quadraticCurveTo(29, 12, 21, -22);
          p.closePath();
        }, { fill: '#3f5f68', stroke: '#141118', lineWidth: 5 });

        // Xale acolhedor nos ombros
        h.drawInkShape((p) => {
          p.moveTo(-26, -22);
          p.quadraticCurveTo(-30, -4, -18, 4);
          p.quadraticCurveTo(0, 12, 18, 4);
          p.quadraticCurveTo(30, -4, 26, -22);
          p.quadraticCurveTo(0, -14, -26, -22);
          p.closePath();
        }, { fill: '#c97b63', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -22,
      y: -12,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-5, 0, 10, 24, 5);
        }, { fill: '#354f57', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 23,
      y: -12,
      zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-5, 0, 10, 24, 5);
        }, { fill: '#4b6d78', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('armFront', {
      id: 'lantern',
      x: 4,
      y: 22,
      zIndex: 4,
      draw: (c, h) => {
        // Brilho suave da lanterna
        ctx.save();
        const grad = ctx.createRadialGradient(0, 22, 3, 0, 22, 28);
        grad.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
        grad.addColorStop(1, 'rgba(255, 224, 130, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 22, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Alça e corpo da lanterna
        h.drawInkShape((p) => {
          p.moveTo(-2, 0);
          p.lineTo(2, 0);
          p.lineTo(2, 10);
          p.lineTo(-2, 10);
          p.closePath();
        }, { fill: '#2c2933', stroke: '#141118', lineWidth: 3 });

        h.drawInkShape((p) => {
          p.roundRect(-9, 10, 18, 22, 4);
        }, { fill: '#ffda75', stroke: '#141118', lineWidth: 4 });
      },
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -34,
      zIndex: 2,
      draw: (c, h) => {
        // Rosto
        h.drawInkShape((p) => {
          p.ellipse(0, -6, 19, 16, 0, 0, Math.PI * 2);
        }, { fill: '#f0cbb0', stroke: '#141118', lineWidth: 5 });

        // Bochechas rosadas
        ctx.save();
        ctx.fillStyle = 'rgba(224, 122, 114, 0.45)';
        ctx.beginPath();
        ctx.ellipse(-11, -3, 4, 2.5, 0, 0, Math.PI * 2);
        ctx.ellipse(11, -3, 4, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Olhos
        ctx.save();
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.ellipse(-7.5, -7, 2.8, 3.6 * blink, 0, 0, Math.PI * 2);
        ctx.ellipse(7.5, -7, 2.8, 3.6 * blink, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Chapéu azul-esverdeado com pintas claras
        h.drawInkShape((p) => {
          p.moveTo(-36, -14);
          p.quadraticCurveTo(-34, -52, 0, -56);
          p.quadraticCurveTo(34, -52, 36, -14);
          p.quadraticCurveTo(0, -6, -36, -14);
          p.closePath();
        }, { fill: '#2f7f7d', stroke: '#141118', lineWidth: 5 });

        h.drawInkShape((p) => {
          p.ellipse(-15, -34, 5.5, 4, -0.25, 0, Math.PI * 2);
        }, { fill: '#d7f2ec', stroke: '#141118', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.ellipse(14, -30, 4.5, 3.5, 0.2, 0, Math.PI * 2);
        }, { fill: '#d7f2ec', stroke: '#141118', lineWidth: 2.5 });
      },
    });

  rig.setPose('pelvis', { y: -32 + breath * 1.5 });
  rig.setPose('torso', {
    rotation: breath * 0.02,
    scaleY: 1 + breath * 0.025,
    scaleX: 1 - breath * 0.015,
  });
  rig.setPose('head', { rotation: follow * 0.03, y: -34 + breath * 0.8 });
  rig.setPose('armBack', { rotation: -0.06 + follow * 0.04 });
  rig.setPose('armFront', { rotation: -0.22 + follow * 0.05 });
  rig.setPose('lantern', { rotation: 0.22 + lanternSwing * 0.14 });

  rig.render();
}
