export const meta = {
  id: 'hero-swordsman-3d',
  name: 'Hero Swordsman 3D (Aincrad)',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'hero', 'swordsman'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.12,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createSwordBladeGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.042, 0.04);
  shape.lineTo(0.032, 0.78);
  shape.lineTo(0, 0.96);
  shape.lineTo(-0.032, 0.78);
  shape.lineTo(-0.042, 0.04);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.007,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.007);
  return geo;
}

function createCrossguardGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.025);
  shape.lineTo(0.14, 0.01);
  shape.lineTo(0.16, 0.055);
  shape.lineTo(0.05, 0.035);
  shape.lineTo(0, 0.05);
  shape.lineTo(-0.05, 0.035);
  shape.lineTo(-0.16, 0.055);
  shape.lineTo(-0.14, 0.01);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.016);
  return geo;
}

function createPauldronGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.09, 0.05);
  shape.lineTo(0.09, 0.05);
  shape.lineTo(0.12, -0.05);
  shape.lineTo(0, -0.10);
  shape.lineTo(-0.12, -0.05);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function build3D(THREE, root) {
  const mats = {
    coatDark: createMat(THREE, '#111827', { roughness: 0.62, metalness: 0.12 }),
    coatSlate: createMat(THREE, '#1e293b', { roughness: 0.52, metalness: 0.2 }),
    leather: createMat(THREE, '#0f172a', { roughness: 0.68, metalness: 0.1 }),
    silver: createMat(THREE, '#cbd5e1', { roughness: 0.25, metalness: 0.82 }),
    bladeSteel: createMat(THREE, '#e2e8f0', {
      roughness: 0.18,
      metalness: 0.88,
      emissive: '#38bdf8',
      emissiveIntensity: 0.18,
    }),
    cyanGlow: createMat(THREE, '#38bdf8', {
      roughness: 0.2,
      metalness: 0.3,
      emissive: '#0ea5e9',
      emissiveIntensity: 1.7,
    }),
    eyeGlow: createMat(THREE, '#7dd3fc', {
      roughness: 0.15,
      metalness: 0.1,
      emissive: '#38bdf8',
      emissiveIntensity: 2.1,
    }),
    skin: createMat(THREE, '#fde6d8', { roughness: 0.6, metalness: 0.02 }),
    hair: createMat(THREE, '#0f172a', { roughness: 0.45, metalness: 0.18 }),
    hairHighlight: createMat(THREE, '#1e293b', { roughness: 0.4, metalness: 0.22 }),
    white: createMat(THREE, '#f8fafc', { roughness: 0.3, metalness: 0.05 }),
  };

  // === LEGS (soles strictly at y = 0) ===
  function buildLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 0.88, 0);

    // Thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.072, 0.40, 10), mats.coatSlate);
    thigh.position.set(0, -0.20, 0);
    leg.add(thigh);

    // Knee armor plate
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 1), mats.coatDark);
    knee.scale.set(0.95, 1.05, 0.78);
    knee.position.set(0, -0.42, 0.032);
    leg.add(knee);

    const kneeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.016, 0.02), mats.cyanGlow);
    kneeTrim.position.set(0, -0.40, 0.082);
    leg.add(kneeTrim);

    // Shin / tall boot shaft
    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.062, 0.39, 10), mats.leather);
    bootShaft.position.set(0, -0.63, -0.005);
    leg.add(bootShaft);

    // Boot cuff & silver strap
    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.074, 0.06, 10), mats.coatSlate);
    bootCuff.position.set(0, -0.47, 0);
    leg.add(bootCuff);

    const bootStrap = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.010, 6, 12), mats.silver);
    bootStrap.rotation.x = Math.PI / 2;
    bootStrap.position.set(0, -0.58, -0.005);
    leg.add(bootStrap);

    // Foot upper
    const footUpper = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.065, 0.21), mats.leather);
    footUpper.position.set(0, -0.822, 0.042);
    leg.add(footUpper);

    // Tapered toe cap
    const toeCap = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.085, 6), mats.coatSlate);
    toeCap.rotation.x = Math.PI / 2;
    toeCap.scale.set(0.95, 1, 0.58);
    toeCap.position.set(0, -0.835, 0.165);
    leg.add(toeCap);

    // Flat sole anchored at world y = 0.00 (local y = -0.88 + 0.015 = -0.865)
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.03, 0.25), mats.coatDark);
    sole.position.set(0, -0.865, 0.048);
    leg.add(sole);

    return leg;
  }

  const legRight = buildLeg('LegRight', -0.13);
  const legLeft = buildLeg('LegLeft', 0.13);
  root.add(legRight, legLeft);

  // === TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.88, 0);
  root.add(torso);

  // Pelvis & Belt
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.14, 10), mats.coatDark);
  pelvis.scale.set(1.12, 1, 0.78);
  pelvis.position.set(0, 0.04, 0);
  torso.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.158, 0.065, 10), mats.leather);
  belt.scale.set(1.12, 1, 0.82);
  belt.position.set(0, 0.10, 0);
  torso.add(belt);

  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.07, 0.03), mats.silver);
  beltBuckle.position.set(0, 0.10, 0.128);
  torso.add(beltBuckle);

  const beltGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), mats.cyanGlow);
  beltGem.position.set(0, 0.10, 0.148);
  torso.add(beltGem);

  // Front & side coat tails (split long obsidian coat)
  function addCoatPanel(x, z, rotY, rotZ, width, height) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.024), mats.coatDark);
    panel.position.set(x, -height * 0.5 + 0.06, z);
    panel.rotation.set(0.06, rotY, rotZ);
    torso.add(panel);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(width + 0.006, 0.018, 0.028), mats.cyanGlow);
    trim.position.set(0, -height * 0.46, 0);
    panel.add(trim);
  }
  addCoatPanel(-0.14, 0.10, 0.25, -0.09, 0.15, 0.54);
  addCoatPanel(0.14, 0.10, -0.25, 0.09, 0.15, 0.54);
  addCoatPanel(-0.185, -0.02, 1.38, -0.08, 0.17, 0.58);
  addCoatPanel(0.185, -0.02, -1.38, 0.08, 0.17, 0.58);

  // Heroic V-tapered Chest
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.142, 0.42, 10), mats.coatDark);
  chest.scale.set(1.1, 1, 0.72);
  chest.position.set(0, 0.34, 0);
  torso.add(chest);

  // Inner chest vest & cyan vertical trims
  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.03), mats.coatSlate);
  vest.position.set(0, 0.34, 0.132);
  torso.add(vest);

  for (const side of [-1, 1]) {
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.38, 0.025), mats.coatSlate);
    lapel.position.set(side * 0.105, 0.34, 0.14);
    lapel.rotation.z = -side * 0.12;
    torso.add(lapel);

    const cyanTrim = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.36, 0.015), mats.cyanGlow);
    cyanTrim.position.set(side * 0.085, 0.34, 0.155);
    cyanTrim.rotation.z = -side * 0.12;
    torso.add(cyanTrim);
  }

  // Silver diagonal bandolier across chest
  const bandolier = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.48, 0.025), mats.silver);
  bandolier.position.set(0, 0.34, 0.155);
  bandolier.rotation.z = -0.62;
  torso.add(bandolier);

  const bandolierBack = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.46, 0.022), mats.silver);
  bandolierBack.position.set(0, 0.34, -0.142);
  bandolierBack.rotation.z = 0.62;
  torso.add(bandolierBack);

  const chestClasp = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.032), mats.silver);
  chestClasp.position.set(0.02, 0.38, 0.165);
  chestClasp.rotation.z = -0.62;
  torso.add(chestClasp);

  // High Anime Standing Collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.138, 0.11, 10, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    mats.coatDark
  );
  collar.material = createMat(THREE, '#111827', { roughness: 0.58, metalness: 0.15, side: THREE.DoubleSide });
  collar.position.set(0, 0.56, -0.01);
  collar.rotation.y = Math.PI;
  torso.add(collar);

  const collarRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.124, 0.008, 6, 16, Math.PI * 1.5),
    mats.cyanGlow
  );
  collarRim.rotation.x = Math.PI / 2;
  collarRim.rotation.z = Math.PI * 0.75;
  collarRim.position.set(0, 0.612, -0.01);
  torso.add(collarRim);

  // === CAPE (3 articulated segments on back) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.53, -0.135);
  torso.add(cape);

  const capeSeg1 = new THREE.Group();
  capeSeg1.name = 'CapeSeg1';
  const seg1Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.028), mats.coatDark);
  seg1Mesh.position.set(0, -0.18, -0.01);
  capeSeg1.add(seg1Mesh);
  cape.add(capeSeg1);

  const capeSeg2 = new THREE.Group();
  capeSeg2.name = 'CapeSeg2';
  capeSeg2.position.set(0, -0.35, -0.01);
  const seg2Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.36, 0.024), mats.coatDark);
  seg2Mesh.position.set(0, -0.18, 0);
  capeSeg2.add(seg2Mesh);
  capeSeg1.add(capeSeg2);

  const capeSeg3 = new THREE.Group();
  capeSeg3.name = 'CapeSeg3';
  capeSeg3.position.set(0, -0.35, 0);
  const seg3Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.020), mats.coatDark);
  seg3Mesh.position.set(0, -0.17, 0);
  capeSeg3.add(seg3Mesh);

  const capeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.545, 0.022, 0.026), mats.cyanGlow);
  capeTrim.position.set(0, -0.325, 0);
  capeSeg3.add(capeTrim);
  capeSeg2.add(capeSeg3);

  // === HEAD (Anime stylized proportions & spiky 3D hair) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.57, 0.01);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.09, 8), mats.skin);
  neck.position.set(0, 0.03, 0);
  head.add(neck);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.128, 14, 12), mats.skin);
  cranium.scale.set(0.94, 1.04, 0.96);
  cranium.position.set(0, 0.165, 0.005);
  head.add(cranium);

  // Anime pointed chin
  const chin = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.09, 8), mats.skin);
  chin.rotation.x = Math.PI;
  chin.scale.set(1.0, 1.0, 0.85);
  chin.position.set(0, 0.075, 0.025);
  head.add(chin);

  // Expressive luminous cyan anime eyes
  for (const side of [-1, 1]) {
    const eyeWhite = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.028, 0.012), mats.white);
    eyeWhite.position.set(side * 0.046, 0.155, 0.116);
    eyeWhite.rotation.y = side * 0.2;
    head.add(eyeWhite);

    const iris = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, 0.014), mats.eyeGlow);
    iris.position.set(side * 0.045, 0.154, 0.120);
    iris.rotation.y = side * 0.2;
    head.add(iris);

    const lash = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.008, 0.016), mats.hair);
    lash.position.set(side * 0.046, 0.171, 0.121);
    lash.rotation.y = side * 0.2;
    lash.rotation.z = -side * 0.08;
    head.add(lash);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.009, 0.012), mats.hair);
    brow.position.set(side * 0.046, 0.190, 0.120);
    brow.rotation.y = side * 0.18;
    brow.rotation.z = -side * 0.16;
    head.add(brow);
  }

  // Hair base dome
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.138, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
    mats.hair
  );
  hairCap.position.set(0, 0.175, -0.006);
  hairCap.rotation.x = -0.18;
  head.add(hairCap);

  // Spiky 3D hair locks (cones flattened & angled for anime silhouette up to y ~ 1.85)
  const hairSpikes = [
    // Front bangs
    { pos: [0.0, 0.21, 0.115], rot: [2.55, 0, 0.06], scale: [0.65, 1.0, 0.35], r: 0.036, h: 0.13 },
    { pos: [-0.048, 0.215, 0.105], rot: [2.52, -0.25, -0.18], scale: [0.7, 1.0, 0.35], r: 0.038, h: 0.14 },
    { pos: [0.052, 0.215, 0.102], rot: [2.50, 0.28, 0.22], scale: [0.7, 1.0, 0.35], r: 0.038, h: 0.135 },
    // Side locks framing face
    { pos: [-0.115, 0.17, 0.045], rot: [2.85, -0.4, -0.22], scale: [0.55, 1.0, 0.45], r: 0.042, h: 0.17 },
    { pos: [0.115, 0.17, 0.045], rot: [2.85, 0.4, 0.22], scale: [0.55, 1.0, 0.45], r: 0.042, h: 0.17 },
    // Crown & top dynamic spikes (reaching world y ~ 1.85)
    { pos: [0.0, 0.31, -0.01], rot: [-0.28, 0, 0.08], scale: [0.75, 1.0, 0.55], r: 0.055, h: 0.17 },
    { pos: [-0.065, 0.295, -0.02], rot: [-0.32, 0, 0.42], scale: [0.7, 1.0, 0.55], r: 0.052, h: 0.16 },
    { pos: [0.068, 0.295, -0.02], rot: [-0.30, 0, -0.45], scale: [0.7, 1.0, 0.55], r: 0.052, h: 0.16 },
    // Back spikes
    { pos: [0.0, 0.255, -0.115], rot: [-1.15, 0, 0], scale: [0.85, 1.0, 0.5], r: 0.06, h: 0.18 },
    { pos: [-0.075, 0.22, -0.105], rot: [-1.25, -0.35, 0.3], scale: [0.75, 1.0, 0.5], r: 0.055, h: 0.17 },
    { pos: [0.075, 0.22, -0.105], rot: [-1.25, 0.35, -0.3], scale: [0.75, 1.0, 0.5], r: 0.055, h: 0.17 },
    { pos: [-0.05, 0.14, -0.115], rot: [-2.1, -0.2, 0.18], scale: [0.7, 1.0, 0.45], r: 0.052, h: 0.16 },
    { pos: [0.05, 0.14, -0.115], rot: [-2.1, 0.2, -0.18], scale: [0.7, 1.0, 0.45], r: 0.052, h: 0.16 },
  ];

  hairSpikes.forEach((sp, i) => {
    const mesh = new THREE.Mesh(
      new THREE.ConeGeometry(sp.r, sp.h, 5),
      i % 3 === 0 ? mats.hairHighlight : mats.hair
    );
    mesh.position.set(...sp.pos);
    mesh.rotation.set(...sp.rot);
    mesh.scale.set(...sp.scale);
    head.add(mesh);
  });

  // === ARMS ===
  const pauldronGeo = createPauldronGeo(THREE);

  function buildArm(name, side) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(side * 0.265, 0.48, 0);

    // Beveled Pauldron
    const pauldron = new THREE.Mesh(pauldronGeo, mats.coatSlate);
    pauldron.position.set(side * 0.03, 0.03, 0);
    pauldron.rotation.z = -side * 0.25;
    arm.add(pauldron);

    const pauldronTrim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.15), mats.cyanGlow);
    pauldronTrim.position.set(side * 0.035, -0.025, 0);
    pauldronTrim.rotation.z = -side * 0.25;
    arm.add(pauldronTrim);

    // Upper sleeve
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.054, 0.28, 8), mats.coatDark);
    upper.position.set(0, -0.14, 0);
    arm.add(upper);

    // Forearm & armored bracer
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.048, 0.26, 8), mats.leather);
    forearm.position.set(0, -0.39, 0.025);
    forearm.rotation.x = -0.18;
    arm.add(forearm);

    const bracerRing = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 6, 10), mats.cyanGlow);
    bracerRing.rotation.x = Math.PI / 2 - 0.18;
    bracerRing.position.set(0, -0.33, 0.015);
    arm.add(bracerRing);

    // Gloved hand
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.085, 0.075), mats.leather);
    hand.position.set(0, -0.535, 0.052);
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) holds Longsword in WeaponPivot
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.22, 0, -0.10);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.54, 0.06);
  // Hold sword forward & slightly angled up/outward so tip stays well above y = 0
  weaponPivot.rotation.set(Math.PI * 0.36, 0, 0.08);
  armRight.add(weaponPivot);

  // Longsword (Aincrad Elucidator-inspired)
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), mats.silver);
  pommel.position.set(0, -0.16, 0);
  weaponPivot.add(pommel);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.19, 8), mats.leather);
  grip.position.set(0, -0.05, 0);
  weaponPivot.add(grip);

  const crossguard = new THREE.Mesh(createCrossguardGeo(THREE), mats.coatSlate);
  crossguard.position.set(0, 0.055, 0);
  weaponPivot.add(crossguard);

  const guardGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), mats.cyanGlow);
  guardGem.scale.set(0.8, 1.2, 0.9);
  guardGem.position.set(0, 0.072, 0);
  weaponPivot.add(guardGem);

  const blade = new THREE.Mesh(createSwordBladeGeo(THREE), mats.bladeSteel);
  blade.position.set(0, 0.085, 0);
  weaponPivot.add(blade);

  const bladeCore = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.62, 0.022), mats.cyanGlow);
  bladeCore.position.set(0, 0.42, 0);
  weaponPivot.add(bladeCore);

  // Left Arm (+X) with ShieldPivot on forearm
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.14, 0, 0.10);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.055, -0.40, 0.03);
  armLeft.add(shieldPivot);

  // Sleek forearm vambrace buckler accent
  const vambrace = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.18, 0.085), mats.coatSlate);
  shieldPivot.add(vambrace);
  const vambraceGlow = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.12, 0.016), mats.cyanGlow);
  shieldPivot.add(vambraceGlow);

  root.userData.rig = {
    torso,
    head,
    cape,
    capeSeg1,
    capeSeg2,
    capeSeg3,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
    shieldPivot,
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
    capeSeg3: root.getObjectByName('CapeSeg3'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.88 + Math.sin(phase) * 0.016;
    rig.torso.rotation.x = Math.sin(phase) * 0.025;
  }
  if (rig.head) {
    rig.head.rotation.x = -Math.sin(phase) * 0.03;
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.04;
  }
  if (rig.capeSeg1) {
    rig.capeSeg1.rotation.x = 0.12 + Math.sin(phase) * 0.06;
  }
  if (rig.capeSeg2) {
    rig.capeSeg2.rotation.x = 0.08 + Math.sin(phase - 0.85) * 0.09;
  }
  if (rig.capeSeg3) {
    rig.capeSeg3.rotation.x = 0.06 + Math.sin(phase - 1.7) * 0.12;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.22 + Math.sin(phase) * 0.045;
    rig.armRight.rotation.z = -0.10 - Math.cos(phase) * 0.02;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.14 - Math.sin(phase) * 0.035;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.36 + Math.sin(phase - 0.4) * 0.05;
  }
}
