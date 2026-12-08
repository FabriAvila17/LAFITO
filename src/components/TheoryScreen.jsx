import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import CircuitDiagram from './CircuitDiagram.jsx';
import Mascot from './Mascot.jsx';

/**
 * Pre-exercise "Guía Rápida" theory screen for each level.
 * Shows summary, intuitive analogy, Voltio's memory trick, formula cards, and a step-by-step solved example.
 */
export default function TheoryScreen({ level, onBack, onStartPractice }) {
  const { theory, unit } = level;

  return (
    <main className="mx-auto max-w-3xl px-3 pb-16 pt-4 sm:px-6 sm:pt-6">
      {/* Top navigation & Level header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-2 text-xs font-black text-slate-700 transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Mapa
        </button>

        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-xs"
          style={{ backgroundColor: unit.themeColor }}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Guía Rápida · Unidad {unit.number} · Nivel {level.id}
        </span>
      </div>

      {/* Main Title Card */}
      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 sm:text-3xl">{level.title}</h1>
        <p className="mt-2.5 text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          {theory.summary}
        </p>

        {/* Intuitive Analogy */}
        <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/80 p-4 dark:border-sky-500/40 dark:bg-sky-950/40">
          <div className="flex items-center gap-2 text-sky-800 dark:text-sky-300">
            <Lightbulb className="h-5 w-5 shrink-0 text-[#1CB0F6]" />
            <h2 className="text-sm font-black sm:text-base">{theory.analogy.title}</h2>
          </div>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-300">
            {theory.analogy.description}
          </p>
        </div>
      </section>

      {/* Voltio's Practical Formula Trick */}
      <section className="mt-5 rounded-3xl border-2 border-amber-300 bg-amber-50/70 p-4 shadow-sm dark:border-amber-400/50 dark:bg-amber-950/30">
        <Mascot mood="thinking" size="sm" message={theory.mascotTip} />
      </section>

      {/* Formula Cards */}
      <section className="mt-5">
        <h2 className="mb-3 flex items-center gap-2 text-base font-black text-slate-900 dark:text-slate-100 sm:text-lg">
          <Sparkles className="h-5 w-5 text-[#FFC800]" />
          Fórmulas clave del nivel
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {theory.formulas.map((formula) => (
            <div
              key={formula.symbol}
              className="flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-900"
            >
              <div>
                <span className="inline-block rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-base font-black text-[#0369A1] dark:border-sky-500/40 dark:bg-sky-950/60 dark:text-[#1CB0F6] sm:text-lg">
                  {formula.symbol}
                </span>
                <h3 className="mt-2.5 text-sm font-black text-slate-800 dark:text-slate-100">
                  {formula.expression}
                </h3>
              </div>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                {formula.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Solved Example Step-by-Step */}
      <section className="mt-6 rounded-3xl border-2 border-emerald-200 bg-white p-5 shadow-sm dark:border-emerald-500/40 dark:bg-slate-900 sm:p-6">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#58CC02]" />
          <h2 className="text-base font-black uppercase tracking-wide sm:text-lg">
            Ejemplo resuelto paso a paso
          </h2>
        </div>

        <p className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-200 sm:text-base">
          {theory.solvedExample.problem}
        </p>

        {theory.solvedExample.diagram && (
          <div className="mt-4">
            <CircuitDiagram diagram={theory.solvedExample.diagram} compact />
          </div>
        )}

        <ol className="mt-4 space-y-2.5">
          {theory.solvedExample.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-xs font-black text-white">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-300">
          Resultado: {theory.solvedExample.finalAnswer}
        </div>
      </section>

      {/* Primary CTA */}
      <div className="mt-7">
        <button
          type="button"
          onClick={onStartPractice}
          className="w-full rounded-2xl border-b-4 border-[#46A302] bg-[#58CC02] px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-md transition-all hover:brightness-105 active:translate-y-1 active:border-b-0 sm:text-lg"
        >
          ¡Entendido, vamos a practicar!
        </button>
      </div>
    </main>
  );
}
