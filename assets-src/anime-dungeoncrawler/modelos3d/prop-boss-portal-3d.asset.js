export const meta = {
  id: 'prop-boss-portal-3d',
  name: 'Portão Duplo de Cobalto / Portal de Ascensão 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  description:
    'Monumental Portão Duplo de Cobalto e Portal de Ascensão em estilo Anime 3D (Aincrad/SAO), com arco gótico-futurista de pedra azul-aço, colunas com gemas cobalto, anel rúnico giratório e vórtice central azul-ciano emissivo.',
};

export function build3D(THREE, root) {
  const matStoneDark = new THREE.MeshStandardMaterial({
    color: 0x1e283b,
    roughness: 0.62,
    metalness: 0.2,
  });
  const matStoneSteel = new THREE.MeshStandardMaterial({
    color: 0x2f405c,
    roughness: 0.48,
    metalness: 0.3,
  });
  const matStoneLight = new THREE.MeshStandardMaterial({
    color: 0x455d82,
    roughness: 0.4,
    metalness: 0.38,
  });
  const matSilverTrim = new THREE.MeshStandardMaterial({
    color: 0x7e99c2,
    roughness: 0.28,
    metalness: 0.78,
  });
  const matCobaltGem = new THREE.MeshStandardMaterial({
    color: 0x2674ff,
    emissive: 0x0d52ff,
    emissiveIntensity: 1.15,
    roughness: 0.16,
    metalness: 0.25,
  });
  const matRuneCyan = new THREE.MeshStandardMaterial({
    color: 0x62f4ff,
    emissive: 0x00d0ff,
    emissiveIntensity: 1.35,
    roughness: 0.14,
    metalness: 0.2,
  });
  const matPortalMembrane = new THREE.MeshStandardMaterial({
    color: 0x38d8ff,
    emissive: 0x00b4ff,
    emissiveIntensity: 1.15,
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.68,
    side: THREE.DoubleSide,
  });
  const matPortalVortex = new THREE.MeshStandardMaterial({
    color: 0x9cfaff,
    emissive: 0x3ce8ff,
    emissiveIntensity: 1.65,
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0.82,
  });

  const addMesh = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // --- Monumental Stepped Dais / Threshold (y = 0 .. 0.34, width 4.60) ---
  addMesh(root, new THREE.BoxGeometry(4.6, 0.18, 1.48), matStoneDark, 0, 0.09, 0);
  addMesh(root, new THREE.BoxGeometry(4.28, 0.16, 1.24), matStoneSteel, 0, 0.26, 0);

  // Glowing floor threshold strips
  addMesh(root, new THREE.BoxGeometry(2.5, 0.025, 0.08), matRuneCyan, 0, 0.345, 0.42);
  addMesh(root, new THREE.BoxGeometry(2.5, 0.025, 0.08), matRuneCyan, 0, 0.345, -0.42);

  // --- Twin Massive Flanking Columns (x = ±1.76, y = 0.34 .. 4.18) ---
  const gemGeo = new THREE.OctahedronGeometry(0.14, 0);
  const gemFrameGeo = new THREE.BoxGeometry(0.28, 0.36, 0.08);

  for (const side of [-1, 1]) {
    const colX = side * 1.76;

    // Column plinth & stepped base
    addMesh(root, new THREE.BoxGeometry(0.92, 0.44, 1.02), matStoneDark, colX, 0.56, 0);
    addMesh(root, new THREE.BoxGeometry(0.78, 0.24, 0.88), matStoneLight, colX, 0.9, 0);

    // Main armored column shaft
    addMesh(root, new THREE.BoxGeometry(0.68, 2.95, 0.78), matStoneSteel, colX, 2.48, 0);

    // Outer stepped buttress fin
    addMesh(root, new THREE.BoxGeometry(0.24, 2.4, 0.56), matStoneDark, colX + side * 0.4, 2.15, 0);
    addMesh(root, new THREE.BoxGeometry(0.16, 0.9, 0.42), matSilverTrim, colX + side * 0.44, 3.65, 0);

    // Inner metallic channel facing portal opening
    addMesh(root, new THREE.BoxGeometry(0.1, 2.86, 0.46), matSilverTrim, colX - side * 0.35, 2.48, 0);

    // 3 embedded Cobalt gemstones per column (front and back faces)
    const gemHeights = [1.55, 2.48, 3.42];
    for (const gy of gemHeights) {
      for (const fz of [-0.4, 0.4]) {
        addMesh(root, gemFrameGeo, matSilverTrim, colX, gy, fz);
        const gem = addMesh(root, gemGeo, matCobaltGem, colX, gy, fz + Math.sign(fz) * 0.045);
        gem.scale.set(0.75, 1.35, 0.55);
      }
    }

    // Column capital & twin slender gothic-futuristic pinnacle
    addMesh(root, new THREE.BoxGeometry(0.88, 0.28, 0.94), matStoneLight, colX, 4.08, 0);
    addMesh(root, new THREE.BoxGeometry(0.42, 0.55, 0.42), matStoneSteel, colX + side * 0.16, 4.48, 0);
    const spire = addMesh(
      root,
      new THREE.ConeGeometry(0.22, 0.62, 4),
      matSilverTrim,
      colX + side * 0.16,
      5.06,
      0
    );
    spire.rotation.y = Math.PI / 4;
  }

  // --- Gothic-Futuristic Pointed Arch Crown (y = 3.8 .. 5.60) ---
  // Twin sweeping arch segments meeting at peak
  for (const side of [-1, 1]) {
    const lowerArch = addMesh(
      root,
      new THREE.BoxGeometry(1.22, 0.42, 0.72),
      matStoneSteel,
      side * 1.15,
      4.42,
      0
    );
    lowerArch.rotation.z = side * -0.58;

    const upperArch = addMesh(
      root,
      new THREE.BoxGeometry(1.18, 0.38, 0.64),
      matStoneLight,
      side * 0.48,
      4.98,
      0
    );
    upperArch.rotation.z = side * -0.78;

    // Silver trim along inner arch rib
    const innerRib = addMesh(
      root,
      new THREE.BoxGeometry(1.1, 0.12, 0.76),
      matSilverTrim,
      side * 0.85,
      4.52,
      0
    );
    innerRib.rotation.z = side * -0.68;
  }

  // Central Spire Keystone reaching y = 5.60
  addMesh(root, new THREE.BoxGeometry(0.56, 0.62, 0.74), matStoneDark, 0, 5.05, 0);
  const keystoneSpire = addMesh(root, new THREE.ConeGeometry(0.28, 0.52, 4), matSilverTrim, 0, 5.34, 0);
  keystoneSpire.rotation.y = Math.PI / 4;

  // Glowing Cobalt-Cyan Keystone Crystal
  const keystoneGem = addMesh(root, new THREE.OctahedronGeometry(0.2, 0), matRuneCyan, 0, 4.92, 0.38);
  keystoneGem.scale.set(0.8, 1.45, 0.55);
  const keystoneGemBack = addMesh(root, new THREE.OctahedronGeometry(0.2, 0), matRuneCyan, 0, 4.92, -0.38);
  keystoneGemBack.scale.set(0.8, 1.45, 0.55);

  // --- Rotating Runic Ring (PortalRing) ---
  const portalCenterY = 2.48;
  const portalRing = new THREE.Group();
  portalRing.name = 'PortalRing';
  portalRing.position.set(0, portalCenterY, 0);
  root.add(portalRing);

  // Metallic outer track + glowing inner cyan torus
  addMesh(portalRing, new THREE.TorusGeometry(1.36, 0.065, 10, 32), matSilverTrim, 0, 0, 0);
  addMesh(portalRing, new THREE.TorusGeometry(1.24, 0.032, 8, 32), matRuneCyan, 0, 0, 0);

  // 12 evenly spaced glowing rune tablets around the ring
  const tabletGeo = new THREE.BoxGeometry(0.14, 0.24, 0.09);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const tablet = new THREE.Mesh(tabletGeo, i % 3 === 0 ? matCobaltGem : matRuneCyan);
    tablet.position.set(Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0);
    tablet.rotation.z = a + Math.PI / 2;
    portalRing.add(tablet);
  }

  // --- Central Luminous Energy Vortex (PortalCore) ---
  const portalCore = new THREE.Group();
  portalCore.name = 'PortalCore';
  portalCore.position.set(0, portalCenterY, 0);
  root.add(portalCore);

  // Translucent cyan-blue portal membrane
  const membrane = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), matPortalMembrane);
  portalCore.add(membrane);

  // Inner bright core disc
  const innerCore = new THREE.Mesh(new THREE.CircleGeometry(0.54, 24), matPortalVortex);
  innerCore.position.z = 0.015;
  portalCore.add(innerCore);
  const innerCoreBack = new THREE.Mesh(new THREE.CircleGeometry(0.54, 24), matPortalVortex);
  innerCoreBack.position.z = -0.015;
  innerCoreBack.rotation.y = Math.PI;
  portalCore.add(innerCoreBack);

  // Swirling vortex arcs layered on front and back
  const vortexSwirl = new THREE.Group();
  vortexSwirl.name = 'VortexSwirl';
  portalCore.add(vortexSwirl);

  const arcRadii = [0.42, 0.72, 1.02];
  for (let i = 0; i < arcRadii.length; i++) {
    const r = arcRadii[i];
    for (let j = 0; j < 2; j++) {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.024 - i * 0.004, 6, 20, Math.PI * 0.68),
        matPortalVortex
      );
      arc.rotation.z = j * Math.PI + i * 0.75;
      arc.position.z = (j === 0 ? 1 : -1) * 0.035;
      vortexSwirl.add(arc);
    }
  }

  root.userData = {
    portalRing,
    portalCore,
    vortexSwirl,
    matPortalMembrane,
    matPortalVortex,
    matRuneCyan,
    matCobaltGem,
  };
}

