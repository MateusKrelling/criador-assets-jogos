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
  tags: ['bosque-dos-esporos', 'boss', 'spider', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Aranha Ancestral Corrompida: silhueta gigante, 8 pernas pontiagudas, quelíceras venenosas, 8 olhos brilhantes e abdômen com esporos.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breathe = Math.sin(a);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.18)';
  const BODY_DARK = '#251d29';
  const BODY_MID = '#3a2d40';
  const BODY_LIGHT = '#524059';
  const LEG_DARK = '#1c1620';
  const LEG_MID = '#2e2433';
  const SPORE_GLOW = '#b8ff4f';
  const SPORE_CORE = '#e6ff99';
  const EYE_GLOW = '#ff2e55';
  const EYE_CORE = '#ffd1dc';
  const VENOM = '#92e639';

  const drawInk = (pathFn, opts) => helpers.drawInkShape(pathFn, {
    stroke: INK,
    lineWidth: 3.2,
    hatchColor: HATCH,
    hatchStep: 7,
    ...opts,
  });

  // Sombra massiva no chão
  ctx.save();
  ctx.translate(128, 218);
  ctx.scale(1 + breathe * 0.04, 1);
  drawInk((p) => {
    p.ellipse(0, 0, 96, 20, 0, 0, Math.PI * 2);
  }, { fill: 'rgba(16, 12, 20, 0.42)', stroke: null, lineWidth: 0, hatch: true });
  ctx.restore();

  const rig = helpers.createRig2D({
    id: 'boss-aranha-rig',
    x: 128,
    y: 138 + breathe * 5,
    bones: [
      // Abdômen traseiro colossal
      {
        id: 'abdomen',
        x: 0,
        y: -26 + breathe * 3,
        rot: Math.sin(a - 0.5) * 0.05,
        z: 1,
        draw: () => {
          // Forma principal do abdômen
          drawInk((p) => {
            p.moveTo(0, -68);
            p.bezierCurveTo(58, -72, 74, -18, 52, 22);
            p.bezierCurveTo(32, 46, -32, 46, -52, 22);
            p.bezierCurveTo(-74, -18, -58, -72, 0, -68);
            p.closePath();
          }, { fill: BODY_MID, lineWidth: 3.6, hatch: true });

          // Placa quitinosa dorsal
          drawInk((p) => {
            p.moveTo(0, -60);
            p.bezierCurveTo(28, -56, 36, -24, 18, 4);
            p.bezierCurveTo(6, 16, -6, 16, -18, 4);
            p.bezierCurveTo(-36, -24, -28, -56, 0, -60);
            p.closePath();
          }, { fill: BODY_DARK, lineWidth: 2.4, hatch: true });

          // Pústulas de esporos bioluminescentes
          const spots = [
            { x: -34, y: -28, r: 10 + pulse * 1.8 },
            { x: 32, y: -22, r: 11 + pulse * 1.5 },
            { x: -20, y: 10, r: 8 + pulse * 1.4 },
            { x: 24, y: 14, r: 9 + pulse * 1.6 },
            { x: 0, y: -42, r: 7 + pulse * 1.2 },
          ];
          for (const s of spots) {
            drawInk((p) => {
              p.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            }, { fill: SPORE_GLOW, lineWidth: 2.4, hatch: false });
            ctx.save();
            ctx.fillStyle = SPORE_CORE;
            ctx.beginPath();
            ctx.arc(s.x - s.r * 0.25, s.y - s.r * 0.25, s.r * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Espinhos dorsais
          drawInk((p) => {
            p.moveTo(-18, -58); p.lineTo(-28, -76); p.lineTo(-8, -62);
            p.moveTo(18, -58); p.lineTo(28, -76); p.lineTo(8, -62);
          }, { fill: LEG_DARK, lineWidth: 2.6, hatch: false });
        },
      },

      // 4 Pernas Esquerdas + 4 Pernas Direitas (longas, articuladas e pontiagudas)
      ...[0, 1, 2, 3].flatMap((idx) => {
        const sideConfigs = [-1, 1];
        return sideConfigs.map((side) => {
          const phase = a + idx * 1.1 + (side > 0 ? Math.PI * 0.5 : 0);
          const lift = Math.sin(phase) * 0.14;
          const baseAngles = [-0.65, -0.22, 0.22, 0.62];
          const yOffsets = [-12, -2, 8, 18];
          const xOffsets = [22, 26, 24, 18];
          const len1 = [54, 62, 60, 52][idx];
          const len2 = [68, 76, 72, 64][idx];

          return {
            id: `leg-${side > 0 ? 'r' : 'l'}-${idx}`,
            x: side * xOffsets[idx],
            y: yOffsets[idx],
            rot: side * baseAngles[idx] + lift * side,
            z: idx < 2 ? 0 : 2,
            draw: () => {
              // Fêmur
              drawInk((p) => {
                p.moveTo(0, -6);
                p.lineTo(side * len1, -26);
                p.lineTo(side * (len1 + 4), -16);
                p.lineTo(0, 6);
                p.closePath();
              }, { fill: LEG_MID, lineWidth: 3, hatch: true });

              // Joelho espinhoso
              drawInk((p) => {
                p.moveTo(side * (len1 - 4), -22);
                p.lineTo(side * (len1 + 10), -36);
                p.lineTo(side * (len1 + 6), -18);
                p.closePath();
              }, { fill: LEG_DARK, lineWidth: 2.4, hatch: false });

              // Tíbia / tarso pontiagudo
              drawInk((p) => {
                p.moveTo(side * len1, -24);
                p.lineTo(side * (len1 + 26), len2 - 18);
                p.lineTo(side * (len1 + 14), len2 - 14);
                p.lineTo(side * (len1 - 4), -16);
                p.closePath();
              }, { fill: LEG_DARK, lineWidth: 3, hatch: true });
            },
          };
        });
      }),

      // Cefalotórax + Quelíceras + 8 Olhos
      {
        id: 'head',
        x: 0,
        y: 12 + breathe * 2,
        rot: Math.sin(a + 0.4) * 0.04,
        z: 3,
        draw: () => {
          // Carapaça frontal
          drawInk((p) => {
            p.moveTo(0, -24);
            p.bezierCurveTo(34, -22, 38, 12, 22, 26);
            p.lineTo(0, 32);
            p.lineTo(-22, 26);
            p.bezierCurveTo(-38, 12, -34, -22, 0, -24);
            p.closePath();
          }, { fill: BODY_LIGHT, lineWidth: 3.4, hatch: true });

          // Quelíceras / Presas gigantes
          const fangSpread = Math.sin(a * 2) * 3;
          [-1, 1].forEach((side) => {
            drawInk((p) => {
              p.moveTo(side * 10, 20);
              p.bezierCurveTo(side * (26 + fangSpread), 26, side * (24 + fangSpread), 50, side * (8 + fangSpread * 0.5), 58);
              p.bezierCurveTo(side * (14 + fangSpread * 0.5), 44, side * 12, 34, side * 4, 26);
              p.closePath();
            }, { fill: LEG_DARK, lineWidth: 3, hatch: false });

            // Gota de veneno na ponta da presa
            ctx.save();
            ctx.fillStyle = VENOM;
            ctx.beginPath();
            ctx.arc(side * (9 + fangSpread * 0.5), 59, 3.2 + pulse * 1.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // 8 Olhos sinistros brilhantes
          const eyes = [
            { x: -10, y: 8, r: 5.2 },
            { x: 10, y: 8, r: 5.2 },
            { x: -20, y: 2, r: 3.8 },
            { x: 20, y: 2, r: 3.8 },
            { x: -14, y: -4, r: 3.0 },
            { x: 14, y: -4, r: 3.0 },
            { x: -5, y: -2, r: 2.6 },
            { x: 5, y: -2, r: 2.6 },
          ];
          for (const e of eyes) {
            drawInk((p) => {
              p.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            }, { fill: EYE_GLOW, lineWidth: 2, hatch: false });
            ctx.save();
            ctx.fillStyle = EYE_CORE;
            ctx.beginPath();
            ctx.arc(e.x - e.r * 0.25, e.y - e.r * 0.25, e.r * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        },
      },
    ],
  });

  rig.render(ctx, helpers, state);
}
