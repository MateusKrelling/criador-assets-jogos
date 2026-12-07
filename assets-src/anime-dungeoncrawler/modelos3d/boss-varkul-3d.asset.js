export const meta = {
  id: 'boss-varkul-3d',
  name: 'Boss Varkul, Cobalt Lord 3D (V2)',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'boss', 'kobold', 'varkul', 'v2'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.46,
    metalness: opts.metalness ?? 0.18,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createCurvedManeGeo(THREE, length, width, thickness, curve = -0.26) {
  const geo = new THREE.CylinderGeometry(width * 0.5, 0.006, length, 6, 7, false);
  geo.translate(0, -length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = Math.min(1, Math.max(0, -y / length));
    const profile = u < 0.16 ? 0.78 + (u / 0.16) * 0.22 : Math.pow(Math.max(0, 1 - (u - 0.16) / 0.84), 0.72);
    const nx = x * profile;
    const nz = z * (thickness / width) * profile + Math.sin(u * Math.PI * 0.9) * curve * length;
    pos.setXYZ(i, nx, y, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

function createAxeHeadGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.14);
  shape.lineTo(0.28, -0.30);
  shape.quadraticCurveTo(0.46, 0, 0.28, 0.34);
  shape.lineTo(0, 0.16);
  shape.lineTo(-0.14, 0.10);
  shape.lineTo(-0.22, 0.0);
  shape.lineTo(-0.14, -0.10);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.0275);
  return geo;
}

function createTowerShieldGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, 0.54);
  shape.lineTo(0.34, 0.54);
  shape.lineTo(0.38, 0.14);
  shape.lineTo(0.26, -0.34);
  shape.lineTo(0, -0.58);
  shape.lineTo(-0.26, -0.34);
  shape.lineTo(-0.38, 0.14);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.03);
  return geo;
}

