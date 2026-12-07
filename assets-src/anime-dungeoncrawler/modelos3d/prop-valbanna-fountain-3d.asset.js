export const meta = {
  id: 'prop-valbanna-fountain-3d',
  name: 'Fonte Monumental de Valbanna 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  description:
    'Fonte octogonal monumental de Valbanna em estilo Anime 3D (Aincrad/SAO), com bacia de mármore claro, pratos escalonados, água azul-turquesa translúcida e cristal ciano giratório no topo.',
};

export function build3D(THREE, root) {
  const matMarbleLight = new THREE.MeshStandardMaterial({
    color: 0xeae5dc,
    roughness: 0.42,
    metalness: 0.06,
  });
  const matMarbleMid = new THREE.MeshStandardMaterial({
    color: 0xd4cec2,
    roughness: 0.5,
    metalness: 0.08,
  });
  const matMarbleDark = new THREE.MeshStandardMaterial({
    color: 0xb6afa3,
    roughness: 0.58,
    metalness: 0.1,
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xd8b45c,
    roughness: 0.28,
    metalness: 0.78,
  });
  const matWater = new THREE.MeshStandardMaterial({
    color: 0x26d0e8,
    emissive: 0x0a6c82,
    emissiveIntensity: 0.35,
    roughness: 0.12,
    metalness: 0.15,
    transparent: true,
    opacity: 0.74,
  });
  const matWaterStream = new THREE.MeshStandardMaterial({
    color: 0x62ecff,
    emissive: 0x1ca8cc,
    emissiveIntensity: 0.45,
    roughness: 0.1,
    metalness: 0.05,
    transparent: true,
    opacity: 0.62,
  });
  const matCrystal = new THREE.MeshStandardMaterial({
    color: 0x6ef6ff,
    emissive: 0x00c8ff,
    emissiveIntensity: 1.35,
    roughness: 0.14,
    metalness: 0.22,
  });
  const matRuneGlow = new THREE.MeshStandardMaterial({
    color: 0x52ecff,
    emissive: 0x00b8f0,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.2,
  });

  const addMesh = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // --- Stepped Octagonal Base (y = 0 .. 0.32, diameter ~3.2) ---
  addMesh(root, new THREE.CylinderGeometry(1.56, 1.62, 0.18, 8), matMarbleDark, 0, 0.09, 0);
  addMesh(root, new THREE.CylinderGeometry(1.44, 1.5, 0.14, 8), matMarbleMid, 0, 0.25, 0);

  // Inner basin floor
  addMesh(root, new THREE.CylinderGeometry(1.3, 1.34, 0.12, 8), matMarbleDark, 0, 0.38, 0);

  // --- Octagonal Basin Outer Wall (8 segments + 8 corner pilasters) ---
  const basinGroup = new THREE.Group();
  basinGroup.name = 'BasinWall';
  root.add(basinGroup);

  const wallRadius = 1.32;
  const sideLen = 2 * wallRadius * Math.sin(Math.PI / 8) + 0.06;
  const wallGeo = new THREE.BoxGeometry(sideLen, 0.44, 0.18);
  const rimGeo = new THREE.BoxGeometry(sideLen + 0.08, 0.09, 0.26);
  const runeInlayGeo = new THREE.BoxGeometry(0.46, 0.07, 0.03);
  const pilasterGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.56, 6);
  const pilasterCapGeo = new THREE.OctahedronGeometry(0.085, 0);

  for (let i = 0; i < 8; i++) {
    const angleWall = (i + 0.5) * (Math.PI / 4);
    const apothem = wallRadius * Math.cos(Math.PI / 8);

    const segGroup = new THREE.Group();
    segGroup.position.set(Math.sin(angleWall) * apothem, 0.54, Math.cos(angleWall) * apothem);
    segGroup.rotation.y = angleWall;
    basinGroup.add(segGroup);

    addMesh(segGroup, wallGeo, matMarbleLight, 0, 0, 0);
    addMesh(segGroup, rimGeo, matMarbleMid, 0, 0.24, 0);
    addMesh(segGroup, runeInlayGeo, matRuneGlow, 0, 0.02, 0.092);

    // Corner pilaster at vertex
    const angleCorner = i * (Math.PI / 4);
    const px = Math.sin(angleCorner) * wallRadius;
    const pz = Math.cos(angleCorner) * wallRadius;
    addMesh(basinGroup, pilasterGeo, matMarbleMid, px, 0.58, pz);
    const cap = addMesh(basinGroup, pilasterCapGeo, matGold, px, 0.91, pz);
    cap.scale.set(1, 1.3, 1);
  }

  // --- Lower Basin Water Pool ---
  const mainWater = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.06, 8), matWater);
  mainWater.position.set(0, 0.64, 0);
  mainWater.receiveShadow = true;
  root.add(mainWater);

  // Animated water ripples
  const ripplesGroup = new THREE.Group();
  ripplesGroup.name = 'WaterRipples';
  ripplesGroup.position.y = 0.675;
  root.add(ripplesGroup);

  const rippleMats = [];
  for (let i = 0; i < 2; i++) {
    const rMat = new THREE.MeshStandardMaterial({
      color: 0x8af6ff,
      emissive: 0x26c8e8,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      transparent: true,
      opacity: 0.55,
    });
    rippleMats.push(rMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55 + i * 0.34, 0.014, 8, 24), rMat);
    ring.rotation.x = Math.PI / 2;
    ripplesGroup.add(ring);
  }

  // --- Central Tiered Column & Bowls (y = 0.36 .. 2.08) ---
  addMesh(root, new THREE.CylinderGeometry(0.42, 0.52, 0.36, 8), matMarbleMid, 0, 0.54, 0);
  addMesh(root, new THREE.CylinderGeometry(0.28, 0.34, 0.42, 8), matMarbleLight, 0, 0.92, 0);

  // Gold collar below lower bowl
  const lowerCollar = addMesh(root, new THREE.TorusGeometry(0.32, 0.032, 8, 16), matGold, 0, 1.12, 0);
  lowerCollar.rotation.x = Math.PI / 2;

  // Lower sculpted bowl (y ~ 1.24)
  addMesh(root, new THREE.CylinderGeometry(0.72, 0.3, 0.24, 8), matMarbleLight, 0, 1.24, 0);
  const lowerRim = addMesh(root, new THREE.TorusGeometry(0.72, 0.045, 8, 8), matMarbleMid, 0, 1.36, 0);
  lowerRim.rotation.x = Math.PI / 2;
  lowerRim.rotation.z = Math.PI / 8;

  const lowerBowlWater = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.04, 8), matWater);
  lowerBowlWater.position.set(0, 1.33, 0);
  root.add(lowerBowlWater);

  // Upper column shaft
  addMesh(root, new THREE.CylinderGeometry(0.18, 0.24, 0.42, 8), matMarbleLight, 0, 1.54, 0);

  // Upper sculpted bowl (y ~ 1.78)
  addMesh(root, new THREE.CylinderGeometry(0.44, 0.19, 0.18, 8), matMarbleLight, 0, 1.78, 0);
  const upperRim = addMesh(root, new THREE.TorusGeometry(0.44, 0.032, 8, 8), matGold, 0, 1.87, 0);
  upperRim.rotation.x = Math.PI / 2;
  upperRim.rotation.z = Math.PI / 8;

  const upperBowlWater = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.035, 8), matWater);
  upperBowlWater.position.set(0, 1.85, 0);
  root.add(upperBowlWater);

  // Pedestal crown & 4 gilded prongs cradling the floating crystal
  addMesh(root, new THREE.CylinderGeometry(0.15, 0.2, 0.16, 8), matMarbleMid, 0, 1.94, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const prong = addMesh(
      root,
      new THREE.BoxGeometry(0.05, 0.26, 0.05),
      matGold,
      Math.cos(a) * 0.2,
      2.08,
      Math.sin(a) * 0.2
    );
    prong.rotation.y = -a;
    prong.rotation.z = -0.35;
  }

  // --- Graceful Water Arcs (4 streams upper -> lower, 4 streams lower -> main) ---
  const streamGroup = new THREE.Group();
  streamGroup.name = 'WaterStreams';
  root.add(streamGroup);

  for (let i = 0; i < 4; i++) {
    const a1 = (i * Math.PI) / 2;
    const sUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.035, 0.56, 6), matWaterStream);
    sUpper.position.set(Math.cos(a1) * 0.49, 1.59, Math.sin(a1) * 0.49);
    sUpper.rotation.y = -a1;
    sUpper.rotation.z = 0.24;
    streamGroup.add(sUpper);

    const a2 = a1 + Math.PI / 4;
    const sLower = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.048, 0.72, 6), matWaterStream);
    sLower.position.set(Math.cos(a2) * 0.84, 1.0, Math.sin(a2) * 0.84);
    sLower.rotation.y = -a2;
    sLower.rotation.z = 0.28;
    streamGroup.add(sLower);
  }

  // --- Floating Cyan Crystal at Top (y ~ 2.48, peak ~ 2.82) ---
  const crystalTop = new THREE.Group();
  crystalTop.name = 'CrystalTop';
  crystalTop.position.set(0, 2.46, 0);
  root.add(crystalTop);

  const mainCrystal = addMesh(crystalTop, new THREE.OctahedronGeometry(0.22, 0), matCrystal, 0, 0, 0);
  mainCrystal.scale.set(0.82, 1.58, 0.82);

  const crystalHalo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.016, 8, 24), matGold);
  crystalHalo.name = 'CrystalHalo';
  crystalHalo.rotation.x = Math.PI / 2.6;
  crystalTop.add(crystalHalo);

  // 4 tiny orbiting crystal shards
  const shardGeo = new THREE.OctahedronGeometry(0.048, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const shard = addMesh(
      crystalTop,
      shardGeo,
      matCrystal,
      Math.cos(a) * 0.34,
      (i % 2 === 0 ? 1 : -1) * 0.06,
      Math.sin(a) * 0.34
    );
    shard.scale.set(0.7, 1.4, 0.7);
  }

  root.userData = {
    crystalTop,
    crystalHalo,
    ripplesGroup,
    rippleMats,
    matCrystal,
    matRuneGlow,
    matWaterStream,
    crystalBaseY: 2.46,
  };
}

