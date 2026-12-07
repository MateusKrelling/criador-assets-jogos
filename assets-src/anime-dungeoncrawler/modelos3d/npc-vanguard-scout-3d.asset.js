export const meta = {
  id: 'npc-vanguard-scout-3d',
  name: 'Kaelen, Batedor da Vanguard 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'npc', 'vanguard', 'scout', 'kaelen'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.44,
    metalness: opts.metalness ?? 0.18,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createCurvedLockGeo(THREE, length, width, thickness, curve = 0.2) {
  const geo = new THREE.CylinderGeometry(width * 0.5, 0.004, length, 6, 7, false);
  geo.translate(0, -length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = Math.min(1, Math.max(0, -y / length));
    const profile = u < 0.18 ? 0.78 + (u / 0.18) * 0.22 : Math.pow(Math.max(0, 1 - (u - 0.18) / 0.82), 0.72);
    const nx = x * profile;
    const nz = z * (thickness / width) * profile + Math.sin(u * Math.PI * 0.88) * curve * length;
    pos.setXYZ(i, nx, y, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

export function build3D(THREE, root) {
  // Knights of the Blood Oath inspired Vanguard Scout palette: pearl-white & cobalt-blue light armor, crimson scarf, cyan holo-panel
  const mats = {
    armorWhite: createMat(THREE, '#f8fafc', { roughness: 0.34, metalness: 0.26 }),
    armorCobalt: createMat(THREE, '#2563eb', { roughness: 0.38, metalness: 0.38 }),
    tunicSlate: createMat(THREE, '#334155', { roughness: 0.5, metalness: 0.1 }),
    silver: createMat(THREE, '#cbd5e1', { roughness: 0.22, metalness: 0.85 }),
    gold: createMat(THREE, '#facc15', {
      roughness: 0.25,
      metalness: 0.82,
      emissive: '#b45309',
      emissiveIntensity: 0.18,
    }),
    crimsonScarf: createMat(THREE, '#dc2626', {
      roughness: 0.45,
      metalness: 0.08,
      emissive: '#991b1b',
      emissiveIntensity: 0.2,
      side: THREE.DoubleSide,
    }),
    holoPanel: createMat(THREE, '#38bdf8', {
      roughness: 0.12,
      metalness: 0.1,
      emissive: '#38bdf8',
      emissiveIntensity: 1.8,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
    }),
    holoFrame: createMat(THREE, '#bae6fd', {
      roughness: 0.15,
      metalness: 0.2,
      emissive: '#7dd3fc',
      emissiveIntensity: 2.2,
    }),
    skin: createMat(THREE, '#fde6d8', { roughness: 0.55, metalness: 0.02 }),
    hairChestnut: createMat(THREE, '#a16207', {
      roughness: 0.38,
      metalness: 0.16,
      emissive: '#854d0e',
      emissiveIntensity: 0.16,
    }),
    hairGold: createMat(THREE, '#eab308', {
      roughness: 0.32,
      metalness: 0.22,
      emissive: '#ca8a04',
      emissiveIntensity: 0.22,
    }),
    eyeBlue: createMat(THREE, '#3b82f6', {
      roughness: 0.14,
      metalness: 0.1,
      emissive: '#60a5fa',
      emissiveIntensity: 1.7,
    }),
    white: createMat(THREE, '#ffffff', { roughness: 0.24, metalness: 0.02 }),
  };

  // === LEGS (soles strictly at y = 0.000, height ~1.80u) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.11, 0.85, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.054, 0.40, 12), mats.tunicSlate);
    thigh.position.y = -0.20;
    leg.add(thigh);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), mats.armorWhite);
    knee.position.set(0, -0.41, 0.02);
    leg.add(knee);

    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.36, 12), mats.armorWhite);
    greave.position.y = -0.59;
    leg.add(greave);
    const greaveStripe = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.30, 0.02), mats.armorCobalt);
    greaveStripe.position.set(0, -0.59, 0.052);
    leg.add(greaveStripe);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.065, 0.20), mats.armorCobalt);
    boot.position.set(0, -0.8175, 0.04);
    leg.add(boot);
    const toeGuard = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.035, 0.07), mats.armorWhite);
    toeGuard.position.set(0, -0.83, 0.12);
    leg.add(toeGuard);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO (White & Cobalt-Blue Light Knight Armor) ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.85, 0);
  root.add(torso);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.114, 0.15, 12), mats.tunicSlate);
  waist.position.y = 0.075;
  waist.scale.set(1.08, 1, 0.8);
  torso.add(waist);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.122, 0.34, 14), mats.armorWhite);
  chest.position.y = 0.31;
  chest.scale.set(1.12, 1, 0.76);
  torso.add(chest);

  // Cobalt-blue chest & back vanguard crest plates
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.045), mats.armorCobalt);
  chestPlate.position.set(0, 0.33, 0.115);
  torso.add(chestPlate);
  const chestGoldCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.18, 0.02), mats.gold);
  chestGoldCrossV.position.set(0, 0.33, 0.142);
  torso.add(chestGoldCrossV);
  const chestGoldCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.026, 0.02), mats.gold);
  chestGoldCrossH.position.set(0, 0.36, 0.142);
  torso.add(chestGoldCrossH);

  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.04), mats.armorCobalt);
  backPlate.position.set(0, 0.32, -0.115);
  torso.add(backPlate);

  // Split white/cobalt knight tunic skirt
  const skirtFront = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.30, 0.02), mats.armorWhite);
  skirtFront.position.set(0, -0.12, 0.105);
  skirtFront.rotation.x = -0.08;
  torso.add(skirtFront);
  const skirtBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.022), mats.armorCobalt);
  skirtBack.position.set(0, -0.14, -0.105);
  skirtBack.rotation.x = 0.12;
  torso.add(skirtBack);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.134, 0.134, 0.05, 14), mats.gold);
  belt.position.y = 0.07;
  belt.scale.set(1.12, 1, 0.84);
  torso.add(belt);

  // === CAPE (Flowing Crimson Vanguard Scarf!) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.48, -0.04);
  torso.add(cape);

  const scarfCollar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.032, 8, 16), mats.crimsonScarf);
  scarfCollar.rotation.x = Math.PI * 0.5;
  cape.add(scarfCollar);

  const scarfTail1 = new THREE.Group();
  scarfTail1.name = 'ScarfTail1';
  scarfTail1.position.set(0.04, -0.02, -0.09);
  cape.add(scarfTail1);
  const tail1Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.38, 0.018), mats.crimsonScarf);
  tail1Mesh.position.set(0, -0.19, -0.06);
  tail1Mesh.rotation.x = 0.28;
  scarfTail1.add(tail1Mesh);

  const scarfTail2 = new THREE.Group();
  scarfTail2.name = 'ScarfTail2';
  scarfTail2.position.set(0, -0.36, -0.11);
  scarfTail1.add(scarfTail2);
  const tail2Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, 0.015), mats.crimsonScarf);
  tail2Mesh.position.set(0, -0.18, -0.05);
  tail2Mesh.rotation.x = 0.22;
  scarfTail2.add(tail2Mesh);
  const tailGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.028, 0.02), mats.gold);
  tailGoldTrim.position.set(0, -0.35, -0.09);
  scarfTail2.add(tailGoldTrim);

  // === HEAD + GOLDEN-CHESTNUT ANIME HAIR (15 sculpted locks) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.53, 0.01);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.10, 10), mats.skin);
  neck.position.y = 0.04;
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.124, 16, 14), mats.skin);
  skull.position.y = 0.195;
  skull.scale.set(0.94, 1.05, 0.96);
  head.add(skull);

  [-1, 1].forEach((side) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.021, 8, 8), mats.white);
    sclera.position.set(side * 0.043, 0.19, 0.11);
    sclera.scale.set(1.18, 0.9, 0.4);
    head.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), mats.eyeBlue);
    iris.position.set(side * 0.043, 0.189, 0.118);
    head.add(iris);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.008, 0.01), mats.hairChestnut);
    brow.position.set(side * 0.044, 0.222, 0.116);
    brow.rotation.z = side * -0.12;
    head.add(brow);
  });

  const hairGroup = new THREE.Group();
  hairGroup.position.set(0, 0.20, -0.008);
  head.add(hairGroup);

  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.138, 16, 14), mats.hairChestnut);
  hairCrown.position.set(0, 0.015, -0.01);
  hairCrown.scale.set(1.04, 1.05, 1.06);
  hairGroup.add(hairCrown);

  const hairSpecs = [
    // Back/nape locks
    { pos: [0, 0.095, -0.10], rot: [-0.26, 0, 0], len: 0.27, w: 0.09, t: 0.04, c: -0.22, hl: false },
    { pos: [-0.06, 0.09, -0.092], rot: [-0.24, -0.32, -0.14], len: 0.26, w: 0.085, t: 0.038, c: -0.2, hl: true },
    { pos: [0.06, 0.09, -0.092], rot: [-0.24, 0.32, 0.14], len: 0.26, w: 0.085, t: 0.038, c: -0.2, hl: false },
    { pos: [-0.10, 0.072, -0.058], rot: [-0.18, -0.78, -0.2], len: 0.24, w: 0.08, t: 0.036, c: -0.18, hl: false },
    { pos: [0.10, 0.072, -0.058], rot: [-0.18, 0.78, 0.2], len: 0.24, w: 0.08, t: 0.036, c: -0.18, hl: true },
    { pos: [0, 0.03, -0.12], rot: [-0.34, 0, 0], len: 0.21, w: 0.088, t: 0.036, c: -0.24, hl: true },
    // Crown windswept locks
    { pos: [-0.04, 0.132, -0.02], rot: [-0.52, -0.4, -0.26], len: 0.22, w: 0.078, t: 0.036, c: -0.24, hl: true },
    { pos: [0.04, 0.132, -0.02], rot: [-0.52, 0.4, 0.26], len: 0.22, w: 0.078, t: 0.036, c: -0.24, hl: false },
    { pos: [-0.09, 0.11, 0.015], rot: [-0.22, -1.1, -0.32], len: 0.20, w: 0.072, t: 0.034, c: -0.2, hl: true },
    { pos: [0.09, 0.11, 0.015], rot: [-0.22, 1.1, 0.32], len: 0.20, w: 0.072, t: 0.034, c: -0.2, hl: false },
    // Sideburns & dynamic bangs
    { pos: [-0.112, 0.045, 0.045], rot: [0.12, -1.25, -0.1], len: 0.19, w: 0.054, t: 0.026, c: 0.14, hl: false },
    { pos: [0.112, 0.045, 0.045], rot: [0.12, 1.25, 0.1], len: 0.19, w: 0.054, t: 0.026, c: 0.14, hl: false },
    { pos: [-0.05, 0.112, 0.088], rot: [0.22, -0.2, 0.2], len: 0.18, w: 0.064, t: 0.028, c: 0.18, hl: false },
    { pos: [0.01, 0.118, 0.095], rot: [0.24, 0.08, 0.14], len: 0.19, w: 0.062, t: 0.028, c: 0.2, hl: true },
    { pos: [0.065, 0.108, 0.084], rot: [0.2, 0.28, -0.18], len: 0.17, w: 0.058, t: 0.026, c: 0.16, hl: false },
  ];
  hairSpecs.forEach((s) => {
    const lock = new THREE.Mesh(
      createCurvedLockGeo(THREE, s.len, s.w, s.t, s.c),
      s.hl ? mats.hairGold : mats.hairChestnut
    );
    lock.position.set(s.pos[0], s.pos[1], s.pos[2]);
    lock.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    hairGroup.add(lock);
  });

  // === ARMS (Light White/Cobalt Pauldrons) ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.215, 0.43, 0);

    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), mats.armorWhite);
    pauldron.scale.set(1.1, 0.85, 1.0);
    arm.add(pauldron);
    const pauldronTrim = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.009, 6, 12), mats.gold);
    pauldronTrim.rotation.x = Math.PI * 0.5;
    pauldronTrim.position.y = -0.022;
    arm.add(pauldronTrim);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.042, 0.23, 10), mats.tunicSlate);
    upper.position.y = -0.135;
    arm.add(upper);

    const bracer = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.23, 10), mats.armorWhite);
    bracer.position.y = -0.35;
    arm.add(bracer);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), mats.armorCobalt);
    hand.position.y = -0.48;
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) + WeaponPivot (sleek scouting dagger/rapier hilt)
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.20, 0, -0.12);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.48, 0.03);
  weaponPivot.rotation.set(Math.PI * 0.40, 0, 0);
  armRight.add(weaponPivot);

  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.16, 8), mats.gold);
  weaponPivot.add(hilt);
  const rapierGuard = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.01, 6, 12), mats.silver);
  rapierGuard.position.y = 0.08;
  weaponPivot.add(rapierGuard);
  const rapierBlade = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.72, 6), mats.silver);
  rapierBlade.position.y = 0.44;
  weaponPivot.add(rapierBlade);

  // Left Arm (+X) raised holding Floating Cyan Holographic Tactical Panel in ShieldPivot!
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.68, 0, 0.14);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(-0.04, -0.46, 0.20);
  shieldPivot.rotation.set(0.45, -0.25, 0);
  armLeft.add(shieldPivot);

  const holoScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), mats.holoPanel);
  shieldPivot.add(holoScreen);
  const holoBarTop = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.014, 0.012), mats.holoFrame);
  holoBarTop.position.y = 0.115;
  shieldPivot.add(holoBarTop);
  const holoBarBot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.014, 0.012), mats.holoFrame);
  holoBarBot.position.y = -0.115;
  shieldPivot.add(holoBarBot);
  const holoBlip = new THREE.Mesh(new THREE.OctahedronGeometry(0.025, 0), mats.holoFrame);
  holoBlip.position.set(0.04, 0.02, 0.02);
  shieldPivot.add(holoBlip);

  root.userData.rig = {
    torso,
    head,
    cape,
    scarfTail1,
    scarfTail2,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
    shieldPivot,
    holoBlip,
  };
}

export function update3D(THREE, root, state) {
  const t = state?.t ?? 0;
  const phase = t * Math.PI * 2;
  const rig = root.userData.rig || {
    torso: root.getObjectByName('Torso'),
    head: root.getObjectByName('Head'),
    scarfTail1: root.getObjectByName('ScarfTail1'),
    scarfTail2: root.getObjectByName('ScarfTail2'),
    shieldPivot: root.getObjectByName('ShieldPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.85 + Math.sin(phase) * 0.015;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.06;
  }
  if (rig.scarfTail1) {
    rig.scarfTail1.rotation.x = 0.14 + Math.sin(phase) * 0.12;
    rig.scarfTail1.rotation.z = Math.cos(phase) * 0.06;
  }
  if (rig.scarfTail2) {
    rig.scarfTail2.rotation.x = 0.10 + Math.sin(phase - 1.0) * 0.16;
  }
  if (rig.shieldPivot) {
    rig.shieldPivot.position.z = 0.20 + Math.sin(phase) * 0.02;
  }
  if (rig.holoBlip) {
    rig.holoBlip.rotation.y = phase;
  }
}
