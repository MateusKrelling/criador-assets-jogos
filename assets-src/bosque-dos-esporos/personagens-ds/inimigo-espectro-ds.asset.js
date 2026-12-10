export default {
  id: 'inimigo-espectro-ds',
  name: 'Espectro da Raiz',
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
    const floatY = Math.sin(t * Math.PI * 2) * 10;
    const sway = Math.cos(t * Math.PI * 2) * 0.08;

    const rig = helpers.createRig2D({ x: 128, y: 150 });

    // Manto de raízes flutuante
    rig.addBone(null, {
      id: 'torso',
      x: 0,
      y: -15 + floatY,
      zIndex: 2,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(0, -34);
          p.quadraticCurveTo(28, -24, 24, 6);
          p.lineTo(30, 34);
          p.lineTo(14, 22);
          p.lineTo(4, 38);
          p.lineTo(-6, 22);
          p.lineTo(-18, 36);
          p.lineTo(-24, 6);
          p.quadraticCurveTo(-28, -24, 0, -34);
          p.closePath();
        }, {
          fill: '#3b2d26',
          stroke: '#120c09',
          lineWidth: 4.5,
          shadowColor: '#211813',
          highlightColor: '#5c473d'
        });

        // Olhos brilhantes
        h.drawInkShape((p) => {
          p.ellipse(-9, -12, 5, 3.5, 0.2, 0, Math.PI * 2);
        }, { fill: '#38bdf8', stroke: '#120c09', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.ellipse(9, -12, 5, 3.5, -0.2, 0, Math.PI * 2);
        }, { fill: '#38bdf8', stroke: '#120c09', lineWidth: 2 });
      }
    });

    // Galho / Chifre esquerdo
    rig.addBone('torso', {
      id: 'hornL',
      x: -14,
      y: -28,
      zIndex: 1,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-18, -16, -24, -30);
          p.lineTo(-16, -28);
          p.quadraticCurveTo(-10, -16, 4, -4);
          p.closePath();
        }, { fill: '#4d3b32', stroke: '#120c09', lineWidth: 3 });
      }
    });

    // Galho / Chifre direito
    rig.addBone('torso', {
      id: 'hornR',
      x: 14,
      y: -28,
      zIndex: 1,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(18, -16, 24, -30);
          p.lineTo(16, -28);
          p.quadraticCurveTo(10, -16, -4, -4);
          p.closePath();
        }, { fill: '#4d3b32', stroke: '#120c09', lineWidth: 3 });
      }
    });

    rig.setPose({
      torso: { y: -15 + floatY, rotation: sway },
      hornL: { rotation: sway * 1.4 },
      hornR: { rotation: -sway * 1.4 }
    });
    rig.render(ctx, helpers, state);
  }
};
