export const meta = {
  id: 'kobold-executioner-3d',
  name: 'Kobold Executioner Elite 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'elite', 'kobold', 'executioner'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.48,
    metalness: opts.metalness ?? 0.18,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createTatteredCapeGeo(THREE, topW, botW, height) {
  const shape = new THREE.Shape();
  shape.moveTo(-topW * 0.5, 0);
  shape.lineTo(topW * 0.5, 0);
  shape.lineTo(botW * 0.5, -height * 0.86);
  shape.lineTo(botW * 0.28, -height);
  shape.lineTo(botW * 0.1, -height * 0.80);
  shape.lineTo(-botW * 0.06, -height * 0.96);
  shape.lineTo(-botW * 0.25, -height * 0.78);
  shape.lineTo(-botW * 0.44, -height * 0.98);
  shape.lineTo(-botW * 0.5, -height * 0.84);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -0.011);
  return geo;
}

function createExecutionerAxeGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.16);
  shape.lineTo(0.32, -0.34);
  shape.quadraticCurveTo(0.50, 0, 0.34, 0.38);
  shape.lineTo(0, 0.18);
  shape.lineTo(-0.24, 0.26);
  shape.quadraticCurveTo(-0.36, 0, -0.24, -0.26);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.048,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.024);
  return geo;
}

