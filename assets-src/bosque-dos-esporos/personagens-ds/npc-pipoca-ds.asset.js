export const meta = {
  id: 'npc-pipoca-ds',
  name: 'Mestre Pipoca (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'pipoca', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Mestre Pipoca em estilo Don\'t Starve ink cel-shading com chapéu verde de agricultor, avental marrom rústico e squash & stretch.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const bounce = Math.sin(a * 2);
  const follow = Math.sin(a - 0.6);
  const blink = state.t > 0.88 && state.t < 0.96 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 226, 46 - bounce * 2.5, 11, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -32 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -11,
      y: 2,
      zIndex: -2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-7, 0, 14, 24, 6);
        }, { fill: '#453022', stroke: '#141118', lineWidth: 5 });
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
        }, { fill: '#593e2c', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -16,
      zIndex: 1,
      draw: (c, h) => {
        // Camisa clara
        h.drawInkShape((p) => {
          p.moveTo(-22, -22);
          p.quadraticCurveTo(-27, 10, -24, 26);
          p.quadraticCurveTo(0, 32, 24, 26);
          p.quadraticCurveTo(27, 10, 22, -22);
          p.closePath();
        }, { fill: '#dfd3b8', stroke: '#141118', lineWidth: 5 });

        // Avental marrom rústico
        h.drawInkShape((p) => {
          p.moveTo(-16, -14);
          p.lineTo(16, -14);
          p.quadraticCurveTo(20, 10, 18, 28);
          p.quadraticCurveTo(0, 33, -18, 28);
          p.quadraticCurveTo(-20, 10, -16, -14);
          p.closePath();
        }, { fill: '#7a5234', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -23,
      y: -13,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 24, 5);
        }, { fill: '#c7ba9f', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 23,
      y: -13,
      zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 24, 5);
        }, { fill: '#dfd3b8', stroke: '#141118', lineWidth: 4.5 });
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
          p.ellipse(0, -6, 20, 17, 0, 0, Math.PI * 2);
        }, { fill: '#ecc198', stroke: '#141118', lineWidth: 5 });

        // Olhos expressivos
        ctx.save();
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.ellipse(-8, -8, 3, 3.8 * blink, 0, 0, Math.PI * 2);
        ctx.ellipse(8, -8, 3, 3.8 * blink, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Sorriso animado
        ctx.save();
        ctx.strokeStyle = '#141118';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, -2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
        ctx.restore();

        // Chapéu verde de agricultor
        h.drawInkShape((p) => {
          p.moveTo(-36, -15);
          p.quadraticCurveTo(0, -22, 36, -15);
          p.quadraticCurveTo(28, -26, 22, -28);
          p.quadraticCurveTo(18, -52, 0, -54);
          p.quadraticCurveTo(-18, -52, -22, -28);
          p.quadraticCurveTo(-28, -26, -36, -15);
          p.closePath();
        }, { fill: '#477a45', stroke: '#141118', lineWidth: 5 });
      },
    });

  // Squash & stretch + respiração
  const squashY = 1 + bounce * 0.045 + breath * 0.02;
  const squashX = 1 - bounce * 0.03 - breath * 0.012;

  rig.setPose('pelvis', { y: -32 + bounce * 2.4 });
  rig.setPose('torso', {
    rotation: breath * 0.025,
    scaleY: squashY,
    scaleX: squashX,
  });
  rig.setPose('head', { rotation: follow * 0.04, y: -34 + breath * 1.1 });
  rig.setPose('armBack', { rotation: -0.14 + follow * 0.08 });
  rig.setPose('armFront', { rotation: 0.14 - follow * 0.08 });

  rig.render();
}
