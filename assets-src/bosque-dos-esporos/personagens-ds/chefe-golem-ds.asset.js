export const meta = {
  id: 'chefe-golem-ds',
  name: 'Golem de Pedra e Musgo (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['dont-starve', 'ink-cel', 'spine2d', 'boss', 'golem', 'bosque-dos-esporos'],
  description: 'Chefe massivo com braços pesados de pedra articulados, placas de musgo e olhos âmbar brilhantes.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const t = state.t * Math.PI * 2;
  const stomp = Math.sin(t);
  const sway = Math.cos(t);

  // Sombra pesada no chão
  ctx.save();
  ctx.fillStyle = 'rgba(18, 16, 14, 0.45)';
  ctx.beginPath();
  ctx.ellipse(128, 226, 74 + stomp * 2, 16, 0, 0, Math.PI * 2);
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
        // Tronco massivo de pedra
        h.drawInkShape((p) => {
          p.moveTo(-44, -42);
          p.lineTo(44, -42);
          p.lineTo(36, 32);
          p.lineTo(0, 42);
          p.lineTo(-36, 32);
          p.closePath();
        }, { fill: '#6c7075', stroke: '#171514', lineWidth: 4.5 });

        // Musgo espesso no topo do tronco
        h.drawInkShape((p) => {
          p.moveTo(-42, -40);
          p.quadraticCurveTo(0, -52, 42, -40);
          p.quadraticCurveTo(26, -24, 0, -28);
          p.quadraticCurveTo(-26, -24, -42, -40);
          p.closePath();
        }, { fill: '#4f7a3f', stroke: '#171514', lineWidth: 3 });
      }
    })
    .addBone('torso', {
      id: 'legL',
      x: -22,
      y: 34,
      zIndex: 5,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.rect(-14, 0, 28, 38);
        }, { fill: '#575b61', stroke: '#171514', lineWidth: 4 });
      }
    })
    .addBone('torso', {
      id: 'legR',
      x: 22,
      y: 34,
      zIndex: 5,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.rect(-14, 0, 28, 38);
        }, { fill: '#575b61', stroke: '#171514', lineWidth: 4 });
      }
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -38,
      zIndex: 20,
      draw: (c, h) => {
        // Cabeça de rocha encaixada
        h.drawInkShape((p) => {
          p.moveTo(-22, -22);
          p.lineTo(22, -22);
          p.lineTo(26, 12);
          p.lineTo(-26, 12);
          p.closePath();
        }, { fill: '#7e838a', stroke: '#171514', lineWidth: 4 });

        // Olhos âmbar brilhantes
        h.drawInkShape((p) => {
          p.ellipse(-9, -4, 4.5, 3, 0, 0, Math.PI * 2);
        }, { fill: '#ffae33', stroke: '#171514', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.ellipse(9, -4, 4.5, 3, 0, 0, Math.PI * 2);
        }, { fill: '#ffae33', stroke: '#171514', lineWidth: 2 });
      }
    })
    .addBone('torso', {
      id: 'armL',
      x: -46,
      y: -24,
      zIndex: 18,
      draw: (c, h) => {
        // Braço pesado de pedra
        h.drawInkShape((p) => {
          p.moveTo(-14, -10);
          p.lineTo(10, -10);
          p.lineTo(14, 58);
          p.lineTo(-18, 58);
          p.closePath();
        }, { fill: '#61666b', stroke: '#171514', lineWidth: 4.5 });
      }
    })
    .addBone('torso', {
      id: 'armR',
      x: 46,
      y: -24,
      zIndex: 18,
      draw: (c, h) => {
        // Braço pesado de pedra
        h.drawInkShape((p) => {
          p.moveTo(-10, -10);
          p.lineTo(14, -10);
          p.lineTo(18, 58);
          p.lineTo(-14, 58);
          p.closePath();
        }, { fill: '#61666b', stroke: '#171514', lineWidth: 4.5 });
      }
    });

  rig.setPose({
    torso: { y: stomp * 3.5, rot: sway * 0.025 },
    head: { y: stomp * 1.5, rot: -sway * 0.03 },
    armL: { rot: 0.06 + sway * 0.08 },
    armR: { rot: -0.06 - sway * 0.08 },
    legL: { y: -stomp * 1.5 },
    legR: { y: stomp * 1.5 }
  });

  rig.render(ctx, helpers, state);
}