export function build3D(THREE, root) {
  // Iron-gray fur + vibrant crimson cape + incandescent orange-red blade (NO flat black!)
  const mats = {
    furIron: createMat(THREE, '#64748b', { roughness: 0.58, metalness: 0.08 }),
    furLight: createMat(THREE, '#94a3b8', { roughness: 0.54, metalness: 0.06 }),
    steelDark: createMat(THREE, '#334155', { roughness: 0.34, metalness: 0.75 }),
    steelBright: createMat(THREE, '#cbd5e1', { roughness: 0.22, metalness: 0.88 }),
    crimsonCape: createMat(THREE, '#dc2626', {
      roughness: 0.48,
      metalness: 0.08,
      emissive: '#7f1d1d',
      emissiveIntensity: 0.22,
      side: THREE.DoubleSide,
    }),
    crimsonTrim: createMat(THREE, '#f87171', { roughness: 0.42, metalness: 0.12 }),
    leather: createMat(THREE, '#475569', { roughness: 0.56, metalness: 0.16 }),
    emberGlow: createMat(THREE, '#fb923c', {
      roughness: 0.16,
      metalness: 0.2,
      emissive: '#ef4444',
      emissiveIntensity: 2.0,
    }),
    eyeRed: createMat(THREE, '#fca5a5', {
      roughness: 0.14,
      metalness: 0.1,
      emissive: '#ef4444',
      emissiveIntensity: 2.2,
    }),
  };

  // === LEGS (soles strictly at y = 0.000, total height ~2.2u) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.20, 0.90, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.105, 0.42, 12), mats.furIron);
    thigh.position.y = -0.21;
    leg.add(thigh);

    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 1), mats.steelBright);
    knee.position.set(0, -0.43, 0.06);
    leg.add(knee);

    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.088, 0.38, 12), mats.steelDark);
    greave.position.y = -0.62;
    leg.add(greave);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.10, 0.30), mats.steelDark);
    boot.position.set(0, -0.85, 0.06);
    leg.add(boot);
    const toeSpike = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.10, 6), mats.steelBright);
    toeSpike.rotation.x = Math.PI * 0.5;
    toeSpike.position.set(0, -0.86, 0.23);
    leg.add(toeSpike);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.90, 0);
  root.add(torso);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.22, 12), mats.leather);
  waist.position.y = 0.11;
  waist.scale.set(1.12, 1, 0.84);
  torso.add(waist);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.075, 12), mats.steelBright);
  belt.position.y = 0.07;
  belt.scale.set(1.12, 1, 0.86);
  torso.add(belt);
  const beltEmber = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), mats.emberGlow);
  beltEmber.position.set(0, 0.07, 0.24);
  torso.add(beltEmber);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.24, 0.56, 14), mats.steelDark);
  chest.position.y = 0.48;
  chest.scale.set(1.14, 1, 0.82);
  torso.add(chest);

  // Crossed iron straps & crimson war-sash
  const strap1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.03), mats.crimsonCape);
  strap1.position.set(0, 0.48, 0.26);
  strap1.rotation.z = 0.55;
  torso.add(strap1);
  const strap2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.03), mats.steelBright);
  strap2.position.set(0, 0.48, 0.25);
  strap2.rotation.z = -0.55;
  torso.add(strap2);

  // === TATTERED CRIMSON CAPE ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.72, -0.25);
  torso.add(cape);

  const capeSeg1 = new THREE.Group();
  capeSeg1.name = 'CapeSeg1';
  cape.add(capeSeg1);
  const capeMesh1 = new THREE.Mesh(createTatteredCapeGeo(THREE, 0.62, 0.82, 0.52), mats.crimsonCape);
  capeMesh1.rotation.x = 0.16;
  capeSeg1.add(capeMesh1);

  const capeSeg2 = new THREE.Group();
  capeSeg2.name = 'CapeSeg2';
  capeSeg2.position.set(0, -0.44, -0.075);
  capeSeg1.add(capeSeg2);
  const capeMesh2 = new THREE.Mesh(createTatteredCapeGeo(THREE, 0.76, 0.92, 0.54), mats.crimsonCape);
  capeMesh2.rotation.x = 0.10;
  capeSeg2.add(capeMesh2);

  // === HEAD (Iron Kobold with War Helm & Fur Mane) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.80, 0.05);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.18, 10), mats.furIron);
  neck.position.y = 0.06;
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), mats.furIron);
  skull.position.y = 0.25;
  skull.scale.set(1.0, 1.0, 1.12);
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.22), mats.furLight);
  snout.position.set(0, 0.21, 0.19);
  head.add(snout);

  // Iron half-helm with glowing red eyes
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), mats.steelDark);
  helm.position.set(0, 0.27, -0.01);
  head.add(helm);
  const helmCrest = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.30), mats.crimsonCape);
  helmCrest.position.set(0, 0.45, -0.02);
  head.add(helmCrest);

  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.025, 0.02), mats.eyeRed);
    eye.position.set(s * 0.075, 0.27, 0.17);
    eye.rotation.z = s * -0.22;
    head.add(eye);

    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.20, 6), mats.furIron);
    ear.position.set(s * 0.15, 0.39, -0.03);
    ear.rotation.set(-0.2, 0, s * -0.35);
    head.add(ear);
  });

  // === ARMS (Spiked Metallic Pauldrons) ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.44, 0.68, 0);

    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 10), mats.steelBright);
    pauldron.scale.set(1.12, 0.88, 1.05);
    arm.add(pauldron);

    // Metallic spikes on pauldrons
    for (let i = 0; i < 3; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.17, 6), mats.steelBright);
      const ang = -0.35 + i * 0.35;
      spike.position.set(sideSign * 0.13, 0.12, Math.sin(ang) * 0.11);
      spike.rotation.set(ang * 0.6, 0, sideSign * -0.62);
      arm.add(spike);
    }

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.32, 10), mats.furIron);
    upper.position.y = -0.20;
    arm.add(upper);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.085, 0.32, 10), mats.steelDark);
    forearm.position.y = -0.50;
    arm.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.furIron);
    hand.position.y = -0.68;
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) + Giant Two-Handed Incandescent Executioner Greataxe
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.34, 0, -0.14);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.68, 0.06);
  weaponPivot.rotation.set(Math.PI * 0.40, 0, 0.12);
  armRight.add(weaponPivot);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.65, 10), mats.steelDark);
  shaft.position.y = 0.55;
  weaponPivot.add(shaft);

  const axeBlade = new THREE.Mesh(createExecutionerAxeGeo(THREE), mats.steelBright);
  axeBlade.position.set(0.02, 1.18, 0);
  weaponPivot.add(axeBlade);

  // Incandescent orange/red glowing cutting edges
  const hotEdge1 = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 6, 14, Math.PI * 0.72), mats.emberGlow);
  hotEdge1.position.set(0.16, 1.18, 0);
  hotEdge1.rotation.z = -Math.PI * 0.36;
  weaponPivot.add(hotEdge1);

  const hotEdge2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 6, 12, Math.PI * 0.65), mats.emberGlow);
  hotEdge2.position.set(-0.14, 1.18, 0);
  hotEdge2.rotation.z = Math.PI * 0.68;
  weaponPivot.add(hotEdge2);

  // Left Arm (+X) + ShieldPivot
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.28, 0, 0.16);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.10, -0.52, 0.05);
  armLeft.add(shieldPivot);

  const armGuard = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.16), mats.steelBright);
  shieldPivot.add(armGuard);
  const guardTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.03), mats.emberGlow);
  shieldPivot.add(guardTrim);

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
  };

  if (rig.torso) {
    rig.torso.position.y = 0.90 + Math.sin(phase) * 0.022;
    rig.torso.rotation.x = Math.sin(phase) * 0.03;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.05;
  }
  if (rig.capeSeg1) {
    rig.capeSeg1.rotation.x = 0.12 + Math.sin(phase) * 0.08;
  }
  if (rig.capeSeg2) {
    rig.capeSeg2.rotation.x = 0.08 + Math.sin(phase - 1.0) * 0.12;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.34 + Math.sin(phase) * 0.05;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.28 - Math.sin(phase) * 0.04;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.40 + Math.sin(phase - 0.3) * 0.05;
  }
}
