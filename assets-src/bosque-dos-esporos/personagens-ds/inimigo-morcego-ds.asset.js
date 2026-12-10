export default {
  id: 'inimigo-morcego-ds',
  name: 'Morcego Sombrio',
  type: '2d',
  width: 256,
  height: 256,
  animated: true,
  frames: 16,
  fps: 16,
  pixelArt: false,
  render2D(ctx, helpers, state) {
    helpers.clear();
    const t = state.t;
    const flap = Math.sin(t * Math.PI * 2);
    const hoverY = Math.cos(t * Math.PI * 2) * 10;

    const rig = helpers.createRig2D({ x: 128, y: 150 });

    // Corpo
    rig.addBone(null, {
      id: 'body',
      x: 0,
      y: -25 + hoverY,
      zIndex: 3,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 18, 22, 0, 0, Math.PI * 2);
        }, {
          fill: '#2c2233',
          stroke: '#0d0910',
          lineWidth: 4,
          shadowColor: '#19121f',
          highlightColor: '#483854'
        });
        // Orelhas grandes
        h.drawInkShape((p) => {
          p.moveTo(-12, -14);
          p.lineTo(-22, -38);
          p.lineTo(-4, -20);
          p.closePath();
        }, { fill: '#2c2233', stroke: '#0d0910', lineWidth: 3.5 });
        h.drawInkShape((p) => {
          p.moveTo(12, -14);
          p.lineTo(22, -38);
          p.lineTo(4, -20);
          p.closePath();
        }, { fill: '#2c2233', stroke: '#0d0910', lineWidth: 3.5 });

        // Olhos
        h.drawInkShape((p) => {
          p.arc(-7, -4, 3.5, 0, Math.PI * 2);
        }, { fill: '#f43f5e', stroke: '#0d0910', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.arc(7, -4, 3.5, 0, Math.PI * 2);
        }, { fill: '#f43f5e', stroke: '#0d0910', lineWidth: 2 });

        // Presas
        h.drawInkShape((p) => {
          p.moveTo(-5, 8);
          p.lineTo(-3, 14);
          p.lineTo(-1, 8);
          p.closePath();
        }, { fill: '#f8fafc', stroke: '#0d0910', lineWidth: 1.5 });
        h.drawInkShape((p) => {
          p.moveTo(5, 8);
          p.lineTo(3, 14);
          p.lineTo(1, 8);
          p.closePath();
        }, { fill: '#f8fafc', stroke: '#0d0910', lineWidth: 1.5 });
      }
    });

    // Asa esquerda
    rig.addBone('body', {
      id: 'wingL',
      x: -14,
      y: -4,
      zIndex: 2,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-32, -24, -56, -6);
          p.quadraticCurveTo(-42, 10, -34, 18);
          p.quadraticCurveTo(-22, 10, -16, 18);
          p.quadraticCurveTo(-8, 10, 0, 12);
          p.closePath();
        }, {
          fill: '#3f2e4a',
          stroke: '#0d0910',
          lineWidth: 3.5,
          shadowColor: '#251a2e'
        });
      }
    });

    // Asa direita
    rig.addBone('body', {
      id: 'wingR',
      x: 14,
      y: -4,
      zIndex: 2,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(32, -24, 56, -6);
          p.quadraticCurveTo(42, 10, 34, 18);
          p.quadraticCurveTo(22, 10, 16, 18);
          p.quadraticCurveTo(8, 10, 0, 12);
          p.closePath();
        }, {
          fill: '#3f2e4a',
          stroke: '#0d0910',
          lineWidth: 3.5,
          shadowColor: '#251a2e'
        });
      }
    });

    rig.setPose({
      body: { y: -25 + hoverY, rotation: flap * 0.05 },
      wingL: { rotation: flap * 0.55 },
      wingR: { rotation: -flap * 0.55 }
    });
    rig.render(ctx, helpers, state);
  }
};
