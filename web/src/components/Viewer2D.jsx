import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Grid, Eye } from 'lucide-react';

const BG_MODES = [
  { id: 'checker', label: 'Xadrez', className: 'bg-checkerboard' },
  { id: 'dark', label: 'Escuro', className: 'bg-slate-900' },
  { id: 'light', label: 'Claro', className: 'bg-slate-100' },
];

const ZOOM_LEVELS = [1, 2, 4, 8];

export default function Viewer2D({ asset }) {
  const { meta, files } = asset;
  const [tab, setTab] = useState('preview'); // 'preview' | 'spritesheet'
  const [bgMode, setBgMode] = useState('checker');
  const [zoom, setZoom] = useState(meta.pixelArt ? 8 : 1);
  const [playing, setPlaying] = useState(true);
  const [fps, setFps] = useState(meta.fps || 12);
  const [frameIndex, setFrameIndex] = useState(0);

  const canvasRef = useRef(null);
  const sheetImgRef = useRef(null);
  const [sheetLoaded, setSheetLoaded] = useState(false);

  const spritesheetUrl = files[`${meta.id}.spritesheet.png`];
  const staticUrl = files[`${meta.id}.svg`] || files[`${meta.id}.png`] || asset.thumbnail;

  // Carrega a spritesheet para reprodução controlada por frame/FPS
  useEffect(() => {
    setSheetLoaded(false);
    setFrameIndex(0);
    setFps(meta.fps || 12);
    setZoom(meta.pixelArt ? Math.min(8, Math.max(2, Math.floor(256 / meta.width))) : 1);

    if (!meta.animated || !spritesheetUrl) return;
    const img = new Image();
    img.onload = () => {
      sheetImgRef.current = img;
      setSheetLoaded(true);
    };
    img.src = `./${spritesheetUrl}`;
  }, [asset.meta.id, meta.animated, meta.fps, meta.pixelArt, meta.width, spritesheetUrl]);

  // Loop de animação
  useEffect(() => {
    if (!meta.animated || !playing || !sheetLoaded || tab !== 'preview') return;
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % meta.frames);
    }, Math.max(16, Math.round(1000 / Math.max(1, fps))));
    return () => clearInterval(interval);
  }, [meta.animated, meta.frames, playing, fps, sheetLoaded, tab]);

  // Desenha o frame atual no canvas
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
      0,
      meta.width,
      meta.height,
      0,
      0,
      meta.width,
      meta.height
    );
  }, [frameIndex, meta.animated, meta.width, meta.height, meta.pixelArt, sheetLoaded, tab]);

  const bgClass = BG_MODES.find((b) => b.id === bgMode)?.className || 'bg-checkerboard';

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
              <Grid className="h-3.5 w-3.5" /> Spritesheet ({meta.frames} frames)
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom */}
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

          {/* Fundo */}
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

      {/* Área de visualização */}
      <div
        className={`relative flex min-h-[340px] max-h-[440px] w-full items-center justify-center overflow-auto rounded-xl border border-slate-800 p-6 ${bgClass}`}
      >
        {tab === 'preview' ? (
          meta.animated && spritesheetUrl ? (
            <canvas
              ref={canvasRef}
              width={meta.width}
              height={meta.height}
              style={{ width: meta.width * zoom, height: meta.height * zoom }}
              className={meta.pixelArt ? 'pixelated' : ''}
            />
          ) : (
            <img
              src={`./${staticUrl}`}
              alt={meta.name}
              style={{ width: meta.width * zoom, height: meta.height * zoom }}
              className={`max-w-none ${meta.pixelArt ? 'pixelated' : ''}`}
            />
          )
        ) : (
          <div className="flex flex-col items-center gap-3">
            <img
              src={`./${spritesheetUrl}`}
              alt={`${meta.name} spritesheet`}
              style={{
                width: meta.width * meta.frames * (meta.pixelArt ? 3 : 1),
                height: meta.height * (meta.pixelArt ? 3 : 1),
              }}
              className={`max-w-none border border-sky-500/40 ${meta.pixelArt ? 'pixelated' : ''}`}
            />
            <span className="rounded bg-slate-950/80 px-2 py-1 text-xs font-mono text-slate-300">
              {meta.width * meta.frames}x{meta.height}px • {meta.frames} frames horizontais ({meta.width}x{meta.height}px)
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
            <span className="text-xs font-mono text-slate-400 w-16">
              Frame {frameIndex + 1}/{meta.frames}
            </span>
            <input
              type="range"
              min={0}
              max={meta.frames - 1}
              value={frameIndex}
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
