export const meta = {
  id: 'npc-blacksmith-3d',
  name: 'Garrick, Ferreiro de Ferroluz 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'npc', 'blacksmith', 'garrick'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.5,
    metalness: opts.metalness ?? 0.12,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createCurvedLockGeo(THREE, length, width, thickness, curve = 0.22) {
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
  // Warm anime blacksmith palette: auburn/redhead hair, crisp cream shirt, caramel leather apron, gold buckles
  const mats = {
    shirt: createMat(THREE, '#f1f5f9', { roughness: 0.55, metalness: 0.04 }),
    shirtShadow: createMat(THREE, '#cbd5e1', { roughness: 0.55, metalness: 0.05 }),
    apronMain: createMat(THREE, '#92400e', { roughness: 0.58, metalness: 0.08 }),
    apronLight: createMat(THREE, '#b45309', { roughness: 0.52, metalness: 0.1 }),
    pants: createMat(THREE, '#334155', { roughness: 0.54, metalness: 0.08 }),
    boots: createMat(THREE, '#451a03', { roughness: 0.5, metalness: 0.15 }),
    gold: createMat(THREE, '#facc15', {
      roughness: 0.26,
      metalness: 0.82,
      emissive: '#b45309',
      emissiveIntensity: 0.18,
    }),
    steel: createMat(THREE, '#94a3b8', { roughness: 0.24, metalness: 0.85 }),
    forgeGlow: createMat(THREE, '#fb923c', {
      roughness: 0.16,
      metalness: 0.2,
      emissive: '#f97316',
      emissiveIntensity: 2.0,
    }),
    wood: createMat(THREE, '#78350f', { roughness: 0.65, metalness: 0.04 }),
    skin: createMat(THREE, '#f6d2bd', { roughness: 0.56, metalness: 0.02 }),
    hairBase: createMat(THREE, '#b45309', {
      roughness: 0.4,
      metalness: 0.15,
      emissive: '#9a3412',
      emissiveIntensity: 0.16,
    }),
    hairHighlight: createMat(THREE, '#f59e0b', {
      roughness: 0.34,
      metalness: 0.2,
      emissive: '#d97706',
      emissiveIntensity: 0.22,
    }),
    eyeAmber: createMat(THREE, '#f59e0b', {
      roughness: 0.16,
      metalness: 0.1,
      emissive: '#d97706',
      emissiveIntensity: 1.4,
    }),
    white: createMat(THREE, '#ffffff', { roughness: 0.25, metalness: 0.02 }),
  };

  // === LEGS (soles strictly at y = 0.000, height ~1.85u) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.125, 0.86, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.066, 0.42, 12), mats.pants);
    thigh.position.y = -0.21;
    leg.add(thigh);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.36, 12), mats.boots);
    shin.position.y = -0.60;
    leg.add(shin);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.072, 0.055, 12), mats.apronLight);
    bootCuff.position.y = -0.45;
    leg.add(bootCuff);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.07, 0.22), mats.boots);
    foot.position.set(0, -0.825, 0.042);
    leg.add(foot);
    const bootBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.028, 0.025), mats.gold);
    bootBuckle.position.set(0, -0.78, 0.10);
    leg.add(bootBuckle);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.86, 0);
  root.add(torso);

  // Crisp light linen shirt torso (athletic anime blacksmith build)
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.145, 0.48, 14), mats.shirt);
  chest.position.y = 0.26;
  chest.scale.set(1.14, 1, 0.78);
  torso.add(chest);

  // Caramel leather smithing apron (front bib + waist wrap + gold buckles!)
  const apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.04), mats.apronMain);
  apronBib.position.set(0, 0.28, 0.138);
  torso.add(apronBib);
  const apronPocket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.025), mats.apronLight);
  apronPocket.position.set(0, 0.20, 0.162);
  torso.add(apronPocket);

  // Leather shoulder straps crossing the back with gold buckles
  [-1, 1].forEach((s) => {
    const frontStrap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.20, 0.022), mats.apronLight);
    frontStrap.position.set(s * 0.095, 0.43, 0.135);
    torso.add(frontStrap);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.042, 0.03), mats.gold);
    buckle.position.set(s * 0.095, 0.38, 0.145);
    torso.add(buckle);

    const backStrap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.44, 0.022), mats.apronMain);
    backStrap.position.set(0, 0.29, -0.142);
    backStrap.rotation.z = s * 0.52;
    torso.add(backStrap);
  });

  // Heavy tool belt with gold buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.062, 14), mats.apronMain);
  belt.position.y = 0.07;
  belt.scale.set(1.14, 1, 0.84);
  torso.add(belt);
  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.062, 0.032), mats.gold);
  beltBuckle.position.set(0, 0.07, 0.138);
  torso.add(beltBuckle);

  // === CAPE / APRON LOWER FLAP & BACK LEATHER SASH ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.06, 0);
  torso.add(cape);

  const apronSkirtFront = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.44, 0.026), mats.apronMain);
  apronSkirtFront.position.set(0, -0.22, 0.125);
  apronSkirtFront.rotation.x = -0.08;
  cape.add(apronSkirtFront);
  const apronTrim = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.035, 0.03), mats.gold);
  apronTrim.position.set(0, -0.42, 0.142);
  cape.add(apronTrim);

  // Short smithing half-cloak / leather back tabard
  const backFlap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.022), mats.apronLight);
  backFlap.position.set(0, -0.17, -0.125);
  backFlap.rotation.x = 0.12;
  cape.add(backFlap);

  // === HEAD + SPIKY ANIME REDHEAD HAIR (15 sculpted locks) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.56, 0.01);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.064, 0.11, 10), mats.skin);
  neck.position.y = 0.04;
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.132, 16, 14), mats.skin);
  skull.position.y = 0.20;
  skull.scale.set(0.96, 1.04, 0.96);
  head.add(skull);

  // Expressive anime eyes + friendly smile brow
  [-1, 1].forEach((side) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.021, 8, 8), mats.white);
    sclera.position.set(side * 0.045, 0.195, 0.115);
    sclera.scale.set(1.15, 0.88, 0.4);
    head.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), mats.eyeAmber);
    iris.position.set(side * 0.045, 0.194, 0.122);
    head.add(iris);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.01, 0.012), mats.hairBase);
    brow.position.set(side * 0.046, 0.228, 0.12);
    brow.rotation.z = side * -0.1;
    head.add(brow);
  });

  // Sculpted Spiky Anime Redhead Hair (15 curved locks + full crown dome)
  const hairGroup = new THREE.Group();
  hairGroup.position.set(0, 0.205, -0.008);
  head.add(hairGroup);

  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), mats.hairBase);
  hairCrown.position.set(0, 0.018, -0.01);
  hairCrown.scale.set(1.04, 1.05, 1.06);
  hairGroup.add(hairCrown);

  // Blacksmith headband
  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.016, 8, 18), mats.apronMain);
  headband.position.set(0, 0.055, 0.0);
  headband.rotation.x = Math.PI * 0.48;
  hairGroup.add(headband);

  const hairSpecs = [
    // Back/nape spiky locks
    { pos: [0, 0.10, -0.10], rot: [-0.36, 0, 0], len: 0.25, w: 0.09, t: 0.044, c: -0.25, hl: false },
    { pos: [-0.065, 0.095, -0.09], rot: [-0.32, -0.35, -0.18], len: 0.24, w: 0.085, t: 0.042, c: -0.24, hl: true },
    { pos: [0.065, 0.095, -0.09], rot: [-0.32, 0.35, 0.18], len: 0.24, w: 0.085, t: 0.042, c: -0.24, hl: false },
    { pos: [-0.11, 0.075, -0.055], rot: [-0.24, -0.82, -0.26], len: 0.22, w: 0.08, t: 0.04, c: -0.22, hl: true },
    { pos: [0.11, 0.075, -0.055], rot: [-0.24, 0.82, 0.26], len: 0.22, w: 0.08, t: 0.04, c: -0.22, hl: false },
    { pos: [0, 0.03, -0.12], rot: [-0.42, 0, 0], len: 0.20, w: 0.09, t: 0.04, c: -0.26, hl: true },
    // Upward/swept anime spikes on top of crown
    { pos: [0, 0.145, 0.0], rot: [-0.85, 0, 0.08], len: 0.22, w: 0.082, t: 0.042, c: -0.3, hl: true },
    { pos: [-0.065, 0.135, 0.01], rot: [-0.72, -0.45, -0.45], len: 0.21, w: 0.076, t: 0.038, c: -0.28, hl: false },
    { pos: [0.065, 0.135, 0.01], rot: [-0.72, 0.45, 0.45], len: 0.21, w: 0.076, t: 0.038, c: -0.28, hl: true },
    { pos: [-0.095, 0.11, 0.03], rot: [-0.35, -1.05, -0.4], len: 0.19, w: 0.072, t: 0.036, c: -0.22, hl: false },
    { pos: [0.095, 0.11, 0.03], rot: [-0.35, 1.05, 0.4], len: 0.19, w: 0.072, t: 0.036, c: -0.22, hl: true },
    // Sideburns & spiky bangs
    { pos: [-0.115, 0.04, 0.05], rot: [0.1, -1.25, -0.1], len: 0.16, w: 0.054, t: 0.028, c: 0.15, hl: false },
    { pos: [0.115, 0.04, 0.05], rot: [0.1, 1.25, 0.1], len: 0.16, w: 0.054, t: 0.028, c: 0.15, hl: false },
    { pos: [-0.045, 0.115, 0.092], rot: [0.24, -0.18, 0.22], len: 0.15, w: 0.065, t: 0.03, c: 0.2, hl: true },
    { pos: [0.048, 0.115, 0.092], rot: [0.24, 0.22, -0.2], len: 0.15, w: 0.065, t: 0.03, c: 0.2, hl: false },
  ];
  hairSpecs.forEach((s) => {
    const lock = new THREE.Mesh(
      createCurvedLockGeo(THREE, s.len, s.w, s.t, s.c),
      s.hl ? mats.hairHighlight : mats.hairBase
    );
    lock.position.set(s.pos[0], s.pos[1], s.pos[2]);
    lock.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    hairGroup.add(lock);
  });

  // === ARMS (Rolled shirt sleeves + muscular forearms + smithing gloves) ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.255, 0.44, 0);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), mats.shirt);
    arm.add(shoulder);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.060, 0.18, 10), mats.shirt);
    sleeve.position.y = -0.10;
    arm.add(sleeve);
    const rolledCuff = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.016, 6, 12), mats.shirtShadow);
    rolledCuff.rotation.x = Math.PI * 0.5;
    rolledCuff.position.y = -0.19;
    arm.add(rolledCuff);

    // Forearm (skin + leather smithing bracer)
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.26, 10), mats.skin);
    forearm.position.y = -0.32;
    arm.add(forearm);
    const bracer = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.048, 0.14, 10), mats.apronMain);
    bracer.position.y = -0.39;
    arm.add(bracer);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), mats.apronLight);
    hand.position.y = -0.49;
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) + WeaponPivot with Glowing Forge Hammer
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.32, 0, -0.14);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.49, 0.03);
  weaponPivot.rotation.set(Math.PI * 0.42, 0, 0);
  armRight.add(weaponPivot);

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.62, 10), mats.wood);
  handle.position.y = 0.22;
  weaponPivot.add(handle);

  const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.28), mats.steel);
  hammerHead.position.y = 0.52;
  weaponPivot.add(hammerHead);
  const hammerEmber = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 0.30), mats.forgeGlow);
  hammerEmber.position.y = 0.52;
  weaponPivot.add(hammerEmber);
  const hammerRing = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.155, 0.04), mats.gold);
  hammerRing.position.y = 0.52;
  weaponPivot.add(hammerRing);

  // Left Arm (+X) + ShieldPivot (tongs / heat-shield bracer)
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.18, 0, 0.14);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.055, -0.38, 0.02);
  armLeft.add(shieldPivot);

  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.09), mats.gold);
  shieldPivot.add(guard);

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
  };
}

export function update3D(THREE, root, state) {
  const t = state?.t ?? 0;
  const phase = t * Math.PI * 2;
  const rig = root.userData.rig || {
    torso: root.getObjectByName('Torso'),
    head: root.getObjectByName('Head'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.86 + Math.sin(phase) * 0.015;
    rig.torso.rotation.x = Math.sin(phase) * 0.02;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.06;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.32 + Math.sin(phase) * 0.08;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.18 - Math.sin(phase) * 0.04;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.42 + Math.sin(phase - 0.3) * 0.06;
  }
}
