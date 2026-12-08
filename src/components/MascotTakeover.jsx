import React, { useEffect } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { playClickSound, playTakeoverSound } from '../utils/soundEffects.js';
import ConfettiBurst from './ConfettiBurst.jsx';
import Mascot from './Mascot.jsx';

const THEME_MAP = {
  welcome: {
    backdrop: 'bg-sky-950/70',
    rayColor: '#38BDF8',
    badgeClass: 'border-sky-300 bg-sky-400/20 text-sky-100',
    buttonClass: 'border-[#1899D6] bg-[#1CB0F6] text-white',
    glowClass: 'bg-sky-400/30',
  },
  hyped: {
    backdrop: 'bg-amber-950/65',
    rayColor: '#FFC800',
    badgeClass: 'border-amber-300 bg-amber-400/25 text-amber-100',
    buttonClass: 'border-[#46A302] bg-[#58CC02] text-white',
    glowClass: 'bg-amber-400/35',
  },
  encouraging: {
    backdrop: 'bg-indigo-950/70',
    rayColor: '#CE82FF',
    badgeClass: 'border-purple-300 bg-purple-400/25 text-purple-100',
    buttonClass: 'border-[#1899D6] bg-[#1CB0F6] text-white',
    glowClass: 'bg-rose-400/25',
  },
  supercharged: {
    backdrop: 'bg-amber-950/70',
    rayColor: '#FFC800',
    badgeClass: 'border-amber-300 bg-amber-400/25 text-amber-100',
    buttonClass: 'border-[#E5A900] bg-[#FFC800] text-slate-900',
    glowClass: 'bg-yellow-300/40',
  },
  unit_complete: {
    backdrop: 'bg-sky-950/75',
    rayColor: '#1CB0F6',
    badgeClass: 'border-sky-300 bg-sky-400/25 text-sky-100',
    buttonClass: 'border-[#E5A900] bg-[#FFC800] text-slate-900',
    glowClass: 'bg-sky-400/35',
  },
  course_complete: {
    backdrop: 'bg-purple-950/75',
    rayColor: '#FFC800',
    badgeClass: 'border-amber-300 bg-amber-400/25 text-amber-100',
    buttonClass: 'border-[#E5A900] bg-[#FFC800] text-slate-900',
    glowClass: 'bg-purple-400/35',
  },
};

/**
 * Full-screen dramatic Duolingo-style Voltio invasion overlay for key milestones.
 */
export default function MascotTakeover({ event, muted, onDismiss }) {
  useEffect(() => {
    if (!event) return undefined;

    playTakeoverSound(event.type, muted);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        playClickSound(muted);
        onDismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [event?.id, muted, onDismiss]);

  if (!event) return null;

  const theme = THEME_MAP[event.type] || THEME_MAP.welcome;

  const handleButtonClick = () => {
    playClickSound(muted);
    onDismiss();
  };

  return (
    <div
      key={event.id}
      role="dialog"
      aria-modal="true"
      aria-labelledby="takeover-title"
      className={`animate-takeover-fade fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-4 backdrop-blur-md ${theme.backdrop}`}
    >
      {event.showConfetti && <ConfettiBurst />}

      {/* Rotating radial sunburst rays behind Voltio */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 200 200"
          className="animate-rays-spin h-[540px] w-[540px] opacity-25 sm:h-[760px] sm:w-[760px]"
        >
          {Array.from({ length: 12 }, (_, idx) => (
            <polygon
              key={idx}
              points="100,100 90,0 110,0"
              fill={theme.rayColor}
              transform={`rotate(${idx * 30} 100 100)`}
            />
          ))}
        </svg>
      </div>

      {/* Soft ambient radial glow behind giant Voltio */}
      <div
        className={`pointer-events-none absolute h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80 ${theme.glowClass}`}
        aria-hidden="true"
      />

      {/* Centered Spring Stage */}
      <div className="animate-takeover-spring relative z-10 flex w-full max-w-md flex-col items-center gap-3 text-center sm:gap-4">
        {/* Top Milestone Pill */}
        {event.badge && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1 text-xs font-black uppercase tracking-widest shadow-sm ${theme.badgeClass}`}
          >
            {event.type === 'encouraging' ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <Zap className="h-3.5 w-3.5 fill-current" />
            )}
            {event.badge}
          </span>
        )}

        {/* Giant Animated Voltio */}
        <div className="my-1">
          <Mascot mood={event.mood} size="xl" layout="column" animate />
        </div>

        {/* Dramatic Headline & Humorous Copy */}
        <h2
          id="takeover-title"
          className="text-3xl font-black tracking-tight text-white drop-shadow-md leading-tight sm:text-4xl"
        >
          {event.title}
        </h2>

        <p className="max-w-sm text-sm font-bold leading-snug text-white/95 sm:text-base">
          {event.subtitle}
        </p>

        {/* Big Tactile 3D CTA Button */}
        <button
          type="button"
          autoFocus
          onClick={handleButtonClick}
          className={`mt-2 w-full max-w-xs rounded-2xl border-b-4 px-6 py-3.5 text-base font-black uppercase tracking-wide shadow-xl transition-all hover:brightness-105 active:translate-y-1 active:border-b-0 ${theme.buttonClass}`}
        >
          {event.buttonText || '¡A seguirle!'}
        </button>

        <p className="hidden text-xs font-bold text-white/65 sm:block">
          Presiona Enter o Esc para continuar
        </p>
      </div>
    </div>
  );
}
