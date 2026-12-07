export const meta = {
  id: 'prop-treasure-chest-3d',
  name: 'Baú do Tesouro Medieval-Futurista 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  description:
    'Baú medieval-futurista em estilo Anime 3D (Aincrad/SAO), com corpo de madeira escura, cantoneiras douradas, tampa curvada e fecho cristalino ciano emissivo pulsante.',
};

export function build3D(THREE, root) {
  const matWoodDark = new THREE.MeshStandardMaterial({
    color: 0x3b2519,
    roughness: 0.72,
    metalness: 0.06,
  });
  const matWoodDeep = new THREE.MeshStandardMaterial({
    color: 0x26160e,
    roughness: 0.8,
    metalness: 0.05,
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xd8b152,
    roughness: 0.28,
    metalness: 0.82,
  });
  const matIron = new THREE.MeshStandardMaterial({
    color: 0x2c3442,
    roughness: 0.46,
    metalness: 0.7,
  });
  const matCrystalLock = new THREE.MeshStandardMaterial({
    color: 0x62f4ff,
    emissive: 0x00ccff,
    emissiveIntensity: 1.35,
    roughness: 0.14,
    metalness: 0.2,
  });
  const matInnerGlow = new THREE.MeshStandardMaterial({
    color: 0x48e8ff,
    emissive: 0x00b8f0,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.1,
  });

  const addMesh = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // --- Grounded Base Feet & Lower Rails (y = 0 .. 0.06, width ~1.10) ---
  const footGeo = new THREE.BoxGeometry(0.14, 0.06, 0.14);
  for (const sx of [-0.46, 0.46]) {
    for (const sz of [-0.27, 0.27]) {
      addMesh(root, footGeo, matGold, sx, 0.03, sz);
    }
  }
  addMesh(root, new THREE.BoxGeometry(1.06, 0.05, 0.66), matIron, 0, 0.055, 0);

  // --- Lower Wooden Body (y = 0.06 .. 0.50, width 1.04, depth 0.66) ---
  addMesh(root, new THREE.BoxGeometry(1.02, 0.44, 0.64), matWoodDark, 0, 0.28, 0);

  // Horizontal wood plank seam strips (front & back)
  for (const py of [0.19, 0.34]) {
    addMesh(root, new THREE.BoxGeometry(1.03, 0.016, 0.652), matWoodDeep, 0, py, 0);
  }

  // Golden corner brackets & upper/lower trim rails
  const cornerPostGeo = new THREE.BoxGeometry(0.085, 0.46, 0.085);
  for (const sx of [-0.49, 0.49]) {
    for (const sz of [-0.305, 0.305]) {
      addMesh(root, cornerPostGeo, matGold, sx, 0.28, sz);
    }
  }

  // Golden horizontal lower & upper bands
  addMesh(root, new THREE.BoxGeometry(1.08, 0.055, 0.7), matGold, 0, 0.09, 0);
  addMesh(root, new THREE.BoxGeometry(1.08, 0.055, 0.7), matGold, 0, 0.485, 0);

  // Two vertical golden reinforcement straps
  for (const sx of [-0.26, 0.26]) {
    addMesh(root, new THREE.BoxGeometry(0.065, 0.45, 0.68), matGold, sx, 0.28, 0);
  }

  // Side carrying handles
  for (const sx of [-0.54, 0.54]) {
    addMesh(root, new THREE.BoxGeometry(0.035, 0.14, 0.16), matIron, sx, 0.31, 0);
    const handle = addMesh(root, new THREE.TorusGeometry(0.075, 0.016, 8, 16), matGold, sx + Math.sign(sx) * 0.018, 0.27, 0);
    handle.rotation.y = Math.PI / 2;
  }

  // Subtle cyan glow strip along top lip (glimpsed when lid breathes)
  addMesh(root, new THREE.BoxGeometry(0.92, 0.02, 0.54), matInnerGlow, 0, 0.505, 0);

  // Rear hinge knuckles
  for (const sx of [-0.26, 0.26]) {
    const hinge = addMesh(root, new THREE.CylinderGeometry(0.032, 0.032, 0.11, 10), matGold, sx, 0.51, -0.34);
    hinge.rotation.z = Math.PI / 2;
  }

  // --- Curved Hinged Lid (ChestLid pivoted at rear edge y = 0.51, z = -0.34) ---
  const chestLid = new THREE.Group();
  chestLid.name = 'ChestLid';
  chestLid.position.set(0, 0.51, -0.34);
  root.add(chestLid);

  // Lid content shifted by +0.34 in Z so it aligns directly above body
  const lidCenterZ = 0.34;

  // Arched wooden barrel-vault lid (radius 0.32 -> peak at 0.51 + 0.32 = 0.83)
  const archGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.02, 16, 1, false, 0, Math.PI);
  const archMesh = addMesh(chestLid, archGeo, matWoodDark, 0, 0.01, lidCenterZ);
  archMesh.rotation.z = Math.PI / 2;
  archMesh.rotation.x = -Math.PI / 2;

  // Flat underside cap of lid
  addMesh(chestLid, new THREE.BoxGeometry(1.02, 0.03, 0.64), matWoodDeep, 0, 0.015, lidCenterZ);

  // Curved golden strapping bands hugging the arched lid
  const bandPositionsX = [-0.495, -0.26, 0.26, 0.495];
  const bandArchGeo = new THREE.CylinderGeometry(0.338, 0.338, 0.068, 16, 1, false, 0, Math.PI);
  for (const bx of bandPositionsX) {
    const band = addMesh(chestLid, bandArchGeo, matGold, bx, 0.01, lidCenterZ);
    band.rotation.z = Math.PI / 2;
    band.rotation.x = -Math.PI / 2;
  }

  // Golden lower rim on lid
  addMesh(chestLid, new THREE.BoxGeometry(1.08, 0.048, 0.7), matGold, 0, 0.025, lidCenterZ);

  // Ornamental gold ridge crest at the very top of the lid (y ~ 0.85)
  addMesh(chestLid, new THREE.BoxGeometry(1.04, 0.035, 0.065), matGold, 0, 0.335, lidCenterZ);

  // --- Front Ornate Lock Plate & Emissive Cyan Crystal Clasp ---
  const lockGroup = new THREE.Group();
  lockGroup.name = 'CrystalLock';
  lockGroup.position.set(0, 0.01, lidCenterZ + 0.355);
  chestLid.add(lockGroup);

  // Escutcheon backing plate
  addMesh(lockGroup, new THREE.BoxGeometry(0.24, 0.22, 0.04), matGold, 0, -0.01, 0);
  addMesh(lockGroup, new THREE.BoxGeometry(0.18, 0.16, 0.05), matIron, 0, -0.01, 0.01);

  // Faceted cyan crystal clasp
  const crystalClasp = addMesh(lockGroup, new THREE.OctahedronGeometry(0.072, 0), matCrystalLock, 0, -0.01, 0.042);
  crystalClasp.scale.set(0.85, 1.25, 0.6);

  // Four tiny gold prongs holding the crystal
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    addMesh(
      lockGroup,
      new THREE.BoxGeometry(0.022, 0.022, 0.045),
      matGold,
      Math.cos(a) * 0.062,
      -0.01 + Math.sin(a) * 0.075,
      0.032
    );
  }

  root.userData = {
    chestLid,
    crystalClasp,
    matCrystalLock,
    matInnerGlow,
  };
}

export function update3D(THREE, root, state) {
  const t = (state?.progress ?? 0) * Math.PI * 2;
  const { chestLid, crystalClasp, matCrystalLock, matInnerGlow } = root.userData || {};

  if (chestLid) {
    // Subtle magical breathing / anticipation lift on the lid
    const lift = 0.5 - 0.5 * Math.cos(t);
    chestLid.rotation.x = -0.045 * lift;
  }
  if (crystalClasp) {
    const pulseScale = 1 + 0.06 * Math.sin(t);
    crystalClasp.scale.set(0.85 * pulseScale, 1.25 * pulseScale, 0.6 * pulseScale);
  }
  if (matCrystalLock) {
    matCrystalLock.emissiveIntensity = 1.1 + 0.65 * Math.sin(t);
  }
  if (matInnerGlow) {
    matInnerGlow.emissiveIntensity = 0.75 + 0.55 * (0.5 - 0.5 * Math.cos(t));
  }
}
