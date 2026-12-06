import React, { useState } from 'react';
import { Flame, RotateCcw, Volume2, VolumeX, Zap } from 'lucide-react';

/**
 * Top navigation bar with logo, XP counter, streak, mute toggle, and discrete progress reset modal.
 */
export default function TopBar({
  xp,
  streak,
  muted,
  onToggleMute,
  onResetProgress,
  onGoHome,
  showHomeLink = false,
}) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 rounded-xl px-1.5 py-1 text-left transition hover:bg-slate-100"
            title={showHomeLink ? 'Volver al mapa principal' : 'VoltQuest'}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border-b-4 border-[#1899D6] bg-[#1CB0F6] text-white shadow-sm">
              <Zap className="h-5 w-5 fill-[#FFC800] text-[#FFC800]" />
            </div>
            <div>
              <span className="block text-lg font-black tracking-tight text-slate-900 leading-none">
                Volt<span className="text-[#1CB0F6]">Quest</span>
              </span>
              <span className="hidden text-[11px] font-bold text-slate-500 sm:block">
                Circuitos en CD
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Streak badge */}
            <div
              className="flex items-center gap-1 rounded-xl border-2 border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-black text-orange-600 sm:text-sm"
              title="Racha de niveles completados con buen puntaje"
            >
              <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
              <span>{streak}</span>
            </div>

            {/* XP badge */}
            <div
              className="flex items-center gap-1 rounded-xl border-2 border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-700 sm:text-sm"
              title="Experiencia acumulada"
            >
              <Zap className="h-4 w-4 fill-[#FFC800] text-[#D97706]" />
              <span>{xp} XP</span>
            </div>

            {/* Sound Mute/Unmute */}
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Activar sonidos' : 'Silenciar sonidos'}
              title={muted ? 'Activar sonidos' : 'Silenciar sonidos'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-200 border-b-4 bg-white text-slate-600 transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2"
            >
              {muted ? <VolumeX className="h-4 w-4 text-rose-500" /> : <Volume2 className="h-4 w-4 text-[#1CB0F6]" />}
            </button>

            {/* Discreet Reset Button */}
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              aria-label="Reiniciar progreso"
              title="Reiniciar progreso"
              className="flex h-9 items-center gap-1 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-2 text-xs font-extrabold text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 active:translate-y-0.5 active:border-b-2 sm:px-2.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reiniciar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="animate-pop-in w-full max-w-sm rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="reset-dialog-title" className="text-xl font-black text-slate-900">
              ¿Reiniciar tu progreso?
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-600">
              Se borrarán tus niveles completados, estrellas, racha y XP guardados en este navegador. Esta acción no se puede deshacer.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 transition-all hover:bg-slate-50 active:translate-y-1 active:border-b-0"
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
