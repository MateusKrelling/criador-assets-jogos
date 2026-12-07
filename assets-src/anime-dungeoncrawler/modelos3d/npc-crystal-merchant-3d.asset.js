export const meta = {
  id: 'npc-crystal-merchant-3d',
  name: 'Sera, Mercadora de Cristais 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'npc', 'merchant', 'sera', 'crystal'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.46,
    metalness: opts.metalness ?? 0.14,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createCurvedLockGeo(THREE, length, width, thickness, curve = -0.18) {
  const geo = new THREE.CylinderGeometry(width * 0.5, 0.004, length, 6, 8, false);
  geo.translate(0, -length * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = Math.min(1, Math.max(0, -y / length));
    const profile = u < 0.15 ? 0.78 + (u / 0.15) * 0.22 : Math.pow(Math.max(0, 1 - (u - 0.15) / 0.85), 0.7);
    const nx = x * profile;
    const nz = z * (thickness / width) * profile + Math.sin(u * Math.PI * 0.9) * curve * length;
    pos.setXYZ(i, nx, y, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

export function build3D(THREE, root) {
  // Radiant anime crystal merchant palette: silver hair, turquoise & pearl-white dress/cloak, gold filigree, emerald crystal
  const mats = {
    dressWhite: createMat(THREE, '#f8fafc', { roughness: 0.44, metalness: 0.08, side: THREE.DoubleSide }),
    dressTurquoise: createMat(THREE, '#0ea5e9', {
      roughness: 0.4,
      metalness: 0.16,
      emissive: '#0369a1',
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
    }),
    cloakCyan: createMat(THREE, '#38bdf8', {
      roughness: 0.38,
      metalness: 0.14,
      emissive: '#0284c7',
      emissiveIntensity: 0.28,
      side: THREE.DoubleSide,
    }),
    gold: createMat(THREE, '#facc15', {
      roughness: 0.24,
      metalness: 0.84,
      emissive: '#ca8a04',
      emissiveIntensity: 0.2,
    }),
    emeraldGlow: createMat(THREE, '#34d399', {
      roughness: 0.12,
      metalness: 0.25,
      emissive: '#10b981',
      emissiveIntensity: 2.0,
    }),
    boots: createMat(THREE, '#e2e8f0', { roughness: 0.38, metalness: 0.2 }),
    skin: createMat(THREE, '#fde8db', { roughness: 0.54, metalness: 0.02 }),
    hairSilver: createMat(THREE, '#e2e8f0', {
      roughness: 0.32,
      metalness: 0.24,
      emissive: '#94a3b8',
      emissiveIntensity: 0.16,
    }),
    hairPearl: createMat(THREE, '#f8fafc', {
      roughness: 0.26,
      metalness: 0.28,
      emissive: '#bae6fd',
      emissiveIntensity: 0.22,
    }),
    eyeEmerald: createMat(THREE, '#10b981', {
      roughness: 0.14,
      metalness: 0.1,
      emissive: '#34d399',
      emissiveIntensity: 1.7,
    }),
    white: createMat(THREE, '#ffffff', { roughness: 0.22, metalness: 0.02 }),
  };

  // === LEGS (soles strictly at y = 0.000, total height ~1.72u) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.095, 0.80, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.046, 0.38, 12), mats.skin);
    thigh.position.y = -0.19;
    leg.add(thigh);

    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.040, 0.35, 12), mats.boots);
    boot.position.y = -0.56;
    leg.add(boot);
    const bootTrim = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.009, 6, 12), mats.gold);
    bootTrim.rotation.x = Math.PI * 0.5;
    bootTrim.position.y = -0.40;
    leg.add(bootTrim);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.18), mats.boots);
    foot.position.set(0, -0.7725, 0.035);
    leg.add(foot);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO (Slender anime silhouette with bell-shaped turquoise & white dress) ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.80, 0);
  root.add(torso);

  // Bodice (white + turquoise corset + gold filigree)
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.10, 0.14, 12), mats.dressTurquoise);
  waist.position.y = 0.07;
  waist.scale.set(1.06, 1, 0.82);
  torso.add(waist);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.30, 14), mats.dressWhite);
  chest.position.y = 0.28;
  chest.scale.set(1.08, 1, 0.8);
  torso.add(chest);

  const goldRibbon = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 8, 16), mats.gold);
  goldRibbon.rotation.x = Math.PI * 0.5;
  goldRibbon.position.y = 0.06;
  torso.add(goldRibbon);
  const brooch = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), mats.emeraldGlow);
  brooch.position.set(0, 0.35, 0.115);
  torso.add(brooch);

  // Elegant flared bell-skirt (white inner + turquoise overskirt + gold hem)
  const innerSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.30, 0.56, 18, 1, true), mats.dressWhite);
  innerSkirt.position.y = -0.22;
  torso.add(innerSkirt);

  const overSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.118, 0.32, 0.46, 18, 1, true, Math.PI * 0.2, Math.PI * 1.6),
    mats.dressTurquoise
  );
  overSkirt.position.y = -0.17;
  overSkirt.rotation.y = Math.PI;
  torso.add(overSkirt);

  const skirtGoldHem = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.012, 8, 22), mats.gold);
  skirtGoldHem.rotation.x = Math.PI * 0.5;
  skirtGoldHem.position.y = -0.49;
  torso.add(skirtGoldHem);

  // === CAPE (Turquoise & White Shoulder Mantle with Gold Clasp) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.43, -0.09);
  torso.add(cape);

  const capeMantle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.32, 0.58, 14, 1, true, -Math.PI * 0.48, Math.PI * 0.96),
    mats.cloakCyan
  );
  capeMantle.position.set(0, -0.29, -0.02);
  capeMantle.rotation.y = Math.PI;
  cape.add(capeMantle);

  const capeTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.011, 6, 16, Math.PI * 0.96),
    mats.gold
  );
  capeTrim.position.set(0, -0.57, -0.02);
  capeTrim.rotation.x = Math.PI * 0.5;
  capeTrim.rotation.z = Math.PI * 0.52;
  cape.add(capeTrim);

  // === HEAD + LONG FLOWING ANIME SILVER HAIR (16 sculpted cascading locks!) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.48, 0.01);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.10, 10), mats.skin);
  neck.position.y = 0.04;
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.122, 16, 14), mats.skin);
  skull.position.y = 0.19;
  skull.scale.set(0.94, 1.04, 0.95);
  head.add(skull);

  // Large expressive anime emerald eyes
  [-1, 1].forEach((side) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), mats.white);
    sclera.position.set(side * 0.042, 0.185, 0.108);
    sclera.scale.set(1.18, 1.0, 0.4);
    head.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), mats.eyeEmerald);
    iris.position.set(side * 0.042, 0.184, 0.116);
    iris.scale.set(1.0, 1.15, 0.4);
    head.add(iris);
  });

  // Sculpted Long Silver Hair cascading down her back (iconic from behind!)
  const hairGroup = new THREE.Group();
  hairGroup.name = 'SilverHair';
  hairGroup.position.set(0, 0.195, -0.008);
  head.add(hairGroup);

  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.136, 16, 14), mats.hairSilver);
  hairCrown.position.set(0, 0.014, -0.01);
  hairCrown.scale.set(1.04, 1.05, 1.05);
  hairGroup.add(hairCrown);

  // Gold hairband / circlet
  const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.011, 8, 18), mats.gold);
  circlet.position.set(0, 0.07, 0.01);
  circlet.rotation.x = Math.PI * 0.35;
  hairGroup.add(circlet);

  const hairSpecs = [
    // 8 long flowing back strands descending down her back!
    { pos: [0.0, 0.09, -0.105], rot: [-0.14, 0, 0], len: 0.64, w: 0.105, t: 0.042, c: -0.14, hl: true },
    { pos: [-0.058, 0.09, -0.098], rot: [-0.14, -0.26, -0.08], len: 0.62, w: 0.098, t: 0.04, c: -0.14, hl: false },
    { pos: [0.058, 0.09, -0.098], rot: [-0.14, 0.26, 0.08], len: 0.62, w: 0.098, t: 0.04, c: -0.14, hl: false },
    { pos: [-0.102, 0.08, -0.07], rot: [-0.12, -0.62, -0.12], len: 0.56, w: 0.09, t: 0.038, c: -0.12, hl: true },
    { pos: [0.102, 0.08, -0.07], rot: [-0.12, 0.62, 0.12], len: 0.56, w: 0.09, t: 0.038, c: -0.12, hl: true },
    { pos: [-0.03, 0.04, -0.122], rot: [-0.18, -0.12, -0.04], len: 0.58, w: 0.095, t: 0.038, c: -0.16, hl: false },
    { pos: [0.03, 0.04, -0.122], rot: [-0.18, 0.12, 0.04], len: 0.58, w: 0.095, t: 0.038, c: -0.16, hl: true },
    { pos: [0.0, 0.11, -0.08], rot: [-0.22, 0, 0], len: 0.52, w: 0.10, t: 0.036, c: -0.18, hl: true },
    // 4 long face-framing hime-cut side locks
    { pos: [-0.115, 0.06, 0.025], rot: [0.08, -1.25, -0.06], len: 0.36, w: 0.064, t: 0.03, c: 0.1, hl: false },
    { pos: [0.115, 0.06, 0.025], rot: [0.08, 1.25, 0.06], len: 0.36, w: 0.064, t: 0.03, c: 0.1, hl: false },
    { pos: [-0.10, 0.08, 0.065], rot: [0.14, -0.78, -0.06], len: 0.28, w: 0.056, t: 0.026, c: 0.12, hl: true },
    { pos: [0.10, 0.08, 0.065], rot: [0.14, 0.78, 0.06], len: 0.28, w: 0.056, t: 0.026, c: 0.12, hl: true },
    // 4 soft anime bangs
    { pos: [-0.048, 0.11, 0.086], rot: [0.22, -0.16, 0.14], len: 0.16, w: 0.06, t: 0.026, c: 0.16, hl: false },
    { pos: [0.0, 0.115, 0.094], rot: [0.24, 0, 0.05], len: 0.17, w: 0.058, t: 0.026, c: 0.18, hl: true },
    { pos: [0.048, 0.11, 0.086], rot: [0.22, 0.16, -0.14], len: 0.16, w: 0.06, t: 0.026, c: 0.16, hl: false },
    { pos: [0.082, 0.098, 0.075], rot: [0.18, 0.38, -0.18], len: 0.16, w: 0.052, t: 0.024, c: 0.14, hl: true },
  ];
  hairSpecs.forEach((s) => {
    const lock = new THREE.Mesh(
      createCurvedLockGeo(THREE, s.len, s.w, s.t, s.c),
      s.hl ? mats.hairPearl : mats.hairSilver
    );
    lock.position.set(s.pos[0], s.pos[1], s.pos[2]);
    lock.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    hairGroup.add(lock);
  });

  // === ARMS ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.185, 0.39, 0);

    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), mats.dressWhite);
    arm.add(puff);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.22, 10), mats.dressWhite);
    upper.position.y = -0.12;
    arm.add(upper);

    const sleeveFlare = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.055, 0.22, 10), mats.dressTurquoise);
    sleeveFlare.position.y = -0.32;
    arm.add(sleeveFlare);
    const sleeveGold = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 6, 12), mats.gold);
    sleeveGold.rotation.x = Math.PI * 0.5;
    sleeveGold.position.y = -0.42;
    arm.add(sleeveGold);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), mats.skin);
    hand.position.y = -0.45;
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) raised gracefully with Floating Emerald Crystal in WeaponPivot!
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.62, 0, -0.14);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.46, 0.14);
  armRight.add(weaponPivot);

  const crystalCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), mats.emeraldGlow);
  crystalCore.scale.set(0.72, 1.35, 0.72);
  weaponPivot.add(crystalCore);

  const crystalHalo = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.009, 6, 18), mats.gold);
  crystalHalo.rotation.x = Math.PI * 0.38;
  weaponPivot.add(crystalHalo);

  // Left Arm (+X) + ShieldPivot (crystal pouch / charm)
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.18, 0, 0.14);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.04, -0.38, 0.02);
  armLeft.add(shieldPivot);

  const charm = new THREE.Mesh(new THREE.OctahedronGeometry(0.035, 0), mats.emeraldGlow);
  shieldPivot.add(charm);

  root.userData.rig = {
    torso,
    head,
    cape,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
    shieldPivot,
    crystalCore,
    crystalHalo,
  };
}

export function update3D(THREE, root, state) {
  const t = state?.t ?? 0;
  const phase = t * Math.PI * 2;
  const rig = root.userData.rig || {
    torso: root.getObjectByName('Torso'),
    head: root.getObjectByName('Head'),
    cape: root.getObjectByName('Cape'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.80 + Math.sin(phase) * 0.014;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.05;
  }
  if (rig.cape) {
    rig.cape.rotation.x = 0.05 + Math.sin(phase - 0.5) * 0.05;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.position.y = -0.46 + Math.sin(phase) * 0.035;
    rig.weaponPivot.rotation.y = phase;
  }
  if (rig.crystalHalo) {
    rig.crystalHalo.rotation.z = -phase;
  }
}
