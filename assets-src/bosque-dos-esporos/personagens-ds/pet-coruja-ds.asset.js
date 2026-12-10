export const meta = {
  id: 'pet-coruja-ds',
  name: 'Coruja-Lunar (Don\'t Starve Rigged)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'pet', 'owl', 'lunar', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Coruja-Lunar pet da fazenda em estilo Don\'t Starve ink cel-shading com penas azul-prateadas, olhos grandes e asas articuladas.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = state.t * Math.PI * 2;
  const floatY = Math.sin(a) * 6;
  const flap = Math.sin(a) * 0.42;
  const blink = state.t > 0.84 && state.t < 0.94 ? 0.12 : 1;

  helpers.drawSoftShadow(128, 226, 36 - floatY * 0.7, 9, 0.3);

  const rig = helpers.createRig2D({ x: 128, y: 184 + floatY });

  rig
    .addBone('root', { id: 'body', x: 0, y: 0 })
    // Garrinhas
    .addBone('body', {
      id: 'feet',
      x: 0,
      y: 28,
      zIndex: -1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.roundRect(-16, 0, 10, 12, 4);
          p.roundRect(6, 0, 10, 12, 4);
        }, { fill: '#d6a449', stroke: '#141118', lineWidth: 4 });
      },
    })
    // Asa Esquerda articulada
    .addBone('body', {
      id: 'wingL',
      x: -28,
      y: -12,
      zIndex: -1,
      rotation: -0.25 + flap,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-34, 8, -28, 36);
          p.quadraticCurveTo(-10, 32, 0, 18);
          p.closePath();
        }, { fill: '#6c8299', stroke: '#141118', lineWidth: 5 });
      },
    })
    // Asa Direita articulada
    .addBone('body', {
      id: 'wingR',
      x: 28,
      y: -12,
      zIndex: -1,
      rotation: 0.25 - flap,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(34, 8, 28, 36);
          p.quadraticCurveTo(10, 32, 0, 18);
          p.closePath();
        }, { fill: '#6c8299', stroke: '#141118', lineWidth: 5 });
      },
    })
    // Tronco ovalado azul-prateado
    .addBone('body', {
      id: 'torso',
      x: 0,
      y: -4,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 32, 36, 0, 0, Math.PI * 2);
        }, { fill: '#8ba1b8', stroke: '#141118', lineWidth: 5 });
        // Peito prateado claro
        h.drawInkShape((p) => {
          p.ellipse(0, 8, 21, 22, 0, 0, Math.PI * 2);
        }, { fill: '#dce6f0', stroke: '#141118', lineWidth: 3 });
      },
    })
    // Cabeça + Orelhinhas de pena + Olhos grandes Don't Starve
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -36,
      zIndex: 2,
      rotation: Math.sin(a - 0.5) * 0.05,
      draw: (c, h) => {
        // Tufos de pena (orelhas)
        h.drawInkShape((p) => {
          p.moveTo(-26, -12);
          p.lineTo(-34, -30);
          p.lineTo(-14, -20);
          p.closePath();
          p.moveTo(26, -12);
          p.lineTo(34, -30);
          p.lineTo(14, -20);
          p.closePath();
        }, { fill: '#6c8299', stroke: '#141118', lineWidth: 4.5 });

        // Cabeça
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 30, 24, 0, 0, Math.PI * 2);
        }, { fill: '#8ba1b8', stroke: '#141118', lineWidth: 5 });

        // Olhos grandes de coruja
        [-13, 13].forEach((ex) => {
          ctx.save();
          ctx.translate(ex, -2);
          ctx.scale(1, blink);
          h.drawInkShape((p) => {
            p.arc(0, 0, 11, 0, Math.PI * 2);
          }, { fill: '#f4f1de', stroke: '#141118', lineWidth: 3.5 });
          ctx.fillStyle = '#141118';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(2, -2, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // Bico dourado
        h.drawInkShape((p) => {
          p.moveTo(-5, 4);
          p.lineTo(5, 4);
          p.lineTo(0, 12);
          p.closePath();
        }, { fill: '#e0a943', stroke: '#141118', lineWidth: 3.5 });
      },
    });

  rig.render();
}
