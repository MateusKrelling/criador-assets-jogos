import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Download,
  Sparkles,
  Box,
  Image as ImageIcon,
  Film,
  Terminal,
  X,
  Layers,
} from 'lucide-react';
import Viewer2D from './components/Viewer2D.jsx';
import Viewer3D from './components/Viewer3D.jsx';
import BuildLogsPanel from './components/BuildLogsPanel.jsx';
import FolderSidebar from './components/FolderSidebar.jsx';

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: '2d', label: '2D' },
  { id: 'svg', label: 'SVG' },
  { id: '3d', label: '3D' },
  { id: 'animated', label: 'Animados' },
];

function getDownloadLabel(fileName) {
  if (fileName.endsWith('.spritesheet.png')) return 'Spritesheet (.png)';
  if (fileName.endsWith('.spritesheet.json')) return 'Frames (.json)';
  if (fileName.endsWith('.zip')) return 'Pacote Completo (.zip)';
  if (fileName.endsWith('.gif')) return 'Animação (.gif)';
  if (fileName.endsWith('.glb')) return 'Modelo 3D (.glb)';
  if (fileName.endsWith('.obj')) return 'Malha (.obj)';
  if (fileName.endsWith('.svg')) return 'Vetor (.svg)';
  if (fileName.endsWith('.png')) return 'Imagem (.png)';
  return fileName;
}

export default function App() {
  const [catalog, setCatalog] = useState(null);
  const [report, setReport] = useState(null);
  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' | 'logs'
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedPath, setSelectedPath] = useState({ project: null, subfolder: null });
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('./catalog.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setCatalog(data))
      .catch(() => setCatalog({ assets: [] }));

    fetch('./build-report.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setReport(data))
      .catch(() => setReport(null));
  }, []);

  const filteredAssets = useMemo(() => {
    const list = catalog?.assets || [];
    const q = search.trim().toLowerCase();

    return list.filter((item) => {
      const { meta } = item;
      const itemProject = item.project || 'geral';
      const itemSubfolder = item.subfolder || meta.category || 'uncategorized';

      if (selectedPath.project && itemProject !== selectedPath.project) return false;
      if (selectedPath.subfolder && itemSubfolder !== selectedPath.subfolder) return false;
      if (filter === 'animated' && !meta.animated) return false;
      if (filter !== 'all' && filter !== 'animated' && meta.type !== filter) return false;

      if (!q) return true;
      return (
        meta.name.toLowerCase().includes(q) ||
        meta.id.toLowerCase().includes(q) ||
        meta.category.toLowerCase().includes(q) ||
        itemProject.toLowerCase().includes(q) ||
        itemSubfolder.toLowerCase().includes(q) ||
        meta.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [catalog, search, filter, selectedPath]);

  const errorCount = report?.summary?.failed || 0;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">AutoAsset Studio</h1>
              <p className="text-xs text-slate-400">
                Assets 2D, SVG &amp; 3D gerados por código de forma autônoma
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-1 rounded-lg bg-slate-900 p-1 border border-slate-800">
            <button
              onClick={() => setActiveTab('gallery')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'gallery' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" /> Galeria ({catalog?.assets?.length ?? 0})
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'logs' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" /> Logs da IA
              {errorCount > 0 && (
                <span className="rounded-full bg-rose-500 px-1.5 py-0.2 text-[10px] font-bold text-white">
                  {errorCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {activeTab === 'logs' ? (
          <BuildLogsPanel report={report} />
        ) : (
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <FolderSidebar
              assets={catalog?.assets || []}
              selectedPath={selectedPath}
              onSelectPath={setSelectedPath}
            />

            <div className="flex-1 w-full flex flex-col gap-5">
              {/* Breadcrumb da pasta atual */}
              {selectedPath.project && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <button
                    onClick={() => setSelectedPath({ project: null, subfolder: null })}
                    className="hover:text-sky-400 transition"
                  >
                    Todos
                  </button>
                  <span>/</span>
                  <button
                    onClick={() => setSelectedPath({ project: selectedPath.project, subfolder: null })}
                    className={selectedPath.subfolder ? 'hover:text-sky-400 transition' : 'text-slate-100 font-medium'}
                  >
                    {selectedPath.project}
                  </button>
                  {selectedPath.subfolder && (
                    <>
                      <span>/</span>
                      <span className="text-slate-100 font-medium">{selectedPath.subfolder}</span>
                    </>
                  )}
                </div>
              )}

              {/* Barra de busca e filtros */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nome, tag, pasta ou categoria..."
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {FILTERS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        filter === f.id
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid de assets */}
              {!catalog ? (
                <div className="py-16 text-center text-sm text-slate-400">Carregando catálogo...</div>
              ) : filteredAssets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-800 py-16 text-center text-sm text-slate-400">
                  Nenhum asset encontrado para os filtros atuais.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredAssets.map((item) => {
                  const { meta, files } = item;
                  const previewSrc = files[`${meta.id}.gif`] || item.thumbnail;
                  return (
                    <button
                      key={meta.id}
                      onClick={() => setSelected(item)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 text-left transition hover:border-sky-500/60 hover:bg-slate-900"
                    >
                      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-checkerboard p-4">
                        <img
                          src={`./${previewSrc}`}
                          alt={meta.name}
                          className={`max-h-full max-w-full object-contain transition duration-200 group-hover:scale-105 ${
                            meta.pixelArt ? 'pixelated h-32 w-32' : ''
                          }`}
                        />
                        <div className="absolute top-2 left-2 flex items-center gap-1">
                          <span className="inline-flex items-center gap-1 rounded bg-slate-950/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300 border border-slate-800">
                            {meta.type === '3d' ? (
                              <Box className="h-3 w-3" />
                            ) : (
                              <ImageIcon className="h-3 w-3" />
                            )}
                            {meta.type}
                          </span>
                          {meta.animated && (
                            <span className="inline-flex items-center gap-1 rounded bg-indigo-950/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300 border border-indigo-800/60">
                              <Film className="h-3 w-3" /> {meta.frames}f
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col gap-2 p-3.5">
                        <div>
                          <h2 className="font-semibold text-slate-100 group-hover:text-sky-300 transition">
                            {meta.name}
                          </h2>
                          <p className="text-xs font-mono text-slate-500">
                            {meta.width}×{meta.height} • {meta.category}
                          </p>
                        </div>
                        <div className="mt-auto flex flex-wrap gap-1 pt-1">
                          {meta.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[10px] text-slate-400"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  );
                })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal de Inspeção & Download */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Topo do modal */}
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <h2 className="text-lg font-bold text-white">{selected.meta.name}</h2>
                <p className="text-xs text-slate-400">
                  <code>{selected.sourceFile}</code> • {selected.meta.width}×{selected.meta.height}px
                  {selected.meta.animated ? ` • ${selected.meta.frames} frames @ ${selected.meta.fps} FPS` : ''}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Corpo do modal */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
              {selected.meta.type === '3d' ? (
                <Viewer3D asset={selected} />
              ) : (
                <Viewer2D asset={selected} />
              )}

              {selected.meta.description && (
                <p className="text-sm text-slate-300">{selected.meta.description}</p>
              )}

              {/* Downloads com 1 clique */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Downloads (1 clique)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(selected.files)
                    .filter(([name]) => name !== 'thumbnail.png')
                    .map(([name, relPath]) => (
                      <a
                        key={name}
                        href={`./${relPath}`}
                        download={name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-100 transition hover:border-sky-500 hover:bg-sky-600 hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {getDownloadLabel(name)}
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
