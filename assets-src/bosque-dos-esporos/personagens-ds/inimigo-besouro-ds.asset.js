export default {
  id: 'inimigo-besouro-ds',
  name: 'Besouro de Esporo',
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
    const bob = Math.sin(t * Math.PI * 4) * 4;
    const tilt = Math.sin(t * Math.PI * 2) * 0.06;

    const rig = helpers.createRig2D({ x: 128, y: 150 });

    // Corpo / Carapaça
    rig.addBone(null, {
      id: 'shell',
      x: 0,
      y: -10 + bob * 0.5,
      zIndex: 3,
      draw(pCtx, h) {
        // Casca principal
        h.drawInkShape((p) => {
          p.ellipse(0, -8, 34, 28, 0, 0, Math.PI * 2);
        }, {
          fill: '#2b5246',
          stroke: '#0d1a16',
          lineWidth: 4.5,
          shadowColor: '#19332b',
          highlightColor: '#488572'
        });
        // Linha central da asa
        h.drawInkShape((p) => {
          p.moveTo(0, -34);
          p.lineTo(0, 18);
        }, { stroke: '#0d1a16', lineWidth: 3 });

        // Esporos brilhantes nas costas
        h.drawInkShape((p) => {
          p.arc(-14, -14, 6, 0, Math.PI * 2);
        }, { fill: '#a3e635', stroke: '#0d1a16', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.arc(14, -10, 5, 0, Math.PI * 2);
        }, { fill: '#a3e635', stroke: '#0d1a16', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.arc(-8, 4, 4, 0, Math.PI * 2);
        }, { fill: '#bef264', stroke: '#0d1a16', lineWidth: 2 });
      }
    });

    // Cabeça e chifre
    rig.addBone('shell', {
      id: 'head',
      x: 0,
      y: 18,
      zIndex: 4,
      draw(pCtx, h) {
        h.drawInkShape((p) => {
          p.ellipse(0, 4, 18, 12, 0, 0, Math.PI * 2);
        }, {
          fill: '#1e3a31',
          stroke: '#0d1a16',
          lineWidth: 4
        });
        // Chifre curvado
        h.drawInkShape((p) => {
          p.moveTo(-4, 10);
          p.quadraticCurveTo(0, 32, 10, 28);
          p.quadraticCurveTo(4, 20, 4, 10);
          p.closePath();
        }, {
          fill: '#d9c89e',
          stroke: '#0d1a16',
          lineWidth: 3
        });
        // Olhos
        h.drawInkShape((p) => {
          p.arc(-9, 6, 3.5, 0, Math.PI * 2);
        }, { fill: '#fde047', stroke: '#0d1a16', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.arc(9, 6, 3.5, 0, Math.PI * 2);
        }, { fill: '#fde047', stroke: '#0d1a16', lineWidth: 2 });
      }
    });

    // Patas articuladas
    const legs = [
      { id: 'legL1', side: -1, y: -12, phase: 0 },
      { id: 'legL2', side: -1, y: 2, phase: Math.PI },
      { id: 'legR1', side: 1, y: -12, phase: Math.PI },
      { id: 'legR2', side: 1, y: 2, phase: 0 }
    ];

    for (const lg of legs) {
      rig.addBone('shell', {
        id: lg.id,
        x: lg.side * 28,
        y: lg.y,
        zIndex: 1,
        draw(pCtx, h) {
          h.drawInkShape((p) => {
            p.moveTo(0, 0);
            p.lineTo(lg.side * 16, 4);
            p.lineTo(lg.side * 20, 18);
            p.lineTo(lg.side * 13, 18);
            p.lineTo(lg.side * 10, 8);
            p.lineTo(0, 5);
            p.closePath();
          }, {
            fill: '#162923',
            stroke: '#0d1a16',
            lineWidth: 3
          });
        }
      });
    }

    const pose = {
      shell: { rotation: tilt, y: -10 + bob * 0.5 },
      head: { rotation: -tilt * 0.8 }
    };
    for (const lg of legs) {
      pose[lg.id] = { rotation: Math.sin(t * Math.PI * 4 + lg.phase) * 0.25 };
    }

    rig.setPose(pose);
    rig.render(ctx, helpers, state);
  }
};
