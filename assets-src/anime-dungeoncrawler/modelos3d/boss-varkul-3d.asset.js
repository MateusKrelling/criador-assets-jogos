export const meta = {
  id: 'boss-varkul-3d',
  name: 'Boss Varkul, Cobalt Kobold Lord 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'boss', 'kobold', 'varkul'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.48,
    metalness: opts.metalness ?? 0.35,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

function createCobaltAxeBladeGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.08);
  shape.lineTo(0.18, 0.24);
  shape.lineTo(0.42, 0.34);
  shape.lineTo(0.48, 0.16);
  shape.lineTo(0.46, -0.14);
  shape.lineTo(0.36, -0.34);
  shape.lineTo(0.16, -0.22);
  shape.lineTo(0, -0.09);
  // Heavy counter-spike
  shape.lineTo(-0.16, -0.10);
  shape.lineTo(-0.28, 0.02);
  shape.lineTo(-0.15, 0.12);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.021);
  return geo;
}

function createTowerShieldGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.66);
  shape.lineTo(0.32, 0.56);
  shape.lineTo(0.36, 0.10);
  shape.lineTo(0.28, -0.44);
  shape.lineTo(0, -0.68);
  shape.lineTo(-0.28, -0.44);
  shape.lineTo(-0.36, 0.10);
  shape.lineTo(-0.32, 0.56);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.032);
  return geo;
}

function createCurvedNodachiGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.035, 0);
  shape.lineTo(0.038, 0);
  shape.quadraticCurveTo(0.065, 0.78, 0.14, 1.48);
  shape.lineTo(0.06, 1.66);
  shape.quadraticCurveTo(0.01, 0.80, -0.035, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.009);
  return geo;
}

