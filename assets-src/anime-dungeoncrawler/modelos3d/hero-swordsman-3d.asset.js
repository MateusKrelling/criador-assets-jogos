export const meta = {
  id: 'hero-swordsman-3d',
  name: 'Hero Swordsman 3D (Aincrad V2)',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'anime', 'aincrad', 'hero', 'swordsman', 'v2'],
};

function createMat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.48,
    metalness: opts.metalness ?? 0.14,
    emissive: opts.emissive ?? '#000000',
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flatShading ?? false,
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

function createCoatPanelGeo(THREE, topW, botW, height, thickness, flareZ = 0.12) {
  const shape = new THREE.Shape();
  shape.moveTo(-topW * 0.5, 0);
  shape.lineTo(topW * 0.5, 0);
  shape.lineTo(botW * 0.5, -height);
  shape.lineTo(0, -height - 0.05);
  shape.lineTo(-botW * 0.5, -height);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.translate(0, 0, -thickness * 0.5);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = Math.min(1, Math.max(0, -y / (height + 0.05)));
    const bend = u * u * flareZ;
    pos.setXYZ(i, x, y, z - bend);
  }
  geo.computeVertexNormals();
  return geo;
}

function createSwordBladeGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.056, 0.05);
  shape.lineTo(0.048, 0.82);
  shape.lineTo(0, 1.04);
  shape.lineTo(-0.048, 0.82);
  shape.lineTo(-0.056, 0.05);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.008);
  return geo;
}

function createCrossguardGeo(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.03);
  shape.lineTo(0.15, 0.015);
  shape.lineTo(0.18, 0.065);
  shape.lineTo(0.06, 0.042);
  shape.lineTo(0, 0.06);
  shape.lineTo(-0.06, 0.042);
  shape.lineTo(-0.18, 0.065);
  shape.lineTo(-0.15, 0.015);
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

