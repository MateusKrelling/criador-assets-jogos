export default {
  id: 'inimigo-aranha-ds',
  name: 'Sombra Rastejante',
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
    const bob = Math.sin(t * Math.PI * 4) * 5;
    const sway = Math.sin(t * Math.PI * 2) * 0.08;

    const rig = helpers.createRig2D({ x: 128, y: 150 });

    // Abdômen traseiro
    rig.addBone(null, {
      id: 'abdomen',
      x: 0,
      y: -14 + bob * 0.6,
      zIndex: 2,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.ellipse(0, -18, 28, 24, 0, 0, Math.PI * 2);
        }, {
          fill: '#231b2e',
          stroke: '#0d0912',
          lineWidth: 4,
          shadowColor: '#140e1c',
          highlightColor: '#3e3052'
        });
        // Manchas roxas
        h.drawInkShape((p) => {
          p.ellipse(-10, -22, 6, 4, -0.3, 0, Math.PI * 2);
        }, { fill: '#5b3f82', stroke: '#0d0912', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.ellipse(10, -20, 5, 4, 0.3, 0, Math.PI * 2);
        }, { fill: '#5b3f82', stroke: '#0d0912', lineWidth: 2 });
      }
    });

    // Cabeça / Cefalotórax
    rig.addBone('abdomen', {
      id: 'head',
      x: 0,
      y: 12,
      zIndex: 4,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.ellipse(0, 6, 20, 16, 0, 0, Math.PI * 2);
        }, {
          fill: '#2d233b',
          stroke: '#0d0912',
          lineWidth: 4,
          shadowColor: '#191224',
          highlightColor: '#4c3c63'
        });
        // Presas
        h.drawInkShape((p) => {
          p.moveTo(-8, 16);
          p.quadraticCurveTo(-12, 26, -5, 28);
          p.quadraticCurveTo(-4, 22, -4, 16);
          p.closePath();
        }, { fill: '#d6cbe3', stroke: '#0d0912', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.moveTo(8, 16);
          p.quadraticCurveTo(12, 26, 5, 28);
          p.quadraticCurveTo(4, 22, 4, 16);
          p.closePath();
        }, { fill: '#d6cbe3', stroke: '#0d0912', lineWidth: 2.5 });

        // Olhos brilhantes (4 olhos)
        const eyes = [
          { x: -8, y: 6, r: 4.5 },
          { x: 8, y: 6, r: 4.5 },
          { x: -3, y: 11, r: 2.8 },
          { x: 3, y: 11, r: 2.8 }
        ];
        for (const e of eyes) {
          h.drawInkShape((p) => {
            p.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          }, { fill: '#ff4d6d', stroke: '#0d0912', lineWidth: 2 });
        }
      }
    });

    // 6 pernas articuladas (3 esquerda, 3 direita)
    const legConfigs = [
      { id: 'legL1', side: -1, yOff: -4, angleBase: -0.5, phase: 0 },
      { id: 'legL2', side: -1, yOff: 4, angleBase: -0.1, phase: Math.PI },
      { id: 'legL3', side: -1, yOff: 12, angleBase: 0.35, phase: 0 },
      { id: 'legR1', side: 1, yOff: -4, angleBase: 0.5, phase: Math.PI },
      { id: 'legR2', side: 1, yOff: 4, angleBase: 0.1, phase: 0 },
      { id: 'legR3', side: 1, yOff: 12, angleBase: -0.35, phase: Math.PI }
    ];

    for (const lc of legConfigs) {
      rig.addBone('head', {
        id: lc.id,
        x: lc.side * 16,
        y: lc.yOff,
        zIndex: 1,
        draw(pCtx, h) {
          h.drawInkShape((p) => {
            p.moveTo(0, 0);
            p.quadraticCurveTo(lc.side * 18, -18, lc.side * 34, -8);
            p.lineTo(lc.side * 38, 18);
            p.lineTo(lc.side * 31, 18);
            p.lineTo(lc.side * 28, -4);
            p.quadraticCurveTo(lc.side * 15, -12, 0, 5);
            p.closePath();
          }, {
            fill: '#1e1629',
            stroke: '#0d0912',
            lineWidth: 3.5
          });
        }
      });
    }

    const pose = {
      abdomen: { rotation: sway, y: -14 + bob * 0.6 },
      head: { rotation: -sway * 0.5 }
    };
    for (const lc of legConfigs) {
      const lift = Math.sin(t * Math.PI * 4 + lc.phase) * 0.28;
      pose[lc.id] = { rotation: lc.angleBase + lift };
    }

    rig.setPose(pose);
    rig.render(ctx, helpers, state);
  }
};
