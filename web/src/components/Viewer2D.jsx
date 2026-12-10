import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Grid, Eye } from 'lucide-react';

const BG_MODES = [
  { id: 'checker', label: 'Xadrez', className: 'bg-checkerboard' },
  { id: 'grass', label: 'Grama', className: 'bg-[#1b3322]' },
  { id: 'dungeon', label: 'Masmorra', className: 'bg-[#23232c]' },
  { id: 'dark', label: 'Escuro', className: 'bg-slate-950' },
  { id: 'light', label: 'Claro', className: 'bg-slate-100' },
];

const ZOOM_LEVELS = [0.25, 0.5, 1, 2, 4, 8];

export default function Viewer2D({ asset }) {
  const { meta, files } = asset;
  const clipNames = meta.clips ? Object.keys(meta.clips) : [];

  const [tab, setTab] = useState('preview'); // 'preview' | 'spritesheet'
  const [bgMode, setBgMode] = useState('checker');
  const [zoom, setZoom] = useState(meta.pixelArt ? 8 : 1);
  const [activeClip, setActiveClip] = useState(clipNames[0] || null);
  const [playing, setPlaying] = useState(true);
  const [fps, setFps] = useState(meta.fps || 12);
  const [frameIndex, setFrameIndex] = useState(0);

  const canvasRef = useRef(null);
  const sheetImgRef = useRef(null);
  const [sheetLoaded, setSheetLoaded] = useState(false);

  const spritesheetUrl = files[`${meta.id}.spritesheet.png`];
  const staticUrl = files[`${meta.id}.svg`] || files[`${meta.id}.png`] || asset.thumbnail;

  const clipCfg = activeClip && meta.clips?.[activeClip] ? meta.clips[activeClip] : null;
  const activeFrames = clipCfg ? clipCfg.frames : meta.frames;
  const activeRow = clipCfg ? clipCfg.row : 0;

  // Reinicia estados ao trocar de asset
  useEffect(() => {
    const names = meta.clips ? Object.keys(meta.clips) : [];
    const first = names[0] || null;
    setActiveClip(first);
    setSheetLoaded(false);
    setFrameIndex(0);
    setFps((first && meta.clips?.[first]?.fps) || meta.fps || 12);
    setZoom(meta.pixelArt ? Math.min(8, Math.max(2, Math.floor(256 / meta.width))) : 1);

    if (!meta.animated || !spritesheetUrl) return;
    const img = new Image();
    img.onload = () => {
      sheetImgRef.current = img;
      setSheetLoaded(true);
    };
    img.src = `./${spritesheetUrl}`;
  }, [asset.meta.id, meta.animated, meta.clips, meta.fps, meta.pixelArt, meta.width, spritesheetUrl]);

  // Atualiza FPS e reseta frame ao trocar de clip
  const handleSelectClip = (clipName) => {
    setActiveClip(clipName);
    setFrameIndex(0);
    if (meta.clips?.[clipName]?.fps) {
      setFps(meta.clips[clipName].fps);
    }
  };

  // Loop de animação
  useEffect(() => {
    if (!meta.animated || !playing || !sheetLoaded || tab !== 'preview') return;
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % Math.max(1, activeFrames));
    }, Math.max(16, Math.round(1000 / Math.max(1, fps))));
    return () => clearInterval(interval);
  }, [meta.animated, activeFrames, playing, fps, sheetLoaded, tab]);

  // Desenha o frame atual (da linha do clip ativo) no canvas
  useEffect(() => {
    if (!meta.animated || !sheetLoaded || tab !== 'preview') return;
    const canvas = canvasRef.current;
    const img = sheetImgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, meta.width, meta.height);
    ctx.imageSmoothingEnabled = !meta.pixelArt;
    ctx.drawImage(
      img,
      frameIndex * meta.width,
      activeRow * meta.height,
      meta.width,
      meta.height,
      0,
      0,
      meta.width,
      meta.height
    );
  }, [frameIndex, activeRow, meta.animated, meta.width, meta.height, meta.pixelArt, sheetLoaded, tab]);

  const bgClass = BG_MODES.find((b) => b.id === bgMode)?.className || 'bg-checkerboard';
  const renderedW = Math.round(meta.width * zoom);
  const renderedH = Math.round(meta.height * zoom);

  return (
    <div className="flex flex-col gap-3">
      {/* Barra de controles */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-900/80 p-2 border border-slate-800">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setTab('preview')}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              tab === 'preview' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" /> Preview
          </button>
          {meta.animated && spritesheetUrl && (
            <button
              onClick={() => setTab('spritesheet')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                tab === 'spritesheet' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid className="h-3.5 w-3.5" /> Spritesheet
              {clipNames.length > 0 ? ` (${clipNames.length} clips)` : ` (${meta.frames}f)`}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Escala real de jogo + zoom */}
          {tab === 'preview' && (
            <div className="flex items-center gap-1 rounded-md bg-slate-950 p-0.5 border border-slate-800">
              {ZOOM_LEVELS.map((z) => (
                <button
                  key={z}
                  onClick={() => setZoom(z)}
                  className={`rounded px-2 py-0.5 text-xs font-mono ${
                    zoom === z ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {z}x
                </button>
              ))}
            </div>
          )}

          {/* Fundos de contraste (incluindo grama escura e pedra de masmorra) */}
          <div className="flex items-center gap-1 rounded-md bg-slate-950 p-0.5 border border-slate-800">
            {BG_MODES.map((b) => (
              <button
                key={b.id}
                onClick={() => setBgMode(b.id)}
                className={`rounded px-2 py-0.5 text-xs ${
                  bgMode === b.id ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Seletor de clips (quando meta.clips está definido) */}
      {clipNames.length > 0 && tab === 'preview' && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-900/60 px-3 py-2 border border-slate-800">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
            Clip:
          </span>
          {clipNames.map((name) => (
            <button
              key={name}
              onClick={() => handleSelectClip(name)}
              className={`rounded-md px-2.5 py-1 text-xs font-mono transition ${
                activeClip === name
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {name} ({meta.clips[name].frames}f)
            </button>
          ))}
        </div>
      )}

      {/* Área de visualização */}
      <div
        className={`relative flex min-h-[340px] max-h-[440px] w-full items-center justify-center overflow-auto rounded-xl border border-slate-800 p-6 ${bgClass}`}
      >
        {tab === 'preview' ? (
          <>
            {meta.animated && spritesheetUrl ? (
              <canvas
                ref={canvasRef}
                width={meta.width}
                height={meta.height}
                style={{ width: renderedW, height: renderedH }}
                className={meta.pixelArt ? 'pixelated' : ''}
              />
            ) : (
              <img
                src={`./${staticUrl}`}
                alt={meta.name}
                style={{ width: renderedW, height: renderedH }}
                className={`max-w-none ${meta.pixelArt ? 'pixelated' : ''}`}
              />
            )}
            <span className="pointer-events-none absolute bottom-2 right-3 rounded bg-slate-950/75 px-2 py-0.5 text-[11px] font-mono text-slate-300">
              {renderedW}×{renderedH}px ({zoom}x)
            </span>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <img
              src={`./${spritesheetUrl}`}
              alt={`${meta.name} spritesheet`}
              className={`max-w-none border border-sky-500/40 ${meta.pixelArt ? 'pixelated' : ''}`}
            />
            <span className="rounded bg-slate-950/80 px-2 py-1 text-xs font-mono text-slate-300">
              {clipNames.length > 0
                ? `${clipNames.length} clips em linhas (${clipNames.join(', ')}) • frame ${meta.width}×${meta.height}px`
                : `${meta.width * meta.frames}×${meta.height}px • ${meta.frames} frames horizontais`}
            </span>
          </div>
        )}
      </div>

      {/* Player de animação */}
      {meta.animated && tab === 'preview' && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-slate-900/80 p-3 border border-slate-800">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-600 text-white hover:bg-sky-500"
            title={playing ? 'Pausar' : 'Reproduzir'}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <div className="flex flex-1 items-center gap-2 min-w-[160px]">
            <span className="text-xs font-mono text-slate-400 w-20">
              Frame {frameIndex + 1}/{activeFrames}
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(0, activeFrames - 1)}
              value={Math.min(frameIndex, Math.max(0, activeFrames - 1))}
              onChange={(e) => {
                setPlaying(false);
                setFrameIndex(Number(e.target.value));
              }}
              className="flex-1 accent-sky-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">{fps} FPS</span>
            <input
              type="range"
              min={1}
              max={60}
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-24 accent-sky-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}
