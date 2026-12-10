export const meta = {
  id: 'chefe-espectro-ds',
  name: 'Espectro das Raízes Profundas (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['dont-starve', 'ink-cel', 'spine2d', 'boss', 'specter', 'bosque-dos-esporos'],
  description: 'Chefe espectral com galhada de raízes retorcidas, manto rasgado flutuante e núcleo brilhante.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const t = state.t * Math.PI * 2;
  const floatY = Math.sin(t);
  const sway = Math.cos(t);

  // Sombra etérea no chão
  ctx.save();
  ctx.fillStyle = 'rgba(12, 24, 22, 0.32)';
  ctx.beginPath();
  ctx.ellipse(128, 226, 46 - floatY * 4, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 150 });

  rig
    .addBone('root', {
      id: 'torso',
      x: 0,
      y: -6,
      zIndex: 10,
      draw: (c, h) => {
        // Manto rasgado flutuante
        h.drawInkShape((p) => {
          p.moveTo(-28, -32);
          p.quadraticCurveTo(-40, 12, -32, 56);
          p.lineTo(-14, 42);
          p.lineTo(0, 62);
          p.lineTo(14, 42);
          p.lineTo(32, 56);
          p.quadraticCurveTo(40, 12, 28, -32);
          p.closePath();
        }, { fill: '#223b38', stroke: '#101a19', lineWidth: 4 });

        // Núcleo brilhante no peito
        h.drawInkShape((p) => {
          p.ellipse(0, -4, 11, 15, 0, 0, Math.PI * 2);
        }, { fill: '#5ef2d6', stroke: '#101a19', lineWidth: 2.5 });
      }
    })
    .addBone('torso', {
      id: 'head',
      x: 0,
      y: -44,
      zIndex: 20,
      draw: (c, h) => {
        // Crânio/máscara espectral
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 18, 22, 0, 0, Math.PI * 2);
        }, { fill: '#c8d6d2', stroke: '#101a19', lineWidth: 4 });

        // Olhos vazios com brilho ciano
        h.drawInkShape((p) => {
          p.ellipse(-6, -2, 4, 5, 0, 0, Math.PI * 2);
        }, { fill: '#47f0d2', stroke: '#101a19', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.ellipse(6, -2, 4, 5, 0, 0, Math.PI * 2);
        }, { fill: '#47f0d2', stroke: '#101a19', lineWidth: 2 });

        // Galhada de raízes esquerda e direita
        h.drawInkShape((p) => {
          p.moveTo(-12, -16);
          p.quadraticCurveTo(-36, -34, -46, -58);
          p.lineTo(-36, -56);
          p.quadraticCurveTo(-24, -36, -6, -18);
          p.closePath();
        }, { fill: '#4f3829', stroke: '#101a19', lineWidth: 3.5 });

        h.drawInkShape((p) => {
          p.moveTo(12, -16);
          p.quadraticCurveTo(36, -34, 46, -58);
          p.lineTo(36, -56);
          p.quadraticCurveTo(24, -36, 6, -18);
          p.closePath();
        }, { fill: '#4f3829', stroke: '#101a19', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'armL',
      x: -28,
      y: -22,
      zIndex: 15,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(-24, 16, -22, 44);
          p.lineTo(-10, 38);
          p.quadraticCurveTo(-12, 16, 4, 6);
          p.closePath();
        }, { fill: '#2c4d49', stroke: '#101a19', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'armR',
      x: 28,
      y: -22,
      zIndex: 15,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, 0);
          p.quadraticCurveTo(24, 16, 22, 44);
          p.lineTo(10, 38);
          p.quadraticCurveTo(12, 16, -4, 6);
          p.closePath();
        }, { fill: '#2c4d49', stroke: '#101a19', lineWidth: 3.5 });
      }
    });

  rig.setPose({
    torso: { y: floatY * 7, rot: sway * 0.04 },
    head: { y: floatY * 2, rot: -sway * 0.05 },
    armL: { rot: 0.1 + sway * 0.12 },
    armR: { rot: -0.1 - sway * 0.12 }
  });

  rig.render(ctx, helpers, state);
}
