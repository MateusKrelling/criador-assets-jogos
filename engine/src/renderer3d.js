import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/examples/jsm/exporters/OBJExporter.js';
import { createFrameState } from './contract.js';
import { create3DHelpers } from './helpers3d.js';

/**
 * Cria uma cena Three.js padrão de estúdio com iluminação balanceada (Hemisphere + Key + Fill + Rim).
 * @param {{ width?: number, height?: number }} [opts]
 */
export function createStudioScene(opts = {}) {
  const { width = 512, height = 512 } = opts;
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
  camera.position.set(2.8, 2.2, 3.4);
  camera.lookAt(0, 0.6, 0);

  // Iluminação padrão de estúdio
  const hemiLight = new THREE.HemisphereLight(0xf0f6ff, 0x262936, 1.1);
  hemiLight.position.set(0, 10, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(4, 6, 4);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xa5c8ff, 0.7);
  fillLight.position.set(-4, 3, 2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe1b5, 0.85);
  rimLight.position.set(0, 4, -5);
  scene.add(rimLight);

  return { scene, camera, lights: { hemiLight, keyLight, fillLight, rimLight } };
}

/**
 * Enquadra automaticamente a câmera em torno do bounding box do objeto 3D.
 * @param {THREE.PerspectiveCamera} camera
 * @param {THREE.Object3D} object
 * @param {number} [padding=1.45]
 */
export function frameCameraToObject(camera, object, padding = 1.45) {
  const box = new THREE.Box3().setFromObject(object);
  if (box.isEmpty()) return new THREE.Vector3(0, 0, 0);

  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.5);
  const fov = (camera.fov * Math.PI) / 180;
  const distance = (maxDim / (2 * Math.tan(fov / 2))) * padding;

  const dir = new THREE.Vector3(0.7, 0.55, 0.85).normalize();
  camera.position.copy(center).addScaledVector(dir, distance);
  camera.near = Math.max(0.01, distance / 100);
  camera.far = distance * 20;
  camera.updateProjectionMatrix();
  camera.lookAt(center);

  return center;
}

/**
 * Garante nomes únicos nos nós da hierarquia para que KeyframeTracks de animação funcionem no GLB.
 * @param {THREE.Object3D} root
 */
function ensureUniqueNodeNames(root) {
  const used = new Set();
  let counter = 0;

  root.traverse((obj) => {
    if (!obj.name || used.has(obj.name)) {
      const base = obj.name || obj.type || 'Node';
      let candidate = `${base}_${counter++}`;
      while (used.has(candidate)) {
        candidate = `${base}_${counter++}`;
      }
      obj.name = candidate;
    }
    used.add(obj.name);
  });
}

/**
 * Constrói o asset 3D dentro de um `THREE.Group` raiz.
 * Suporta retorno opcional de `{ clips }` ou `THREE.AnimationClip[]` por `build3D`.
 *
 * @param {ReturnType<import('./contract.js').validateAsset>} asset
 */
export function build3DAsset(asset) {
  const root = new THREE.Group();
  root.name = asset.meta.id;

  const initialState = createFrameState(asset.meta, 0);
  const helpers3D = create3DHelpers(THREE);
  const result = asset.build3D(THREE, root, initialState, helpers3D);

  ensureUniqueNodeNames(root);

  /** @type {THREE.AnimationClip[]} */
  let clips = [];
  if (Array.isArray(result)) {
    clips = result.filter((c) => c instanceof THREE.AnimationClip);
  } else if (result && Array.isArray(result.clips)) {
    clips = result.clips.filter((c) => c instanceof THREE.AnimationClip);
  }

  // Se o asset é animado via update3D e não forneceu clips manuais, fazemos baking procedural
  if (asset.meta.animated && typeof asset.update3D === 'function' && clips.length === 0) {
    const baked = bakeProceduralAnimation(asset, root);
    if (baked) clips.push(baked);
  }

  // Reposiciona no frame 0 para estado inicial consistente
  if (typeof asset.update3D === 'function') {
    asset.update3D(THREE, root, initialState);
  }

  return { root, clips };
}

