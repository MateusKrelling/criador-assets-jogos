export const meta = {
  id: 'inimigo-guardiao-ds',
  name: 'Guardião do Abismo (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['dont-starve', 'ink-cel', 'spine2d', 'enemy', 'guardian', 'bosque-dos-esporos'],
  description: 'Sentinela encapuzada com armadura de pedra, musgo e lança rúnica em estilo ink cel-shading.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const t = state.t * Math.PI * 2;
  const breath = Math.sin(t);
  const sway = Math.cos(t);

  // Sombra no chão
  ctx.save();
  ctx.fillStyle = 'rgba(18, 14, 16, 0.36)';
  ctx.beginPath();
  ctx.ellipse(128, 224, 48 + breath * 2, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 150 });

  rig
    .addBone('root', {
      id: 'torso',
      x: 0,
      y: 0,
      zIndex: 10,
      draw: (c, h) => {
        // Manto rasgado e peitoral de pedra
        h.drawInkShape((p) => {
          p.moveTo(-26, -34);
          p.quadraticCurveTo(-34, 10, -30, 48);
          p.lineTo(-14, 42);
          p.lineTo(0, 52);
          p.lineTo(16, 42);
          p.lineTo(30, 48);
          p.quadraticCurveTo(34, 8, 26, -34);
          p.closePath();
        }, { fill: '#3d4048', stroke: '#161214', lineWidth: 4 });

        // Peitoral de pedra rachada
        h.drawInkShape((p) => {
          p.moveTo(-22, -28);
          p.lineTo(22, -28);
          p.lineTo(18, 12);
          p.lineTo(0, 20);
          p.lineTo(-18, 12);
          p.closePath();
        }, { fill: '#6c7078', stroke: '#161214', lineWidth: 3.5 });

        // Musgo no ombro
        h.drawInkShape((p) => {
          p.moveTo(-24, -30);
          p.quadraticCurveTo(-12, -36, -4, -22);
          p.quadraticCurveTo(-16, -14, -25, -20);
          p.closePath();
        }, { fill: '#4f7a42', stroke: '#161214', lineWidth: 2.5 });
      }
    })
    .addBone('torso', {
      id: 'legL',
      x: -14,
      y: 38,
      zIndex: 5,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-8, 0);
          p.lineTo(8, 0);
          p.lineTo(10, 32);
          p.lineTo(-10, 34);
          p.closePath();
        }, { fill: '#4e5259', stroke: '#161214', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'legR',
      x: 14,
      y: 38,
      zIndex: 5,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-8, 0);
          p.lineTo(8, 0);
          p.lineTo(10, 34);
          p.lineTo(-10, 32);
          p.closePath();
        }, { fill: '#4e5259', stroke: '#161214', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -38,
      zIndex: 20,
      draw: (c, h) => {
        // Capuz pontudo sombrio
        h.drawInkShape((p) => {
          p.moveTo(-26, 8);
          p.quadraticCurveTo(-30, -28, -4, -52);
          p.quadraticCurveTo(26, -32, 26, 8);
          p.quadraticCurveTo(0, 14, -26, 8);
          p.closePath();
        }, { fill: '#2c2f36', stroke: '#161214', lineWidth: 4 });

        // Vazio do rosto
        h.drawInkShape((p) => {
          p.ellipse(0, -10, 15, 16, 0, 0, Math.PI * 2);
        }, { fill: '#120f12', stroke: '#161214', lineWidth: 2 });

        // Olhos brilhantes âmbar
        h.drawInkShape((p) => {
          p.ellipse(-6, -12, 3.5, 2.2, -0.2, 0, Math.PI * 2);
        }, { fill: '#f2b84b', stroke: '#161214', lineWidth: 1.5 });
        h.drawInkShape((p) => {
          p.ellipse(6, -12, 3.5, 2.2, 0.2, 0, Math.PI * 2);
        }, { fill: '#f2b84b', stroke: '#161214', lineWidth: 1.5 });
      }
    })
    .addBone('torso', {
      id: 'armL',
      x: -26,
      y: -22,
      zIndex: 15,
      draw: (c, h) => {
        // Braço com ombreira de pedra
        h.drawInkShape((p) => {
          p.moveTo(-8, -6);
          p.quadraticCurveTo(-18, 12, -12, 34);
          p.lineTo(2, 34);
          p.quadraticCurveTo(6, 12, 4, -6);
          p.closePath();
        }, { fill: '#5b5f68', stroke: '#161214', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'armR',
      x: 26,
      y: -22,
      zIndex: 25,
      draw: (c, h) => {
        // Braço direito segurando lança
        h.drawInkShape((p) => {
          p.moveTo(-4, -6);
          p.quadraticCurveTo(14, 12, 10, 34);
          p.lineTo(-4, 34);
          p.quadraticCurveTo(-8, 12, -4, -6);
          p.closePath();
        }, { fill: '#5b5f68', stroke: '#161214', lineWidth: 3.5 });

        // Haste da lança
        h.drawInkShape((p) => {
          p.rect(2, -72, 6, 140);
        }, { fill: '#4a3525', stroke: '#161214', lineWidth: 3 });

        // Ponta de pedra rúnica da lança
        h.drawInkShape((p) => {
          p.moveTo(5, -104);
          p.lineTo(15, -70);
          p.lineTo(5, -64);
          p.lineTo(-5, -70);
          p.closePath();
        }, { fill: '#8a919c', stroke: '#161214', lineWidth: 3.5 });
      }
    });

  rig.setPose({
    torso: { y: breath * 3, rot: sway * 0.03 },
    head: { y: breath * 1.5, rot: -sway * 0.05 },
    armL: { rot: 0.12 + sway * 0.08 },
    armR: { rot: -0.08 - breath * 0.07 },
    legL: { rot: sway * 0.04 },
    legR: { rot: -sway * 0.04 }
  });

  rig.render(ctx, helpers, state);
}