export function update3D(THREE, root, state) {
  const t = (state?.progress ?? 0) * Math.PI * 2;
  const {
    crystalTop,
    crystalHalo,
    ripplesGroup,
    rippleMats,
    matCrystal,
    matRuneGlow,
    matWaterStream,
    crystalBaseY,
  } = root.userData || {};

  if (crystalTop) {
    crystalTop.rotation.y = t;
    crystalTop.position.y = crystalBaseY + Math.sin(t) * 0.065;
  }
  if (crystalHalo) {
    crystalHalo.rotation.z = -t * 2;
  }
  if (matCrystal) {
    matCrystal.emissiveIntensity = 1.2 + 0.4 * Math.sin(t * 2);
  }
  if (matRuneGlow) {
    matRuneGlow.emissiveIntensity = 0.75 + 0.25 * Math.sin(t);
  }
  if (matWaterStream) {
    matWaterStream.opacity = 0.56 + 0.1 * Math.sin(t * 2);
  }
  if (ripplesGroup && rippleMats) {
    ripplesGroup.children.forEach((ring, idx) => {
      const phase = (state?.progress ?? 0) + idx * 0.5;
      const frac = phase - Math.floor(phase);
      const scale = 0.85 + frac * 0.32;
      ring.scale.set(scale, scale, 1);
      rippleMats[idx].opacity = 0.55 * Math.sin(frac * Math.PI);
    });
  }
}
