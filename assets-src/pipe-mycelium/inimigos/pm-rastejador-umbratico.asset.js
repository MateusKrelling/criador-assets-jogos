import { PALETTE, drawHatch } from '../palette.js';

export const meta = {
  id: 'pm-rastejador-umbratico',
  name: 'Rastejador Umbrático (Pipe Mycelium)',
  category: 'enemies',
  type: '2d',
  width: 256,
  height: 256,
  pixelArt: false,
  animated: true,
  fps: 12,
  frames: 8,
  clips: {
    idle: { frames: 8, fps: 10 },
    walk: { frames: 8, fps: 14 },
    attack: { frames: 6, fps: 16 },
    hit: { frames: 4, fps: 12 },
  },
  tags: ['pipe-mycelium', 'enemy', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Inimigo subterrâneo do Poço atraído pelo ruído do balde de resgate, em estilo Don\'t Starve.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const clip = state.clip || 'idle';
  const a = state.t * Math.PI * 2;
  const pulse = Math.sin(a);
  const follow = Math.sin(a - 0.5);

  helpers.drawSoftShadow(128, 224, 54 - pulse * 3, 12, 0.36);

  const rig = helpers.createRig2D({ x: 128, y: 205 });
  rig
    .addBone('root', {
      id: 'body',
      x: 0, y: -32, zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.ellipse(0, 0, 44, 30, 0, 0, Math.PI * 2);
        }, { fill: PALETTE.abyssDark, stroke: PALETTE.ink, lineWidth: 4.5 });
        drawHatch(c, (p) => p.ellipse(0, 0, 44, 30, 0, 0, Math.PI * 2), -44, -30, 44, 30, 6, true);
        // Olhos dourados brilhantes
        c.fillStyle = PALETTE.eyeGold;
        c.strokeStyle = PALETTE.ink;
        c.lineWidth = 2.5;
        c.beginPath(); c.arc(-14, -4, 6, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(10, -6, 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(24, 2, 4.5, 0, Math.PI * 2); c.fill(); c.stroke();
      },
    })
    .addBone('body', {
      id: 'legL1',
      x: -34, y: 6, zIndex: 1,
      draw: (c, h) => h.drawInkShape((p) => {
        p.moveTo(0, 0); p.lineTo(-22, 16); p.lineTo(-28, 40); p.lineTo(-20, 40); p.lineTo(-14, 20); p.closePath();
      }, { fill: PALETTE.abyssPurple, stroke: PALETTE.ink, lineWidth: 3.5 }),
    })
    .addBone('body', {
      id: 'legR1',
      x: 34, y: 6, zIndex: 1,
      draw: (c, h) => h.drawInkShape((p) => {
        p.moveTo(0, 0); p.lineTo(22, 16); p.lineTo(28, 40); p.lineTo(20, 40); p.lineTo(14, 20); p.closePath();
      }, { fill: PALETTE.abyssPurple, stroke: PALETTE.ink, lineWidth: 3.5 }),
    })
    .addBone('body', {
      id: 'mandible',
      x: 0, y: 20, zIndex: 3,
      draw: (c, h) => h.drawInkShape((p) => {
        p.moveTo(-14, 0); p.lineTo(-6, 16); p.lineTo(0, 4); p.lineTo(6, 16); p.lineTo(14, 0); p.closePath();
      }, { fill: PALETTE.parchmentShade, stroke: PALETTE.ink, lineWidth: 3 }),
    });

  const pose = {
    body: { y: pulse * 3, scaleX: 1 + pulse * 0.04, scaleY: 1 - pulse * 0.04 },
    legL1: { rotation: follow * 0.16 },
    legR1: { rotation: -follow * 0.16 },
    mandible: { y: Math.abs(pulse) * 2 },
  };
  if (clip === 'walk') {
    pose.legL1 = { rotation: pulse * 0.45 };
    pose.legR1 = { rotation: -pulse * 0.45 };
    pose.body = { y: -Math.abs(pulse) * 6, rotation: pulse * 0.07 };
  } else if (clip === 'attack') {
    pose.body = { x: pulse * 14, scaleX: 1.12, scaleY: 0.9 };
    pose.mandible = { y: 8, scaleY: 1.35 };
  } else if (clip === 'hit') {
    pose.body = { x: -pulse * 10, rotation: -0.2 * pulse };
  }

  rig.setPose(pose);
  rig.render(ctx, helpers, state);
}