export function update3D(THREE, root, state) {
  const t = (state?.progress ?? 0) * Math.PI * 2;
  const {
    portalRing,
    portalCore,
    vortexSwirl,
    matPortalMembrane,
    matPortalVortex,
    matRuneCyan,
    matCobaltGem,
  } = root.userData || {};

  if (portalRing) {
    portalRing.rotation.z = t;
  }
  if (vortexSwirl) {
    vortexSwirl.rotation.z = -t * 2;
  }
  if (portalCore) {
    const s = 1 + 0.03 * Math.sin(t * 2);
    portalCore.scale.set(s, s, 1);
  }
  if (matPortalMembrane) {
    matPortalMembrane.emissiveIntensity = 1.0 + 0.4 * Math.sin(t);
    matPortalMembrane.opacity = 0.62 + 0.14 * Math.sin(t * 2);
  }
  if (matPortalVortex) {
    matPortalVortex.emissiveIntensity = 1.45 + 0.45 * Math.cos(t * 2);
  }
  if (matRuneCyan) {
    matRuneCyan.emissiveIntensity = 1.15 + 0.35 * Math.sin(t);
  }
  if (matCobaltGem) {
    matCobaltGem.emissiveIntensity = 1.0 + 0.35 * Math.cos(t);
  }
}
