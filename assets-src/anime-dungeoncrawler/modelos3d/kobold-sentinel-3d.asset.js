export const meta = {
  id: 'kobold-sentinel-3d',
  name: 'Kobold Sentinel 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'kobold', 'enemy', 'sentinel'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.2,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createSpearTipGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.055, 0.06);
  shape.lineTo(0.036, 0.14);
  shape.lineTo(0, 0.36);
  shape.lineTo(-0.036, 0.14);
  shape.lineTo(-0.055, 0.06);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -0.008);
  return geo;
}

export function build3D(THREE, root) {
  const mats = {
    fur: createMat(THREE, '#475569', { roughness: 0.75, metalness: 0.05 }),
    furLight: createMat(THREE, '#64748b', { roughness: 0.72, metalness: 0.05 }),
    furDark: createMat(THREE, '#334155', { roughness: 0.8, metalness: 0.05 }),
    iron: createMat(THREE, '#475569', { roughness: 0.38, metalness: 0.78 }),
    ironBright: createMat(THREE, '#94a3b8', { roughness: 0.28, metalness: 0.85 }),
    tunic: createMat(THREE, '#1e3a5f', { roughness: 0.68, metalness: 0.08 }),
    bronze: createMat(THREE, '#b45309', { roughness: 0.35, metalness: 0.75 }),
    wood: createMat(THREE, '#4a2e1b', { roughness: 0.72, metalness: 0.05 }),
    eyeGlow: createMat(THREE, '#f97316', {
      roughness: 0.15,
      emissive: '#ea580c',
      emissiveIntensity: 2.1,
    }),
    spearGlow: createMat(THREE, '#e0f2fe', {
      roughness: 0.18,
      metalness: 0.85,
      emissive: '#38bdf8',
      emissiveIntensity: 1.25,
    }),
    claw: createMat(THREE, '#cbd5e1', { roughness: 0.35, metalness: 0.25 }),
  };

  // === LEGS (armored sturdy stance, feet strictly at y = 0) ===
  function buildLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 0.72, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.080, 0.34, 8), mats.fur);
    thigh.position.set(0, -0.17, 0);
    leg.add(thigh);

    // Knee guard
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 1), mats.iron);
    knee.scale.set(1.0, 1.0, 0.75);
    knee.position.set(0, -0.35, 0.045);
    leg.add(knee);

    // Iron greave
    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.066, 0.32, 8), mats.iron);
    greave.position.set(0, -0.52, 0);
    leg.add(greave);

    const greaveTrim = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.011, 6, 10), mats.bronze);
    greaveTrim.rotation.x = Math.PI / 2;
    greaveTrim.position.set(0, -0.40, 0);
    leg.add(greaveTrim);

    // Armored sabaton / paw anchored at world y = 0 (local y = -0.72 + 0.03 = -0.69)
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.06, 0.22), mats.iron);
    foot.position.set(0, -0.69, 0.045);
    leg.add(foot);

    for (const c of [-0.038, 0, 0.038]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.05, 5), mats.claw);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(c, -0.70, 0.175);
      leg.add(claw);
    }

    return leg;
  }

  const legRight = buildLeg('LegRight', -0.16);
  const legLeft = buildLeg('LegLeft', 0.16);
  root.add(legRight, legLeft);

  // === TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.72, 0);
  root.add(torso);

  // Pelvis & armored tassets
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.18, 0.15, 8), mats.tunic);
  pelvis.scale.set(1.12, 1, 0.84);
  pelvis.position.set(0, 0.04, 0);
  torso.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.178, 0.178, 0.065, 8), mats.iron);
  belt.scale.set(1.12, 1, 0.86);
  belt.position.set(0, 0.10, 0);
  torso.add(belt);

  // Side hip plates
  for (const side of [-1, 1]) {
    const tasset = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.18), mats.iron);
    tasset.position.set(side * 0.20, -0.02, 0);
    tasset.rotation.z = -side * 0.12;
    torso.add(tasset);
  }

  // Broad armored chest
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.165, 0.42, 8), mats.iron);
  chest.scale.set(1.1, 1, 0.82);
  chest.position.set(0, 0.33, 0);
  torso.add(chest);

  // Breastplate ridge & bronze emblem
  const breastRidge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.05), mats.ironBright);
  breastRidge.position.set(0, 0.36, 0.165);
  torso.add(breastRidge);

  const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mats.bronze);
  emblem.scale.set(0.9, 1.3, 0.5);
  emblem.position.set(0, 0.37, 0.195);
  torso.add(emblem);

  // Short sentinel cape
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.50, -0.17);
  torso.add(cape);

  const capeSeg1 = new THREE.Group();
  capeSeg1.name = 'CapeSeg1';
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.30, 0.026), mats.tunic);
  c1.position.set(0, -0.15, -0.01);
  capeSeg1.add(c1);
  cape.add(capeSeg1);

  const capeSeg2 = new THREE.Group();
  capeSeg2.name = 'CapeSeg2';
  capeSeg2.position.set(0, -0.29, -0.01);
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.022), mats.tunic);
  c2.position.set(0, -0.13, 0);
  capeSeg2.add(c2);
  capeSeg1.add(capeSeg2);

  // Tail
  const tail = new THREE.Group();
  tail.name = 'Tail';
  tail.position.set(0, 0.03, -0.15);
  torso.add(tail);

  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 0.24, 6), mats.fur);
  t1.rotation.x = Math.PI * 0.42;
  t1.position.set(0, -0.04, -0.11);
  tail.add(t1);

  const t2 = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.20, 6), mats.furDark);
  t2.rotation.x = -Math.PI * 0.46;
  t2.position.set(0, -0.06, -0.29);
  tail.add(t2);

  // === HEAD (Blue-grey lupine face + partial iron helm) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.56, 0.02);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(0.145, 1), mats.fur);
  cranium.scale.set(0.96, 0.96, 1.05);
  cranium.position.set(0, 0.12, 0);
  head.add(cranium);

  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.086, 0.18, 7), mats.furLight);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(1.0, 1.0, 0.78);
  snout.position.set(0, 0.085, 0.16);
  head.add(snout);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.14), mats.furDark);
  jaw.position.set(0, 0.042, 0.145);
  head.add(jaw);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), mats.furDark);
  nose.position.set(0, 0.105, 0.252);
  head.add(nose);

  // Glowing amber-orange eyes
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), mats.eyeGlow);
    eye.scale.set(1.2, 0.75, 0.7);
    eye.position.set(side * 0.065, 0.14, 0.115);
    eye.rotation.y = side * 0.3;
    head.add(eye);
  }

  // Partial Iron Helm (dome, nasal guard, cheek plates, central crest)
  const helmDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.156, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mats.iron
  );
  helmDome.position.set(0, 0.135, -0.005);
  head.add(helmDome);

  const helmRim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.015, 6, 14), mats.bronze);
  helmRim.rotation.x = Math.PI / 2;
  helmRim.position.set(0, 0.152, -0.005);
  head.add(helmRim);

  const nasalGuard = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.10, 0.025), mats.ironBright);
  nasalGuard.position.set(0, 0.125, 0.152);
  head.add(nasalGuard);

  const helmCrest = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.085, 0.22), mats.ironBright);
  helmCrest.position.set(0, 0.285, -0.01);
  head.add(helmCrest);

  // Pointed ears poking past helm
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.17, 5), mats.furDark);
    ear.position.set(side * 0.125, 0.23, -0.02);
    ear.rotation.set(-0.2, 0, -side * 0.45);
    head.add(ear);
  }

  // === ARMS ===
  function buildArm(name, side) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(side * 0.28, 0.46, 0);

    // Layered iron pauldron
    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58),
      mats.iron
    );
    pauldron.position.set(side * 0.02, 0.02, 0);
    pauldron.rotation.z = -side * 0.35;
    arm.add(pauldron);

    const pRim = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 6, 12), mats.bronze);
    pRim.rotation.x = Math.PI / 2;
    pRim.rotation.y = side * 0.35;
    pRim.position.set(side * 0.03, -0.015, 0);
    arm.add(pRim);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.26, 8), mats.fur);
    upper.position.set(0, -0.14, 0);
    arm.add(upper);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.054, 0.25, 8), mats.iron);
    forearm.position.set(0, -0.37, 0.03);
    forearm.rotation.x = -0.25;
    arm.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.085, 0.08), mats.furDark);
    hand.position.set(0, -0.50, 0.065);
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) with Short Spear in WeaponPivot
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.28, 0, -0.10);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.50, 0.075);
  // Held upright/angled forward so butt stays well above y = 0
  weaponPivot.rotation.set(0.32, 0, 0.06);
  armRight.add(weaponPivot);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.022, 1.28, 8), mats.wood);
  shaft.position.set(0, 0.26, 0);
  weaponPivot.add(shaft);

  const buttCap = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.08, 6), mats.ironBright);
  buttCap.rotation.x = Math.PI;
  buttCap.position.set(0, -0.40, 0);
  weaponPivot.add(buttCap);

  const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.08, 8), mats.bronze);
  collarRing.position.set(0, 0.90, 0);
  weaponPivot.add(collarRing);

  const spearTip = new THREE.Mesh(createSpearTipGeo(THREE), mats.spearGlow);
  spearTip.position.set(0, 0.93, 0);
  weaponPivot.add(spearTip);

  // Left Arm (+X) with Heavy Round Shield in ShieldPivot
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.42, 0.28, 0.12);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.09, -0.37, 0.08);
  shieldPivot.rotation.set(0.25, 0.45, 0);
  armLeft.add(shieldPivot);

  // Heavy Round Shield (radius 0.34)
  const shieldDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.042, 16), mats.wood);
  shieldDisk.rotation.x = Math.PI / 2;
  shieldPivot.add(shieldDisk);

  const shieldPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.048, 16), mats.iron);
  shieldPlate.rotation.x = Math.PI / 2;
  shieldPivot.add(shieldPlate);

  const shieldRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.028, 8, 20), mats.ironBright);
  shieldPivot.add(shieldRim);

  const shieldBoss = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.09, 10), mats.bronze);
  shieldBoss.rotation.x = Math.PI / 2;
  shieldBoss.position.set(0, 0, 0.055);
  shieldPivot.add(shieldBoss);

  // 8 iron rivets around shield rim
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), mats.bronze);
    rivet.position.set(Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0.028);
    shieldPivot.add(rivet);
  }

  root.userData.rig = {
    torso,
    head,
    cape,
    capeSeg1,
    capeSeg2,
    tail,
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
    tail: root.getObjectByName('Tail'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.72 + Math.sin(phase) * 0.015;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase) * 0.06;
  }
  if (rig.capeSeg1) {
    rig.capeSeg1.rotation.x = 0.10 + Math.sin(phase) * 0.05;
  }
  if (rig.capeSeg2) {
    rig.capeSeg2.rotation.x = 0.08 + Math.sin(phase - 0.9) * 0.08;
  }
  if (rig.tail) {
    rig.tail.rotation.y = Math.sin(phase) * 0.18;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.28 + Math.sin(phase) * 0.05;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.42 + Math.sin(phase + 0.5) * 0.03;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = 0.32 + Math.sin(phase - 0.4) * 0.04;
  }
}
