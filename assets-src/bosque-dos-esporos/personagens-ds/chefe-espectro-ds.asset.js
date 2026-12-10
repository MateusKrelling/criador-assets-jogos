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
  description: 'Espectro das Raízes Profundas: aparição colossal com galhada de raízes afiadas, mandíbula brilhante e manto esfarrapado.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const floatY = Math.sin(a) * 6;
  const sway = Math.cos(a);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.18)';
  const CLOAK_DARK = '#1e2c2e';
  const CLOAK_MID = '#2f4547';
  const WOOD_DARK = '#3a2e28';
  const WOOD_LIGHT = '#59483e';
  const SPECTRAL = '#4dffdf';
  const SPECTRAL_CORE = '#d4fff7';

  const drawInk = (pathFn, opts) => helpers.drawInkShape(pathFn, {
    stroke: INK,
    lineWidth: 3.2,
    hatchColor: HATCH,
    hatchStep: 7,
    ...opts,
  });

  // Sombra etérea no chão
  ctx.save();
  ctx.translate(128, 224);
  ctx.scale(1 - floatY * 0.015, 1);
  drawInk((p) => {
    p.ellipse(0, 0, 68, 15, 0, 0, Math.PI * 2);
  }, { fill: 'rgba(12, 24, 22, 0.38)', stroke: null, lineWidth: 0, hatch: true });
  ctx.restore();

  const rig = helpers.createRig2D({
    id: 'chefe-espectro-rig',
    x: 128,
    y: 128 + floatY,
    bones: [
      // Manto esfarrapado flutuante
      {
        id: 'cloak',
        x: 0,
        y: 12,
        rot: sway * 0.04,
        z: 1,
        draw: () => {
          drawInk((p) => {
            p.moveTo(-26, -34);
            p.bezierCurveTo(-54, 10, -68, 54, -56, 86);
            p.lineTo(-34, 68);
            p.lineTo(-18, 92);
            p.lineTo(0, 72);
            p.lineTo(18, 92);
            p.lineTo(36, 68);
            p.lineTo(56, 86);
            p.bezierCurveTo(68, 54, 54, 10, 26, -34);
            p.closePath();
          }, { fill: CLOAK_MID, lineWidth: 3.4, hatch: true });

          // Núcleo espectral no peito
          drawInk((p) => {
            p.moveTo(0, -14);
            p.lineTo(14, 4);
            p.lineTo(0, 24);
            p.lineTo(-14, 4);
            p.closePath();
          }, { fill: SPECTRAL, lineWidth: 2.4, hatch: false });
          ctx.save();
          ctx.fillStyle = SPECTRAL_CORE;
          ctx.beginPath();
          ctx.arc(0, 4, 5 + pulse * 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        },
      },

      // Braços longos com garras de raiz afiadas
      ...[-1, 1].map((side) => ({
        id: `arm-${side}`,
        x: side * 28,
        y: -14,
        rot: side * (0.25 + Math.sin(a + side) * 0.12),
        z: 2,
        draw: () => {
          drawInk((p) => {
            p.moveTo(0, -6);
            p.bezierCurveTo(side * 28, 4, side * 44, 24, side * 52, 48);
            p.lineTo(side * 66, 68);
            p.lineTo(side * 48, 56);
            p.lineTo(side * 54, 74);
            p.lineTo(side * 40, 56);
            p.lineTo(side * 38, 72);
            p.lineTo(side * 30, 46);
            p.bezierCurveTo(side * 20, 26, side * 10, 14, 0, 8);
            p.closePath();
          }, { fill: WOOD_DARK, lineWidth: 3, hatch: true });
        },
      })),

      // Crânio de madeira + Galhada colossal de raízes afiadas
      {
        id: 'head',
        x: 0,
        y: -38,
        rot: sway * 0.05,
        z: 3,
        draw: () => {
          // Galhada de raízes afiadas
          [-1, 1].forEach((side) => {
            drawInk((p) => {
              p.moveTo(side * 12, -16);
              p.bezierCurveTo(side * 34, -34, side * 54, -56, side * 68, -74);
              p.lineTo(side * 52, -48);
              p.lineTo(side * 76, -42);
              p.lineTo(side * 46, -32);
              p.lineTo(side * 58, -14);
              p.lineTo(side * 24, -12);
              p.closePath();
            }, { fill: WOOD_DARK, lineWidth: 3, hatch: true });
          });

          // Máscara / Crânio retorcido
          drawInk((p) => {
            p.moveTo(0, -28);
            p.bezierCurveTo(26, -24, 28, 6, 16, 22);
            p.lineTo(8, 32);
            p.lineTo(-8, 32);
            p.lineTo(-16, 22);
            p.bezierCurveTo(-28, 6, -26, -24, 0, -28);
            p.closePath();
          }, { fill: WOOD_LIGHT, lineWidth: 3.4, hatch: true });

          // Olhos vazios brilhantes
          [-10, 10].forEach((ex) => {
            drawInk((p) => {
              p.ellipse(ex, -4, 6, 8, ex < 0 ? -0.2 : 0.2, 0, Math.PI * 2);
            }, { fill: SPECTRAL, lineWidth: 2.2, hatch: false });
          });

          // Mandíbula aberta brilhante
          drawInk((p) => {
            p.moveTo(-10, 14);
            p.lineTo(10, 14);
            p.lineTo(6, 26);
            p.lineTo(-6, 26);
            p.closePath();
          }, { fill: CLOAK_DARK, lineWidth: 2.2, hatch: false });
        },
      },
    ],
  });

  rig.render(ctx, helpers, state);
}
