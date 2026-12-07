import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Play, Pause, Grid3X3, Compass, Box } from 'lucide-react';

export default function Viewer3D({ asset }) {
  const { meta, files, stats } = asset;
  const containerRef = useRef(null);
  const mixerRef = useRef(null);
  const modelRef = useRef(null);
  const gridRef = useRef(null);
  const axesRef = useRef(null);
  const playingRef = useRef(true);

  const [wireframe, setWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showAxes, setShowAxes] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hasAnimation, setHasAnimation] = useState(Boolean(meta.animated));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (gridRef.current) gridRef.current.visible = showGrid;
  }, [showGrid]);

  useEffect(() => {
    if (axesRef.current) axesRef.current.visible = showAxes;
  }, [showAxes]);

  useEffect(() => {
    if (!modelRef.current) return;
    modelRef.current.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          m.wireframe = wireframe;
        });
      }
    });
  }, [wireframe]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = 380;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
    camera.position.set(2.8, 2.2, 3.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Iluminação de estúdio
    scene.add(new THREE.HemisphereLight(0xf0f6ff, 0x1e293b, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(4, 6, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xa5c8ff, 0.7);
    fill.position.set(-4, 3, 2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffe1b5, 0.85);
    rim.position.set(0, 4, -5);
    scene.add(rim);

    const grid = new THREE.GridHelper(8, 16, 0x38bdf8, 0x1e293b);
    grid.visible = showGrid;
    scene.add(grid);
    gridRef.current = grid;

    const axes = new THREE.AxesHelper(1.5);
    axes.visible = showAxes;
    scene.add(axes);
    axesRef.current = axes;

    const glbUrl = files[`${meta.id}.glb`];
    const loader = new GLTFLoader();
    setLoading(true);

    loader.load(
      `./${glbUrl}`,
      (gltf) => {
        const model = gltf.scene;
        modelRef.current = model;
        scene.add(model);

        // Enquadra a câmera no modelo
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 0.5);
        const dist = (maxDim / (2 * Math.tan((camera.fov * Math.PI) / 360))) * 1.6;
        camera.position.copy(center).add(new THREE.Vector3(0.7, 0.55, 0.85).normalize().multiplyScalar(dist));
        controls.target.copy(center);
        controls.update();

        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
          mixerRef.current = mixer;
          setHasAnimation(true);
        } else {
          setHasAnimation(false);
        }
        setLoading(false);
      },
      undefined,
      () => setLoading(false)
    );

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      if (mixerRef.current && playingRef.current) {
        mixerRef.current.update(dt);
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      mixerRef.current = null;
      modelRef.current = null;
    };
  }, [asset.meta.id, files, meta.id]);

  return (
    <div className="flex flex-col gap-3">
      {/* Barra de inspeção 3D */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-900/80 p-2 border border-slate-800">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setWireframe((v) => !v)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              wireframe ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Box className="h-3.5 w-3.5" /> Wireframe
          </button>
          <button
            onClick={() => setShowGrid((v) => !v)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              showGrid ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" /> Grade
          </button>
          <button
            onClick={() => setShowAxes((v) => !v)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              showAxes ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Compass className="h-3.5 w-3.5" /> Eixos
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
          {stats && (
            <>
              <span>{stats.triangles.toLocaleString()} tris</span>
              <span>•</span>
              <span>{stats.meshes} meshes</span>
            </>
          )}
          {hasAnimation && (
            <button
              onClick={() => setPlaying((p) => !p)}
              className="flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-white hover:bg-sky-500"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? 'Pausar' : 'Animar'}
            </button>
          )}
        </div>
      </div>

      {/* Viewport WebGL */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        <div ref={containerRef} className="w-full h-[380px]" />
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70 text-xs text-slate-300">
            Carregando modelo .glb...
          </div>
        )}
        <div className="pointer-events-none absolute bottom-2 left-3 rounded bg-slate-950/75 px-2 py-0.5 text-[11px] text-slate-400">
          Arraste para orbitar • Scroll para zoom • Botão direito para pan
        </div>
      </div>
    </div>
  );
}
