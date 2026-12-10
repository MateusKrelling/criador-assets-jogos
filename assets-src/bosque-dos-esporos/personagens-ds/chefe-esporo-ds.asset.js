export const meta = {
  id: 'chefe-esporo-ds',
  name: 'Soberano dos Esporos Corrompidos',
  category: 'characters',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 16,
  frames: 16,
  tags: ['bosque-dos-esporos', 'boss', 'mushroom', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Soberano dos Esporos Corrompidos: fungo colossal com chapéu tóxico irregular, olhos brilhantes e tentáculos miceliais.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const a = (state && typeof state.t === 'number' ? state.t : 0) * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.65);
  const pulse = 0.5 + 0.5 * Math.sin(a * 2);

  const INK = '#141118';
  const HATCH = 'rgba(18, 15, 20, 0.16)';

  function drawHatch(c, clipFn, x0, y0, x1, y1, step = 7, cross = false) {
    c.save();
    c.beginPath();
    clipFn(c);
    c.clip();
    c.strokeStyle = HATCH;
    c.lineWidth = 0.85;
    c.lineCap = 'round';
    const w = x1 - x0;
    const h = y1 - y0;
    c.beginPath();
    for (let d = -h; d < w + h; d += step) {
      c.moveTo(x0 + d, y0);
      c.lineTo(x0 + d - h * 0.65, y1);
    }
    c.stroke();
    if (cross) {
      c.beginPath();
      for (let d = -h; d < w + h; d += step * 1.6) {
        c.moveTo(x0 + d, y1);
        c.lineTo(x0 + d - h * 0.45, y0);
      }
      c.stroke();
    }
    c.restore();
  }

  function inkPath(c, pathFn, fill, stroke = INK, lw = 3.0) {
    c.save();
    c.beginPath();
    pathFn(c);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.stroke();
    }
    c.restore();
  }

  const STALK_LIGHT = '#c8bfa8';
  const STALK_DARK = '#7d7362';
  const CAP_DARK = '#3a1b36';
  const CAP_MID = '#5c2654';
  const SPORE_GLOW = '#b8ff4f';
  const SPORE_CORE = '#e6ff99';
  const EYE_GLOW = '#d4ff4f';

  // Sombra massiva
  ctx.save();
  ctx.translate(128, 226);
  ctx.scale(1 - breath * 0.04, 1);
  inkPath(ctx, (c) => {
    c.ellipse(0, 0, 82, 16, 0, 0, Math.PI * 2);
  }, 'rgba(20, 17, 24, 0.34)', null, 0);
  drawHatch(ctx, (c) => {
    c.ellipse(0, 0, 80, 14, 0, 0, Math.PI * 2);
  }, -82, -16, 82, 16, 6, false);
  ctx.restore();

  const rig = helpers.createRig2D({ x: 128, y: 222 });

  rig
    .addBone('root', {
      id: 'stalk',
      x: 0,
      y: -52,
      zIndex: 1,
      draw: (c) => {
        const stalkShape = (p) => {
          p.moveTo(-28, -56);
          p.bezierCurveTo(-36, -12, -48, 28, -54, 52);
          p.quadraticCurveTo(0, 62, 54, 52);
          p.bezierCurveTo(48, 28, 36, -12, 28, -56);
          p.closePath();
        };
        inkPath(c, stalkShape, STALK_LIGHT, INK, 3.6);
        drawHatch(c, (p) => {
          p.moveTo(4, -56); p.lineTo(28, -56); p.bezierCurveTo(48, 28, 54, 52, 54, 52); p.lineTo(2, 58); p.closePath();
        }, 0, -56, 56, 60, 6, true);

        // Rachaduras e bocas no tronco
        inkPath(c, (p) => {
          p.moveTo(-16, -12); p.lineTo(-4, -4); p.lineTo(8, -14); p.lineTo(18, -6);
          p.lineTo(10, 6); p.lineTo(-6, 4); p.closePath();
        }, '#1e1624', INK, 2.4);

        // Olhos fúngicos no tronco
        inkPath(c, (p) => { p.arc(-14, -28, 6.5, 0, Math.PI * 2); }, EYE_GLOW, INK, 2.2);
        inkPath(c, (p) => { p.arc(14, -26, 7.5, 0, Math.PI * 2); }, EYE_GLOW, INK, 2.2);
        inkPath(c, (p) => { p.arc(-14, -28, 2.2, 0, Math.PI * 2); }, INK, null, 0);
        inkPath(c, (p) => { p.arc(14, -26, 2.5, 0, Math.PI * 2); }, INK, null, 0);
      },
    })
    .addBone('stalk', {
      id: 'armL',
      x: -32,
      y: -26,
      zIndex: 0,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -8);
          p.bezierCurveTo(-34, -18, -64, 6, -72, 34);
          p.lineTo(-56, 40);
          p.bezierCurveTo(-48, 16, -24, 4, 0, 10);
          p.closePath();
        }, STALK_DARK, INK, 3.2);
        inkPath(c, (p) => { p.arc(-64, 36, 7, 0, Math.PI * 2); }, SPORE_GLOW, INK, 2.0);
      },
    })
    .addBone('stalk', {
      id: 'armR',
      x: 32,
      y: -26,
      zIndex: 2,
      draw: (c) => {
        inkPath(c, (p) => {
          p.moveTo(0, -8);
          p.bezierCurveTo(34, -18, 64, 6, 72, 34);
          p.lineTo(56, 40);
          p.bezierCurveTo(48, 16, 24, 4, 0, 10);
          p.closePath();
        }, STALK_LIGHT, INK, 3.2);
        inkPath(c, (p) => { p.arc(64, 36, 7, 0, Math.PI * 2); }, SPORE_GLOW, INK, 2.0);
      },
    })
    .addBone('stalk', {
      id: 'cap',
      x: 0,
      y: -58,
      zIndex: 3,
      draw: (c) => {
        const capShape = (p) => {
          p.moveTo(-96, 12);
          p.bezierCurveTo(-92, -52, -42, -92, 0, -96);
          p.bezierCurveTo(42, -92, 92, -52, 96, 12);
          p.quadraticCurveTo(48, 28, 0, 22);
          p.quadraticCurveTo(-48, 28, -96, 12);
          p.closePath();
        };
        inkPath(c, capShape, CAP_MID, INK, 3.8);
        drawHatch(c, capShape, -98, -98, 98, 28, 7, true);

        // Borda sombria inferior
        inkPath(c, (p) => {
          p.moveTo(-88, 10); p.quadraticCurveTo(0, 26, 88, 10);
          p.quadraticCurveTo(0, 4, -88, 10);
        }, CAP_DARK, INK, 2.4);

        // Manchas bioluminescentes
        const spots = [[-48, -32, 13], [44, -28, 15], [0, -64, 16], [-22, -12, 9], [28, -52, 10]];
        for (const [sx, sy, sr] of spots) {
          inkPath(c, (p) => { p.arc(sx, sy, sr + pulse * 1.4, 0, Math.PI * 2); }, SPORE_GLOW, INK, 2.2);
          inkPath(c, (p) => { p.arc(sx - 2, sy - 2, sr * 0.4, 0, Math.PI * 2); }, SPORE_CORE, null, 0);
        }
      },
    });

  rig.setPose({
    stalk: { y: -52 + breath * 3, scaleY: 1 + breath * 0.03, scaleX: 1 - breath * 0.02 },
    cap: { y: -58 + follow * 3, rot: breath * 0.04 },
    armL: { rot: -0.1 + follow * 0.16 },
    armR: { rot: 0.1 - follow * 0.16 },
  });

  rig.render(ctx, helpers, state);
}
