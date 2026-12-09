import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  HelpCircle,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import {
  getUnitOptionsForQuantity,
  validateNumericAnswer,
} from '../utils/answerValidator.js';
import {
  playClickSound,
  playCorrectSound,
  playHintSound,
  playWrongSound,
} from '../utils/soundEffects.js';
import CircuitDiagram from './CircuitDiagram.jsx';
import FormulaModal from './FormulaModal.jsx';
import Mascot from './Mascot.jsx';

const CORRECT_MESSAGES = [
  '¡Chispa pura! Lo resolviste con precisión de ingeniero.',
  '¡Voltaje perfecto! Seguimos sumando energía.',
  '¡Excelente cálculo! Ese circuito no tiene secretos para ti.',
  '¡Brillante! Ni un electrón se te escapó.',
];

const STREAK_MESSAGES = [
  '¡Estás en llamas! Racha eléctrica imparable ⚡',
  '¡Circuito en corto de genialidad! Qué racha llevas.',
];

/**
 * Interactive exercise session for a level (4 exercises, 2 attempts with hint, unit validation, step-by-step solution).
 */
export default function ExerciseSession({ level, muted, onExit, onComplete, onTriggerTakeover }) {
  const exercises = level.exercises;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [numericInput, setNumericInput] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('');
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  // phase: 'answering' | 'unit-warning' | 'hint-retry' | 'correct' | 'revealed'
  const [phase, setPhase] = useState('answering');
  const [feedbackText, setFeedbackText] = useState('');
  const [showFormulas, setShowFormulas] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);

  const [sessionStats, setSessionStats] = useState({
    correctCount: 0,
    errorCount: 0,
    currentStreak: 0,
    consecutiveErrors: 0,
  });

  const exercise = exercises[currentIndex];
  const isNumeric = exercise.type === 'numeric';
  const unitOptions = useMemo(
    () => (isNumeric ? getUnitOptionsForQuantity(exercise.quantity) : []),
    [isNumeric, exercise.quantity]
  );

  const triggerShake = () => {
    setShakeCard(true);
    setTimeout(() => setShakeCard(false), 450);
  };

  const resetQuestionState = (nextIndex) => {
    const nextEx = exercises[nextIndex];
    setCurrentIndex(nextIndex);
    setSelectedOptionId(null);
    setNumericInput('');
    setSelectedUnit('');
    setAttemptsUsed(0);
    setPhase('answering');
    setFeedbackText('');
  };

  const handleCheck = (e) => {
    if (e) e.preventDefault();
    if (phase === 'correct' || phase === 'revealed') return;

    if (isNumeric) {
      const result = validateNumericAnswer(numericInput, selectedUnit, exercise);

      if (
        result.status === 'invalid_input' ||
        result.status === 'invalid_unit' ||
        result.status === 'missing_unit'
      ) {
        playHintSound(muted);
        setFeedbackText(result.feedbackMessage);
        setPhase('unit-warning');
        triggerShake();
        return;
      }

      if (result.status === 'wrong_unit') {
        // Specific warning without losing their chance to fix the unit!
        playHintSound(muted);
        setFeedbackText(result.feedbackMessage);
        setPhase('unit-warning');
        triggerShake();
        return;
      }

      if (result.status === 'correct') {
        playCorrectSound(muted);
        const nextStreak = sessionStats.currentStreak + 1;
        setSessionStats((prev) => ({
          ...prev,
          correctCount: prev.correctCount + 1,
          currentStreak: nextStreak,
          consecutiveErrors: 0,
        }));
        const pool = nextStreak >= 2 ? STREAK_MESSAGES : CORRECT_MESSAGES;
        setFeedbackText(pool[(currentIndex + nextStreak) % pool.length]);
        setPhase('correct');
        if (nextStreak === 3 && onTriggerTakeover) {
          onTriggerTakeover({
            type: 'hyped',
            mood: 'hyped',
            badge: '¡RACHA ELÉCTRICA!',
            title: '¡3 SEGUIDAS!',
            subtitle: '¡Tu circuito está a máxima conductividad! Ni una resistencia te frena.',
            buttonText: '¡A seguirle!',
            showConfetti: false,
          });
        }
        return;
      }

      // Numeric value is wrong
      handleIncorrectAttempt();
    } else {
      if (!selectedOptionId) return;
      if (selectedOptionId === exercise.correctOptionId) {
        playCorrectSound(muted);
        const nextStreak = sessionStats.currentStreak + 1;
        setSessionStats((prev) => ({
          ...prev,
          correctCount: prev.correctCount + 1,
          currentStreak: nextStreak,
          consecutiveErrors: 0,
        }));
        const pool = nextStreak >= 2 ? STREAK_MESSAGES : CORRECT_MESSAGES;
        setFeedbackText(pool[(currentIndex + nextStreak) % pool.length]);
        setPhase('correct');
        if (nextStreak === 3 && onTriggerTakeover) {
          onTriggerTakeover({
            type: 'hyped',
            mood: 'hyped',
            badge: '¡RACHA ELÉCTRICA!',
            title: '¡3 SEGUIDAS!',
            subtitle: '¡Tu circuito está a máxima conductividad! Ni una resistencia te frena.',
            buttonText: '¡A seguirle!',
            showConfetti: false,
          });
        }
      } else {
        handleIncorrectAttempt();
      }
    }
  };

  const handleIncorrectAttempt = () => {
    playWrongSound(muted);
    triggerShake();
    const nextAttempts = attemptsUsed + 1;
    const nextConsecutiveErrors = sessionStats.consecutiveErrors + 1;
    const shouldRescue = nextAttempts >= 2 || nextConsecutiveErrors >= 2;

    setAttemptsUsed(nextAttempts);
    setSessionStats((prev) => ({
      ...prev,
      errorCount: prev.errorCount + 1,
      currentStreak: 0,
      consecutiveErrors: shouldRescue ? 0 : nextConsecutiveErrors,
    }));

    if (nextAttempts < 2) {
      // First wrong attempt: show Voltio with specific hint + allow retry
      setFeedbackText(exercise.hint);
      setPhase('hint-retry');
    } else {
      // Second wrong attempt: reveal correct solution + step-by-step procedure
      setFeedbackText(
        `¡Buen intento! La respuesta correcta es ${getCorrectDisplay(exercise)}. Revisa el procedimiento abajo:`
      );
      setPhase('revealed');
    }

    if (shouldRescue && onTriggerTakeover) {
      onTriggerTakeover({
        type: 'encouraging',
        mood: 'encouraging',
        badge: 'ÁNIMO DE VOLTIO',
        title: '¡Sin cortocircuito!',
        subtitle:
          'Hasta a Tesla se le quemaba un fusible. Respira, revisa el truco y seguimos con todo.',
        buttonText: '¡Vamos por el siguiente!',
        showConfetti: false,
      });
    }
  };

  const handleRetry = () => {
    playClickSound(muted);
    setPhase('answering');
    setFeedbackText('');
    if (!isNumeric) {
      setSelectedOptionId(null);
    }
  };

  const handleRevealSolution = () => {
    playClickSound(muted);
    setFeedbackText(
      `La respuesta correcta es ${getCorrectDisplay(exercise)}. Revisa el procedimiento paso a paso:`
    );
    setPhase('revealed');
  };

  const handleContinue = () => {
    playClickSound(muted);
    if (currentIndex + 1 < exercises.length) {
      resetQuestionState(currentIndex + 1);
    } else {
      onComplete({
        correctCount: sessionStats.correctCount,
        errorCount: sessionStats.errorCount,
        totalQuestions: exercises.length,
      });
    }
  };

  const canSubmit = isNumeric ? numericInput.trim().length > 0 : Boolean(selectedOptionId);
  const progressPercent =
    ((currentIndex + (phase === 'correct' || phase === 'revealed' ? 1 : 0)) /
      exercises.length) *
    100;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-3xl flex-col px-3 pb-8 pt-4 sm:px-6">
      {/* Top Session Progress Bar */}
      <div className="mb-5 flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Salir al mapa"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-slate-200 border-b-4 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-800 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Progress track */}
        <div className="flex-1">
          <div className="mb-1 flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-slate-400">
            <span>
              Nivel {level.id} · Ejercicio {currentIndex + 1} de {exercises.length}
            </span>
            {sessionStats.currentStreak >= 2 && (
              <span className="inline-flex items-center gap-1 text-orange-500">
                <Flame className="h-3.5 w-3.5 fill-orange-500" />
                Racha x{sessionStats.currentStreak}
              </span>
            )}
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200 p-0.5 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-[#58CC02] transition-all duration-300"
              style={{ width: `${Math.max(8, progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Formula cheat-sheet button */}
        <button
          type="button"
          onClick={() => setShowFormulas(true)}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-2xl border-2 border-sky-200 border-b-4 bg-sky-50 px-3 text-xs font-black text-[#0369A1] transition-all hover:bg-sky-100 active:translate-y-0.5 active:border-b-2 dark:border-sky-500/40 dark:bg-sky-950/60 dark:text-[#1CB0F6] dark:hover:bg-sky-900/60"
        >
          <BookOpen className="h-4 w-4 text-[#1CB0F6]" />
          <span className="hidden sm:inline">Fórmulas</span>
        </button>
      </div>

      {/* Question Card */}
      <section
        className={`rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6 ${
          shakeCard ? 'animate-shake-x' : ''
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {isNumeric ? 'Respuesta Numérica' : 'Opción Múltiple'}
          </span>
          {attemptsUsed === 1 && phase !== 'correct' && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              Último intento
            </span>
          )}
        </div>

        <h1 className="text-base font-black leading-snug text-slate-900 dark:text-slate-100 sm:text-xl">
          {exercise.prompt}
        </h1>

        {exercise.diagram && (
          <div className="mt-4">
            <CircuitDiagram diagram={exercise.diagram} />
          </div>
        )}

        {/* Answer Input Area */}
        <form onSubmit={handleCheck} className="mt-5">
          {isNumeric ? (
            <div className="space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  inputMode="decimal"
                  value={numericInput}
                  onChange={(e) => {
                    setNumericInput(e.target.value);
                    if (phase === 'unit-warning') {
                      setPhase('answering');
                      setFeedbackText('');
                    }
                  }}
                  disabled={phase === 'correct' || phase === 'revealed' || phase === 'hint-retry'}
                  placeholder={exercise.placeholder || 'Ingresa el valor'}
                  aria-label="Respuesta numérica"
                  className="flex-1 rounded-2xl border-2 border-slate-300 bg-slate-50 px-4 py-3.5 text-lg font-black text-slate-900 outline-none transition focus:border-[#1CB0F6] focus:bg-white disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
                />

                <select
                  value={selectedUnit}
                  onChange={(e) => {
                    setSelectedUnit(e.target.value);
                    if (phase === 'unit-warning') {
                      setPhase('answering');
                      setFeedbackText('');
                    }
                  }}
                  disabled={phase === 'correct' || phase === 'revealed' || phase === 'hint-retry'}
                  aria-label="Unidad de medida"
                  className="rounded-2xl border-2 border-slate-300 bg-white px-4 py-3.5 text-base font-black text-slate-800 outline-none transition focus:border-[#1CB0F6] disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:w-32"
                >
                  <option value="">Unidad</option>
                  {unitOptions.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs font-bold text-slate-400">
                Puedes escribir la unidad junto al número (ej.{' '}
                <code className="text-slate-600 dark:text-slate-300">15 mA</code> o{' '}
                <code className="text-slate-600 dark:text-slate-300">0.5</code>) o seleccionarla al lado.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {exercise.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedOptionId === opt.id;
                const isFinished = phase === 'correct' || phase === 'revealed';
                const isRightOption = opt.id === exercise.correctOptionId;

                let cardStyle =
                  'border-slate-200 border-b-4 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-sky-500/60 dark:hover:bg-slate-800';
                if (isFinished) {
                  if (isRightOption) {
                    cardStyle = 'border-[#46A302] border-b-4 bg-emerald-50 text-emerald-900 dark:border-[#58CC02] dark:bg-emerald-950/60 dark:text-emerald-200';
                  } else if (isSelected) {
                    cardStyle = 'border-[#D93636] border-b-4 bg-rose-50 text-rose-900 dark:border-[#FF4B4B] dark:bg-rose-950/60 dark:text-rose-200';
                  } else {
                    cardStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                  }
                } else if (isSelected) {
                  cardStyle = 'border-[#1899D6] border-b-4 bg-sky-50 text-[#0369A1] dark:border-[#1CB0F6] dark:bg-sky-950/70 dark:text-sky-200';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isFinished || phase === 'hint-retry'}
                    onClick={() => {
                      playClickSound(muted);
                      setSelectedOptionId(opt.id);
                    }}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-extrabold transition-all active:translate-y-0.5 sm:text-base ${cardStyle}`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border-2 text-xs font-black ${
                        isSelected
                          ? 'border-[#1CB0F6] bg-[#1CB0F6] text-white'
                          : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Submit button when answering or after unit warning */}
          {(phase === 'answering' || phase === 'unit-warning') && (
            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-5 w-full rounded-2xl border-b-4 border-[#46A302] bg-[#58CC02] py-3.5 text-base font-black uppercase tracking-wide text-white transition-all hover:brightness-105 active:translate-y-1 active:border-b-0 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-400"
            >
              Comprobar respuesta
            </button>
          )}
        </form>
      </section>

      {/* Bottom Feedback & Procedure Panel (Duolingo Style) */}
      {phase !== 'answering' && (
        <section
          aria-live="polite"
          className={`animate-pop-in mt-4 rounded-3xl border-2 p-4 shadow-md sm:p-5 ${
            phase === 'correct'
              ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-500/50 dark:bg-emerald-950/40'
              : phase === 'unit-warning'
                ? 'border-amber-300 bg-amber-50 dark:border-amber-500/50 dark:bg-amber-950/40'
                : 'border-rose-300 bg-rose-50 dark:border-rose-500/50 dark:bg-rose-950/40'
          }`}
        >
          <div className="flex items-start gap-3">
            {phase === 'correct' ? (
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#58CC02]" />
            ) : phase === 'unit-warning' ? (
              <HelpCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            ) : (
              <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#FF4B4B]" />
            )}

            <div className="min-w-0 flex-1">
              <h2
                className={`text-base font-black sm:text-lg ${
                  phase === 'correct'
                    ? 'text-emerald-800 dark:text-emerald-300'
                    : phase === 'unit-warning'
                      ? 'text-amber-900 dark:text-amber-300'
                      : 'text-rose-800 dark:text-rose-300'
                }`}
              >
                {phase === 'correct'
                  ? '¡Correcto!'
                  : phase === 'unit-warning'
                    ? 'Revisa la unidad'
                    : phase === 'hint-retry'
                      ? '¡Casi! Pista de Voltio:'
                      : 'Solución del ejercicio'}
              </h2>

              <div className="mt-2.5">
                <Mascot
                  mood={
                    phase === 'correct'
                      ? sessionStats.currentStreak >= 2
                        ? 'streak'
                        : 'happy'
                      : phase === 'unit-warning'
                        ? 'thinking'
                        : 'encouraging'
                  }
                  size="sm"
                  message={feedbackText}
                />
              </div>
            </div>
          </div>

          {/* Step-by-step procedure block once solved or revealed */}
          {(phase === 'correct' || phase === 'revealed') && (
            <div className="mt-4 rounded-2xl border-2 border-white/80 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Procedimiento paso a paso
              </h3>
              <ol className="mt-2.5 space-y-2">
                {exercise.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[11px] font-black text-[#0369A1] dark:bg-sky-950 dark:text-[#1CB0F6]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
            {phase === 'hint-retry' && (
              <>
                <button
                  type="button"
                  onClick={handleRevealSolution}
                  className="rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-3 text-sm font-extrabold text-slate-600 transition hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Ver solución
                </button>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:brightness-105 active:translate-y-1 active:border-b-0"
                >
                  <RotateCcw className="h-4 w-4" />
                  Intentar de nuevo
                </button>
              </>
            )}

            {(phase === 'correct' || phase === 'revealed') && (
              <button
                type="button"
                onClick={handleContinue}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-6 py-3.5 text-base font-black uppercase tracking-wide text-white transition hover:brightness-105 active:translate-y-1 active:border-b-0 sm:w-auto ${
                  phase === 'correct'
                    ? 'border-[#46A302] bg-[#58CC02]'
                    : 'border-[#D93636] bg-[#FF4B4B]'
                }`}
              >
                {currentIndex + 1 < exercises.length ? 'Continuar' : 'Ver resultados'}
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </section>
      )}

      {showFormulas && <FormulaModal level={level} onClose={() => setShowFormulas(false)} />}
    </main>
  );
}

function getCorrectDisplay(exercise) {
  if (exercise.type === 'numeric') return exercise.displayAnswer;
  const found = exercise.options.find((o) => o.id === exercise.correctOptionId);
  return found ? found.text : '';
}
