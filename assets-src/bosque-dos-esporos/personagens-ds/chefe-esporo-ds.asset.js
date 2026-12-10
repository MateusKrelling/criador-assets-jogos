export const meta = {
  id: 'chefe-esporo-ds',
  name: 'Senhor dos Esporos Sombrios (Don\'t Starve)',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['dont-starve', 'ink-cel', 'spine2d', 'boss', 'mushroom', 'bosque-dos-esporos'],
  description: 'Chefe imponente com chapéu gigante de cogumelo roxo sombrio, tentáculos de raízes e aura de esporos.'
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const t = state.t * Math.PI * 2;
  const breath = Math.sin(t);
  const sway = Math.cos(t);

  // Sombra no chão
  ctx.save();
  ctx.fillStyle = 'rgba(20, 10, 28, 0.42)';
  ctx.beginPath();
  ctx.ellipse(128, 226, 68 + breath * 3, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 150 });

  rig
    .addBone('root', {
      id: 'torso',
      x: 0,
      y: 6,
      zIndex: 10,
      draw: (c, h) => {
        // Caule musculoso e fibroso
        h.drawInkShape((p) => {
          p.moveTo(-26, -34);
          p.quadraticCurveTo(-34, 10, -28, 46);
          p.quadraticCurveTo(0, 54, 28, 46);
          p.quadraticCurveTo(34, 10, 26, -34);
          p.closePath();
        }, { fill: '#b9a8c4', stroke: '#16101c', lineWidth: 4.5 });

        // Olhos brilhantes no tronco
        h.drawInkShape((p) => {
          p.ellipse(-10, -10, 5, 3.5, -0.2, 0, Math.PI * 2);
        }, { fill: '#d67bff', stroke: '#16101c', lineWidth: 2 });
        h.drawInkShape((p) => {
          p.ellipse(10, -10, 5, 3.5, 0.2, 0, Math.PI * 2);
        }, { fill: '#d67bff', stroke: '#16101c', lineWidth: 2 });
      }
    })
    .addBone('torso', {
      id: 'tentacleL',
      x: -24,
      y: 34,
      zIndex: 6,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, -6);
          p.quadraticCurveTo(-34, 4, -44, 34);
          p.quadraticCurveTo(-24, 38, -4, 14);
          p.closePath();
        }, { fill: '#4e3561', stroke: '#16101c', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'tentacleR',
      x: 24,
      y: 34,
      zIndex: 6,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(0, -6);
          p.quadraticCurveTo(34, 4, 44, 34);
          p.quadraticCurveTo(24, 38, 4, 14);
          p.closePath();
        }, { fill: '#4e3561', stroke: '#16101c', lineWidth: 3.5 });
      }
    })
    .addBone('torso', {
      id: 'cap',
      x: 0,
      y: -36,
      zIndex: 25,
      draw: (c, h) => {
        // Chapéu gigante de cogumelo roxo sombrio
        h.drawInkShape((p) => {
          p.moveTo(-78, 10);
          p.quadraticCurveTo(-72, -58, 0, -66);
          p.quadraticCurveTo(72, -58, 78, 10);
          p.quadraticCurveTo(0, 26, -78, 10);
          p.closePath();
        }, { fill: '#572b73', stroke: '#16101c', lineWidth: 4.5 });

        // Manchas bioluminescentes no chapéu
        h.drawInkShape((p) => {
          p.ellipse(-34, -24, 12, 8, -0.3, 0, Math.PI * 2);
        }, { fill: '#b86bff', stroke: '#16101c', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.ellipse(28, -28, 14, 9, 0.25, 0, Math.PI * 2);
        }, { fill: '#b86bff', stroke: '#16101c', lineWidth: 2.5 });
        h.drawInkShape((p) => {
          p.ellipse(0, -44, 9, 6, 0, 0, Math.PI * 2);
        }, { fill: '#d699ff', stroke: '#16101c', lineWidth: 2 });
      }
    });

  rig.setPose({
    torso: { y: breath * 4, rot: sway * 0.03 },
    cap: { y: breath * 2, rot: -sway * 0.04, scaleY: 1 + breath * 0.03 },
    tentacleL: { rot: sway * 0.14 },
    tentacleR: { rot: -sway * 0.14 }
  });

  rig.render(ctx, helpers, state);

  // Aura de esporos flutuantes
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const angle = t + (i * Math.PI) / 3;
    const px = 128 + Math.cos(angle) * 68;
    const py = 120 + Math.sin(angle * 2) * 28;
    ctx.fillStyle = 'rgba(208, 128, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(px, py, 3.5 + (i % 2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
