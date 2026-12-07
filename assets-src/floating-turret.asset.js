/**
 * Exemplo 3 (3D Animado): Torre/Drone Flutuante Sci-Fi Low-Poly.
 * Usa `build3D` para construir a hierarquia e `update3D` para animação procedural
 * que é automaticamente convertida (baked) em AnimationClip para exportação .glb.
 */

export const meta = {
  id: 'floating-turret',
  name: 'Orbital Hover Turret',
  category: 'props',
  type: '3d',
  width: 512,
  height: 512,
  pixelArt: false,
  animated: true,
  fps: 24,
  frames: 24,
  tags: ['3d', 'sci-fi', 'turret', 'low-poly', 'animated'],
  description: 'Drone/torre flutuante sci-fi com anel giratório, núcleo energético pulsante e canhão.',
};

export function build3D(THREE, root) {
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.72,
    roughness: 0.28,
  });

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.35,
    roughness: 0.4,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.9,
    metalness: 0.2,
    roughness: 0.2,
  });

  // Grupo principal que flutua verticalmente
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'HoverBody';
  root.add(bodyGroup);

  // Chassi octogonal
  const chassis = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.55, 8), armorMat);
  chassis.name = 'Chassis';
  chassis.position.y = 0.8;
  bodyGroup.add(chassis);

  // Cúpula superior
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), metalMat);
  dome.name = 'TopDome';
  dome.position.y = 1.07;
  bodyGroup.add(dome);

  // Núcleo energético pulsante
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
  core.name = 'EnergyCore';
  core.position.y = 0.35;
  bodyGroup.add(core);

  // Anel giroscópico orbital
  const ringGroup = new THREE.Group();
  ringGroup.name = 'GyroRing';
  ringGroup.position.y = 0.8;
  bodyGroup.add(ringGroup);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.06, 8, 24), metalMat);
  ring.name = 'RingMesh';
  ring.rotation.x = Math.PI / 2;
  ringGroup.add(ring);

  // 4 estabilizadores presos ao anel
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.28), accentMat);
    fin.name = `Fin_${i}`;
    fin.position.set(Math.cos(angle) * 0.92, 0, Math.sin(angle) * 0.92);
    fin.rotation.y = -angle;
    ringGroup.add(fin);
  }

  // Canhão frontal que faz varredura
  const turretHead = new THREE.Group();
  turretHead.name = 'TurretHead';
  turretHead.position.set(0, 0.85, 0);
  bodyGroup.add(turretHead);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.85, 8), metalMat);
  barrel.name = 'CannonBarrel';
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0, 0.65);
  turretHead.add(barrel);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 8), accentMat);
  muzzle.name = 'CannonMuzzle';
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0, 1.08);
  turretHead.add(muzzle);
}

export function update3D(THREE, root, state) {
  const angle = state.t * Math.PI * 2;

  const body = root.getObjectByName('HoverBody');
  if (body) {
    body.position.y = Math.sin(angle) * 0.14;
  }

  const ring = root.getObjectByName('GyroRing');
  if (ring) {
    ring.rotation.y = angle;
    ring.rotation.z = Math.sin(angle) * 0.15;
  }

  const core = root.getObjectByName('EnergyCore');
  if (core) {
    const pulse = 1 + Math.sin(angle * 2) * 0.15;
    core.scale.set(pulse, pulse, pulse);
    core.rotation.y = -angle * 2;
  }

  const head = root.getObjectByName('TurretHead');
  if (head) {
    head.rotation.y = Math.sin(angle) * 0.45;
  }
}
