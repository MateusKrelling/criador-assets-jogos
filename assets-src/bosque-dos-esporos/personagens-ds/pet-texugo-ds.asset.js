export const meta = {
  id: 'pet-texugo-ds',
  name: 'Texugo-Musgo (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'badger', 'moss', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Texugo-Musgo pet da fazenda em estilo Don\'t Starve ink cel-shading com musgo verde nas costas, focinho listrado e cauda articulada.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const tailWag = Math.sin(a - 0.6) * 0.25;
  const earTwitch = Math.sin(a * 2) * 0.1;
  const blink = state.t > 0.86 && state.t < 0.96 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 224, 48, 11, 0.34);

  const rig = helpers.createRig2D({ x: 128, y: 212 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -22 + breath * 1.5 })
    // Cauda articulada
    .addBone('pelvis', {
      id: 'tail',
      x: -34,
      y: -6,
      zIndex: -2,
      rotation: tailWag,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(-12, 0, 16, 9, -0.3, 0, Math.PI * 2);
        }, { fill: '#4a4642', stroke: '#141118', lineWidth: 5 });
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
          p.roundRect(-24, 0, 12, 16, 5);
          p.roundRect(12, 0, 12, 16, 5);
        }, { fill: '#2e2b29', stroke: '#141118', lineWidth: 4.5 });
      },
    })
    // Corpo + Musgo verde nas costas
    .addBone('pelvis', {
      id: 'torso',
      x: 0,
      y: -4,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 38, 24, 0, 0, Math.PI * 2);
        }, { fill: '#57524d', stroke: '#141118', lineWidth: 5 });
        // Musgo verde nas costas
        h.drawInkShape((p) => {
          p.ellipse(-4, -14, 26, 12, -0.05, 0, Math.PI * 2);
        }, { fill: '#4f8245', stroke: '#141118', lineWidth: 4 });
      },
    })
    // Cabeça + Focinho listrado + Orelhas articuladas
    .addBone('torso', {
      id: 'head',
      x: 24,
      y: -14,
      zIndex: 2,
      rotation: breath * 0.04,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 24, 20, 0, 0, Math.PI * 2);
        }, { fill: '#4a4642', stroke: '#141118', lineWidth: 5 });

        // Listras brancas no focinho
        h.drawInkShape((p) => {
          p.roundRect(-4, -14, 8, 22, 4);
        }, { fill: '#ede8dc', stroke: '#141118', lineWidth: 3 });

        // Olhos
        ctx.save();
        ctx.translate(6, -4);
        ctx.scale(1, blink);
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(1, -1, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Narizinho
        ctx.fillStyle = '#141118';
        ctx.beginPath();
        ctx.ellipse(18, 2, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      },
    })
    .addBone('head', {
      id: 'earL',
      x: -10,
      y: -16,
      zIndex: 1,
      rotation: earTwitch,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.arc(0, 0, 7, 0, Math.PI * 2);
        }, { fill: '#2e2b29', stroke: '#141118', lineWidth: 4 });
      },
    });

  rig.render();
}