export function build3D(THREE, root) {
  const mats = {
    furCobalt: createMat(THREE, '#1e3a8a', { roughness: 0.72, metalness: 0.08 }),
    maneCobalt: createMat(THREE, '#1d4ed8', { roughness: 0.6, metalness: 0.12 }),
    maneBright: createMat(THREE, '#3b82f6', { roughness: 0.55, metalness: 0.15 }),
    steelDark: createMat(THREE, '#1e293b', { roughness: 0.34, metalness: 0.82 }),
    steelBlue: createMat(THREE, '#334155', { roughness: 0.28, metalness: 0.86 }),
    steelEdge: createMat(THREE, '#94a3b8', { roughness: 0.22, metalness: 0.9 }),
    gold: createMat(THREE, '#d97706', { roughness: 0.3, metalness: 0.85 }),
    capeBlue: createMat(THREE, '#0f172a', { roughness: 0.72, metalness: 0.1, side: THREE.DoubleSide }),
    runeCyan: createMat(THREE, '#38bdf8', {
      roughness: 0.15,
      metalness: 0.3,
      emissive: '#0ea5e9',
      emissiveIntensity: 2.2,
    }),
    nodachiGlow: createMat(THREE, '#bfdbfe', {
      roughness: 0.16,
      metalness: 0.85,
      emissive: '#3b82f6',
      emissiveIntensity: 1.5,
    }),
    eyeGlow: createMat(THREE, '#7dd3fc', {
      roughness: 0.1,
      emissive: '#38bdf8',
      emissiveIntensity: 2.6,
    }),
    horn: createMat(THREE, '#cbd5e1', { roughness: 0.42, metalness: 0.3 }),
  };

  // === MONUMENTAL LEGS (feet strictly anchored at y = 0) ===
  function buildLeg(name, xPos) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(xPos, 1.22, 0);

    // Armored thigh (cuisse)
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.54, 8), mats.steelDark);
    thigh.position.set(0, -0.27, 0);
    leg.add(thigh);

    // Spiked knee poleyn
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.135, 1), mats.steelBlue);
    knee.scale.set(1.0, 1.1, 0.85);
    knee.position.set(0, -0.56, 0.08);
    leg.add(knee);

    const kneeSpike = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.13, 5), mats.steelEdge);
    kneeSpike.rotation.x = Math.PI * 0.42;
    kneeSpike.position.set(0, -0.55, 0.21);
    leg.add(kneeSpike);

    // Heavy armored greave with glowing cyan rune
    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 0.56, 8), mats.steelDark);
    greave.position.set(0, -0.86, 0);
    leg.add(greave);

    const greaveRune = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.32, 0.028), mats.runeCyan);
    greaveRune.position.set(0, -0.86, 0.138);
    leg.add(greaveRune);

    // War sabaton anchored at world y = 0 (local y = -1.22 + 0.055 = -1.165)
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.38), mats.steelBlue);
    foot.position.set(0, -1.165, 0.07);
    leg.add(foot);

    for (const c of [-0.07, 0, 0.07]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.10, 5), mats.steelEdge);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(c, -1.18, 0.30);
      leg.add(claw);
    }

    return leg;
  }

  const legRight = buildLeg('LegRight', -0.32);
  const legLeft = buildLeg('LegLeft', 0.32);
  root.add(legRight, legLeft);

  // === MONUMENTAL TORSO ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 1.22, 0);
  root.add(torso);

  // Pelvis & heavy war belt
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.26, 10), mats.steelDark);
  pelvis.scale.set(1.15, 1, 0.82);
  pelvis.position.set(0, 0.08, 0);
  torso.add(pelvis);

  const warBelt = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.12, 10), mats.steelBlue);
  warBelt.scale.set(1.15, 1, 0.86);
  warBelt.position.set(0, 0.18, 0);
  torso.add(warBelt);

  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.06), mats.gold);
  beltBuckle.position.set(0, 0.18, 0.295);
  torso.add(beltBuckle);

  const beltRune = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 0), mats.runeCyan);
  beltRune.position.set(0, 0.18, 0.335);
  torso.add(beltRune);

  // Heavy side & front tassets
  for (const side of [-1, 1]) {
    const tasset = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.32), mats.steelDark);
    tasset.position.set(side * 0.41, -0.05, 0);
    tasset.rotation.z = -side * 0.16;
    torso.add(tasset);

    const tassetTrim = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.032, 0.33), mats.gold);
    tassetTrim.position.set(side * 0.43, -0.22, 0);
    tassetTrim.rotation.z = -side * 0.16;
    torso.add(tassetTrim);
  }

  // Massive V-shaped Armored Chest
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.78, 10), mats.steelDark);
  chest.scale.set(1.12, 1, 0.78);
  chest.position.set(0, 0.62, 0);
  torso.add(chest);

  // Beveled chest plate layers
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.14), mats.steelBlue);
  chestPlate.position.set(0, 0.68, 0.32);
  torso.add(chestPlate);

  // Glowing Cyan Runes on chest
  const chestRuneCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.runeCyan);
  chestRuneCenter.scale.set(0.85, 1.5, 0.45);
  chestRuneCenter.position.set(0, 0.70, 0.40);
  torso.add(chestRuneCenter);

  for (const side of [-1, 1]) {
    const sideRune = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.025), mats.runeCyan);
    sideRune.position.set(side * 0.16, 0.72, 0.395);
    sideRune.rotation.z = side * 0.35;
    torso.add(sideRune);

    const lowerRune = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.025), mats.runeCyan);
    lowerRune.position.set(side * 0.13, 0.56, 0.395);
    lowerRune.rotation.z = -side * 0.25;
    torso.add(lowerRune);
  }

  // Cobalt Fur Mane collar across upper shoulders
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const tuft = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.28, 5),
      i % 2 === 0 ? mats.maneCobalt : mats.maneBright
    );
    tuft.position.set(Math.sin(a) * 0.36, 0.98, Math.cos(a) * 0.28);
    tuft.rotation.set(Math.cos(a) * 0.65, 0, -Math.sin(a) * 0.65);
    torso.add(tuft);
  }

  // === CAPE (3-segment royal lord mantle) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.96, -0.34);
  torso.add(cape);

  const capeSeg1 = new THREE.Group();
  capeSeg1.name = 'CapeSeg1';
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.58, 0.045), mats.capeBlue);
  c1.position.set(0, -0.29, -0.02);
  capeSeg1.add(c1);
  cape.add(capeSeg1);

  const capeSeg2 = new THREE.Group();
  capeSeg2.name = 'CapeSeg2';
  capeSeg2.position.set(0, -0.56, -0.02);
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.58, 0.038), mats.capeBlue);
  c2.position.set(0, -0.29, 0);
  capeSeg2.add(c2);
  capeSeg1.add(capeSeg2);

  const capeSeg3 = new THREE.Group();
  capeSeg3.name = 'CapeSeg3';
  capeSeg3.position.set(0, -0.56, 0);
  const c3 = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.52, 0.032), mats.capeBlue);
  c3.position.set(0, -0.26, 0);
  capeSeg3.add(c3);

  const capeTrim = new THREE.Mesh(new THREE.BoxGeometry(1.11, 0.045, 0.04), mats.runeCyan);
  capeTrim.position.set(0, -0.49, 0);
  capeSeg3.add(capeTrim);
  capeSeg2.add(capeSeg3);

  // === BACK NODACHI (Long Curved Glowing Blue Nodachi strapped diagonally across back) ===
  const backNodachi = new THREE.Group();
  backNodachi.name = 'BackNodachi';
  backNodachi.position.set(0.08, 0.62, -0.39);
  // Diagonal angle so tip and handle stay well above y = 0
  backNodachi.rotation.set(0.08, 0, -0.68);
  torso.add(backNodachi);

  const nHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.48, 8), mats.capeBlue);
  nHandle.position.set(0, -0.24, 0);
  backNodachi.add(nHandle);

  const nPommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mats.gold);
  nPommel.position.set(0, -0.49, 0);
  backNodachi.add(nPommel);

  const nTsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.028, 12), mats.gold);
  nTsuba.position.set(0, 0.01, 0);
  backNodachi.add(nTsuba);

  const nBlade = new THREE.Mesh(createCurvedNodachiGeo(THREE), mats.nodachiGlow);
  nBlade.position.set(0, 0.02, 0);
  backNodachi.add(nBlade);

  // === TAIL ===
  const tail = new THREE.Group();
  tail.name = 'Tail';
  tail.position.set(0, 0.08, -0.30);
  torso.add(tail);

  const tailSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.085, 0.42, 7), mats.furCobalt);
  tailSeg1.rotation.x = Math.PI * 0.44;
  tailSeg1.position.set(0, -0.06, -0.20);
  tail.add(tailSeg1);

  const tailSeg2 = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.36, 7), mats.maneCobalt);
  tailSeg2.rotation.x = -Math.PI * 0.46;
  tailSeg2.position.set(0, -0.10, -0.52);
  tail.add(tailSeg2);

  // === HEAD (Cobalt Kobold Lord with Broken Horned Crown-Helm, reaching y ~ 2.90) ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 1.06, 0.06);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), mats.furCobalt);
  cranium.scale.set(0.98, 0.96, 1.08);
  cranium.position.set(0, 0.22, 0);
  head.add(cranium);

  // Broad lupine snout
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.145, 0.28, 8), mats.maneCobalt);
  snout.rotation.x = Math.PI / 2;
  snout.scale.set(1.0, 1, 0.78);
  snout.position.set(0, 0.16, 0.25);
  head.add(snout);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.065, 0.24), mats.furCobalt);
  jaw.position.set(0, 0.085, 0.23);
  jaw.rotation.x = 0.06;
  head.add(jaw);

  // Large tusks / fangs
  for (const side of [-1, 1]) {
    const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.095, 5), mats.horn);
    tusk.position.set(side * 0.068, 0.14, 0.33);
    tusk.rotation.x = 0.2;
    head.add(tusk);
  }

  // Glowing Cyan Boss Eyes
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.034, 0.026), mats.eyeGlow);
    eye.position.set(side * 0.105, 0.255, 0.195);
    eye.rotation.y = side * 0.32;
    eye.rotation.z = -side * 0.22;
    head.add(eye);
  }

  // Flowing Cobalt Mane spikes behind head
  for (let i = 0; i < 7; i++) {
    const angle = ((i - 3) / 3) * 1.1;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.32, 5), mats.maneCobalt);
    spike.position.set(Math.sin(angle) * 0.22, 0.24 - Math.abs(angle) * 0.05, -0.18);
    spike.rotation.set(-1.15, angle * 0.4, -angle * 0.5);
    head.add(spike);
  }

  // Broken Crown-Helm (gold & dark steel)
  const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.25, 0.11, 10, 1, true), mats.gold);
  crownBand.position.set(0, 0.36, 0);
  head.add(crownBand);

  const crownCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.245, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
    mats.steelDark
  );
  crownCap.position.set(0, 0.36, 0);
  head.add(crownCap);

  // Crown spires (one deliberately broken shorter for battle-scarred silhouette)
  const spireConfigs = [
    { a: 0, h: 0.22 },
    { a: 0.72, h: 0.17 },
    { a: -0.72, h: 0.09 }, // Broken spire!
    { a: 1.5, h: 0.14 },
    { a: -1.5, h: 0.15 },
    { a: 2.5, h: 0.12 },
    { a: -2.5, h: 0.12 },
  ];
  spireConfigs.forEach((sc) => {
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.042, sc.h, 4), mats.gold);
    spire.position.set(Math.sin(sc.a) * 0.23, 0.41 + sc.h * 0.5, Math.cos(sc.a) * 0.23);
    head.add(spire);
  });

  // Two Great Curved Horns reaching world y ~ 2.90
  for (const side of [-1, 1]) {
    const hornBase = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.058, 0.24, 7), mats.horn);
    hornBase.position.set(side * 0.24, 0.44, 0.02);
    hornBase.rotation.set(0.18, 0, -side * 0.78);
    head.add(hornBase);

    const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.28, 7), mats.horn);
    hornTip.position.set(side * 0.34, 0.58, 0.06);
    hornTip.rotation.set(0.32, 0, -side * 0.22);
    head.add(hornTip);
  }

  // === ARMS ===
  function buildArm(name, side) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(side * 0.56, 0.86, 0);

    // Massive Spiked Pauldron
    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6),
      mats.steelDark
    );
    pauldron.position.set(side * 0.04, 0.05, 0);
    pauldron.rotation.z = -side * 0.35;
    arm.add(pauldron);

    const pRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.024, 6, 14), mats.gold);
    pRim.rotation.x = Math.PI / 2;
    pRim.rotation.y = side * 0.35;
    pRim.position.set(side * 0.06, -0.02, 0);
    arm.add(pRim);

    const pSpike = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.22, 5), mats.steelEdge);
    pSpike.position.set(side * 0.16, 0.22, 0);
    pSpike.rotation.z = -side * 0.55;
    arm.add(pSpike);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.115, 0.46, 8), mats.furCobalt);
    upper.position.set(0, -0.24, 0);
    arm.add(upper);

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.11, 0.44, 8), mats.steelBlue);
    gauntlet.position.set(0, -0.64, 0.06);
    gauntlet.rotation.x = -0.25;
    arm.add(gauntlet);

    const gauntletRune = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.03), mats.runeCyan);
    gauntletRune.position.set(side * 0.115, -0.64, 0.06);
    gauntletRune.rotation.x = -0.25;
    arm.add(gauntletRune);

    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.155, 0.15), mats.steelDark);
    fist.position.set(0, -0.88, 0.12);
    arm.add(fist);

    return arm;
  }

  // Right Arm (-X) holds Great Cobalt Battleaxe in WeaponPivot
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.30, 0, -0.14);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.88, 0.14);
  // Held angled forward/upward so pommel & blade stay well above y = 0
  weaponPivot.rotation.set(Math.PI * 0.32, 0, 0.12);
  armRight.add(weaponPivot);

  const axeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 1.85, 8), mats.steelDark);
  axeShaft.position.set(0, 0.45, 0);
  weaponPivot.add(axeShaft);

  const axePommel = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.16, 6), mats.gold);
  axePommel.rotation.x = Math.PI;
  axePommel.position.set(0, -0.52, 0);
  weaponPivot.add(axePommel);

  const axeHead = new THREE.Mesh(createCobaltAxeBladeGeo(THREE), mats.steelBlue);
  axeHead.position.set(0, 1.15, 0);
  axeHead.rotation.y = -Math.PI / 2;
  weaponPivot.add(axeHead);

  // Glowing cyan rune core & edge on axe head
  const axeRune = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.runeCyan);
  axeRune.position.set(0, 1.15, 0.16);
  weaponPivot.add(axeRune);

  const axeEdgeGlow = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.48, 0.04), mats.runeCyan);
  axeEdgeGlow.position.set(0, 1.15, 0.44);
  weaponPivot.add(axeEdgeGlow);

  // Left Arm (+X) holds Tower Shield in ShieldPivot
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.36, 0.26, 0.14);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.16, -0.62, 0.12);
  shieldPivot.rotation.set(0.22, 0.42, 0);
  armLeft.add(shieldPivot);

  const towerShield = new THREE.Mesh(createTowerShieldGeo(THREE), mats.steelDark);
  shieldPivot.add(towerShield);

  const shieldCenterPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.085), mats.steelBlue);
  shieldPivot.add(shieldCenterPlate);

  const shieldRuneVert = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.03), mats.runeCyan);
  shieldRuneVert.position.set(0, 0, 0.055);
  shieldPivot.add(shieldRuneVert);

  const shieldRuneHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.03), mats.runeCyan);
  shieldRuneHoriz.position.set(0, 0.14, 0.055);
  shieldPivot.add(shieldRuneHoriz);

  const shieldGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), mats.gold);
  shieldGem.position.set(0, 0.14, 0.075);
  shieldPivot.add(shieldGem);

  root.userData.rig = {
    torso,
    head,
    cape,
    capeSeg1,
    capeSeg2,
    capeSeg3,
    backNodachi,
    tail,
    armRight,
    armLeft,
    legRight,
    legLeft,
    weaponPivot,
    shieldPivot,
    runeMat: mats.runeCyan,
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
    tail: root.getObjectByName('Tail'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 1.22 + Math.sin(phase) * 0.03;
    rig.torso.rotation.x = Math.sin(phase) * 0.025;
  }
  if (rig.head) {
    rig.head.rotation.y = Math.sin(phase) * 0.07;
    rig.head.rotation.x = -Math.sin(phase) * 0.03;
  }
  if (rig.capeSeg1) {
    rig.capeSeg1.rotation.x = 0.10 + Math.sin(phase) * 0.05;
  }
  if (rig.capeSeg2) {
    rig.capeSeg2.rotation.x = 0.08 + Math.sin(phase - 0.85) * 0.08;
  }
  if (rig.capeSeg3) {
    rig.capeSeg3.rotation.x = 0.06 + Math.sin(phase - 1.7) * 0.11;
  }
  if (rig.tail) {
    rig.tail.rotation.y = Math.sin(phase) * 0.16;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.30 + Math.sin(phase) * 0.06;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.36 + Math.sin(phase + 0.6) * 0.04;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.32 + Math.sin(phase - 0.4) * 0.05;
  }
  if (rig.runeMat) {
    rig.runeMat.emissiveIntensity = 1.9 + Math.sin(phase) * 0.45;
  }
}
