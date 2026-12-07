import React, { useMemo, useState } from 'react';
import { Folder, FolderOpen, ChevronRight, ChevronDown, Layers } from 'lucide-react';

function formatLabel(slug) {
  if (!slug || slug === 'geral') return 'Geral';
  return slug
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Constrói uma árvore de 2 níveis: Projeto (Pasta do Jogo) -> Subcategoria (Subpasta).
 */
export function buildFolderTree(assets) {
  const projects = new Map();

  for (const item of assets) {
    const project = item.project || 'geral';
    const subfolder = item.subfolder || item.meta?.category || 'uncategorized';

    if (!projects.has(project)) {
      projects.set(project, { id: project, count: 0, subfolders: new Map() });
    }
    const projNode = projects.get(project);
    projNode.count += 1;
    projNode.subfolders.set(subfolder, (projNode.subfolders.get(subfolder) || 0) + 1);
  }

  return Array.from(projects.values())
    .sort((a, b) => (a.id === 'geral' ? 1 : b.id === 'geral' ? -1 : a.id.localeCompare(b.id)))
    .map((p) => ({
      id: p.id,
      label: formatLabel(p.id),
      count: p.count,
      subfolders: Array.from(p.subfolders.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([id, count]) => ({ id, label: formatLabel(id), count })),
    }));
}

export default function FolderSidebar({ assets, selectedPath, onSelectPath }) {
  const tree = useMemo(() => buildFolderTree(assets), [assets]);
  const [expanded, setExpanded] = useState(() => new Set(['geral']));

  const toggleProject = (projId) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(projId)) next.delete(projId);
      else next.add(projId);
      return next;
    });
  };

  const isAll = !selectedPath.project;

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex flex-col gap-1">
        <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Pastas &amp; Projetos
        </div>

        <button
          onClick={() => onSelectPath({ project: null, subfolder: null })}
          className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition ${
            isAll
              ? 'bg-sky-600 text-white'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5" />
            Todos os Assets
          </span>
          <span className={`font-mono text-[11px] ${isAll ? 'text-sky-100' : 'text-slate-500'}`}>
            {assets.length}
          </span>
        </button>

        <div className="mt-1 flex flex-col gap-0.5">
          {tree.map((proj) => {
            const isOpen = expanded.has(proj.id) || selectedPath.project === proj.id;
            const isProjActive = selectedPath.project === proj.id && !selectedPath.subfolder;

            return (
              <div key={proj.id} className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  <button
                    onClick={() => toggleProject(proj.id)}
                    className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                    title={isOpen ? 'Recolher' : 'Expandir'}
                  >
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => {
                      if (!isOpen) toggleProject(proj.id);
                      onSelectPath({ project: proj.id, subfolder: null });
                    }}
                    className={`flex flex-1 items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                      isProjActive
                        ? 'bg-sky-600/90 text-white'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {isOpen ? (
                        <FolderOpen className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      ) : (
                        <Folder className="h-3.5 w-3.5 shrink-0 text-amber-400/80" />
                      )}
                      <span className="truncate">{proj.label}</span>
                    </span>
                    <span className={`font-mono text-[11px] ${isProjActive ? 'text-sky-100' : 'text-slate-500'}`}>
                      {proj.count}
                    </span>
                  </button>
                </div>

                {isOpen && (
                  <div className="ml-5 mt-0.5 flex flex-col gap-0.5 border-l border-slate-800 pl-2">
                    {proj.subfolders.map((sub) => {
                      const isSubActive =
                        selectedPath.project === proj.id && selectedPath.subfolder === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => onSelectPath({ project: proj.id, subfolder: sub.id })}
                          className={`flex items-center justify-between rounded-md px-2 py-1 text-xs transition ${
                            isSubActive
                              ? 'bg-sky-600/20 text-sky-300 border border-sky-500/40'
                              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                          }`}
                        >
                          <span className="truncate">{sub.label}</span>
                          <span className="font-mono text-[10px] text-slate-500">{sub.count}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
