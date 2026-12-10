export const meta = {
  id: 'boss-aranha-ds',
  name: 'Aranha Ancestral Corrompida',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'boss', 'spider', 'dont-starve', 'rigged', 'cel-shaded'],
  description: 'Boss Aranha Ancestral Corrompida em estilo Don\'t Starve ink cel-shading com rigging 2D.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breathe = Math.sin(a);
  const breathe2 = Math.cos(a);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  // Paleta Don't Starve + Corrupção fúngica
  const ink = '#141118';
  const bodyMid = '#3d1e3f';
  const abdomenMid = '#351738';
  const legDark = '#1c0f1e';
  const legMid = '#301a33';
  const sporeGlow = '#b54cff';
  const sporeCore = '#e5a8ff';
  const eyeWhite = '#f5ecd7';
  const eyeAmber = '#ffb84d';
  const fangColor = '#dfd2bc';
  const fangTip = '#9b3556';

  // Sombra orgânica no chão
  helpers.drawSoftShadow(128, 218, 72 + breathe * 4, 18 + breathe * 1.5, 0.36);

  const rig = helpers.createRig2D({ x: 128, y: 152 });

  // Helper para desenhar uma pata articulada (fêmur + tíbia)
  const addLeg = (id, parentId, x, y, zIndex, side, spreadAngle, bendDir) => {
    rig.addBone(parentId, {
      id,
      x,
      y,
      zIndex,
      draw: (c, h) => {
        const s = side; // -1 esquerda, +1 direita
        // Fêmur
        h.drawInkShape((p) => {
          p.moveTo(0, -4);
          p.quadraticCurveTo(s * 26, -24 * bendDir, s * 46, -12 * bendDir);
          p.lineTo(s * 42, -2 * bendDir);
          p.quadraticCurveTo(s * 22, -12 * bendDir, 0, 5);
          p.closePath();
        }, { fill: legMid, stroke: ink, lineWidth: 4.5 });

        // Tíbia / Garra
        h.drawInkShape((p) => {
          p.moveTo(s * 42, -10 * bendDir);
          p.quadraticCurveTo(s * 62, 10, s * 56, 46);
          p.lineTo(s * 49, 46);
          p.quadraticCurveTo(s * 50, 14, s * 38, -2 * bendDir);
          p.closePath();
        }, { fill: legDark, stroke: ink, lineWidth: 4 });

        // Junta fúngica brilhante
        c.save();
        c.fillStyle = sporeGlow;
        c.beginPath();
        c.arc(s * 43, -6 * bendDir, 3.5 + pulse * 1.2, 0, Math.PI * 2);
        c.fill();
        c.restore();
      },
    });
  };

  rig
    .addBone('root', { id: 'thorax', x: 0, y: 0, zIndex: 2 })
    // Abdômen traseiro grande
    .addBone('thorax', {
      id: 'abdomen',
      x: 0,
      y: -28,
      zIndex: 0,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-42, 12);
          p.quadraticCurveTo(-54, -18, -34, -48);
          p.quadraticCurveTo(0, -68, 34, -48);
          p.quadraticCurveTo(54, -18, 42, 12);
          p.quadraticCurveTo(0, 28, -42, 12);
          p.closePath();
        }, { fill: abdomenMid, stroke: ink, lineWidth: 5 });

        // Listras/rachaduras de corrupção no abdômen
        c.save();
        c.strokeStyle = ink;
        c.lineWidth = 2.8;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-26, -34);
        c.quadraticCurveTo(-12, -20, -20, -4);
        c.moveTo(26, -34);
        c.quadraticCurveTo(12, -20, 20, -4);
        c.moveTo(0, -56);
        c.lineTo(0, -26);
        c.stroke();

        // Esporos corrompidos brilhantes
        const spots = [
          { x: -18, y: -32, r: 6 },
          { x: 20, y: -28, r: 5 },
          { x: 0, y: -44, r: 7 },
          { x: -10, y: -12, r: 4 },
          { x: 14, y: -10, r: 4.5 },
        ];
        for (const sp of spots) {
          c.fillStyle = sporeGlow;
          c.beginPath();
          c.arc(sp.x, sp.y, sp.r + pulse * 1.4, 0, Math.PI * 2);
          c.fill();

          c.fillStyle = sporeCore;
          c.beginPath();
          c.arc(sp.x - 1, sp.y - 1, (sp.r + pulse) * 0.48, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      },
    })
    // Cefalotórax (cabeça/tronco frontal)
    .addBone('thorax', {
      id: 'head',
      x: 0,
      y: 12,
      zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-28, -10);
          p.quadraticCurveTo(-34, 14, -18, 26);
          p.quadraticCurveTo(0, 32, 18, 26);
          p.quadraticCurveTo(34, 14, 28, -10);
          p.quadraticCurveTo(0, -22, -28, -10);
          p.closePath();
        }, { fill: bodyMid, stroke: ink, lineWidth: 5 });

        // Olhos múltiplos estilo aranha
        const eyes = [
          { x: -10, y: 8, r: 5.5, color: eyeAmber },
          { x: 10, y: 8, r: 5.5, color: eyeAmber },
          { x: -19, y: 2, r: 3.5, color: eyeWhite },
          { x: 19, y: 2, r: 3.5, color: eyeWhite },
          { x: -6, y: -2, r: 2.8, color: eyeWhite },
          { x: 6, y: -2, r: 2.8, color: eyeWhite },
        ];
        c.save();
        for (const eye of eyes) {
          c.fillStyle = ink;
          c.beginPath();
          c.arc(eye.x, eye.y, eye.r + 1.8, 0, Math.PI * 2);
          c.fill();

          c.fillStyle = eye.color;
          c.beginPath();
          c.arc(eye.x, eye.y, eye.r, 0, Math.PI * 2);
          c.fill();

          c.fillStyle = '#ffffff';
          c.beginPath();
          c.arc(eye.x - eye.r * 0.3, eye.y - eye.r * 0.3, eye.r * 0.32, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      },
    })
    // Quelícera esquerda
    .addBone('head', {
      id: 'fangLeft',
      x: -12,
      y: 22,
      zIndex: 4,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-5, -2);
          p.quadraticCurveTo(-12, 14, -2, 24);
          p.quadraticCurveTo(3, 14, 4, -2);
          p.closePath();
        }, { fill: fangColor, stroke: ink, lineWidth: 3.5 });
        c.save();
        c.fillStyle = fangTip;
        c.beginPath();
        c.arc(-2, 20, 2.5, 0, Math.PI * 2);
        c.fill();
        c.restore();
      },
    })
    // Quelícera direita
    .addBone('head', {
      id: 'fangRight',
      x: 12,
      y: 22,
      zIndex: 4,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-4, -2);
          p.quadraticCurveTo(-3, 14, 2, 24);
          p.quadraticCurveTo(12, 14, 5, -2);
          p.closePath();
        }, { fill: fangColor, stroke: ink, lineWidth: 3.5 });
        c.save();
        c.fillStyle = fangTip;
        c.beginPath();
        c.arc(2, 20, 2.5, 0, Math.PI * 2);
        c.fill();
        c.restore();
      },
    });

  // 8 Patas articuladas (4 de cada lado)
  addLeg('legL1', 'thorax', -24, 6, 1, -1, 0, 1.1);
  addLeg('legL2', 'thorax', -26, -2, 0, -1, 0, 1.3);
  addLeg('legL3', 'thorax', -24, -10, -1, -1, 0, 1.45);
  addLeg('legL4', 'thorax', -20, -18, -2, -1, 0, 1.55);

  addLeg('legR1', 'thorax', 24, 6, 1, 1, 0, 1.1);
  addLeg('legR2', 'thorax', 26, -2, 0, 1, 0, 1.3);
  addLeg('legR3', 'thorax', 24, -10, -1, 1, 0, 1.45);
  addLeg('legR4', 'thorax', 20, -18, -2, 1, 0, 1.55);

  rig.setPose({
    thorax: {
      y: breathe * 3.5,
      rotation: breathe * 0.025,
      scaleX: 1 + breathe * 0.025,
      scaleY: 1 - breathe * 0.03,
    },
    abdomen: {
      y: breathe2 * 2.5,
      rotation: Math.sin(a - 0.5) * 0.05,
      scaleX: 1 + breathe2 * 0.04,
      scaleY: 1 - breathe2 * 0.035,
    },
    head: {
      y: breathe * 1.5,
      rotation: -breathe * 0.03,
    },
    fangLeft: { rotation: 0.08 + Math.sin(a * 2) * 0.08 },
    fangRight: { rotation: -0.08 - Math.sin(a * 2) * 0.08 },
    legL1: { rotation: -0.15 + Math.sin(a) * 0.08 },
    legL2: { rotation: 0.02 + Math.sin(a + 1.0) * 0.07 },
    legL3: { rotation: 0.18 + Math.sin(a + 2.0) * 0.07 },
    legL4: { rotation: 0.34 + Math.sin(a + 3.0) * 0.06 },
    legR1: { rotation: 0.15 - Math.sin(a + 0.5) * 0.08 },
    legR2: { rotation: -0.02 - Math.sin(a + 1.5) * 0.07 },
    legR3: { rotation: -0.18 - Math.sin(a + 2.5) * 0.07 },
    legR4: { rotation: -0.34 - Math.sin(a + 3.5) * 0.06 },
  });

  rig.render(ctx, helpers, state);
}
