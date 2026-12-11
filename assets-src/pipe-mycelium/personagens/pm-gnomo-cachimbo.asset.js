import { PALETTE, drawHatch } from '../palette.js';

export const meta = {
  id: 'pm-gnomo-cachimbo',
  name: 'Gnomo do Cachimbo (Pipe Mycelium)',
  category: 'characters',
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
  tags: ['pipe-mycelium', 'gnome', 'hero', 'dont-starve', 'rigged', 'ink', 'hatching'],
  description: 'Gnomo cultivador de Pipe Mycelium em estilo Don\'t Starve com cachimbo fumegante, chapéu pontudo e animação esquelética em 4 clips.',
};

export function render2D(ctx, helpers, state) {
  helpers.clear();
  const clip = state.clip || 'idle';
  const a = state.t * Math.PI * 2;
  const breath = Math.sin(a);
  const follow = Math.sin(a - 0.55);
  const blink = clip === 'idle' && state.t > 0.85 ? 0.14 : 1;

  helpers.drawSoftShadow(128, 228, 42 - breath * 2, 10, 0.32);

  const rig = helpers.createRig2D({ x: 128, y: 218 });

  rig
    .addBone('root', { id: 'pelvis', x: 0, y: -38 })
    .addBone('pelvis', {
      id: 'legBack',
      x: -11, y: 2, zIndex: -2,
      draw: (c, h) => h.drawInkShape((p) => {
        p.roundRect(-7, 0, 14, 34, 6);
      }, { fill: PALETTE.woodDark, stroke: PALETTE.ink, lineWidth: 3.5 }),
    })
    .addBone('pelvis', {
      id: 'legFront',
      x: 11, y: 2, zIndex: 0,
      draw: (c, h) => h.drawInkShape((p) => {
        p.roundRect(-7, 0, 14, 34, 6);
      }, { fill: PALETTE.wood, stroke: PALETTE.ink, lineWidth: 3.5 }),
    })
    .addBone('pelvis', {
      id: 'torso',
      x: 0, y: -12, zIndex: 1,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-24, 16);
          p.quadraticCurveTo(-28, -14, -16, -34);
          p.lineTo(16, -34);
          p.quadraticCurveTo(28, -14, 24, 16);
          p.closePath();
        }, { fill: PALETTE.moss, stroke: PALETTE.ink, lineWidth: 4 });
        drawHatch(c, (p) => p.rect(-26, -34, 52, 50), -26, -34, 26, 16, 7, true);
      },
    })
    .addBone('torso', {
      id: 'armBack',
      x: -18, y: -22, zIndex: -1,
      draw: (c, h) => h.drawInkShape((p) => {
        p.roundRect(-6, -4, 12, 30, 5);
      }, { fill: PALETTE.mossDark, stroke: PALETTE.ink, lineWidth: 3.5 }),
    })
    .addBone('torso', {
      id: 'head',
      x: 0, y: -44, zIndex: 2,
      draw: (c, h) => {
        h.drawInkShape((p) => p.ellipse(0, -10, 26, 24, 0, 0, Math.PI * 2), {
          fill: PALETTE.parchment, stroke: PALETTE.ink, lineWidth: 4,
        });
        // Olhos estilo Don't Starve
        c.fillStyle = PALETTE.eyeWhite;
        c.strokeStyle = PALETTE.ink;
        c.lineWidth = 2.5;
        c.beginPath(); c.ellipse(-9, -12, 5.5, 7 * blink, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(9, -12, 5.5, 7 * blink, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = PALETTE.ink;
        c.beginPath(); c.arc(-8, -12, 2.2 * blink, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(10, -12, 2.2 * blink, 0, Math.PI * 2); c.fill();
      },
    })
    .addBone('head', {
      id: 'beard',
      x: 0, y: 2, zIndex: 3,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-22, -4);
          p.quadraticCurveTo(-20, 28, 0, 38);
          p.quadraticCurveTo(20, 28, 22, -4);
          p.closePath();
        }, { fill: PALETTE.beard, stroke: PALETTE.ink, lineWidth: 3.5 });
        drawHatch(c, (p) => p.rect(-22, -4, 44, 42), -22, -4, 22, 38, 6, false);
      },
    })
    .addBone('head', {
      id: 'hat',
      x: 0, y: -28, zIndex: 4,
      draw: (c, h) => {
        h.drawInkShape((p) => {
          p.moveTo(-32, 6);
          p.quadraticCurveTo(-12, -48, 8, -74);
          p.quadraticCurveTo(22, -32, 32, 6);
          p.quadraticCurveTo(0, 14, -32, 6);
          p.closePath();
        }, { fill: PALETTE.hatRed, stroke: PALETTE.ink, lineWidth: 4 });
        drawHatch(c, (p) => p.rect(-32, -74, 64, 88), -32, -74, 32, 14, 7, true);
      },
    })
    .addBone('torso', {
      id: 'armFront',
      x: 18, y: -22, zIndex: 5,
      draw: (c, h) => {
        h.drawInkShape((p) => p.roundRect(-6, -4, 12, 30, 5), {
          fill: PALETTE.moss, stroke: PALETTE.ink, lineWidth: 3.5,
        });
        // Cachimbo na ponta do braço frontal
        h.drawInkShape((p) => {
          p.moveTo(2, 22);
          p.lineTo(24, 16);
          p.lineTo(28, 10);
          p.lineTo(35, 12);
          p.lineTo(32, 24);
          p.lineTo(2, 26);
          p.closePath();
        }, { fill: PALETTE.wood, stroke: PALETTE.ink, lineWidth: 3 });
        // Brasa do cachimbo
        c.fillStyle = PALETTE.pipeAmber;
        c.beginPath(); c.arc(31, 13, 3.2, 0, Math.PI * 2); c.fill();
        // Fumaça em loop
        const puffY = -8 - ((state.t * 28) % 28);
        const puffAlpha = 1 - ((state.t * 28) % 28) / 28;
        c.fillStyle = `rgba(225, 220, 208, ${(0.55 * puffAlpha).toFixed(2)})`;
        c.beginPath(); c.arc(33 + Math.sin(a) * 4, 8 + puffY, 4 + (1 - puffAlpha) * 5, 0, Math.PI * 2); c.fill();
      },
    });

  const pose = {
    torso: { y: breath * 2.5, scaleX: 1 - breath * 0.03, scaleY: 1 + breath * 0.03 },
    head: { y: breath * 1.5, rotation: breath * 0.04 },
    hat: { rotation: follow * 0.14 },
    beard: { rotation: -follow * 0.08 },
    armFront: { rotation: -0.25 + breath * 0.06 },
    armBack: { rotation: 0.15 },
    legFront: { rotation: 0 },
    legBack: { rotation: 0 },
  };

  if (clip === 'walk') {
    const stride = Math.sin(a);
    pose.torso = { y: -Math.abs(stride) * 5, rotation: stride * 0.08 };
    pose.legFront = { rotation: stride * 0.55 };
    pose.legBack = { rotation: -stride * 0.55 };
    pose.armFront = { rotation: -0.35 - stride * 0.35 };
    pose.armBack = { rotation: stride * 0.45 };
    pose.hat = { rotation: -stride * 0.22 };
  } else if (clip === 'attack') {
    const swing = Math.sin(a);
    pose.torso = { rotation: 0.18 + swing * 0.12 };
    pose.armFront = { rotation: -1.35 + swing * 1.3 };
    pose.hat = { rotation: -0.24 };
  } else if (clip === 'hit') {
    const recoil = Math.sin(a);
    pose.torso = { x: -recoil * 8, rotation: -0.22 * recoil };
    pose.head = { rotation: -0.2 * recoil };
    pose.hat = { rotation: -0.35 * recoil };
  }

  rig.setPose(pose);
  rig.render(ctx, helpers, state);
}
