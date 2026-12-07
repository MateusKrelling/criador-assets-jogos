export const meta = {
  id: 'kobold-scout',
  name: 'Kobold Scout',
  category: 'inimigos',
  type: '2d',
  width: 64,
  height: 64,
  pixelArt: false,
  animated: true,
  fps: 10,
  frames: 6,
  tags: ['anime', 'enemy', 'kobold', 'scout', 'floor1', 'aincrad'],
  description:
    'Batedor Kobold estilo anime: focinho lupino/canino, orelhas pontudas, olhos vermelhos ferozes, armadura de couro marrom-escuro com ombreira de ferro e machadinha serrilhada.',
};

const PALETTE = {
  outline: '#090d16',
  furDark: '#3f2e26',
  furMid: '#5c4338',
  furLight: '#7c5c4c',
  snoutLight: '#9a7562',
  earInner: '#7f1d1d',
  leatherDark: '#291d18',
  leatherMid: '#452c20',
  leatherHighlight: '#6b422e',
  sashDark: '#7f1d1d',
  sashMid: '#b91c1c',
  ironDark: '#334155',
  ironMid: '#64748b',
  ironLight: '#cbd5e1',
  bladeEdge: '#f1f5f9',
  woodDark: '#3b2416',
  woodMid: '#5c3a21',
  eyeGlow: '#ef4444',
  eyeCore: '#fecaca',
  fang: '#f8fafc',
};

