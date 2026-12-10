export default {
  id: 'inimigo-limo-ds',
  name: 'Limo Fúngico',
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
    const bounce = Math.abs(Math.sin(t * Math.PI * 2));
    const squashX = 1 + (1 - bounce) * 0.16;
    const stretchY = 1 - (1 - bounce) * 0.14;

    const rig = helpers.createRig2D({ x: 128, y: 150 });

    // Corpo gelatinoso
    rig.addBone(null, {
      id: 'slime',
      x: 0,
      y: 10 - bounce * 18,
      zIndex: 2,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.moveTo(-38, 12);
          p.quadraticCurveTo(-42, -26, 0, -30);
          p.quadraticCurveTo(42, -26, 38, 12);
          p.quadraticCurveTo(0, 20, -38, 12);
          p.closePath();
        }, {
          fill: '#4d9e6b',
          stroke: '#102619',
          lineWidth: 4.5,
          shadowColor: '#2c6642',
          highlightColor: '#7ed49d'
        });

        // Olhos
        h.drawInkShape((p) => {
          p.arc(-12, -4, 4.5, 0, Math.PI * 2);
        }, { fill: '#fef08a', stroke: '#102619', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.arc(12, -4, 4.5, 0, Math.PI * 2);
        }, { fill: '#fef08a', stroke: '#102619', lineWidth: 2.5 });

        // Bolhas internas
        h.drawInkShape((p) => {
          p.arc(-20, 4, 3.5, 0, Math.PI * 2);
        }, { fill: '#86efac', stroke: '#102619', lineWidth: 1.5 });
        h.drawInkShape((p) => {
          p.arc(22, 2, 4, 0, Math.PI * 2);
        }, { fill: '#86efac', stroke: '#102619', lineWidth: 1.5 });
      }
    });

    // Cogumelo no topo
    rig.addBone('slime', {
      id: 'mushroom',
      x: 4,
      y: -30,
      zIndex: 3,
      draw(pCtx, h) {
        // Caule
        h.drawInkShape((p) => {
          p.rect(-5, -10, 10, 14, 3);
        }, { fill: '#e7e5e4', stroke: '#102619', lineWidth: 3 });
        // Chapéu
        h.drawInkShape((p) => {
          p.moveTo(-18, -8);
          p.quadraticCurveTo(0, -28, 18, -8);
          p.closePath();
        }, {
          fill: '#dc2626',
          stroke: '#102619',
          lineWidth: 3.5,
          highlightColor: '#f87171'
        });
        // Pintas
        h.drawInkShape((p) => {
          p.arc(-6, -14, 2.5, 0, Math.PI * 2);
        }, { fill: '#fef2f2', stroke: '#102619', lineWidth: 1.5 });
        h.drawInkShape((p) => {
          p.arc(6, -12, 2, 0, Math.PI * 2);
        }, { fill: '#fef2f2', stroke: '#000', lineWidth: 1.5 });
      }
    });

    rig.setPose({
      slime: {
        y: 10 - bounce * 18,
        scaleX: squashX,
        scaleY: stretchY
      },
      mushroom: {
        rotation: Math.sin(t * Math.PI * 2) * 0.12
      }
    });
    rig.render(ctx, helpers, state);
  }
};
