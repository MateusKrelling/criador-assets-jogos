export const meta = {
  id: 'ruin-stalker-3d',
  name: 'Ruin Stalker 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'beast', 'enemy', 'stalker'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.52,
    metalness: opts.metalness ?? 0.18,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
  });
}

export function build3D(THREE, root) {
  const mats = {
    body: createMat(THREE, '#1e1b4b', { roughness: 0.48, metalness: 0.2 }),
    bodyDark: createMat(THREE, '#0f0d2e', { roughness: 0.55, metalness: 0.22 }),
    mane: createMat(THREE, '#312e81', {
      roughness: 0.45,
      metalness: 0.15,
      emissive: '#4c1d95',
      emissiveIntensity: 0.45,
    }),
    violetGlow: createMat(THREE, '#8b5cf6', {
      roughness: 0.2,
      emissive: '#7c3aed',
      emissiveIntensity: 1.4,
    }),
    eyeAmber: createMat(THREE, '#f59e0b', {
      roughness: 0.12,
      emissive: '#f59e0b',
      emissiveIntensity: 2.5,
    }),
    claw: createMat(THREE, '#e2e8f0', {
      roughness: 0.22,
      metalness: 0.72,
      emissive: '#a78bfa',
      emissiveIntensity: 0.25,
    }),
  };

  // === TORSO (sleek quadruped predator body, length ~1.8u with head & tail, height ~1.15u) ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.68, 0.02);
  root.add(torso);

  // Deep front chest
  const ribcage = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mats.body);
  ribcage.scale.set(0.88, 0.92, 1.38);
  ribcage.position.set(0, 0.04, 0.24);
  torso.add(ribcage);

  // Lean waist
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.165, 0.44, 10), mats.bodyDark);
  waist.rotation.x = Math.PI / 2;
  waist.scale.set(0.92, 1.0, 0.85);
  waist.position.set(0, 0.02, -0.10);
  torso.add(waist);

  // Muscular hindquarters
  const haunch = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 10), mats.body);
  haunch.scale.set(0.92, 0.90, 1.25);
  haunch.position.set(0, 0.03, -0.38);
  torso.add(haunch);

  // Shadowy spiky dorsal mane along spine (reaching world y ~ 1.15)
  const dorsalSpikes = [
    { z: 0.42, y: 0.28, h: 0.26, r: 0.055, rx: -0.55 },
    { z: 0.30, y: 0.30, h: 0.29, r: 0.060, rx: -0.62 },
    { z: 0.16, y: 0.27, h: 0.25, r: 0.055, rx: -0.70 },
    { z: 0.02, y: 0.21, h: 0.21, r: 0.048, rx: -0.78 },
    { z: -0.14, y: 0.18, h: 0.18, r: 0.044, rx: -0.82 },
    { z: -0.30, y: 0.18, h: 0.16, r: 0.040, rx: -0.88 },
  ];
  dorsalSpikes.forEach((sp, idx) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(sp.r, sp.h, 5), idx % 2 === 0 ? mats.mane : mats.bodyDark);
    spike.scale.set(0.55, 1, 0.9);
    spike.position.set(0, sp.y, sp.z);
    spike.rotation.x = sp.rx;
    torso.add(spike);

    // Flanking shoulder mane spikes on front 3
    if (idx < 3) {
      for (const side of [-1, 1]) {
        const sideSpike = new THREE.Mesh(new THREE.ConeGeometry(sp.r * 0.78, sp.h * 0.82, 5), mats.mane);
        sideSpike.position.set(side * 0.13, sp.y - 0.06, sp.z - 0.02);
        sideSpike.rotation.set(sp.rx - 0.1, 0, -side * 0.58);
        torso.add(sideSpike);
      }
    }
  });

  // Glowing violet rune strip on flanks
  for (const side of [-1, 1]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.022, 0.38), mats.violetGlow);
    stripe.position.set(side * 0.185, 0.05, 0.18);
    stripe.rotation.y = side * 0.12;
    torso.add(stripe);
  }

  // === HEAD (Fierce feline-lupine shadow beast head) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.16, 0.48);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.145, 0.22, 8), mats.body);
  neck.rotation.x = Math.PI * 0.32;
  neck.position.set(0, 0.02, 0.04);
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.DodecahedronGeometry(0.155, 1), mats.bodyDark);
  skull.scale.set(0.95, 0.85, 1.15);
  skull.position.set(0, 0.10, 0.16);
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.22, 6), mats.body);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(0.9, 1, 0.68);
  snout.position.set(0, 0.075, 0.31);
  head.add(snout);

  const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.042, 0.18), mats.bodyDark);
  lowerJaw.position.set(0, 0.02, 0.26);
  lowerJaw.rotation.x = 0.14;
  head.add(lowerJaw);

  // Sharp fangs
  for (const side of [-1, 1]) {
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.052, 5), mats.claw);
    fang.rotation.x = Math.PI;
    fang.position.set(side * 0.036, 0.042, 0.33);
    head.add(fang);
  }

  // Glowing Amber Predator Eyes (slanted)
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.024, 0.020), mats.eyeAmber);
    eye.position.set(side * 0.078, 0.125, 0.268);
    eye.rotation.y = side * 0.42;
    eye.rotation.z = -side * 0.26;
    head.add(eye);
  }

  // Swept-back pointed ears & cheek spikes
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.22, 5), mats.mane);
    ear.scale.set(0.65, 1, 0.55);
    ear.position.set(side * 0.10, 0.22, 0.09);
    ear.rotation.set(-0.75, 0, -side * 0.32);
    head.add(ear);

    const cheek = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 4), mats.mane);
    cheek.position.set(side * 0.135, 0.07, 0.13);
    cheek.rotation.set(-0.9, 0, -side * 0.85);
    head.add(cheek);
  }

  // === FRONT LEGS (named ArmRight / ArmLeft for standard engine compatibility, paws at y = 0) ===
  function buildFrontLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 0.64, 0.34);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), mats.body);
    shoulder.scale.set(0.85, 1.15, 1.0);
    leg.add(shoulder);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.32, 8), mats.body);
    upper.position.set(0, -0.17, -0.02);
    upper.rotation.x = 0.16;
    leg.add(upper);

    const elbowSpike = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.10, 4), mats.mane);
    elbowSpike.position.set(0, -0.30, -0.08);
    elbowSpike.rotation.x = -1.2;
    leg.add(elbowSpike);

    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.31, 8), mats.bodyDark);
    lower.position.set(0, -0.45, 0.01);
    lower.rotation.x = -0.14;
    leg.add(lower);

    // Paw anchored at world y = 0 (local y = -0.64 + 0.028 = -0.612)
    const paw = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.056, 0.15), mats.bodyDark);
    paw.position.set(0, -0.612, 0.065);
    leg.add(paw);

    // 3 long sharp claws
    for (const c of [-0.032, 0, 0.032]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.095, 5), mats.claw);
      claw.rotation.x = Math.PI * 0.54;
      claw.position.set(c, -0.615, 0.175);
      leg.add(claw);
    }

    return leg;
  }

  // === BACK LEGS (LegRight / LegLeft, powerful Z-jointed hind legs, paws at y = 0) ===
  function buildBackLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 0.66, -0.36);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.064, 0.34, 8), mats.body);
    thigh.position.set(0, -0.14, 0.05);
    thigh.rotation.x = -0.36;
    leg.add(thigh);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.042, 0.30, 8), mats.bodyDark);
    shin.position.set(0, -0.38, -0.02);
    shin.rotation.x = 0.48;
    leg.add(shin);

    const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.18, 8), mats.body);
    ankle.position.set(0, -0.55, -0.03);
    ankle.rotation.x = -0.22;
    leg.add(ankle);

    // Paw anchored at world y = 0 (local y = -0.66 + 0.028 = -0.632)
    const paw = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.056, 0.15), mats.bodyDark);
    paw.position.set(0, -0.632, 0.035);
    leg.add(paw);

    for (const c of [-0.032, 0, 0.032]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.088, 5), mats.claw);
      claw.rotation.x = Math.PI * 0.54;
      claw.position.set(c, -0.635, 0.14);
      leg.add(claw);
    }

    return leg;
  }

  const armRight = buildFrontLeg('ArmRight', -0.20);
  const armLeft = buildFrontLeg('ArmLeft', 0.20);
  const legRight = buildBackLeg('LegRight', -0.19);
  const legLeft = buildBackLeg('LegLeft', 0.19);
  root.add(armRight, armLeft, legRight, legLeft);

  // WeaponPivot on front right claw for engine strike sync
  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.60, 0.12);
  armRight.add(weaponPivot);

  // === BARBED UNDULATING TAIL (4 articulated segments) ===
  const tail = new THREE.Group();
  tail.name = 'Tail';
  tail.position.set(0, 0.08, -0.56);
  torso.add(tail);

  const tailSeg1 = new THREE.Group();
  tailSeg1.name = 'TailSeg1';
  const ts1 = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.056, 0.22, 6), mats.body);
  ts1.rotation.x = Math.PI * 0.45;
  ts1.position.set(0, 0.02, -0.10);
  tailSeg1.add(ts1);
  tail.add(tailSeg1);

  const tailSeg2 = new THREE.Group();
  tailSeg2.name = 'TailSeg2';
  tailSeg2.position.set(0, 0.04, -0.20);
  const ts2 = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.044, 0.22, 6), mats.bodyDark);
  ts2.rotation.x = Math.PI * 0.48;
  ts2.position.set(0, 0.01, -0.10);
  tailSeg2.add(ts2);
  tailSeg1.add(tailSeg2);

  const tailSeg3 = new THREE.Group();
  tailSeg3.name = 'TailSeg3';
  tailSeg3.position.set(0, 0.02, -0.20);
  const ts3 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.034, 0.20, 6), mats.body);
  ts3.rotation.x = Math.PI * 0.42;
  ts3.position.set(0, 0.03, -0.09);
  tailSeg3.add(ts3);
  tailSeg2.add(tailSeg3);

  const tailSeg4 = new THREE.Group();
  tailSeg4.name = 'TailSeg4';
  tailSeg4.position.set(0, 0.05, -0.18);
  // Barbed glowing blade tip
  const barbMain = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.22, 4), mats.violetGlow);
  barbMain.rotation.x = -Math.PI * 0.48;
  barbMain.scale.set(0.45, 1, 1.2);
  barbMain.position.set(0, 0.02, -0.10);
  tailSeg4.add(barbMain);

  for (const side of [-1, 1]) {
    const sideBarb = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 4), mats.claw);
    sideBarb.position.set(side * 0.035, 0.02, -0.04);
    sideBarb.rotation.set(0.9, 0, -side * 0.6);
    tailSeg4.add(sideBarb);
  }
  tailSeg3.add(tailSeg4);

  root.userData.rig = {
    torso,
    head,
    tail,
    tailSeg1,
    tailSeg2,
    tailSeg3,
    tailSeg4,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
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
    tailSeg4: root.getObjectByName('TailSeg4'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.68 + Math.sin(phase) * 0.025;
    rig.torso.rotation.x = Math.sin(phase) * 0.035;
  }
  if (rig.head) {
    rig.head.rotation.x = -Math.sin(phase) * 0.06;
    rig.head.rotation.y = Math.sin(phase) * 0.08;
  }
  if (rig.tailSeg1) {
    rig.tailSeg1.rotation.y = Math.sin(phase) * 0.24;
    rig.tailSeg1.rotation.x = Math.cos(phase) * 0.10;
  }
  if (rig.tailSeg2) {
    rig.tailSeg2.rotation.y = Math.sin(phase - 0.75) * 0.30;
    rig.tailSeg2.rotation.x = Math.cos(phase - 0.75) * 0.12;
  }
  if (rig.tailSeg3) {
    rig.tailSeg3.rotation.y = Math.sin(phase - 1.5) * 0.36;
  }
  if (rig.tailSeg4) {
    rig.tailSeg4.rotation.y = Math.sin(phase - 2.25) * 0.42;
  }
}
