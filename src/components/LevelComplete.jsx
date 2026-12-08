import React from 'react';
import { Award, CheckCircle2, Home, RotateCcw, Star, XCircle, Zap } from 'lucide-react';
import { calculateStars } from '../utils/storage.js';
import ConfettiBurst from './ConfettiBurst.jsx';
import Mascot from './Mascot.jsx';

/**
 * End-of-level celebration summary screen with confetti, Voltio celebrating, stats, certificate CTA, and replay/map CTAs.
 */
export default function LevelComplete({
  level,
  result,
  allCompleted = false,
  onOpenCertificate,
  onReplay,
  onBackToMap,
}) {
  const { correctCount, errorCount, totalQuestions, xpEarned } = result;
  const totalAttempts = Math.max(1, correctCount + errorCount);
  const accuracy = Math.round((correctCount / totalAttempts) * 100);
  const stars = calculateStars(accuracy);
  const greatRun = accuracy >= 75;

  const mascotMessage =
    accuracy === 100
      ? '¡100% de precisión! ¡Nivel perfecto, dominas este circuito como todo un profesional!'
      : greatRun
        ? '¡Gran trabajo! Completaste el nivel con un voltaje altísimo.'
        : '¡Nivel terminado! Cada intento entrena tu mente de ingeniero. ¿Lo intentamos otra vez para subir las estrellas?';

  return (
    <main className="mx-auto max-w-xl px-3 pb-16 pt-6 sm:px-6 sm:pt-10">
      {greatRun && <ConfettiBurst />}

      <section className="animate-pop-in rounded-3xl border-2 border-slate-200 bg-white p-6 text-center shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white"
          style={{ backgroundColor: level.unit.themeColor }}
        >
          <Award className="h-3.5 w-3.5" />
          Nivel {level.id} completado
        </span>

        <h1 className="mt-3 text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
          {accuracy === 100 ? '¡Energía al Máximo!' : greatRun ? '¡Nivel Superado!' : '¡Sigue Adelante!'}
        </h1>
        <p className="mt-1 text-sm font-bold text-slate-500 dark:text-slate-400">{level.title}</p>

        {/* Stars */}
        <div className="mt-4 flex items-center justify-center gap-2" aria-label={`${stars} de 3 estrellas`}>
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`h-9 w-9 transition-transform ${
                s <= stars
                  ? 'scale-110 fill-[#FFC800] text-[#D97706] drop-shadow-xs'
                  : 'fill-slate-100 text-slate-300 dark:fill-slate-800 dark:text-slate-600'
              }`}
            />
          ))}
        </div>

        {/* Voltio Celebrating */}
        <div className="mt-5 flex justify-center">
          <Mascot
            mood={greatRun ? 'celebrating' : 'encouraging'}
            size="lg"
            layout="column"
            message={mascotMessage}
          />
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-500/40 dark:bg-emerald-950/40">
            <div className="flex items-center justify-center gap-1 text-xs font-black uppercase text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 text-[#58CC02]" />
              Aciertos
            </div>
            <p className="mt-1 text-xl font-black text-emerald-900 dark:text-white">
              {correctCount}/{totalQuestions}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-3 dark:border-rose-500/40 dark:bg-rose-950/40">
            <div className="flex items-center justify-center gap-1 text-xs font-black uppercase text-rose-700 dark:text-rose-300">
              <XCircle className="h-4 w-4 text-[#FF4B4B]" />
              Errores
            </div>
            <p className="mt-1 text-xl font-black text-rose-900 dark:text-white">{errorCount}</p>
          </div>

          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-3 dark:border-sky-500/40 dark:bg-sky-950/40">
            <div className="text-xs font-black uppercase text-sky-700 dark:text-[#1CB0F6]">
              Precisión
            </div>
            <p className="mt-1 text-xl font-black text-sky-900 dark:text-white">{accuracy}%</p>
          </div>

          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 dark:border-amber-400/50 dark:bg-amber-950/40">
            <div className="flex items-center justify-center gap-1 text-xs font-black uppercase text-amber-800 dark:text-[#FFC800]">
              <Zap className="h-4 w-4 fill-[#FFC800] text-[#D97706]" />
              XP
            </div>
            <p className="mt-1 text-xl font-black text-amber-900 dark:text-white">+{xpEarned}</p>
          </div>
        </div>

        {/* Certificate CTA when 6/6 levels are completed */}
        {allCompleted && (
          <button
            type="button"
            onClick={onOpenCertificate}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#E5A900] bg-[#FFC800] px-5 py-3.5 text-sm font-black uppercase tracking-wide text-slate-900 shadow-md transition-all hover:brightness-105 active:translate-y-1 active:border-b-0"
          >
            <Award className="h-5 w-5" />
            Descargar mi Certificado
          </button>
        )}

        {/* Action Buttons */}
        <div className={`${allCompleted ? 'mt-3' : 'mt-7'} flex flex-col gap-3 sm:flex-row`}>
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-5 py-3.5 text-sm font-black uppercase tracking-wide text-slate-700 transition-all hover:bg-slate-50 active:translate-y-1 active:border-b-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Repetir nivel
          </button>
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] px-5 py-3.5 text-sm font-black uppercase tracking-wide text-white transition-all hover:brightness-105 active:translate-y-1 active:border-b-0"
          >
            <Home className="h-4 w-4" />
            Volver al mapa
          </button>
        </div>
      </section>
    </main>
  );
}
