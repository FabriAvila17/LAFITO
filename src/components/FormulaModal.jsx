import React from 'react';
import { BookOpen, X } from 'lucide-react';
import Mascot from './Mascot.jsx';

/**
 * Accessible reference modal during exercises to review the current level's formulas.
 */
export default function FormulaModal({ level, onClose }) {
  if (!level) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="formula-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-[#1CB0F6] dark:bg-sky-950">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                Fórmulas del Nivel {level.id}
              </p>
              <h2 id="formula-modal-title" className="text-lg font-black text-slate-900 dark:text-slate-100">
                {level.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar fórmulas"
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {level.theory.formulas.map((f) => (
            <div
              key={f.symbol}
              className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/80"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-xl bg-white px-3 py-1 text-base font-black text-[#0369A1] shadow-xs ring-1 ring-sky-200 dark:bg-slate-900 dark:text-[#1CB0F6] dark:ring-sky-500/40">
                  {f.symbol}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {f.expression}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">{f.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-3 dark:border-amber-400/40 dark:bg-amber-950/30">
          <Mascot mood="thinking" size="sm" message={level.theory.mascotTip} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] py-3 text-sm font-black text-white transition-all hover:brightness-105 active:translate-y-1 active:border-b-0"
        >
          Volver al ejercicio
        </button>
      </div>
    </div>
  );
}
