import React from 'react';
import { CheckCircle2, AlertCircle, Database, Clock } from 'lucide-react';

export default function BuildLogsPanel({ report }) {
  if (!report) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-center text-sm text-slate-400">
        Nenhum <code>build-report.json</code> disponível ainda.
      </div>
    );
  }

  const { summary, results, finishedAt } = report;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="text-xs text-slate-400">Total de Scripts</div>
          <div className="mt-1 text-2xl font-bold text-slate-100">{summary.total}</div>
        </div>
        <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 p-3">
          <div className="text-xs text-emerald-400">Renderizados</div>
          <div className="mt-1 text-2xl font-bold text-emerald-300">{summary.rendered}</div>
        </div>
        <div className="rounded-xl border border-sky-900/50 bg-sky-950/20 p-3">
          <div className="text-xs text-sky-400">Do Cache (SHA-256)</div>
          <div className="mt-1 text-2xl font-bold text-sky-300">{summary.cached}</div>
        </div>
        <div className="rounded-xl border border-rose-900/50 bg-rose-950/20 p-3">
          <div className="text-xs text-rose-400">Erros</div>
          <div className="mt-1 text-2xl font-bold text-rose-300">{summary.failed}</div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
          <span>Último build: {new Date(finishedAt).toLocaleString()}</span>
          <a
            href="./build-report.json"
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 hover:underline"
          >
            Abrir JSON bruto
          </a>
        </div>

        <div className="divide-y divide-slate-800/80">
          {results.map((item) => (
            <div key={item.file} className="flex flex-col gap-1 px-4 py-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  {item.status === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  {item.status === 'cached' && <Database className="h-4 w-4 text-sky-400" />}
                  {item.status === 'error' && <AlertCircle className="h-4 w-4 text-rose-400" />}
                  <span className="text-slate-200">{item.file}</span>
                  {item.id && <span className="text-slate-500">→ {item.id}</span>}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Clock className="h-3 w-3" /> {item.durationMs}ms
                </div>
              </div>
              {item.error && (
                <div className="mt-1 rounded-md bg-rose-950/40 border border-rose-900/60 p-2 font-mono text-xs text-rose-300">
                  {item.error.line ? `Linha ${item.error.line}:${item.error.column ?? 0} — ` : ''}
                  {item.error.message}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
