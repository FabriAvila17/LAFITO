import React, { useState } from 'react';
import {
  BookOpen,
  Flame,
  FlaskConical,
  Moon,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';

/**
 * Top navigation bar with logo, XP, streak, Lab simulator, Formula sheet, theme toggle, mute, and reset.
 */
export default function TopBar({
  xp,
  streak,
  muted,
  isDark,
  onToggleMute,
  onToggleTheme,
  onOpenSimulator,
  onOpenFormulaSheet,
  onResetProgress,
  onGoHome,
  showHomeLink = false,
}) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-1.5 px-2.5 py-2.5 sm:gap-2 sm:px-6">
          <button
            type="button"
            onClick={onGoHome}
            aria-label={showHomeLink ? 'Volver al mapa principal' : 'VoltQuest'}
            className="flex shrink-0 items-center gap-2 rounded-xl px-1 py-1 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800"
            title={showHomeLink ? 'Volver al mapa principal' : 'VoltQuest'}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border-b-4 border-[#1899D6] bg-[#1CB0F6] text-white shadow-sm">
              <Zap className="h-5 w-5 fill-[#FFC800] text-[#FFC800]" />
            </div>
            <div className="hidden sm:block">
              <span className="block text-lg font-black tracking-tight text-slate-900 leading-none dark:text-white">
                Volt<span className="text-[#1CB0F6]">Quest</span>
              </span>
              <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
                Circuitos en CD
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Streak badge */}
            <div
              className="flex items-center gap-1 rounded-xl border-2 border-orange-200 bg-orange-50 px-2 py-1 text-xs font-black text-orange-600 dark:border-orange-500/40 dark:bg-orange-950/50 dark:text-orange-300 sm:px-2.5 sm:text-sm"
              title="Racha de niveles completados con buen puntaje"
            >
              <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500 sm:h-4 sm:w-4" />
              <span>{streak}</span>
            </div>

            {/* XP badge */}
            <div
              className="flex items-center gap-1 rounded-xl border-2 border-amber-300 bg-amber-50 px-2 py-1 text-xs font-black text-amber-700 dark:border-amber-400/50 dark:bg-amber-950/50 dark:text-[#FFC800] sm:px-2.5 sm:text-sm"
              title="Experiencia acumulada"
            >
              <Zap className="h-3.5 w-3.5 fill-[#FFC800] text-[#D97706] sm:h-4 sm:w-4" />
              <span>{xp} XP</span>
            </div>

            {/* Ohm's Law Lab Simulator */}
            <button
              type="button"
              onClick={onOpenSimulator}
              aria-label="Laboratorio"
              title="Laboratorio: Simulador de Ley de Ohm"
              className="flex h-8 w-8 items-center justify-center gap-1 rounded-xl border-2 border-amber-200 border-b-4 bg-amber-50 text-amber-700 transition-all hover:bg-amber-100 active:translate-y-0.5 active:border-b-2 dark:border-amber-400/40 dark:bg-amber-950/60 dark:text-[#FFC800] dark:hover:bg-amber-900/60 sm:h-9 sm:w-auto sm:px-2.5"
            >
              <FlaskConical className="h-4 w-4 shrink-0" />
              <span className="hidden text-xs font-black lg:inline">Laboratorio</span>
            </button>

            {/* Global Formula Sheet & Prefix Converter */}
            <button
              type="button"
              onClick={onOpenFormulaSheet}
              aria-label="Fórmulas"
              title="Fórmulas y conversor de prefijos"
              className="flex h-8 w-8 items-center justify-center gap-1 rounded-xl border-2 border-sky-200 border-b-4 bg-sky-50 text-[#0369A1] transition-all hover:bg-sky-100 active:translate-y-0.5 active:border-b-2 dark:border-sky-500/40 dark:bg-sky-950/60 dark:text-[#1CB0F6] dark:hover:bg-sky-900/60 sm:h-9 sm:w-auto sm:px-2.5"
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span className="hidden text-xs font-black lg:inline">Fórmulas</span>
            </button>

            {/* High-Contrast Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
              title={isDark ? 'Modo claro' : 'Modo oscuro neón'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-slate-200 border-b-4 bg-white text-slate-600 transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-800 dark:text-[#FFC800] dark:hover:bg-slate-700 sm:h-9 sm:w-9"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Sound Mute/Unmute */}
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonidos' : 'Silenciar sonidos'}
              title={muted ? 'Activar sonidos' : 'Silenciar sonidos'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-slate-200 border-b-4 bg-white text-slate-600 transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 sm:h-9 sm:w-9"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-rose-500" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#1CB0F6]" />
              )}
            </button>

            {/* Discreet Reset Button */}
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              aria-label="Reiniciar progreso"
              title="Reiniciar progreso"
              className="flex h-8 w-8 items-center justify-center gap-1 rounded-xl border-2 border-slate-200 border-b-4 bg-white text-xs font-extrabold text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500/50 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 sm:h-9 sm:w-auto sm:px-2.5"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline">Reiniciar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="animate-pop-in w-full max-w-sm rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <h2 id="reset-dialog-title" className="text-xl font-black text-slate-900 dark:text-white">
              ¿Reiniciar tu progreso?
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              Se borrarán tus niveles completados, estrellas, racha y XP guardados en este navegador. Esta acción no se puede deshacer.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 transition-all hover:bg-slate-50 active:translate-y-1 active:border-b-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="rounded-2xl border-b-4 border-[#D93636] bg-[#FF4B4B] px-4 py-2.5 text-sm font-black text-white transition-all hover:brightness-105 active:translate-y-1 active:border-b-0"
              >
                Sí, reiniciar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
