export const meta = {
  id: 'kobold-scout-3d',
  name: 'Kobold Scout 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'kobold', 'enemy', 'scout'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.65,
    metalness: opts.metalness ?? 0.1,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
  });
}

function createSerratedHatchetGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.02);
  shape.lineTo(0.09, 0.08);
  // Serrated blade edge
  shape.lineTo(0.19, 0.14);
  shape.lineTo(0.16, 0.09);
  shape.lineTo(0.21, 0.05);
  shape.lineTo(0.16, 0.01);
  shape.lineTo(0.20, -0.04);
  shape.lineTo(0.15, -0.07);
  shape.lineTo(0.17, -0.12);
  shape.lineTo(0.06, -0.09);
  shape.lineTo(0, -0.04);
  // Back spike
  shape.lineTo(-0.08, -0.02);
  shape.lineTo(-0.11, 0.015);
  shape.lineTo(-0.05, 0.035);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.020,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -0.010);
  return geo;
}

export function build3D(THREE, root) {
  const mats = {
    fur: createMat(THREE, '#5c4738', { roughness: 0.78 }),
    furLight: createMat(THREE, '#8c735b', { roughness: 0.78 }),
    furDark: createMat(THREE, '#3b2d23', { roughness: 0.82 }),
    leather: createMat(THREE, '#4a2e1b', { roughness: 0.68 }),
    leatherStrap: createMat(THREE, '#2c1a0e', { roughness: 0.72 }),
    iron: createMat(THREE, '#64748b', { roughness: 0.42, metalness: 0.72 }),
    blade: createMat(THREE, '#cbd5e1', { roughness: 0.25, metalness: 0.85 }),
    wood: createMat(THREE, '#6b4226', { roughness: 0.75 }),
    eyeRed: createMat(THREE, '#ef4444', {
      roughness: 0.15,
      emissive: '#dc2626',
      emissiveIntensity: 2.2,
    }),
    claw: createMat(THREE, '#e2e8f0', { roughness: 0.35, metalness: 0.2 }),
  };

  // === LEGS (digitigrade canine stance, paws strictly at y = 0) ===
  function buildLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 0.64, -0.02);

    // Muscular angled thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.30, 8), mats.fur);
    thigh.position.set(0, -0.12, 0.04);
    thigh.rotation.x = -0.35;
    leg.add(thigh);

    // Lower shin angled back
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.046, 0.28, 8), mats.furDark);
    shin.position.set(0, -0.36, 0.01);
    shin.rotation.x = 0.38;
    leg.add(shin);

    // Leather shin wrap
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.050, 0.16, 8), mats.leather);
    wrap.position.set(0, -0.38, 0.005);
    wrap.rotation.x = 0.38;
    leg.add(wrap);

    // Ankle / metatarsal
    const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.048, 0.16, 8), mats.fur);
    ankle.position.set(0, -0.54, 0.015);
    ankle.rotation.x = -0.22;
    leg.add(ankle);

    // Paw pad anchored at world y = 0 (local y = -0.64 + 0.025 = -0.615)
    const paw = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.17), mats.furDark);
    paw.position.set(0, -0.615, 0.065);
    leg.add(paw);

    // 3 sharp claws
    for (const c of [-0.032, 0, 0.032]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.055, 5), mats.claw);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(c, -0.62, 0.17);
      leg.add(claw);
    }

    return leg;
  }

  const legRight = buildLeg('LegRight', -0.14);
  const legLeft = buildLeg('LegLeft', 0.14);
  root.add(legRight, legLeft);

  // === TORSO (hunched agile predator posture) ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.64, -0.02);
  torso.rotation.x = 0.14;
  root.add(torso);

  // Pelvis & leather loincloth
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.14, 8), mats.leather);
  pelvis.scale.set(1.05, 1, 0.82);
  pelvis.position.set(0, 0.04, 0);
  torso.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.06, 8), mats.leatherStrap);
  belt.scale.set(1.05, 1, 0.85);
  belt.position.set(0, 0.09, 0);
  torso.add(belt);

  const loincloth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.025), mats.leather);
  loincloth.position.set(0, -0.04, 0.125);
  loincloth.rotation.x = -0.12;
  torso.add(loincloth);

  // Pouch on hip
  const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.09, 0.065), mats.leather);
  pouch.position.set(0.155, 0.07, 0.04);
  torso.add(pouch);

  // Chest
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.135, 0.36, 8), mats.fur);
  chest.scale.set(1.08, 1, 0.82);
  chest.position.set(0, 0.28, 0.01);
  torso.add(chest);

  // Leather cuirass / vest
  const cuirass = new THREE.Mesh(new THREE.CylinderGeometry(0.192, 0.145, 0.28, 8), mats.leather);
  cuirass.scale.set(1.08, 1, 0.84);
  cuirass.position.set(0, 0.27, 0.015);
  torso.add(cuirass);

  // Crossed chest strap
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.38, 0.022), mats.leatherStrap);
  strap.position.set(0, 0.29, 0.15);
  strap.rotation.z = 0.55;
  torso.add(strap);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.03), mats.iron);
  buckle.position.set(-0.02, 0.30, 0.158);
  torso.add(buckle);

  // Fur ruff around neck
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 5), mats.furDark);
    tuft.position.set(Math.sin(a) * 0.12, 0.44, Math.cos(a) * 0.10);
    tuft.rotation.set(Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5);
    torso.add(tuft);
  }

  // === TAIL (3 articulated lupine segments) ===
  const tail = new THREE.Group();
  tail.name = 'Tail';
  tail.position.set(0, 0.04, -0.12);
  torso.add(tail);

  const tailSeg1 = new THREE.Group();
  tailSeg1.name = 'TailSeg1';
  const t1Mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.22, 6), mats.fur);
  t1Mesh.rotation.x = Math.PI * 0.38;
  t1Mesh.position.set(0, -0.04, -0.10);
  tailSeg1.add(t1Mesh);
  tail.add(tailSeg1);

  const tailSeg2 = new THREE.Group();
  tailSeg2.name = 'TailSeg2';
  tailSeg2.position.set(0, -0.08, -0.19);
  const t2Mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.22, 6), mats.furDark);
  t2Mesh.rotation.x = Math.PI * 0.48;
  t2Mesh.position.set(0, -0.01, -0.10);
  tailSeg2.add(t2Mesh);
  tailSeg1.add(tailSeg2);

  const tailSeg3 = new THREE.Group();
  tailSeg3.name = 'TailSeg3';
  tailSeg3.position.set(0, -0.01, -0.20);
  const t3Mesh = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 6), mats.furLight);
  t3Mesh.rotation.x = -Math.PI * 0.42;
  t3Mesh.position.set(0, 0.03, -0.08);
  tailSeg3.add(t3Mesh);
  tailSeg2.add(tailSeg3);

  // === HEAD (Elongated lupine head, snout, pointed ears, glowing red eyes) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.48, 0.05);
  head.rotation.x = -0.12;
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(0.135, 1), mats.fur);
  cranium.scale.set(0.95, 0.92, 1.08);
  cranium.position.set(0, 0.11, 0);
  head.add(cranium);

  // Elongated snout pointing +Z
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, 0.19, 7), mats.furLight);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(1.0, 1.0, 0.78);
  snout.position.set(0, 0.085, 0.16);
  head.add(snout);

  // Lower jaw
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.038, 0.15), mats.furDark);
  jaw.position.set(0, 0.042, 0.145);
  jaw.rotation.x = 0.08;
  head.add(jaw);

  // Nose tip
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), mats.leatherStrap);
  nose.scale.set(1.1, 0.8, 0.8);
  nose.position.set(0, 0.105, 0.258);
  head.add(nose);

  // Fangs
  for (const side of [-1, 1]) {
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.038, 5), mats.claw);
    fang.position.set(side * 0.032, 0.068, 0.20);
    head.add(fang);
  }

  // Glowing Red Eyes + heavy brow ridges
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), mats.eyeRed);
    eye.scale.set(1.2, 0.75, 0.7);
    eye.position.set(side * 0.062, 0.138, 0.108);
    eye.rotation.y = side * 0.35;
    eye.rotation.z = -side * 0.22;
    head.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.035), mats.furDark);
    brow.position.set(side * 0.062, 0.162, 0.108);
    brow.rotation.z = -side * 0.28;
    head.add(brow);
  }

  // Pointed lupine ears (reaching world y ~ 1.45)
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.20, 5), mats.furDark);
    ear.scale.set(0.75, 1, 0.55);
    ear.position.set(side * 0.095, 0.245, -0.02);
    ear.rotation.set(-0.22, 0, -side * 0.26);
    head.add(ear);

    const innerEar = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.13, 4), mats.furLight);
    innerEar.position.set(side * 0.095, 0.235, 0.002);
    innerEar.rotation.set(-0.22, 0, -side * 0.26);
    head.add(innerEar);
  }

  // === ARMS ===
  function buildArm(name, side, hasIronPauldron) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(side * 0.22, 0.40, 0.01);

    if (hasIronPauldron) {
      const pauldron = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58),
        mats.iron
      );
      pauldron.position.set(side * 0.02, 0.02, 0);
      pauldron.rotation.z = -side * 0.35;
      arm.add(pauldron);

      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.085, 5), mats.iron);
      spike.position.set(side * 0.065, 0.085, 0);
      spike.rotation.z = -side * 0.55;
      arm.add(spike);
    } else {
      const leatherPad = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 0.11), mats.leather);
      leatherPad.position.set(side * 0.015, 0.02, 0);
      leatherPad.rotation.z = -side * 0.25;
      arm.add(leatherPad);
    }

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.24, 7), mats.fur);
    upper.position.set(0, -0.12, 0);
    arm.add(upper);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.23, 7), mats.leather);
    forearm.position.set(0, -0.33, 0.035);
    forearm.rotation.x = -0.32;
    arm.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.075), mats.furDark);
    hand.position.set(0, -0.45, 0.075);
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) with serrated hatchet in WeaponPivot
  const armRight = buildArm('ArmRight', -1, false);
  armRight.rotation.set(-0.35, 0, -0.12);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.46, 0.08);
  weaponPivot.rotation.set(Math.PI * 0.32, 0, 0);
  armRight.add(weaponPivot);

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.52, 7), mats.wood);
  handle.position.set(0, 0.16, 0);
  weaponPivot.add(handle);

  const gripWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.14, 7), mats.leatherStrap);
  gripWrap.position.set(0, -0.01, 0);
  weaponPivot.add(gripWrap);

  const axeHead = new THREE.Mesh(createSerratedHatchetGeo(THREE), mats.blade);
  axeHead.position.set(0, 0.36, 0);
  axeHead.rotation.y = -Math.PI / 2;
  weaponPivot.add(axeHead);

  // Left Arm (+X) with iron pauldron & ShieldPivot
  const armLeft = buildArm('ArmLeft', 1, true);
  armLeft.rotation.set(-0.22, 0, 0.15);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.05, -0.33, 0.04);
  armLeft.add(shieldPivot);

  root.userData.rig = {
    torso,
    head,
    tail,
    tailSeg1,
    tailSeg2,
    tailSeg3,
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
    tailSeg1: root.getObjectByName('TailSeg1'),
    tailSeg2: root.getObjectByName('TailSeg2'),
    tailSeg3: root.getObjectByName('TailSeg3'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.64 + Math.sin(phase) * 0.02;
    rig.torso.rotation.x = 0.14 + Math.sin(phase) * 0.04;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase) * 0.09;
    rig.head.rotation.x = -0.12 - Math.sin(phase) * 0.035;
  }
  if (rig.tailSeg1) {
    rig.tailSeg1.rotation.y = Math.sin(phase) * 0.22;
  }
  if (rig.tailSeg2) {
    rig.tailSeg2.rotation.y = Math.sin(phase - 0.8) * 0.28;
  }
  if (rig.tailSeg3) {
    rig.tailSeg3.rotation.y = Math.sin(phase - 1.6) * 0.34;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.35 + Math.sin(phase) * 0.08;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.22 - Math.sin(phase) * 0.06;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.32 + Math.sin(phase - 0.5) * 0.07;
  }
}
