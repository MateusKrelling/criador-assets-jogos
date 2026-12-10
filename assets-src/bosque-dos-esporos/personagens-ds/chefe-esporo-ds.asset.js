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
  description: 'Senhor dos Esporos Sombrios: entidade alta e sinistra com chapéu fúngico enorme e rasgado, tentáculos retorcidos e aura de esporos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breath = Math.sin(a);
  const sway = Math.cos(a);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.18)';
  const CAP_DARK = '#3a1d47';
  const CAP_MID = '#5b2d6e';
  const CAP_GILL = '#24122e';
  const STEM_DARK = '#3b333d';
  const STEM_LIGHT = '#594e5c';
  const SPORE_GLOW = '#c4ff4d';
  const EYE_GLOW = '#ff3870';

  const drawInk = (pathFn, opts) => helpers.drawInkShape(pathFn, {
    stroke: INK,
    lineWidth: 3.2,
    hatchColor: HATCH,
    hatchStep: 7,
    ...opts,
  });

  // Sombra no chão
  ctx.save();
  ctx.translate(128, 224);
  ctx.scale(1 + breath * 0.05, 1);
  drawInk((p) => {
    p.ellipse(0, 0, 74, 16, 0, 0, Math.PI * 2);
  }, { fill: 'rgba(16, 10, 24, 0.45)', stroke: null, lineWidth: 0, hatch: true });
  ctx.restore();

  const rig = helpers.createRig2D({
    id: 'chefe-esporo-rig',
    x: 128,
    y: 136 + breath * 4,
    bones: [
      // Tentáculos / raízes retorcidas inferiores
      ...[-1, 1].flatMap((side) => [0, 1].map((idx) => {
        const rot = side * (0.28 + idx * 0.25) + Math.sin(a + idx * 1.4 + side) * 0.12;
        return {
          id: `tentacle-${side}-${idx}`,
          x: side * (16 + idx * 10),
          y: 44,
          rot,
          z: idx === 0 ? 1 : 3,
          draw: () => {
            drawInk((p) => {
              p.moveTo(0, -6);
              p.bezierCurveTo(side * 24, 12, side * 12, 34, side * 38, 48);
              p.bezierCurveTo(side * 20, 44, side * 6, 24, -side * 6, 8);
              p.closePath();
            }, { fill: STEM_DARK, lineWidth: 3, hatch: true });
          },
        };
      })),

      // Tronco alto e esquelético de micélio
      {
        id: 'torso',
        x: 0,
        y: 18,
        rot: sway * 0.03,
        z: 2,
        draw: () => {
          drawInk((p) => {
            p.moveTo(-22, -48);
            p.bezierCurveTo(-28, -10, -34, 30, -24, 62);
            p.lineTo(24, 62);
            p.bezierCurveTo(34, 30, 28, -10, 22, -48);
            p.closePath();
          }, { fill: STEM_LIGHT, lineWidth: 3.4, hatch: true });

          // Costelas/fendas sombrias no tronco
          drawInk((p) => {
            p.moveTo(-12, -10); p.quadraticCurveTo(0, -2, 12, -10);
            p.moveTo(-16, 8); p.quadraticCurveTo(0, 16, 16, 8);
            p.moveTo(-14, 26); p.quadraticCurveTo(0, 34, 14, 26);
          }, { fill: null, lineWidth: 2.6, hatch: false });

          // Olhos vazios brilhantes e boca dentada
          [-10, 10].forEach((ex) => {
            drawInk((p) => {
              p.moveTo(ex - 6, -24);
              p.lineTo(ex + 6, -20);
              p.lineTo(ex + 2, -12);
              p.closePath();
            }, { fill: EYE_GLOW, lineWidth: 2.2, hatch: false });
          });

          drawInk((p) => {
            p.moveTo(-12, -6);
            p.lineTo(-6, -2);
            p.lineTo(0, -7);
            p.lineTo(6, -2);
            p.lineTo(12, -6);
            p.lineTo(8, 2);
            p.lineTo(-8, 2);
            p.closePath();
          }, { fill: INK, lineWidth: 2, hatch: false });
        },
      },

      // Chapéu fúngico enorme e rasgado
      {
        id: 'cap',
        x: 0,
        y: -46 + breath * 3,
        rot: sway * 0.05,
        z: 4,
        draw: () => {
          // Lamelas escuras inferiores
          drawInk((p) => {
            p.ellipse(0, 14, 86, 22, 0, 0, Math.PI * 2);
          }, { fill: CAP_GILL, lineWidth: 3.2, hatch: true });

          // Cúpula rasgada e assimétrica do chapéu
          drawInk((p) => {
            p.moveTo(-92, 14);
            p.bezierCurveTo(-96, -34, -46, -68, 0, -72);
            p.bezierCurveTo(52, -74, 96, -30, 92, 14);
            p.lineTo(74, 22);
            p.lineTo(58, 10);
            p.lineTo(36, 24);
            p.lineTo(12, 12);
            p.lineTo(-14, 24);
            p.lineTo(-38, 10);
            p.lineTo(-64, 22);
            p.closePath();
          }, { fill: CAP_MID, lineWidth: 3.6, hatch: true });

          // Manchas tóxicas e esporos incrustados
          const spots = [
            { x: -44, y: -22, r: 10 + pulse * 1.5 },
            { x: 38, y: -28, r: 12 + pulse * 1.4 },
            { x: 0, y: -44, r: 9 + pulse * 1.3 },
            { x: -18, y: -12, r: 7 + pulse },
            { x: 22, y: -6, r: 8 + pulse },
          ];
          for (const s of spots) {
            drawInk((p) => {
              p.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            }, { fill: SPORE_GLOW, lineWidth: 2.2, hatch: false });
          }
        },
      },
    ],
  });

  rig.render(ctx, helpers, state);

  // Aura de esporos flutuantes
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const ang = a + i * 0.78;
    const sx = 128 + Math.cos(ang) * (76 + (i % 3) * 14);
    const sy = 118 + Math.sin(ang * 1.3) * 62 - ((state.t * 24 + i * 11) % 24);
    ctx.fillStyle = SPORE_GLOW;
    ctx.beginPath();
    ctx.arc(sx, sy, 2.4 + (i % 2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