export function build3D(THREE, root) {
  // Vibrant Cobalt + Silver-Steel + Royal Blue + Gold + Electric Cyan (ZERO flat black!)
  const mats = {
    furCobalt: createMat(THREE, '#2563eb', { roughness: 0.56, metalness: 0.08 }),
    furLight: createMat(THREE, '#60a5fa', { roughness: 0.52, metalness: 0.08 }),
    maneCyan: createMat(THREE, '#38bdf8', {
      roughness: 0.35,
      metalness: 0.18,
      emissive: '#0284c7',
      emissiveIntensity: 0.45,
    }),
    armorSteel: createMat(THREE, '#475569', { roughness: 0.28, metalness: 0.78 }),
    armorSilver: createMat(THREE, '#cbd5e1', { roughness: 0.22, metalness: 0.86 }),
    armorRoyal: createMat(THREE, '#1d4ed8', { roughness: 0.32, metalness: 0.55 }),
    gold: createMat(THREE, '#f59e0b', {
      roughness: 0.26,
      metalness: 0.82,
      emissive: '#b45309',
      emissiveIntensity: 0.2,
    }),
    cyanRune: createMat(THREE, '#7dd3fc', {
      roughness: 0.15,
      metalness: 0.2,
      emissive: '#38bdf8',
      emissiveIntensity: 2.0,
    }),
    capeRoyal: createMat(THREE, '#1e40af', {
      roughness: 0.5,
      metalness: 0.12,
      side: THREE.DoubleSide,
    }),
    capeLining: createMat(THREE, '#38bdf8', {
      roughness: 0.35,
      metalness: 0.15,
      emissive: '#0284c7',
      emissiveIntensity: 0.4,
      side: THREE.DoubleSide,
    }),
    eyeGlow: createMat(THREE, '#fef08a', {
      roughness: 0.12,
      metalness: 0.1,
      emissive: '#facc15',
      emissiveIntensity: 2.2,
    }),
    bladeSilver: createMat(THREE, '#e2e8f0', {
      roughness: 0.16,
      metalness: 0.9,
      emissive: '#38bdf8',
      emissiveIntensity: 0.25,
    }),
  };

  // === LEGS (soles strictly at y = 0.000, total boss height ~3.0u) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.28, 1.18, 0);

    // Muscular cobalt fur thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.145, 0.54, 12), mats.furCobalt);
    thigh.position.y = -0.27;
    leg.add(thigh);

    // Thigh armor plate
    const thighPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), mats.armorRoyal);
    thighPlate.position.set(sideSign * 0.04, -0.24, 0.05);
    leg.add(thighPlate);

    // Knee guard with gold trim
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.135, 1), mats.armorSteel);
    knee.position.set(0, -0.56, 0.09);
    knee.scale.set(1.0, 1.15, 0.8);
    leg.add(knee);
    const kneeRune = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 0.03), mats.cyanRune);
    kneeRune.position.set(0, -0.56, 0.19);
    leg.add(kneeRune);

    // Armored greave
    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.50, 12), mats.armorSteel);
    greave.position.y = -0.82;
    leg.add(greave);
    const greaveTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.045, 12), mats.gold);
    greaveTrim.position.y = -0.62;
    leg.add(greaveTrim);

    // Heavy armored sabaton boot — sole strictly at y = -1.18 -> world y = 0.000
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.40), mats.armorSteel);
    foot.position.set(0, -1.11, 0.08);
    leg.add(foot);
    const clawTrim = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.10), mats.gold);
    clawTrim.position.set(0, -1.14, 0.26);
    leg.add(clawTrim);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 1.18, 0);
  root.add(torso);

  // Waist & armored faulds
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.28, 12), mats.armorRoyal);
  waist.position.y = 0.14;
  waist.scale.set(1.15, 1, 0.88);
  torso.add(waist);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.10, 12), mats.gold);
  belt.position.y = 0.08;
  belt.scale.set(1.16, 1, 0.9);
  torso.add(belt);
  const beltGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.cyanRune);
  beltGem.position.set(0, 0.08, 0.34);
  torso.add(beltGem);

  // Broad heroic anime boss cuirass (steel-silver + royal-blue + gold trim)
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.72, 14), mats.armorSteel);
  chest.position.y = 0.62;
  chest.scale.set(1.15, 1, 0.85);
  torso.add(chest);

  const breastplate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.46, 0.22), mats.armorRoyal);
  breastplate.position.set(0, 0.68, 0.28);
  torso.add(breastplate);

  // Glowing cyan runes on chest & backplate
  const chestRuneV1 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.34, 0.03), mats.cyanRune);
  chestRuneV1.position.set(-0.14, 0.68, 0.40);
  chestRuneV1.rotation.z = -0.32;
  torso.add(chestRuneV1);
  const chestRuneV2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.34, 0.03), mats.cyanRune);
  chestRuneV2.position.set(0.14, 0.68, 0.40);
  chestRuneV2.rotation.z = 0.32;
  torso.add(chestRuneV2);

  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.48, 0.18), mats.armorSilver);
  backPlate.position.set(0, 0.66, -0.29);
  torso.add(backPlate);
  const backRune = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), mats.cyanRune);
  backRune.position.set(0, 0.68, -0.39);
  torso.add(backRune);

  // === BACK NODACHI (long gleaming curved katana slung diagonally across back!) ===
  const backNodachi = new THREE.Group();
  backNodachi.name = 'BackNodachi';
  backNodachi.position.set(0.04, 0.66, -0.44);
  backNodachi.rotation.set(0, 0, -0.68);
  torso.add(backNodachi);

  const nodachiScabbard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.95, 0.035), mats.armorRoyal);
  nodachiScabbard.position.y = -0.15;
  backNodachi.add(nodachiScabbard);
  const nodachiEdge = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.85, 0.042), mats.cyanRune);
  nodachiEdge.position.set(0.032, -0.15, 0);
  backNodachi.add(nodachiEdge);
  const nodachiTsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.025, 10), mats.gold);
  nodachiTsuba.position.y = 0.84;
  backNodachi.add(nodachiTsuba);
  const nodachiHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.46, 10), mats.armorSilver);
  nodachiHilt.position.y = 1.08;
  backNodachi.add(nodachiHilt);
  const nodachiPommel = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), mats.gold);
  nodachiPommel.position.y = 1.32;
  backNodachi.add(nodachiPommel);

  // === CAPE (royal blue with glowing cyan inner lining & gold trim) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.94, -0.34);
  torso.add(cape);

  const capeSeg1 = new THREE.Group();
  capeSeg1.name = 'CapeSeg1';
  cape.add(capeSeg1);
  const c1Outer = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.58, 0.028), mats.capeRoyal);
  c1Outer.position.set(0, -0.29, -0.05);
  c1Outer.rotation.x = 0.14;
  capeSeg1.add(c1Outer);
  const c1Inner = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.56, 0.012), mats.capeLining);
  c1Inner.position.set(0, -0.29, -0.032);
  c1Inner.rotation.x = 0.14;
  capeSeg1.add(c1Inner);

  const capeSeg2 = new THREE.Group();
  capeSeg2.name = 'CapeSeg2';
  capeSeg2.position.set(0, -0.56, -0.09);
  capeSeg1.add(capeSeg2);
  const c2Outer = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.64, 0.024), mats.capeRoyal);
  c2Outer.position.set(0, -0.32, -0.04);
  c2Outer.rotation.x = 0.10;
  capeSeg2.add(c2Outer);
  const c2Gold = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.055, 0.03), mats.gold);
  c2Gold.position.set(0, -0.62, -0.07);
  capeSeg2.add(c2Gold);

  // === HEAD (Cobalt Wolf/Kobold Lord with Electric Cyan Mane & Gold Crown) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 1.06, 0.08);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.24, 12), mats.furCobalt);
  neck.position.y = 0.06;
  head.add(neck);

  // Cranium + snout
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12), mats.furCobalt);
  skull.position.y = 0.30;
  skull.scale.set(1.02, 1.0, 1.12);
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.16, 0.28), mats.furLight);
  snout.position.set(0, 0.24, 0.24);
  head.add(snout);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), mats.armorSteel);
  nose.position.set(0, 0.27, 0.38);
  head.add(nose);

  // Glowing golden eyes
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.032, 0.03), mats.eyeGlow);
    eye.position.set(s * 0.10, 0.33, 0.22);
    eye.rotation.z = s * -0.22;
    head.add(eye);

    // Tall lupine ears
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.26, 6), mats.furCobalt);
    ear.position.set(s * 0.18, 0.52, -0.02);
    ear.rotation.set(-0.18, 0, s * -0.28);
    head.add(ear);
  });

  // Royal Gold Crown / Horned Diadem (brings total height to ~3.0u)
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 8, 16), mats.gold);
  crownRing.position.set(0, 0.48, 0.02);
  crownRing.rotation.x = Math.PI * 0.5;
  head.add(crownRing);
  const crownSpike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.26, 6), mats.gold);
  crownSpike.position.set(0, 0.63, 0.14);
  head.add(crownSpike);
  const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), mats.cyanRune);
  crownGem.position.set(0, 0.54, 0.22);
  head.add(crownGem);

  // Electric Cyan Sculpted Mane (14 curved locks covering back of head & shoulders!)
  const maneSpecs = [
    { pos: [0, 0.44, -0.18], rot: [-0.32, 0, 0], len: 0.62, w: 0.18, t: 0.08 },
    { pos: [-0.14, 0.42, -0.15], rot: [-0.28, -0.38, -0.18], len: 0.58, w: 0.16, t: 0.075 },
    { pos: [0.14, 0.42, -0.15], rot: [-0.28, 0.38, 0.18], len: 0.58, w: 0.16, t: 0.075 },
    { pos: [-0.24, 0.36, -0.08], rot: [-0.20, -0.82, -0.28], len: 0.52, w: 0.15, t: 0.07 },
    { pos: [0.24, 0.36, -0.08], rot: [-0.20, 0.82, 0.28], len: 0.52, w: 0.15, t: 0.07 },
    { pos: [-0.08, 0.50, -0.08], rot: [-0.55, -0.25, -0.15], len: 0.48, w: 0.15, t: 0.07 },
    { pos: [0.08, 0.50, -0.08], rot: [-0.55, 0.25, 0.15], len: 0.48, w: 0.15, t: 0.07 },
    { pos: [-0.22, 0.22, -0.14], rot: [-0.35, -0.65, -0.25], len: 0.46, w: 0.15, t: 0.07 },
    { pos: [0.22, 0.22, -0.14], rot: [-0.35, 0.65, 0.25], len: 0.46, w: 0.15, t: 0.07 },
    { pos: [0, 0.24, -0.22], rot: [-0.42, 0, 0], len: 0.50, w: 0.18, t: 0.08 },
    { pos: [-0.28, 0.24, 0.04], rot: [0.10, -1.25, -0.22], len: 0.38, w: 0.13, t: 0.06 },
    { pos: [0.28, 0.24, 0.04], rot: [0.10, 1.25, 0.22], len: 0.38, w: 0.13, t: 0.06 },
  ];
  maneSpecs.forEach((m) => {
    const lock = new THREE.Mesh(createCurvedManeGeo(THREE, m.len, m.w, m.t, -0.25), mats.maneCyan);
    lock.position.set(m.pos[0], m.pos[1], m.pos[2]);
    lock.rotation.set(m.rot[0], m.rot[1], m.rot[2]);
    head.add(lock);
  });

  // === ARMS (Imposing Silver/Royal Pauldrons + Cobalt Arms) ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.62, 0.88, 0);

    // Layered anime boss pauldron
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mats.armorSilver);
    pauldron.scale.set(1.15, 0.85, 1.1);
    arm.add(pauldron);
    const pauldronGold = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.025, 8, 14), mats.gold);
    pauldronGold.rotation.x = Math.PI * 0.5;
    pauldronGold.position.y = -0.06;
    arm.add(pauldronGold);
    const pauldronSpike = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.26, 6), mats.armorRoyal);
    pauldronSpike.position.set(sideSign * 0.16, 0.16, 0);
    pauldronSpike.rotation.z = sideSign * -0.55;
    arm.add(pauldronSpike);

    // Upper arm
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.125, 0.44, 10), mats.furCobalt);
    upper.position.y = -0.26;
    arm.add(upper);

    // Armored gauntlet
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.42, 10), mats.armorSteel);
    forearm.position.y = -0.66;
    arm.add(forearm);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.135, 0.06, 10), mats.gold);
    cuff.position.y = -0.50;
    arm.add(cuff);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), mats.armorRoyal);
    hand.position.y = -0.90;
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) + WeaponPivot with Massive Cobalt Greataxe
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.24, 0, -0.14);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.90, 0.06);
  weaponPivot.rotation.set(Math.PI * 0.42, 0, 0);
  armRight.add(weaponPivot);

  const axeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 1.75, 10), mats.armorSteel);
  axeShaft.position.y = 0.55;
  weaponPivot.add(axeShaft);

  const axePommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.gold);
  axePommel.position.y = -0.34;
  weaponPivot.add(axePommel);

  const axeHead = new THREE.Mesh(createAxeHeadGeo(THREE), mats.bladeSilver);
  axeHead.position.set(0.05, 1.24, 0);
  weaponPivot.add(axeHead);

  const axeEdgeGlow = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 6, 14, Math.PI * 0.72), mats.cyanRune);
  axeEdgeGlow.position.set(0.16, 1.24, 0);
  axeEdgeGlow.rotation.z = -Math.PI * 0.36;
  weaponPivot.add(axeEdgeGlow);

  // Left Arm (+X) + ShieldPivot with Tower Shield (Gold/Cyan Crest)
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.20, 0, 0.16);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.16, -0.70, 0.14);
  shieldPivot.rotation.set(0.1, 0.55, 0);
  armLeft.add(shieldPivot);

  const shieldBody = new THREE.Mesh(createTowerShieldGeo(THREE), mats.armorRoyal);
  shieldPivot.add(shieldBody);
  const shieldFrame = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.085), mats.gold);
  shieldFrame.position.set(0, 0.50, 0.01);
  shieldPivot.add(shieldFrame);
  const shieldCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), mats.gold);
  shieldCrest.position.set(0, 0.08, 0.055);
  shieldCrest.scale.set(0.9, 1.4, 0.4);
  shieldPivot.add(shieldCrest);
  const shieldCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), mats.cyanRune);
  shieldCore.position.set(0, 0.08, 0.082);
  shieldCore.scale.set(0.85, 1.3, 0.5);
  shieldPivot.add(shieldCore);

  root.userData.rig = {
    torso,
    head,
    cape,
    capeSeg1,
    capeSeg2,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
    shieldPivot,
    backNodachi,
  };
}

export function update3D(THREE, root, state) {
  const t = state?.t ?? 0;
  const phase = t * Math.PI * 2;
  const rig = root.userData.rig || {
    torso: root.getObjectByName('Torso'),
    head: root.getObjectByName('Head'),
    capeSeg1: root.getObjectByName('CapeSeg1'),
    capeSeg2: root.getObjectByName('CapeSeg2'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
    shieldPivot: root.getObjectByName('ShieldPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 1.18 + Math.sin(phase) * 0.03;
    rig.torso.rotation.x = Math.sin(phase) * 0.03;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.06;
    rig.head.rotation.x = -Math.sin(phase) * 0.03;
  }
  if (rig.capeSeg1) {
    rig.capeSeg1.rotation.x = 0.08 + Math.sin(phase) * 0.06;
  }
  if (rig.capeSeg2) {
    rig.capeSeg2.rotation.x = 0.06 + Math.sin(phase - 0.9) * 0.1;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.24 + Math.sin(phase) * 0.05;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.20 - Math.sin(phase) * 0.04;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.42 + Math.sin(phase - 0.35) * 0.05;
  }
}