function drawPath(ctx, drawFn, { fill, stroke, lineWidth = 1.2 } = {}) {
  ctx.beginPath();
  drawFn();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

export function render2D(ctx, helpers, state) {
  helpers.clear();

  const t = typeof state?.t === 'number' ? state.t : 0;
  const phase = t * Math.PI * 2;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);

  // Predatory crouched breathing, tail wag, ear twitch & hatchet readiness bob
  const heaveY = sinP * 1.6;
  const headBob = Math.sin(phase - 0.35) * 1.2;
  const tailSway = Math.sin(phase - 0.5) * 3.0;
  const earTwitch = Math.max(0, Math.sin(phase * 2 - 1.1)) * 0.14;
  const axeBob = Math.sin(phase + 0.4) * 0.085;
  const eyePulse = 0.75 + 0.25 * Math.sin(phase * 2);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Ground contact shadow
  ctx.save();
  const sGrad = ctx.createRadialGradient(31, 58.2, 2, 31, 58.2, 17.5);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.54)');
  sGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.26)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.ellipse(31, 58.2, 17 - heaveY * 0.2, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. Bushy Lupine Tail swaying behind
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22, 42 + heaveY * 0.5);
      ctx.quadraticCurveTo(12, 40 + tailSway * 0.5, 7.5, 45.5 + tailSway);
      ctx.quadraticCurveTo(10.5, 49.5 + tailSway * 0.7, 15.5, 47.2 + tailSway * 0.4);
      ctx.quadraticCurveTo(19, 46, 24, 44.5 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(11, 44.2 + tailSway * 0.8);
      ctx.quadraticCurveTo(15, 43.2 + tailSway * 0.4, 20.5, 43.2 + heaveY * 0.5);
      ctx.lineTo(18.5, 45.2 + tailSway * 0.3);
      ctx.closePath();
    },
    { fill: PALETTE.furLight }
  );
  ctx.restore();

  // 3. Digitigrade Canine Legs & Leather Shin Wraps
  ctx.save();
  // Back leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.5, 41.5 + heaveY * 0.5);
      ctx.lineTo(20.0, 48.2);
      ctx.lineTo(23.5, 56.8);
      ctx.lineTo(28.0, 56.8);
      ctx.lineTo(25.2, 49.0);
      ctx.lineTo(29.0, 42.0 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Back clawed paw
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.8, 56.2);
      ctx.lineTo(29.2, 56.2);
      ctx.lineTo(30.4, 58.2);
      ctx.lineTo(22.2, 58.2);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.1 }
  );

  // Front crouched leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(31.5, 41.5 + heaveY * 0.5);
      ctx.lineTo(36.5, 47.8);
      ctx.lineTo(33.5, 56.8);
      ctx.lineTo(38.2, 56.8);
      ctx.lineTo(41.2, 47.6);
      ctx.lineTo(36.4, 41.2 + heaveY * 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  // Leather shin wrap on front leg
  drawPath(
    ctx,
    () => {
      ctx.moveTo(34.8, 50.0);
      ctx.lineTo(39.4, 50.0);
      ctx.lineTo(38.4, 54.6);
      ctx.lineTo(33.8, 54.6);
      ctx.closePath();
    },
    { fill: PALETTE.leatherMid, stroke: PALETTE.outline, lineWidth: 1.0 }
  );
  // Front clawed paw
  drawPath(
    ctx,
    () => {
      ctx.moveTo(33.2, 56.0);
      ctx.lineTo(40.2, 56.0);
      ctx.lineTo(42.2, 58.2);
      ctx.lineTo(33.0, 58.2);
      ctx.closePath();
    },
    { fill: PALETTE.furLight, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Claws
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(40.6, 57.2, 1.6, 1.0);
  ctx.restore();

  // 4. Back Clawed Left Arm (tensed forward-low in feral guard)
  ctx.save();
  drawPath(
    ctx,
    () => {
      ctx.moveTo(35.5, 29.5 + heaveY);
      ctx.quadraticCurveTo(42.5, 32.5 + heaveY, 44.2, 38.5 + heaveY * 0.8);
      ctx.lineTo(40.8, 39.8 + heaveY * 0.8);
      ctx.quadraticCurveTo(38.8, 35.0 + heaveY, 33.8, 32.5 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  // Claws on left hand
  drawPath(
    ctx,
    () => {
      ctx.moveTo(41.5, 39.2 + heaveY * 0.8);
      ctx.lineTo(45.5, 41.2 + heaveY * 0.8);
      ctx.lineTo(44.2, 37.8 + heaveY * 0.8);
      ctx.closePath();
    },
    { fill: '#e2e8f0', stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  ctx.restore();

  // 5. Hunched Torso, Dark Brown Leather Armor & Ragged Crimson Sash
  ctx.save();
  // Tattered crimson waist sash hanging between legs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(25.5, 40.2 + heaveY * 0.7);
      ctx.lineTo(36.2, 40.2 + heaveY * 0.7);
      ctx.lineTo(34.5, 48.2 + heaveY * 0.4);
      ctx.lineTo(31.2, 45.8 + heaveY * 0.4);
      ctx.lineTo(28.0, 49.0 + heaveY * 0.4);
      ctx.lineTo(24.5, 46.5 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.sashMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(25.5, 40.4 + heaveY * 0.7);
      ctx.lineTo(30.2, 40.4 + heaveY * 0.7);
      ctx.lineTo(28.2, 48.2 + heaveY * 0.4);
      ctx.lineTo(25.0, 46.2 + heaveY * 0.4);
      ctx.closePath();
    },
    { fill: PALETTE.sashDark }
  );

  // Hunched leather brigandine vest
  drawPath(
    ctx,
    () => {
      ctx.moveTo(22.5, 29.0 + heaveY);
      ctx.quadraticCurveTo(29.5, 25.8 + heaveY, 37.5, 28.8 + heaveY);
      ctx.lineTo(36.8, 41.0 + heaveY * 0.7);
      ctx.lineTo(24.2, 41.0 + heaveY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.leatherDark, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  // Cel-shaded front leather plate
  drawPath(
    ctx,
    () => {
      ctx.moveTo(29.5, 27.6 + heaveY);
      ctx.lineTo(36.8, 29.2 + heaveY);
      ctx.lineTo(36.0, 40.4 + heaveY * 0.7);
      ctx.lineTo(30.0, 40.4 + heaveY * 0.7);
      ctx.closePath();
    },
    { fill: PALETTE.leatherMid }
  );
  // Cross leather chest straps & brass studs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(24.2, 29.2 + heaveY);
      ctx.lineTo(35.8, 39.2 + heaveY * 0.75);
      ctx.moveTo(35.6, 29.4 + heaveY);
      ctx.lineTo(24.6, 39.2 + heaveY * 0.75);
    },
    { stroke: PALETTE.leatherHighlight, lineWidth: 1.8 }
  );
  ctx.fillStyle = PALETTE.ironLight;
  ctx.fillRect(29.3, 33.4 + heaveY * 0.85, 2.2, 2.2);

  // Belt
  drawPath(
    ctx,
    () => {
      ctx.rect(24.0, 39.2 + heaveY * 0.7, 13.0, 2.4);
    },
    { fill: '#1c120e', stroke: PALETTE.outline, lineWidth: 0.9 }
  );
  ctx.fillStyle = PALETTE.ironLight;
  ctx.fillRect(29.6, 39.4 + heaveY * 0.7, 2.6, 2.0);
  ctx.restore();

  // 6. Lupine Anime Head (Snout, Pointed Ears, Fangs, Glowing Crimson Eyes)
  ctx.save();
  const hx = 33.5;
  const hy = 20.5 + headBob;

  // Back pointed ear
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 2.2, hy - 3.5);
      ctx.lineTo(hx + 6.5, hy - 12.2 - earTwitch * 6);
      ctx.lineTo(hx + 7.2, hy - 2.8);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.15 }
  );

  // Scruffy mane / neck fur tufts
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 7.5, hy + 1.2);
      ctx.lineTo(hx - 11.2, hy + 4.5);
      ctx.lineTo(hx - 8.2, hy + 6.2);
      ctx.lineTo(hx - 10.2, hy + 9.2);
      ctx.lineTo(hx - 3.0, hy + 8.0);
      ctx.lineTo(hx + 3.5, hy + 6.8);
      ctx.lineTo(hx + 4.5, hy + 1.0);
      ctx.closePath();
    },
    { fill: PALETTE.furDark, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Main canine head + elongated lupine snout facing right
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx - 6.8, hy - 2.0);
      ctx.quadraticCurveTo(hx - 5.5, hy - 7.2, hx + 1.5, hy - 6.2);
      ctx.lineTo(hx + 6.8, hy - 2.2);
      // Elongated wolf snout
      ctx.lineTo(hx + 12.2, hy - 0.5);
      ctx.quadraticCurveTo(hx + 13.0, hy + 1.8, hx + 11.2, hy + 3.2);
      ctx.lineTo(hx + 5.8, hy + 3.6);
      // Lower jaw snarling slightly open
      ctx.lineTo(hx + 9.6, hy + 5.4);
      ctx.quadraticCurveTo(hx + 6.0, hy + 7.4, hx + 0.5, hy + 6.5);
      ctx.quadraticCurveTo(hx - 5.5, hy + 5.6, hx - 6.8, hy - 2.0);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );

  // Cel-shaded lighter snout bridge & cheek highlight
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 1.5, hy - 5.2);
      ctx.lineTo(hx + 6.4, hy - 1.8);
      ctx.lineTo(hx + 11.4, hy - 0.2);
      ctx.lineTo(hx + 10.6, hy + 1.8);
      ctx.lineTo(hx + 2.2, hy + 1.2);
      ctx.closePath();
    },
    { fill: PALETTE.snoutLight }
  );

  // Dark canine nose tip
  drawPath(
    ctx,
    () => {
      ctx.ellipse(hx + 11.8, hy + 0.2, 1.5, 1.1, 0.2, 0, Math.PI * 2);
    },
    { fill: PALETTE.outline }
  );

  // Snarling dark mouth interior + sharp white fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 4.8, hy + 3.0);
      ctx.lineTo(hx + 10.5, hy + 3.2);
      ctx.lineTo(hx + 8.8, hy + 5.2);
      ctx.lineTo(hx + 4.4, hy + 4.6);
      ctx.closePath();
    },
    { fill: '#450a0a' }
  );
  // Upper & lower fangs
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 8.8, hy + 3.0);
      ctx.lineTo(hx + 9.4, hy + 4.8);
      ctx.lineTo(hx + 10.0, hy + 3.0);
      ctx.closePath();
    },
    { fill: PALETTE.fang }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 6.4, hy + 4.8);
      ctx.lineTo(hx + 7.0, hy + 3.4);
      ctx.lineTo(hx + 7.6, hy + 4.8);
      ctx.closePath();
    },
    { fill: PALETTE.fang }
  );

  // Fierce glowing crimson anime eye
  ctx.save();
  const eyeGlow = ctx.createRadialGradient(hx + 4.2, hy - 1.0, 0.4, hx + 4.2, hy - 1.0, 4.2);
  eyeGlow.addColorStop(0, `rgba(239, 68, 68, ${(0.55 * eyePulse).toFixed(3)})`);
  eyeGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = eyeGlow;
  ctx.beginPath();
  ctx.arc(hx + 4.2, hy - 1.0, 4.2, 0, Math.PI * 2);
  ctx.fill();

  drawPath(
    ctx,
    () => {
      ctx.moveTo(hx + 1.5, hy - 2.4);
      ctx.lineTo(hx + 6.0, hy - 1.2);
      ctx.lineTo(hx + 4.6, hy + 0.5);
      ctx.lineTo(hx + 1.8, hy - 0.5);
      ctx.closePath();
    },
    { fill: PALETTE.eyeGlow, stroke: PALETTE.outline, lineWidth: 1.0 }
  );
  ctx.fillStyle = PALETTE.eyeCore;
  ctx.fillRect(hx + 3.4, hy - 1.4, 1.3, 1.0);
  ctx.restore();

  // Front tall pointed tufted ear (with subtle twitch)
  ctx.save();
  ctx.translate(hx - 2.6, hy - 4.2);
  ctx.rotate(-0.22 - earTwitch);
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-2.5, 1.2);
      ctx.lineTo(-1.2, -10.8);
      ctx.lineTo(3.4, -0.5);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(-1.1, 0.2);
      ctx.lineTo(-0.6, -7.8);
      ctx.lineTo(1.8, -0.4);
      ctx.closePath();
    },
    { fill: PALETTE.earInner }
  );
  ctx.restore();
  ctx.restore(); // end head

  // 7. Riveted Iron Shoulder Pauldron + Front Arm + Serrated Iron Hatchet
  ctx.save();
  // Riveted iron pauldron on front-left shoulder
  drawPath(
    ctx,
    () => {
      ctx.moveTo(20.5, 28.5 + heaveY);
      ctx.quadraticCurveTo(19.0, 24.5 + heaveY, 24.8, 24.2 + heaveY);
      ctx.quadraticCurveTo(29.8, 25.0 + heaveY, 30.2, 30.4 + heaveY);
      ctx.lineTo(21.2, 31.6 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironMid, stroke: PALETTE.outline, lineWidth: 1.25 }
  );
  drawPath(
    ctx,
    () => {
      ctx.moveTo(21.8, 26.2 + heaveY);
      ctx.quadraticCurveTo(25.2, 25.0 + heaveY, 28.6, 27.6 + heaveY);
      ctx.lineTo(27.2, 29.2 + heaveY);
      ctx.quadraticCurveTo(24.5, 27.2 + heaveY, 22.0, 28.2 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight }
  );
  // Pauldron rivets
  ctx.fillStyle = PALETTE.outline;
  ctx.fillRect(22.2, 29.2 + heaveY, 1.1, 1.1);
  ctx.fillRect(25.5, 29.5 + heaveY, 1.1, 1.1);
  ctx.fillRect(28.2, 29.0 + heaveY, 1.1, 1.1);

  // Front arm wielding serrated hatchet
  const handX = 20.8 + cosP * 0.8;
  const handY = 38.2 + heaveY * 0.9;
  drawPath(
    ctx,
    () => {
      ctx.moveTo(23.5, 31.0 + heaveY);
      ctx.quadraticCurveTo(19.0, 34.0 + heaveY, handX - 1.2, handY - 1.0);
      ctx.lineTo(handX + 2.2, handY + 1.2);
      ctx.quadraticCurveTo(24.5, 35.8 + heaveY, 27.2, 31.8 + heaveY);
      ctx.closePath();
    },
    { fill: PALETTE.furMid, stroke: PALETTE.outline, lineWidth: 1.2 }
  );

  // Serrated Iron Hatchet raised ready to strike
  ctx.save();
  ctx.translate(handX, handY);
  ctx.rotate(-2.15 + axeBob);

  // Wooden shaft with leather grip wrap
  drawPath(
    ctx,
    () => {
      ctx.rect(-5.5, -1.4, 24.5, 2.8);
    },
    { fill: PALETTE.woodMid, stroke: PALETTE.outline, lineWidth: 1.15 }
  );
  ctx.fillStyle = PALETTE.leatherDark;
  ctx.fillRect(-1.5, -1.5, 5.0, 3.0);

  // Heavy jagged / serrated iron hatchet head
  const defineAxeHead = () => {
    ctx.moveTo(12.5, -2.0);
    ctx.lineTo(18.5, -2.8);
    // Serrated jagged cutting edge
    ctx.lineTo(20.8, 1.5);
    ctx.lineTo(19.0, 3.2);
    ctx.lineTo(21.2, 5.8);
    ctx.lineTo(18.6, 7.6);
    ctx.lineTo(19.8, 10.6);
    ctx.quadraticCurveTo(15.2, 10.8, 12.2, 7.8);
    ctx.lineTo(13.2, 2.0);
    ctx.closePath();
  };
  drawPath(ctx, defineAxeHead, { fill: PALETTE.ironDark, stroke: PALETTE.outline, lineWidth: 1.2 });

  // Bright metallic bevel along serrated blade edge
  ctx.save();
  ctx.beginPath();
  defineAxeHead();
  ctx.clip();
  ctx.fillStyle = PALETTE.ironMid;
  ctx.fillRect(14, -2, 8, 13);
  ctx.fillStyle = PALETTE.bladeEdge;
  ctx.fillRect(18.2, 0, 3.5, 11.5);
  ctx.restore();
  drawPath(ctx, defineAxeHead, { stroke: PALETTE.outline, lineWidth: 1.15 });

  // Back spike on hatchet poll
  drawPath(
    ctx,
    () => {
      ctx.moveTo(14.5, -2.0);
      ctx.lineTo(16.2, -5.6);
      ctx.lineTo(17.8, -2.2);
      ctx.closePath();
    },
    { fill: PALETTE.ironLight, stroke: PALETTE.outline, lineWidth: 1.0 }
  );
  ctx.restore(); // end hatchet

  // Clawed hand gripping shaft
  drawPath(
    ctx,
    () => {
      ctx.ellipse(handX, handY, 2.3, 2.0, 0.3, 0, Math.PI * 2);
    },
    { fill: PALETTE.furLight, stroke: PALETTE.outline, lineWidth: 1.1 }
  );
  ctx.restore();

  ctx.restore();
}
