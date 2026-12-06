import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  Gauge,
  GitBranch,
  MessageCircle,
  Minimize2,
  Network,
  RefreshCw,
  Repeat,
  Split,
  Star,
  Zap,
} from 'lucide-react';
import { MASCOT_MAP_TIPS, UNITS } from '../data/curriculum.js';
import Mascot from './Mascot.jsx';

const LEVEL_ICONS = {
  zap: Zap,
  gauge: Gauge,
  'git-branch': GitBranch,
  split: Split,
  repeat: Repeat,
  network: Network,
};

// Gentle serpentine horizontal offsets that stay safe inside mobile viewports
const SNAKE_OFFSETS = ['translate-x-0', '-translate-x-8 sm:-translate-x-12', 'translate-x-8 sm:translate-x-12'];

/**
 * Serpentine Duolingo-style learning path divided into 3 color-coded units and 6 freely accessible levels.
 */
export default function LearningPath({ progress, onSelectLevel }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [mascotCollapsed, setMascotCollapsed] = useState(false);

  const completedCount = Object.values(progress.levels || {}).filter((l) => l.completed).length;

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % MASCOT_MAP_TIPS.length);
  };

  return (
    <main className="mx-auto max-w-3xl px-3 pb-24 pt-5 sm:px-6 sm:pt-7">
      {/* Progress overview pill */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3.5 shadow-sm sm:px-5">
        <div>
          <h1 className="text-lg font-black text-slate-900 sm:text-xl">
            Ruta de Aprendizaje: Circuitos en CD
          </h1>
          <p className="text-xs font-bold text-slate-500 sm:text-sm">
            Todos los niveles están abiertos. ¡Elige cualquiera para aprender o repasar!
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 sm:text-sm">
          <Check className="h-4 w-4 stroke-[3]" />
          <span>{completedCount} / 6 completados</span>
        </div>
      </div>

      {/* Interactive Voltio Banner on the Map */}
      {!mascotCollapsed && (
        <section
          aria-label="Consejo de Voltio"
          className="animate-pop-in mb-7 rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-3.5 shadow-sm sm:p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <Mascot
              mood="happy"
              size="sm"
              message={MASCOT_MAP_TIPS[tipIndex]}
              className="flex-1"
            />
            <button
              type="button"
              onClick={() => setMascotCollapsed(true)}
              aria-label="Minimizar a Voltio"
              title="Minimizar a Voltio"
              className="shrink-0 rounded-xl border-2 border-slate-200 bg-white p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2.5 flex justify-end">
            <button
              type="button"
              onClick={handleNextTip}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-amber-300 border-b-4 bg-white px-3 py-1 text-xs font-black text-amber-800 transition-all hover:bg-amber-50 active:translate-y-0.5 active:border-b-2"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Otro tip de Voltio
            </button>
          </div>
        </section>
      )}

      {/* Units & Serpentine Level Nodes */}
      <div className="space-y-8">
        {UNITS.map((unit, unitIdx) => (
          <section key={unit.id} className="space-y-6">
            {/* Unit Banner */}
            <div
              className="rounded-3xl border-b-4 p-4 text-white shadow-sm sm:px-6 sm:py-5"
              style={{
                backgroundColor: unit.themeColor,
                borderBottomColor: unit.shadowColor,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-white/25 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                    Unidad {unit.number}
                  </span>
                  <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">
                    {unit.title}
                  </h2>
                  <p className="text-xs font-bold text-white/90 sm:text-sm">{unit.subtitle}</p>
                </div>
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black sm:flex">
                  {unit.number}
                </div>
              </div>
            </div>

            {/* Serpentine Nodes for this Unit */}
            <div className="relative flex flex-col items-center gap-7 py-2">
              {unit.levels.map((level, levelIdx) => {
                const globalIndex = unitIdx * 2 + levelIdx;
                const offsetClass =
                  SNAKE_OFFSETS[globalIndex % 2 === 0 ? (globalIndex % 4 === 0 ? 0 : 2) : 1];

                const saved = progress.levels?.[level.id];
                const isCompleted = Boolean(saved?.completed);
                const stars = saved?.stars ?? 0;
                const IconComponent = LEVEL_ICONS[level.icon] || Zap;

                return (
                  <div
                    key={level.id}
                    className={`relative flex flex-col items-center transition-transform ${offsetClass}`}
                  >
                    {/* Connector line to next node inside same unit */}
                    {levelIdx < unit.levels.length - 1 && (
                      <div
                        className="pointer-events-none absolute top-20 -z-10 h-14 w-1.5 rounded-full bg-slate-200"
                        aria-hidden="true"
                      />
                    )}

                    {/* Status Pill above node */}
                    <div className="mb-2 flex items-center gap-1.5">
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-emerald-700 shadow-2xs">
                          <Check className="h-3 w-3 stroke-[3]" />
                          Completado · {saved.bestScore ?? 0}/4
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-slate-500 shadow-2xs">
                          Pendiente · Nivel {level.id}
                        </span>
                      )}
                    </div>

                    {/* Tactile 3D Level Node Button */}
                    <button
                      type="button"
                      onClick={() => onSelectLevel(level.id)}
                      aria-label={`Abrir Nivel ${level.id}: ${level.title}`}
                      className={`group relative flex h-20 w-20 items-center justify-center rounded-full border-4 transition-all active:translate-y-1.5 sm:h-24 sm:w-24 ${
                        isCompleted
                          ? 'border-amber-300 bg-[#58CC02] text-white shadow-[0_6px_0_#46A302] active:shadow-none'
                          : 'border-white text-white shadow-[0_6px_0_rgba(15,23,42,0.22)] hover:scale-105 active:shadow-none'
                      }`}
                      style={
                        isCompleted
                          ? undefined
                          : {
                              backgroundColor: unit.themeColor,
                              boxShadow: `0 6px 0 ${unit.shadowColor}`,
                            }
                      }
                    >
                      <IconComponent className="h-9 w-9 stroke-[2.5] transition-transform group-hover:scale-110 sm:h-10 sm:w-10" />

                      {/* Corner level number badge */}
                      <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-xs font-black text-white shadow-sm">
                        {level.id}
                      </span>
                    </button>

                    {/* Stars Row for Completed Levels */}
                    {isCompleted && (
                      <div className="mt-2.5 flex items-center gap-1" aria-label={`${stars} de 3 estrellas`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`h-4 w-4 ${
                              s <= stars
                                ? 'fill-[#FFC800] text-[#D97706]'
                                : 'fill-slate-200 text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Level Title Card Button */}
                    <button
                      type="button"
                      onClick={() => onSelectLevel(level.id)}
                      className="mt-2 flex max-w-[230px] items-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white px-3.5 py-2 text-center shadow-xs transition hover:border-sky-300 hover:bg-sky-50/50 sm:max-w-[260px]"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-black text-slate-800 sm:text-sm leading-tight">
                          {level.title}
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-slate-400">
                          {isCompleted
                            ? `Mejor: ${saved.bestAccuracy ?? 0}% · Repasar`
                            : `4 ejercicios · +${level.xpReward} XP`}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Collapsed floating Voltio pill in bottom-right corner */}
      {mascotCollapsed && (
        <button
          type="button"
          onClick={() => setMascotCollapsed(false)}
          className="animate-pop-in fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full border-2 border-amber-300 border-b-4 bg-white py-1.5 pl-2 pr-3.5 shadow-lg transition hover:bg-amber-50 active:translate-y-0.5"
          title="Ver consejos de Voltio"
        >
          <Mascot mood="happy" size="sm" animate={false} className="!gap-0 [&>div]:!h-10 [&>div]:!w-10" />
          <span className="flex items-center gap-1 text-xs font-black text-slate-800">
            <MessageCircle className="h-3.5 w-3.5 text-[#1CB0F6]" />
            Voltio
          </span>
        </button>
      )}
    </main>
  );
}
