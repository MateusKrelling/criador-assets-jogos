export const meta = {
  id: 'boss-aranha-ds',
  name: 'Aranha Ancestral Corrompida',
  type: '2d',
  width: 256,
  height: 256,
  animated: true,
  frames: 16,
  fps: 16,
  pixelArt: false,
};

export function render2D(ctx, helpers, state) {
    const t = state && typeof state.progress === 'number'
      ? state.progress * Math.PI * 2
      : ((state && state.frame ? state.frame : 0) / 16) * Math.PI * 2;

    const breathe = Math.sin(t);
    const breathe2 = Math.cos(t);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2);

    // Paleta Don't Starve + Corrupção fúngica
    const ink = '#150c18';
    const bodyDark = '#29152b';
    const bodyMid = '#3d1e3f';
    const bodyHighlight = '#592c57';
    const abdomenDark = '#1f0e22';
    const abdomenMid = '#351738';
    const legDark = '#1c0f1e';
    const legMid = '#301a33';
    const sporeGlow = '#b54cff';
    const sporeCore = '#e5a8ff';
    const eyeWhite = '#f5ecd7';
    const eyeAmber = '#ffb84d';
    const fangColor = '#dfd2bc';
    const fangTip = '#9b3556';

    // Sombra no chão
    ctx.save();
    ctx.fillStyle = 'rgba(15, 8, 20, 0.35)';
    ctx.beginPath();
    ctx.ellipse(128, 214, 72 + breathe * 4, 18 + breathe * 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const rig = helpers.createRig2D({
      root: {
        x: 128,
        y: 146 + breathe * 3.5,
        rot: Math.sin(t) * 0.025,
        sx: 1 + breathe * 0.025,
        sy: 1 - breathe * 0.03,
        children: {
          // Abdômen traseiro grande
          abdomen: {
            x: 0,
            y: -26 + breathe2 * 2.5,
            rot: Math.sin(t - 0.5) * 0.05,
            sx: 1 + breathe2 * 0.04,
            sy: 1 - breathe2 * 0.035,
            z: 2,
            draw(c, h) {
              // Forma orgânica do abdômen estilo Don't Starve
              h.drawInkShape(
                c,
                [
                  { x: -42, y: 12 },
                  { x: -50, y: -16 },
                  { x: -34, y: -48 },
                  { x: 0, y: -62 },
                  { x: 34, y: -48 },
                  { x: 50, y: -16 },
                  { x: 42, y: 12 },
                  { x: 18, y: 24 },
                  { x: -18, y: 24 },
                ],
                {
                  fill: abdomenMid,
                  stroke: ink,
                  lineWidth: 4.5,
                  shadowColor: abdomenDark,
                  highlightColor: bodyHighlight,
                }
              );

              // Listras/rachaduras de corrupção no abdômen
              c.save();
              c.strokeStyle = ink;
              c.lineWidth = 2.5;
              c.lineCap = 'round';
              c.beginPath();
              c.moveTo(-26, -34);
              c.quadraticCurveTo(-12, -20, -20, -4);
              c.moveTo(26, -34);
              c.quadraticCurveTo(12, -20, 20, -4);
              c.moveTo(0, -54);
              c.lineTo(0, -26);
              c.stroke();

              // Esporos corrompidos brilhantes
              const spores = [
                { x: -24, y: -22, r: 8.5 },
                { x: 22, y: -26, r: 7.5 },
                { x: -6, y: -40, r: 9.5 },
                { x: 8, y: -12, r: 6.5 },
                { x: -14, y: 2, r: 5.5 },
              ];
              for (const sp of spores) {
                const rad = sp.r * (0.9 + pulse * 0.22);
                c.fillStyle = `rgba(181, 76, 255, ${0.28 + pulse * 0.2})`;
                c.beginPath();
                c.arc(sp.x, sp.y, rad * 1.7, 0, Math.PI * 2);
                c.fill();

                c.fillStyle = sporeGlow;
                c.strokeStyle = ink;
                c.lineWidth = 2.2;
                c.beginPath();
                c.arc(sp.x, sp.y, rad, 0, Math.PI * 2);
                c.fill();
                c.stroke();

                c.fillStyle = sporeCore;
                c.beginPath();
                c.arc(sp.x - rad * 0.25, sp.y - rad * 0.25, rad * 0.38, 0, Math.PI * 2);
                c.fill();
              }
              c.restore();
            },
          },

          // Cefalotórax / Cabeça
          head: {
            x: 0,
            y: 14,
            rot: Math.sin(t + 0.4) * 0.04,
            z: 6,
            draw(c, h) {
              h.drawInkShape(
                c,
                [
                  { x: -30, y: -6 },
                  { x: -24, y: -26 },
                  { x: 0, y: -32 },
                  { x: 24, y: -26 },
                  { x: 30, y: -6 },
                  { x: 22, y: 16 },
                  { x: 0, y: 22 },
                  { x: -22, y: 16 },
                ],
                {
                  fill: bodyMid,
                  stroke: ink,
                  lineWidth: 4.5,
                  shadowColor: bodyDark,
                  highlightColor: bodyHighlight,
                }
              );

              // Múltiplos olhos brancos/âmbar expressivos estilo Don't Starve
              const eyes = [
                { x: -12, y: -4, r: 6.5, color: eyeWhite },
                { x: 12, y: -4, r: 6.5, color: eyeWhite },
                { x: -20, y: -14, r: 4.2, color: eyeAmber },
                { x: 20, y: -14, r: 4.2, color: eyeAmber },
                { x: -7, y: -18, r: 4.5, color: eyeAmber },
                { x: 7, y: -18, r: 4.5, color: eyeAmber },
              ];
              c.save();
              for (const e of eyes) {
                c.fillStyle = e.color;
                c.strokeStyle = ink;
                c.lineWidth = 2.5;
                c.beginPath();
                c.arc(e.x, e.y, e.r, 0, Math.PI * 2);
                c.fill();
                c.stroke();

                // Pupila escura
                c.fillStyle = ink;
                c.beginPath();
                c.arc(e.x + (e.x < 0 ? 1 : -1), e.y + 0.5, e.r * 0.34, 0, Math.PI * 2);
                c.fill();
              }
              c.restore();
            },
            children: {
              fangL: {
                x: -11,
                y: 16,
                rot: 0.12 + Math.sin(t * 2) * 0.14,
                z: 7,
                draw(c, h) {
                  h.drawInkShape(
                    c,
                    [
                      { x: -5, y: -2 },
                      { x: 4, y: -2 },
                      { x: 2, y: 18 },
                      { x: -6, y: 24 },
                      { x: -8, y: 10 },
                    ],
                    {
                      fill: fangColor,
                      stroke: ink,
                      lineWidth: 3.2,
                      shadowColor: fangTip,
                    }
                  );
                },
              },
              fangR: {
                x: 11,
                y: 16,
                rot: -0.12 - Math.sin(t * 2) * 0.14,
                z: 7,
                draw(c, h) {
                  h.drawInkShape(
                    c,
                    [
                      { x: -4, y: -2 },
                      { x: 5, y: -2 },
                      { x: 8, y: 10 },
                      { x: 6, y: 24 },
                      { x: -2, y: 18 },
                    ],
                    {
                      fill: fangColor,
                      stroke: ink,
                      lineWidth: 3.2,
                      shadowColor: fangTip,
                    }
                  );
                },
              },
            },
          },

          // 8 Pernas articuladas (4 de cada lado) em ossos separados
          ...(() => {
            const legs = {};
            const configs = [
              { id: 'L1', side: -1, y: -6, baseRot: -0.55, phase: 0.0, z: 3, len1: 34, len2: 36 },
              { id: 'L2', side: -1, y: 2, baseRot: -0.2, phase: 1.4, z: 4, len1: 38, len2: 40 },
              { id: 'L3', side: -1, y: 10, baseRot: 0.18, phase: 2.8, z: 5, len1: 36, len2: 38 },
              { id: 'L4', side: -1, y: 16, baseRot: 0.52, phase: 4.2, z: 6, len1: 32, len2: 34 },
              { id: 'R1', side: 1, y: -6, baseRot: 0.55, phase: 3.1, z: 3, len1: 34, len2: 36 },
              { id: 'R2', side: 1, y: 2, baseRot: 0.2, phase: 4.5, z: 4, len1: 38, len2: 40 },
              { id: 'R3', side: 1, y: 10, baseRot: -0.18, phase: 5.9, z: 5, len1: 36, len2: 38 },
              { id: 'R4', side: 1, y: 16, baseRot: -0.52, phase: 1.1, z: 6, len1: 32, len2: 34 },
            ];

            for (const cfg of configs) {
              const s = cfg.side;
              const swing = Math.sin(t + cfg.phase) * 0.16;
              const kneeBend = Math.cos(t + cfg.phase) * 0.18;

              legs[`leg_${cfg.id}`] = {
                x: s * 24,
                y: cfg.y,
                rot: cfg.baseRot + swing * s,
                z: cfg.z,
                draw(c, h) {
                  // Fêmur
                  h.drawInkShape(
                    c,
                    [
                      { x: 0, y: -6 },
                      { x: s * cfg.len1, y: -18 },
                      { x: s * (cfg.len1 + 3), y: -8 },
                      { x: 0, y: 6 },
                    ],
                    {
                      fill: legMid,
                      stroke: ink,
                      lineWidth: 3.8,
                      shadowColor: legDark,
                    }
                  );
                },
                children: {
                  [`tibia_${cfg.id}`]: {
                    x: s * cfg.len1,
                    y: -13,
                    rot: kneeBend * s,
                    z: cfg.z,
                    draw(c, h) {
                      // Tíbia / Garra
                      h.drawInkShape(
                        c,
                        [
                          { x: -3 * s, y: -5 },
                          { x: 5 * s, y: -3 },
                          { x: s * (cfg.len2 * 0.68), y: cfg.len2 * 1.15 },
                          { x: s * (cfg.len2 * 0.52), y: cfg.len2 * 1.25 },
                          { x: -2 * s, y: 6 },
                        ],
                        {
                          fill: legDark,
                          stroke: ink,
                          lineWidth: 3.6,
                          shadowColor: ink,
                        }
                      );
                    },
                  },
                },
              };
            }
            return legs;
          })(),
        },
      },
    });

    rig.render(ctx, helpers, state);
}
