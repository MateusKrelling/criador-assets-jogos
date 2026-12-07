export const meta = {
  id: 'prop-dungeon-pillar-3d',
  name: 'Pilar Monumental da Masmorra 3D',
  category: 'modelos3d',
  type: '3d',
  width: 512,
  height: 512,
  animated: true,
  fps: 24,
  frames: 24,
  description:
    'Pilar monumental das catacumbas e câmara do chefe em estilo Anime 3D (Aincrad/SAO), com base octogonal escalonada, fuste canelado de pedra azul-escura, anéis rúnicos ciano emissivos e capitel esculpido.',
};

export function build3D(THREE, root) {
  const matStoneDark = new THREE.MeshStandardMaterial({
    color: 0x202838,
    roughness: 0.68,
    metalness: 0.14,
  });
  const matStoneMid = new THREE.MeshStandardMaterial({
    color: 0x2f3b52,
    roughness: 0.56,
    metalness: 0.18,
  });
  const matStoneLight = new THREE.MeshStandardMaterial({
    color: 0x455675,
    roughness: 0.45,
    metalness: 0.26,
  });
  const matMetalTrim = new THREE.MeshStandardMaterial({
    color: 0x6f84a6,
    roughness: 0.32,
    metalness: 0.72,
  });
  const matRuneGlow = new THREE.MeshStandardMaterial({
    color: 0x54f2ff,
    emissive: 0x00c8ff,
    emissiveIntensity: 1.25,
    roughness: 0.16,
    metalness: 0.2,
  });
  const matRuneHalo = new THREE.MeshStandardMaterial({
    color: 0x7ef8ff,
    emissive: 0x00d8ff,
    emissiveIntensity: 1.4,
    roughness: 0.12,
    metalness: 0.15,
    transparent: true,
    opacity: 0.78,
  });

  const addMesh = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // --- Stepped Octagonal Base (y = 0 .. 0.72, width ~1.12) ---
  addMesh(root, new THREE.CylinderGeometry(0.56, 0.58, 0.24, 8), matStoneDark, 0, 0.12, 0);
  addMesh(root, new THREE.CylinderGeometry(0.48, 0.53, 0.22, 8), matStoneMid, 0, 0.35, 0);
  addMesh(root, new THREE.CylinderGeometry(0.41, 0.46, 0.18, 8), matStoneLight, 0, 0.55, 0);
  addMesh(root, new THREE.CylinderGeometry(0.43, 0.43, 0.08, 8), matMetalTrim, 0, 0.68, 0);

  // 4 cardinal base buttress blocks
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const buttress = addMesh(
      root,
      new THREE.BoxGeometry(0.2, 0.54, 0.16),
      matStoneLight,
      Math.sin(a) * 0.46,
      0.27,
      Math.cos(a) * 0.46
    );
    buttress.rotation.y = a;
  }

  // --- Fluted Dark Blue Stone Shaft (y = 0.72 .. 4.62) ---
  addMesh(root, new THREE.CylinderGeometry(0.34, 0.36, 3.9, 8), matStoneDark, 0, 2.67, 0);

  // 8 projecting vertical architectural ribs (fluting)
  const ribGeo = new THREE.BoxGeometry(0.095, 3.84, 0.11);
  const conduitGeo = new THREE.BoxGeometry(0.022, 3.6, 0.025);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rib = addMesh(
      root,
      ribGeo,
      matStoneMid,
      Math.sin(a) * 0.34,
      2.67,
      Math.cos(a) * 0.34
    );
    rib.rotation.y = a;

    // Subtle vertical rune conduits on the 4 cardinal faces
    if (i % 2 === 0) {
      const aMid = a + Math.PI / 8;
      const conduit = addMesh(
        root,
        conduitGeo,
        matRuneGlow,
        Math.sin(aMid) * 0.335,
        2.67,
        Math.cos(aMid) * 0.335
      );
      conduit.rotation.y = aMid;
    }
  }

  // --- Emissive Cyan Rune Rings (RuneRing group) ---
  const runeRingGroup = new THREE.Group();
  runeRingGroup.name = 'RuneRing';
  root.add(runeRingGroup);

  const ringHeights = [1.45, 2.67, 3.88];
  const plateGeo = new THREE.BoxGeometry(0.14, 0.12, 0.04);

  for (const ry of ringHeights) {
    // Metallic collar framing the glowing ring
    addMesh(runeRingGroup, new THREE.CylinderGeometry(0.41, 0.41, 0.05, 8), matMetalTrim, 0, ry + 0.095, 0);
    addMesh(runeRingGroup, new THREE.CylinderGeometry(0.41, 0.41, 0.05, 8), matMetalTrim, 0, ry - 0.095, 0);

    // Core glowing cyan band
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.032, 8, 24), matRuneGlow);
    glowRing.position.set(0, ry, 0);
    glowRing.rotation.x = Math.PI / 2;
    runeRingGroup.add(glowRing);

    // 8 octagonal geometric rune plates
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4 + Math.PI / 8;
      const plate = new THREE.Mesh(plateGeo, matRuneGlow);
      plate.position.set(Math.sin(a) * 0.405, ry, Math.cos(a) * 0.405);
      plate.rotation.y = a;
      runeRingGroup.add(plate);
    }
  }

  // Floating rotating holographic rune halo around center of shaft
  const floatingHalo = new THREE.Group();
  floatingHalo.name = 'RuneFloatingHalo';
  floatingHalo.position.set(0, 2.67, 0);
  runeRingGroup.add(floatingHalo);

  const haloTorus = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.015, 8, 32), matRuneHalo);
  haloTorus.rotation.x = Math.PI / 2;
  floatingHalo.add(haloTorus);

  const tickGeo = new THREE.BoxGeometry(0.06, 0.03, 0.03);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const tick = new THREE.Mesh(tickGeo, matRuneHalo);
    tick.position.set(Math.sin(a) * 0.52, 0, Math.cos(a) * 0.52);
    tick.rotation.y = a;
    floatingHalo.add(tick);
  }

  // --- Sculpted Capital (y = 4.62 .. 5.50, width ~1.12) ---
  addMesh(root, new THREE.CylinderGeometry(0.44, 0.37, 0.16, 8), matMetalTrim, 0, 4.7, 0);
  addMesh(root, new THREE.CylinderGeometry(0.52, 0.42, 0.32, 8), matStoneMid, 0, 4.94, 0);
  addMesh(root, new THREE.CylinderGeometry(0.56, 0.5, 0.22, 8), matStoneLight, 0, 5.21, 0);

  // Heavy abacus cap slab ending at y = 5.50
  addMesh(root, new THREE.BoxGeometry(1.1, 0.18, 1.1), matStoneDark, 0, 5.41, 0);

  // 4 cantilevered gothic-futuristic brackets + cardinal cyan accent gems
  const bracketGeo = new THREE.BoxGeometry(0.22, 0.44, 0.22);
  const gemGeo = new THREE.OctahedronGeometry(0.075, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const bracket = addMesh(
      root,
      bracketGeo,
      matStoneLight,
      Math.sin(a) * 0.44,
      5.1,
      Math.cos(a) * 0.44
    );
    bracket.rotation.y = a;

    const gem = addMesh(
      root,
      gemGeo,
      matRuneGlow,
      Math.sin(a) * 0.56,
      5.12,
      Math.cos(a) * 0.56
    );
    gem.scale.set(0.75, 1.35, 0.75);
  }

  root.userData = {
    runeRingGroup,
    floatingHalo,
    matRuneGlow,
    matRuneHalo,
  };
}

export function update3D(THREE, root, state) {
  const t = (state?.progress ?? 0) * Math.PI * 2;
  const { floatingHalo, matRuneGlow, matRuneHalo } = root.userData || {};

  if (floatingHalo) {
    floatingHalo.rotation.y = t;
    floatingHalo.position.y = 2.67 + Math.sin(t) * 0.05;
  }
  if (matRuneGlow) {
    matRuneGlow.emissiveIntensity = 1.05 + 0.45 * Math.sin(t);
  }
  if (matRuneHalo) {
    matRuneHalo.emissiveIntensity = 1.2 + 0.5 * Math.sin(t * 2);
    matRuneHalo.opacity = 0.65 + 0.2 * Math.sin(t);
  }
}
