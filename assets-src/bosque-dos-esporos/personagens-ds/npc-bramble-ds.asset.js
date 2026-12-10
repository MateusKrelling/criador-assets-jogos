export const meta = {
  id: 'npc-bramble-ds',
  name: 'Vovô Bramble (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'npc', 'bramble', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Vovô Bramble em estilo Don\'t Starve ink cel-shading com barba branca longa articulada, chapéu de cogumelo marrom/oliva e cajado de madeira.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.7);
  const staffSway = Math.sin(a - 0.45);
  const blink = state.t > 0.85 && state.t < 0.95 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 226, 48 - breath * 2, 11, 0.34);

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
        }, { fill: '#3d2b1f', stroke: '#141118', lineWidth: 5 });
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
        }, { fill: '#4f3828', stroke: '#141118', lineWidth: 5 });
      },
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -16,
      zIndex: 1,
      draw: (c, h) => {
        // Túnica rústica marrom-oliva
        h.drawInkShape((p) => {
          p.moveTo(-24, -22);
          p.quadraticCurveTo(-30, 12, -26, 28);
          p.quadraticCurveTo(0, 34, 26, 28);
          p.quadraticCurveTo(30, 12, 24, -22);
          p.closePath();
        }, { fill: '#5d5336', stroke: '#141118', lineWidth: 5 });

        // Cinto de couro
        h.drawInkShape((p) => {
          p.roundRect(-25, 6, 50, 9, 3);
        }, { fill: '#422c1d', stroke: '#141118', lineWidth: 4 });
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -24,
      y: -14,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 26, 5);
        }, { fill: '#4a422b', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 24,
      y: -14,
      zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-6, 0, 12, 26, 5);
        }, { fill: '#6c603f', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    .addBone('armFront', {
      id: 'staff',
      x: 4,
      y: 22,
      zIndex: 4,
      draw: (c, h) => {
        // Cajado de madeira nodosa
        h.drawInkShape((p) => {
          p.moveTo(-3, -64);
          p.quadraticCurveTo(3, -32, -2, 0);
          p.quadraticCurveTo(0, 26, 2, 42);
          p.lineTo(7, 42);
          p.quadraticCurveTo(5, 24, 3, 0);
          p.quadraticCurveTo(8, -32, 3, -64);
          p.closePath();
        }, { fill: '#6b472b', stroke: '#141118', lineWidth: 4.5 });

        // Cristal/esporo âmbar no topo do cajado
        h.drawInkShape((p) => {
          p.arc(0, -68, 8, 0, Math.PI * 2);
        }, { fill: '#e8a848', stroke: '#141118', lineWidth: 4 });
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
        }, { fill: '#e8be96', stroke: '#141118', lineWidth: 5 });

        // Sobrancelhas espessas
        h.drawInkShape((p) => {
          p.roundRect(-14, -14, 10, 4, 2);
          p.roundRect(4, -14, 10, 4, 2);
        }, { fill: '#f2f0ea', stroke: '#141118', lineWidth: 2.5 });

        // Olhos
        h.drawInkShape((p) => { p.ellipse(-8, -7, 2.8, 3.6 * blink, 0, 0, Math.PI * 2); }, { fill: "#141118", stroke: "#141118", lineWidth: 1 });
        h.drawInkShape((p) => { p.ellipse(8, -7, 2.8, 3.6 * blink, 0, 0, Math.PI * 2); }, { fill: "#141118", stroke: "#141118", lineWidth: 1 });

        // Nariz redondo
        h.drawInkShape((p) => {
          p.ellipse(0, -3, 5, 4, 0, 0, Math.PI * 2);
        }, { fill: '#d69772', stroke: '#141118', lineWidth: 3 });

        // Chapéu de cogumelo marrom/oliva
        h.drawInkShape((p) => {
          p.moveTo(-38, -14);
          p.quadraticCurveTo(-36, -54, 0, -58);
          p.quadraticCurveTo(36, -54, 38, -14);
          p.quadraticCurveTo(0, -6, -38, -14);
          p.closePath();
        }, { fill: '#6e5a38', stroke: '#141118', lineWidth: 5 });

        // Pintas claras no chapéu
        h.drawInkShape((p) => {
          p.ellipse(-16, -36, 6, 4.5, -0.3, 0, Math.PI * 2);
        }, { fill: '#d9ccb2', stroke: '#141118', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.ellipse(14, -32, 5, 4, 0.2, 0, Math.PI * 2);
        }, { fill: '#d9ccb2', stroke: '#141118', lineWidth: 2.5 });
      },
    })
    .addBone('head', {
      id: 'beard',
      x: 0,
      y: 2,
      zIndex: 5,
      draw: (c, h) => {
        // Barba branca longa articulada
        h.drawInkShape((p) => {
          p.moveTo(-18, -2);
          p.quadraticCurveTo(-22, 24, -10, 48);
          p.quadraticCurveTo(0, 60, 10, 48);
          p.quadraticCurveTo(22, 24, 18, -2);
          p.quadraticCurveTo(0, 4, -18, -2);
          p.closePath();
        }, { fill: '#f0eee6', stroke: '#141118', lineWidth: 4.5 });
      },
    });

  rig.setPose('pelvis', { y: -32 + breath * 1.6 });
  rig.setPose('torso', {
    rotation: breath * 0.025,
    scaleY: 1 + breath * 0.025,
    scaleX: 1 - breath * 0.015,
  });
  rig.setPose('head', { rotation: follow * 0.035, y: -34 + breath * 0.9 });
  rig.setPose('beard', { rotation: follow * 0.08 });
  rig.setPose('armBack', { rotation: -0.08 + follow * 0.05 });
  rig.setPose('armFront', { rotation: 0.1 + staffSway * 0.06 });
  rig.setPose('staff', { rotation: -0.06 + staffSway * 0.05 });

  rig.render(ctx, helpers, state);
}