export function build3D(THREE, root) {
  // Vibrant cel-shaded anime palette — NEVER flat black
  const mats = {
    coatMain: createMat(THREE, '#24324a', { roughness: 0.48, metalness: 0.16 }),
    coatMid: createMat(THREE, '#334155', { roughness: 0.45, metalness: 0.18 }),
    coatUnder: createMat(THREE, '#1e3a5f', { roughness: 0.5, metalness: 0.14 }),
    pants: createMat(THREE, '#273449', { roughness: 0.54, metalness: 0.1 }),
    boots: createMat(THREE, '#1e293b', { roughness: 0.42, metalness: 0.25 }),
    silver: createMat(THREE, '#e2e8f0', { roughness: 0.22, metalness: 0.85 }),
    whiteStrap: createMat(THREE, '#f1f5f9', { roughness: 0.35, metalness: 0.15 }),
    cyanLining: createMat(THREE, '#38bdf8', {
      roughness: 0.28,
      metalness: 0.2,
      emissive: '#0284c7',
      emissiveIntensity: 0.65,
      side: THREE.DoubleSide,
    }),
    cyanGlow: createMat(THREE, '#7dd3fc', {
      roughness: 0.18,
      metalness: 0.25,
      emissive: '#38bdf8',
      emissiveIntensity: 1.8,
    }),
    goldAccent: createMat(THREE, '#facc15', {
      roughness: 0.28,
      metalness: 0.78,
      emissive: '#ca8a04',
      emissiveIntensity: 0.2,
    }),
    bladeSteel: createMat(THREE, '#e2e8f0', {
      roughness: 0.16,
      metalness: 0.9,
      emissive: '#38bdf8',
      emissiveIntensity: 0.22,
    }),
    skin: createMat(THREE, '#fde6d8', { roughness: 0.55, metalness: 0.02 }),
    hairBase: createMat(THREE, '#1e293b', {
      roughness: 0.38,
      metalness: 0.2,
      emissive: '#1e3a8a',
      emissiveIntensity: 0.18,
    }),
    hairHighlight: createMat(THREE, '#3b82f6', {
      roughness: 0.32,
      metalness: 0.26,
      emissive: '#2563eb',
      emissiveIntensity: 0.28,
    }),
    eyeIris: createMat(THREE, '#38bdf8', {
      roughness: 0.15,
      metalness: 0.1,
      emissive: '#38bdf8',
      emissiveIntensity: 1.6,
    }),
    eyeDark: createMat(THREE, '#1e293b', { roughness: 0.3, metalness: 0.05 }),
    white: createMat(THREE, '#ffffff', { roughness: 0.25, metalness: 0.02 }),
  };

  // === LEGS (soles strictly at y = 0.000) ===
  function buildLeg(name, sideSign) {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(sideSign * 0.115, 0.88, 0);

    // Slender anime thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.42, 12), mats.pants);
    thigh.position.y = -0.21;
    leg.add(thigh);

    // Knee guard
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), mats.coatMid);
    knee.position.set(0, -0.42, 0.015);
    knee.scale.set(0.95, 1.05, 0.85);
    leg.add(knee);
    const kneeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), mats.silver);
    kneeTrim.position.set(0, -0.42, 0.058);
    leg.add(kneeTrim);

    // Tall sleek anime boot
    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.37, 12), mats.boots);
    bootShaft.position.y = -0.61;
    leg.add(bootShaft);

    // Boot cuff + cyan stripe
    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.061, 0.055, 12), mats.silver);
    bootCuff.position.y = -0.46;
    leg.add(bootCuff);
    const bootGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.014, 12), mats.cyanGlow);
    bootGlow.position.y = -0.495;
    leg.add(bootGlow);

    // Foot + sole strictly at y = -0.88 -> world y = 0.000
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.065, 0.21), mats.boots);
    foot.position.set(0, -0.8475, 0.042);
    leg.add(foot);
    const toeCap = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.032, 0.065), mats.silver);
    toeCap.position.set(0, -0.858, 0.125);
    leg.add(toeCap);

    return leg;
  }

  const legRight = buildLeg('LegRight', -1);
  const legLeft = buildLeg('LegLeft', 1);
  root.add(legRight, legLeft);

  // === TORSO (slender anime V-taper, slim waist) ===
  const torso = new THREE.Group();
  torso.name = 'Torso';
  torso.position.set(0, 0.88, 0);
  root.add(torso);

  // Slim waist
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.115, 0.16, 12), mats.coatUnder);
  waist.position.y = 0.08;
  waist.scale.set(1.08, 1, 0.78);
  torso.add(waist);

  // Upper chest coat (slender rounded V-taper, NOT boxy)
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.125, 0.34, 14), mats.coatMain);
  chest.position.y = 0.32;
  chest.scale.set(1.12, 1, 0.74);
  torso.add(chest);

  // Back silver trim V-lines (iconic from behind!)
  const backSpine = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.36, 0.02), mats.silver);
  backSpine.position.set(0, 0.31, -0.122);
  torso.add(backSpine);
  const backGlowLine = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.32, 0.024), mats.cyanGlow);
  backGlowLine.position.set(0, 0.31, -0.125);
  torso.add(backGlowLine);

  // Waist belt with silver buckle & cyan gem
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.052, 14), mats.boots);
  belt.position.y = 0.08;
  belt.scale.set(1.12, 1, 0.82);
  torso.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.056, 0.03), mats.silver);
  buckle.position.set(0, 0.08, 0.105);
  torso.add(buckle);
  const buckleGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.018, 0), mats.cyanGlow);
  buckleGem.position.set(0, 0.08, 0.122);
  torso.add(buckleGem);

  // Diagonal white/silver chest bandolier (front & back!) with cyan chest crystal
  const bandolierFront = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.44, 0.022), mats.whiteStrap);
  bandolierFront.position.set(0.01, 0.28, 0.125);
  bandolierFront.rotation.z = -0.58;
  torso.add(bandolierFront);

  const bandolierBack = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.44, 0.022), mats.whiteStrap);
  bandolierBack.position.set(0.01, 0.28, -0.128);
  bandolierBack.rotation.z = 0.58;
  torso.add(bandolierBack);

  const chestGemMount = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.022, 6), mats.silver);
  chestGemMount.rotation.x = Math.PI * 0.5;
  chestGemMount.position.set(-0.04, 0.35, 0.135);
  torso.add(chestGemMount);
  const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), mats.cyanGlow);
  chestGem.position.set(-0.04, 0.35, 0.148);
  torso.add(chestGem);

  // Stylized high anime collar with silver trim & cyan inner glow
  const collarOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.138, 0.11, 14, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    mats.coatMain
  );
  collarOuter.position.set(0, 0.525, -0.01);
  collarOuter.rotation.y = Math.PI;
  torso.add(collarOuter);

  const collarRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.011, 8, 18, Math.PI * 1.56),
    mats.silver
  );
  collarRim.position.set(0, 0.578, -0.01);
  collarRim.rotation.x = Math.PI * 0.5;
  collarRim.rotation.z = Math.PI * 0.72;
  torso.add(collarRim);

  const collarInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.108, 0.128, 0.095, 14, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    mats.cyanLining
  );
  collarInner.position.set(0, 0.525, -0.01);
  collarInner.rotation.y = Math.PI;
  torso.add(collarInner);

  // === CAPE / SPLIT 3-PANEL FLARED COAT-TAILS + FLOWING SCARF (iconic rear view!) ===
  const cape = new THREE.Group();
  cape.name = 'Cape';
  cape.position.set(0, 0.08, -0.095);
  torso.add(cape);

  // Center rear coat-tail panel (outer steel-blue + bright cyan inner lining + silver hem)
  const centerTail = new THREE.Group();
  centerTail.name = 'CoatTailCenter';
  cape.add(centerTail);

  const centerOuter = new THREE.Mesh(createCoatPanelGeo(THREE, 0.20, 0.34, 0.62, 0.016, 0.15), mats.coatMain);
  centerTail.add(centerOuter);
  const centerInner = new THREE.Mesh(createCoatPanelGeo(THREE, 0.18, 0.31, 0.60, 0.008, 0.14), mats.cyanLining);
  centerInner.position.set(0, -0.005, 0.012);
  centerTail.add(centerInner);
  const centerHem = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.022), mats.silver);
  centerHem.position.set(0, -0.61, -0.145);
  centerTail.add(centerHem);

  // Left & Right flared side coat-tail panels (creating bell/swallowtail silhouette)
  const sideTailLeft = new THREE.Group();
  sideTailLeft.name = 'CoatTailLeft';
  sideTailLeft.position.set(0.135, 0, 0.055);
  sideTailLeft.rotation.y = 0.62;
  sideTailLeft.rotation.z = 0.12;
  cape.add(sideTailLeft);

  sideTailLeft.add(new THREE.Mesh(createCoatPanelGeo(THREE, 0.15, 0.25, 0.58, 0.014, 0.13), mats.coatMid));
  const leftInner = new THREE.Mesh(createCoatPanelGeo(THREE, 0.135, 0.22, 0.56, 0.007, 0.12), mats.cyanLining);
  leftInner.position.set(0, -0.005, 0.011);
  sideTailLeft.add(leftInner);

  const sideTailRight = new THREE.Group();
  sideTailRight.name = 'CoatTailRight';
  sideTailRight.position.set(-0.135, 0, 0.055);
  sideTailRight.rotation.y = -0.62;
  sideTailRight.rotation.z = -0.12;
  cape.add(sideTailRight);

  sideTailRight.add(new THREE.Mesh(createCoatPanelGeo(THREE, 0.15, 0.25, 0.58, 0.014, 0.13), mats.coatMid));
  const rightInner = new THREE.Mesh(createCoatPanelGeo(THREE, 0.135, 0.22, 0.56, 0.007, 0.12), mats.cyanLining);
  rightInner.position.set(0, -0.005, 0.011);
  sideTailRight.add(rightInner);

  // Flowing shoulder scarf / half-cape ribbon attached near neck
  const scarfSeg1 = new THREE.Group();
  scarfSeg1.name = 'ScarfSeg1';
  scarfSeg1.position.set(0.06, 0.42, -0.02);
  cape.add(scarfSeg1);
  const scarfMesh1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.018), mats.cyanLining);
  scarfMesh1.position.set(0, -0.12, -0.04);
  scarfMesh1.rotation.x = 0.22;
  scarfSeg1.add(scarfMesh1);

  const scarfSeg2 = new THREE.Group();
  scarfSeg2.name = 'ScarfSeg2';
  scarfSeg2.position.set(0, -0.23, -0.065);
  scarfSeg1.add(scarfSeg2);
  const scarfMesh2 = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.24, 0.014), mats.silver);
  scarfMesh2.position.set(0, -0.12, -0.03);
  scarfMesh2.rotation.x = 0.18;
  scarfSeg2.add(scarfMesh2);

  // === HEAD + VOLUMINOUS 16-STRAND SCULPTED ANIME HAIR ===
  const head = new THREE.Group();
  head.name = 'Head';
  head.position.set(0, 0.56, 0.01);
  torso.add(head);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.11, 10), mats.skin);
  neck.position.y = 0.04;
  head.add(neck);

  // Anime sculpted head shape (slightly elongated jaw/chin)
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.128, 16, 14), mats.skin);
  skull.position.y = 0.20;
  skull.scale.set(0.94, 1.06, 0.96);
  head.add(skull);

  const chin = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.08, 10), mats.skin);
  chin.position.set(0, 0.098, 0.032);
  chin.rotation.x = Math.PI;
  chin.scale.set(1.1, 1, 0.85);
  head.add(chin);

  // Expressive anime eyes (cyan iris + white catchlight)
  [-1, 1].forEach((side) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), mats.white);
    sclera.position.set(side * 0.044, 0.195, 0.112);
    sclera.scale.set(1.2, 0.9, 0.4);
    head.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), mats.eyeIris);
    iris.position.set(side * 0.044, 0.193, 0.119);
    iris.scale.set(1.0, 1.12, 0.4);
    head.add(iris);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.008, 0.01), mats.hairBase);
    brow.position.set(side * 0.046, 0.228, 0.118);
    brow.rotation.z = side * -0.14;
    head.add(brow);
  });

  // Full anime hair dome covering back/top of skull completely
  const hairGroup = new THREE.Group();
  hairGroup.name = 'AnimeHair';
  hairGroup.position.set(0, 0.205, -0.008);
  head.add(hairGroup);

  const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.142, 16, 14), mats.hairBase);
  hairCrown.position.set(0, 0.015, -0.012);
  hairCrown.scale.set(1.04, 1.06, 1.06);
  hairGroup.add(hairCrown);

  // 16 sculpted curved anime hair locks covering 100% of nape, back, sides, crown & asymmetrical bangs
  const hairSpecs = [
    // 6 thick back/nape locks (crucial for rear camera view!)
    { pos: [0.0, 0.10, -0.105], rot: [-0.24, 0, 0], len: 0.29, w: 0.095, t: 0.042, c: -0.22, hl: false },
    { pos: [-0.062, 0.095, -0.095], rot: [-0.22, -0.32, -0.14], len: 0.28, w: 0.088, t: 0.04, c: -0.20, hl: true },
    { pos: [0.062, 0.095, -0.095], rot: [-0.22, 0.32, 0.14], len: 0.28, w: 0.088, t: 0.04, c: -0.20, hl: false },
    { pos: [-0.105, 0.075, -0.06], rot: [-0.16, -0.78, -0.22], len: 0.26, w: 0.082, t: 0.038, c: -0.18, hl: false },
    { pos: [0.105, 0.075, -0.06], rot: [-0.16, 0.78, 0.22], len: 0.26, w: 0.082, t: 0.038, c: -0.18, hl: true },
    { pos: [0.0, 0.03, -0.125], rot: [-0.34, 0, 0.06], len: 0.22, w: 0.092, t: 0.038, c: -0.28, hl: true },
    // 4 upper crown sweeping locks (silhouette volume & anime spiky tips)
    { pos: [-0.04, 0.135, -0.03], rot: [-0.55, -0.45, -0.28], len: 0.24, w: 0.08, t: 0.036, c: -0.25, hl: true },
    { pos: [0.045, 0.135, -0.03], rot: [-0.52, 0.48, 0.26], len: 0.24, w: 0.08, t: 0.036, c: -0.25, hl: false },
    { pos: [-0.095, 0.115, 0.01], rot: [-0.25, -1.15, -0.35], len: 0.22, w: 0.074, t: 0.034, c: -0.2, hl: false },
    { pos: [0.095, 0.115, 0.01], rot: [-0.25, 1.15, 0.35], len: 0.22, w: 0.074, t: 0.034, c: -0.2, hl: true },
    // 2 cheek-framing sideburns
    { pos: [-0.118, 0.045, 0.045], rot: [0.12, -1.3, -0.12], len: 0.21, w: 0.056, t: 0.028, c: 0.15, hl: false },
    { pos: [0.118, 0.045, 0.045], rot: [0.12, 1.3, 0.12], len: 0.21, w: 0.056, t: 0.028, c: 0.15, hl: false },
    // 4 asymmetrical diagonal anime bangs over forehead/eyes
    { pos: [-0.055, 0.115, 0.088], rot: [0.22, -0.2, 0.24], len: 0.19, w: 0.068, t: 0.03, c: 0.2, hl: false },
    { pos: [0.01, 0.122, 0.098], rot: [0.24, 0.08, 0.16], len: 0.21, w: 0.064, t: 0.028, c: 0.22, hl: true },
    { pos: [0.068, 0.112, 0.085], rot: [0.2, 0.28, -0.18], len: 0.18, w: 0.062, t: 0.028, c: 0.18, hl: false },
    { pos: [-0.095, 0.095, 0.075], rot: [0.18, -0.5, 0.12], len: 0.17, w: 0.055, t: 0.026, c: 0.16, hl: true },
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

  // === ARMS (slender rounded shoulders, NO wide boxes) ===
  function buildArm(name, sideSign) {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(sideSign * 0.225, 0.445, 0);

    // Sleek rounded shoulder pauldron
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.066, 12, 10), mats.coatMid);
    shoulder.scale.set(1.05, 0.88, 1.0);
    arm.add(shoulder);
    const shoulderTrim = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.008, 6, 12), mats.silver);
    shoulderTrim.rotation.x = Math.PI * 0.5;
    shoulderTrim.position.y = -0.025;
    arm.add(shoulderTrim);

    // Upper sleeve
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.044, 0.24, 10), mats.coatMain);
    upper.position.y = -0.14;
    arm.add(upper);

    // Forearm bracer with silver cuff & cyan stripe
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.24, 10), mats.coatMid);
    lower.position.y = -0.36;
    arm.add(lower);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.043, 0.04, 10), mats.silver);
    cuff.position.y = -0.455;
    arm.add(cuff);
    const cuffGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.012, 10), mats.cyanGlow);
    cuffGlow.position.y = -0.425;
    arm.add(cuffGlow);

    // Gloved hand
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), mats.boots);
    hand.position.y = -0.50;
    hand.scale.set(0.9, 1.1, 0.95);
    arm.add(hand);

    return arm;
  }

  // Right Arm (-X) + WeaponPivot with Anime Longsword (Elucidator/Dark Repulser style)
  const armRight = buildArm('ArmRight', -1);
  armRight.rotation.set(-0.22, 0, -0.12);
  torso.add(armRight);

  const weaponPivot = new THREE.Group();
  weaponPivot.name = 'WeaponPivot';
  weaponPivot.position.set(0, -0.50, 0.02);
  weaponPivot.rotation.set(Math.PI * 0.38, 0, 0);
  armRight.add(weaponPivot);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.019, 0.22, 10), mats.coatUnder);
  grip.position.y = -0.05;
  weaponPivot.add(grip);

  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), mats.silver);
  pommel.position.y = -0.175;
  weaponPivot.add(pommel);

  const crossguard = new THREE.Mesh(createCrossguardGeo(THREE), mats.silver);
  crossguard.position.y = 0.065;
  weaponPivot.add(crossguard);

  const guardGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), mats.cyanGlow);
  guardGem.position.set(0, 0.088, 0.02);
  weaponPivot.add(guardGem);

  const blade = new THREE.Mesh(createSwordBladeGeo(THREE), mats.bladeSteel);
  blade.position.y = 0.08;
  weaponPivot.add(blade);

  // Luminous cyan energy edge running along the anime blade
  const bladeCore = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.82, 0.026), mats.cyanGlow);
  bladeCore.position.y = 0.52;
  weaponPivot.add(bladeCore);

  // Left Arm (+X) + ShieldPivot sleek forearm guard
  const armLeft = buildArm('ArmLeft', 1);
  armLeft.rotation.set(-0.14, 0, 0.12);
  torso.add(armLeft);

  const shieldPivot = new THREE.Group();
  shieldPivot.name = 'ShieldPivot';
  shieldPivot.position.set(0.048, -0.38, 0.025);
  armLeft.add(shieldPivot);

  const vambrace = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.19, 0.085), mats.silver);
  shieldPivot.add(vambrace);
  const vambraceGlow = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.13, 0.018), mats.cyanGlow);
  shieldPivot.add(vambraceGlow);

  root.userData.rig = {
    torso,
    head,
    cape,
    centerTail,
    sideTailLeft,
    sideTailRight,
    scarfSeg1,
    scarfSeg2,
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
    centerTail: root.getObjectByName('CoatTailCenter'),
    sideTailLeft: root.getObjectByName('CoatTailLeft'),
    sideTailRight: root.getObjectByName('CoatTailRight'),
    scarfSeg1: root.getObjectByName('ScarfSeg1'),
    scarfSeg2: root.getObjectByName('ScarfSeg2'),
    armRight: root.getObjectByName('ArmRight'),
    armLeft: root.getObjectByName('ArmLeft'),
    weaponPivot: root.getObjectByName('WeaponPivot'),
  };

  if (rig.torso) {
    rig.torso.position.y = 0.88 + Math.sin(phase) * 0.015;
    rig.torso.rotation.x = Math.sin(phase) * 0.022;
  }
  if (rig.head) {
    rig.head.rotation.x = -Math.sin(phase) * 0.025;
    rig.head.rotation.y = Math.sin(phase * 0.5) * 0.04;
  }
  if (rig.centerTail) {
    rig.centerTail.rotation.x = 0.06 + Math.sin(phase - 0.5) * 0.08;
  }
  if (rig.sideTailLeft) {
    rig.sideTailLeft.rotation.z = 0.12 + Math.sin(phase - 0.3) * 0.05;
  }
  if (rig.sideTailRight) {
    rig.sideTailRight.rotation.z = -0.12 - Math.sin(phase - 0.3) * 0.05;
  }
  if (rig.scarfSeg1) {
    rig.scarfSeg1.rotation.x = 0.14 + Math.sin(phase) * 0.09;
    rig.scarfSeg1.rotation.z = Math.cos(phase) * 0.06;
  }
  if (rig.scarfSeg2) {
    rig.scarfSeg2.rotation.x = 0.10 + Math.sin(phase - 1.1) * 0.14;
  }
  if (rig.armRight) {
    rig.armRight.rotation.x = -0.22 + Math.sin(phase) * 0.04;
    rig.armRight.rotation.z = -0.12 - Math.cos(phase) * 0.02;
  }
  if (rig.armLeft) {
    rig.armLeft.rotation.x = -0.14 - Math.sin(phase) * 0.035;
  }
  if (rig.weaponPivot) {
    rig.weaponPivot.rotation.x = Math.PI * 0.38 + Math.sin(phase - 0.4) * 0.045;
  }
}
