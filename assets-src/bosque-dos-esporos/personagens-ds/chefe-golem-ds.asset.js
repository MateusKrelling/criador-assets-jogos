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
  description: 'Golem de Pedra e Musgo: colosso de rocha rachada com musgo, braços enormes articulados e runas/olhos âmbar intimidadores.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const stomp = Math.sin(a);
  const sway = Math.cos(a);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.18)';
  const STONE_DARK = '#3d3c3a';
  const STONE_MID = '#5c5a55';
  const STONE_LIGHT = '#7a776f';
  const MOSS_DARK = '#344729';
  const MOSS_MID = '#4d693b';
  const AMBER = '#ff9d2e';
  const AMBER_CORE = '#ffe699';

  const drawInk = (pathFn, opts) => helpers.drawInkShape(pathFn, {
    stroke: INK,
    lineWidth: 3.4,
    hatchColor: HATCH,
    hatchStep: 7,
    ...opts,
  });

  // Sombra pesada no chão
  ctx.save();
  ctx.translate(128, 224);
  ctx.scale(1 + stomp * 0.04, 1);
  drawInk((p) => {
    p.ellipse(0, 0, 86, 18, 0, 0, Math.PI * 2);
  }, { fill: 'rgba(18, 16, 14, 0.48)', stroke: null, lineWidth: 0, hatch: true });
  ctx.restore();

  const rig = helpers.createRig2D({
    id: 'chefe-golem-rig',
    x: 128,
    y: 132 + stomp * 4,
    bones: [
      // Pernas maciças de pedra
      ...[-1, 1].map((side) => ({
        id: `leg-${side}`,
        x: side * 30,
        y: 52,
        rot: side * 0.04,
        z: 1,
        draw: () => {
          drawInk((p) => {
            p.moveTo(-18, -10);
            p.lineTo(18, -10);
            p.lineTo(22, 38);
            p.lineTo(-22, 38);
            p.closePath();
          }, { fill: STONE_DARK, lineWidth: 3.4, hatch: true });
        },
      })),

      // Torso colossal de rocha rachada + musgo + runas âmbar
      {
        id: 'torso',
        x: 0,
        y: 0,
        rot: sway * 0.025,
        z: 2,
        draw: () => {
          drawInk((p) => {
            p.moveTo(-58, -48);
            p.lineTo(0, -58);
            p.lineTo(58, -48);
            p.lineTo(48, 26);
            p.lineTo(26, 56);
            p.lineTo(-26, 56);
            p.lineTo(-48, 26);
            p.closePath();
          }, { fill: STONE_MID, lineWidth: 3.8, hatch: true });

          // Placas de musgo nos ombros
          [-1, 1].forEach((side) => {
            drawInk((p) => {
              p.moveTo(side * 16, -54);
              p.bezierCurveTo(side * 42, -56, side * 60, -40, side * 56, -18);
              p.lineTo(side * 34, -22);
              p.lineTo(side * 22, -38);
              p.closePath();
            }, { fill: MOSS_MID, lineWidth: 2.8, hatch: true });
          });

          // Runa âmbar intimidadora no peito
          drawInk((p) => {
            p.moveTo(0, -16);
            p.lineTo(14, 4);
            p.lineTo(0, 26);
            p.lineTo(-14, 4);
            p.closePath();
          }, { fill: AMBER, lineWidth: 2.6, hatch: false });
          ctx.save();
          ctx.fillStyle = AMBER_CORE;
          ctx.beginPath();
          ctx.arc(0, 4, 4.5 + pulse * 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        },
      },

      // Cabeça afundada entre os ombros com olhos âmbar
      {
        id: 'head',
        x: 0,
        y: -46,
        rot: sway * 0.03,
        z: 3,
        draw: () => {
          drawInk((p) => {
            p.moveTo(-24, -22);
            p.lineTo(24, -22);
            p.lineTo(28, 12);
            p.lineTo(-28, 12);
            p.closePath();
          }, { fill: STONE_LIGHT, lineWidth: 3.4, hatch: true });

          // Visor sombrio e olhos âmbar
          drawInk((p) => {
            p.rect(-18, -8, 36, 10);
          }, { fill: INK, lineWidth: 2, hatch: false });

          [-9, 9].forEach((ex) => {
            ctx.save();
            ctx.fillStyle = AMBER;
            ctx.beginPath();
            ctx.arc(ex, -3, 3.6 + pulse * 0.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        },
      },

      // Braços enormes pesados articulados
      ...[-1, 1].map((side) => ({
        id: `arm-${side}`,
        x: side * 56,
        y: -28,
        rot: side * (0.12 + stomp * 0.1),
        z: 4,
        draw: () => {
          // Braço superior
          drawInk((p) => {
            p.moveTo(-14, -14);
            p.lineTo(14, -14);
            p.lineTo(side * 22, 34);
            p.lineTo(-side * 12, 34);
            p.closePath();
          }, { fill: STONE_MID, lineWidth: 3.4, hatch: true });

          // Punho colossal
          drawInk((p) => {
            p.moveTo(-22, 30);
            p.lineTo(22, 30);
            p.lineTo(26, 78);
            p.lineTo(-26, 78);
            p.closePath();
          }, { fill: STONE_DARK, lineWidth: 3.6, hatch: true });

          // Musgo no punho
          drawInk((p) => {
            p.moveTo(-18, 30);
            p.lineTo(12, 30);
            p.lineTo(6, 44);
            p.lineTo(-14, 42);
            p.closePath();
          }, { fill: MOSS_DARK, lineWidth: 2.2, hatch: false });
        },
      })),
    ],
  });

  rig.render(ctx, helpers, state);
}