/**
 * Faz o baking de uma animação procedural (`update3D`) em um `THREE.AnimationClip`
 * com `VectorKeyframeTrack` (position, scale) e `QuaternionKeyframeTrack` (quaternion),
 * garantindo compatibilidade total com exportação `.glb`.
 *
 * @param {ReturnType<import('./contract.js').validateAsset>} asset
 * @param {THREE.Object3D} root
 * @returns {THREE.AnimationClip | null}
 */
export function bakeProceduralAnimation(asset, root) {
  if (typeof asset.update3D !== 'function') return null;

  const { frames, fps, id } = asset.meta;
  const totalSamples = frames + 1; // inclui o frame de fechamento do loop (t=1 === t=0)
  const times = new Float32Array(totalSamples);

  /** @type {THREE.Object3D[]} */
  const nodes = [];
  root.traverse((obj) => {
    if (obj !== root) nodes.push(obj);
  });

  /** @type {Map<string, { pos: number[], quat: number[], scale: number[] }>} */
  const samples = new Map();
  for (const node of nodes) {
    samples.set(node.name, { pos: [], quat: [], scale: [] });
  }

  for (let i = 0; i < totalSamples; i++) {
    const frameIndex = i % frames;
    times[i] = i / Math.max(1, fps);
    const state = createFrameState(asset.meta, frameIndex);
    asset.update3D(THREE, root, state);
    root.updateMatrixWorld(true);

    for (const node of nodes) {
      const bucket = samples.get(node.name);
      bucket.pos.push(node.position.x, node.position.y, node.position.z);
      bucket.quat.push(node.quaternion.x, node.quaternion.y, node.quaternion.z, node.quaternion.w);
      bucket.scale.push(node.scale.x, node.scale.y, node.scale.z);
    }
  }

  /** @type {THREE.KeyframeTrack[]} */
  const tracks = [];
  const hasVariation = (arr, stride) => {
    for (let i = stride; i < arr.length; i++) {
      if (Math.abs(arr[i] - arr[i % stride]) > 1e-5) return true;
    }
    return false;
  };

  for (const [name, bucket] of samples.entries()) {
    if (hasVariation(bucket.pos, 3)) {
      tracks.push(new THREE.VectorKeyframeTrack(`${name}.position`, times, bucket.pos));
    }
    if (hasVariation(bucket.quat, 4)) {
      tracks.push(new THREE.QuaternionKeyframeTrack(`${name}.quaternion`, times, bucket.quat));
    }
    if (hasVariation(bucket.scale, 3)) {
      tracks.push(new THREE.VectorKeyframeTrack(`${name}.scale`, times, bucket.scale));
    }
  }

  if (tracks.length === 0) return null;
  return new THREE.AnimationClip(`${id}_loop`, frames / Math.max(1, fps), tracks);
}

/**
 * Conta triângulos, vértices e meshes de um Object3D.
 * @param {THREE.Object3D} object
 */
export function getMeshStats(object) {
  let triangles = 0;
  let vertices = 0;
  let meshes = 0;

  object.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      meshes += 1;
      const geom = obj.geometry;
      const pos = geom.attributes?.position;
      if (pos) vertices += pos.count;
      if (geom.index) {
        triangles += Math.floor(geom.index.count / 3);
      } else if (pos) {
        triangles += Math.floor(pos.count / 3);
      }
    }
  });

  return { triangles, vertices, meshes };
}

/**
 * Exporta o modelo 3D (com animações embutidas) para binário `.glb` (ArrayBuffer).
 * @param {THREE.Object3D} root
 * @param {THREE.AnimationClip[]} [clips=[]]
 * @returns {Promise<ArrayBuffer>}
 */
export function exportGLB(root, clips = []) {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      root,
      (result) => {
        if (result instanceof ArrayBuffer) {
          resolve(result);
        } else {
          reject(new Error('GLTFExporter não retornou ArrayBuffer binário.'));
        }
      },
      (err) => reject(err),
      { binary: true, animations: clips }
    );
  });
}

/**
 * Exporta a malha 3D para texto `.obj`.
 * @param {THREE.Object3D} root
 * @returns {string}
 */
export function exportOBJ(root) {
  const exporter = new OBJExporter();
  return exporter.parse(root);
}

export { THREE };
