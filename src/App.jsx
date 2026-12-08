import React, { useCallback, useEffect, useRef, useState } from 'react';
import CertificateModal from './components/CertificateModal.jsx';
import ExerciseSession from './components/ExerciseSession.jsx';
import FormulaSheetModal from './components/FormulaSheetModal.jsx';
import LearningPath from './components/LearningPath.jsx';
import LevelComplete from './components/LevelComplete.jsx';
import MascotTakeover from './components/MascotTakeover.jsx';
import OhmSimulatorModal from './components/OhmSimulatorModal.jsx';
import TheoryScreen from './components/TheoryScreen.jsx';
import TopBar from './components/TopBar.jsx';
import { ALL_LEVELS, UNITS, getLevelById } from './data/curriculum.js';
import { playClickSound, playLevelCompleteSound } from './utils/soundEffects.js';
import {
  loadProgress,
  recordLevelResult,
  resetProgress,
  saveProgress,
} from './utils/storage.js';

const THEME_STORAGE_KEY = 'voltquest_theme';

function loadInitialTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

function createWelcomeEvent() {
  return {
    type: 'welcome',
    mood: 'welcome',
    badge: 'BIENVENIDO A VOLTQUEST',
    title: '¡HOLA, SOY VOLTIO!',
    subtitle:
      '¿Listo para dominar los circuitos en CD sin echar chispas? Elige cualquier nivel y encendamos el voltaje.',
    buttonText: '¡Vamos a empezar!',
    showConfetti: false,
  };
}

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [isDark, setIsDark] = useState(() => loadInitialTheme());
  // view: 'map' | 'theory' | 'exercise' | 'complete'
  const [view, setView] = useState('map');
  const [activeLevelId, setActiveLevelId] = useState(1);
  const [sessionKey, setSessionKey] = useState(0);
  const [lastResult, setLastResult] = useState(null);

  const [showSimulator, setShowSimulator] = useState(false);
  const [showFormulaSheet, setShowFormulaSheet] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const [takeoverQueue, setTakeoverQueue] = useState([]);
  const [pendingCompleteView, setPendingCompleteView] = useState(false);
  const welcomeShownRef = useRef(false);
  const eventCounterRef = useRef(0);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const enqueueTakeovers = useCallback((events) => {
    const list = Array.isArray(events) ? events : [events];
    const stamped = list.map((evt) => {
      eventCounterRef.current += 1;
      return {
        ...evt,
        id: `${evt.type}-${Date.now()}-${eventCounterRef.current}`,
      };
    });
    setTakeoverQueue((prev) => [...prev, ...stamped]);
  }, []);

  // Moment 1: Initial welcome when opening app with 0 XP and 0 completed levels
  useEffect(() => {
    if (welcomeShownRef.current) return;
    welcomeShownRef.current = true;
    const completedCount = Object.values(progress.levels || {}).filter((l) => l.completed).length;
    if (progress.xp === 0 && completedCount === 0) {
      enqueueTakeovers(createWelcomeEvent());
    }
  }, [enqueueTakeovers, progress.levels, progress.xp]);

  // Transition cleanly to LevelComplete once all milestone takeovers are dismissed
  useEffect(() => {
    if (pendingCompleteView && takeoverQueue.length === 0) {
      setPendingCompleteView(false);
      setView('complete');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pendingCompleteView, takeoverQueue.length]);

  const handleDismissTakeover = useCallback(() => {
    setTakeoverQueue((prev) => prev.slice(1));
  }, []);

  const activeLevel = getLevelById(activeLevelId);
  const completedLevels = ALL_LEVELS.map((l) => progress.levels?.[l.id]).filter(
    (l) => l?.completed
  );
  const completedCount = completedLevels.length;
  const allCompleted = completedCount === ALL_LEVELS.length;
  const averageAccuracy =
    completedCount > 0
      ? Math.round(
          completedLevels.reduce((sum, l) => sum + (l.bestAccuracy ?? 0), 0) / completedCount
        )
      : 0;

  const handleSelectLevel = (levelId) => {
    playClickSound(progress.muted);
    setActiveLevelId(levelId);
    setView('theory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPractice = () => {
    playClickSound(progress.muted);
    setSessionKey((k) => k + 1);
    setView('exercise');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLevel = ({ correctCount, errorCount, totalQuestions }) => {
    const xpEarned = activeLevel.xpReward + correctCount * 10;
    const nextProgress = recordLevelResult(progress, {
      levelId: activeLevel.id,
      correctCount,
      errorCount,
      totalQuestions,
      xpEarned,
    });

    const milestoneEvents = [];

    // Moment 4: Perfect Level (4/4 with 0 errors)
    if (correctCount === totalQuestions && errorCount === 0) {
      milestoneEvents.push({
        type: 'supercharged',
        mood: 'supercharged',
        badge: `100% PRECISIÓN · ${correctCount}/${totalQuestions}`,
        title: '¡NIVEL PERFECTO!',
        subtitle:
          '¡Potencia máxima sin un solo fallo! Estás sobrecargado de puro talento eléctrico.',
        buttonText: '¡A seguirle!',
        showConfetti: true,
      });
    }

    // Moment 5: Unit Completed (first time completing both levels of the unit)
    const currentUnit = UNITS.find((u) => u.id === activeLevel.unitId);
    if (currentUnit) {
      const wasUnitDone = currentUnit.levels.every((l) => Boolean(progress.levels?.[l.id]?.completed));
      const isUnitDone = currentUnit.levels.every((l) =>
        Boolean(nextProgress.levels?.[l.id]?.completed)
      );
      if (!wasUnitDone && isUnitDone) {
        milestoneEvents.push({
          type: 'unit_complete',
          mood: 'champion',
          badge: `UNIDAD ${currentUnit.number} SUPERADA`,
          title: `¡UNIDAD ${currentUnit.number} COMPLETADA!`,
          subtitle: `Dominaste "${currentUnit.title}". ¡Tu flujo de conocimiento no tiene resistencia!`,
          buttonText: '¡Vamos por más!',
          showConfetti: true,
        });
      }
    }

    // Moment 6: Course Completed (6/6 levels completed for the first time)
    const wasCourseDone = ALL_LEVELS.every((l) => Boolean(progress.levels?.[l.id]?.completed));
    const isCourseDone = ALL_LEVELS.every((l) => Boolean(nextProgress.levels?.[l.id]?.completed));
    if (!wasCourseDone && isCourseDone) {
      milestoneEvents.push({
        type: 'course_complete',
        mood: 'champion',
        badge: '6/6 NIVELES DOMINADOS',
        title: '¡CURSO COMPLETADO!',
        subtitle:
          '¡Eres oficialmente un Maestro de los Circuitos en CD! Voltio está orgulloso de ti.',
        buttonText: '¡Celebrar victoria!',
        showConfetti: true,
      });
    }

    setProgress(nextProgress);
    setLastResult({ correctCount, errorCount, totalQuestions, xpEarned });

    if (milestoneEvents.length > 0) {
      setPendingCompleteView(true);
      enqueueTakeovers(milestoneEvents);
    } else {
      playLevelCompleteSound(progress.muted);
      setView('complete');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    playClickSound(progress.muted);
    setSessionKey((k) => k + 1);
    setView('exercise');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoMap = () => {
    playClickSound(progress.muted);
    setView('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMute = () => {
    setProgress((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const handleToggleTheme = () => {
    playClickSound(progress.muted);
    setIsDark((prev) => !prev);
  };

  const handleResetProgress = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setPendingCompleteView(false);
    setShowCertificate(false);
    setView('map');
    eventCounterRef.current += 1;
    setTakeoverQueue([
      {
        ...createWelcomeEvent(),
        id: `welcome-${Date.now()}-${eventCounterRef.current}`,
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1E293B] transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <TopBar
        xp={progress.xp}
        streak={progress.streak}
        muted={progress.muted}
        isDark={isDark}
        onToggleMute={handleToggleMute}
        onToggleTheme={handleToggleTheme}
        onOpenSimulator={() => {
          playClickSound(progress.muted);
          setShowSimulator(true);
        }}
        onOpenFormulaSheet={() => {
          playClickSound(progress.muted);
          setShowFormulaSheet(true);
        }}
        onResetProgress={handleResetProgress}
        onGoHome={handleGoMap}
        showHomeLink={view !== 'map'}
      />

      {view === 'map' && (
        <LearningPath
          progress={progress}
          onSelectLevel={handleSelectLevel}
          onOpenCertificate={() => {
            playClickSound(progress.muted);
            setShowCertificate(true);
          }}
        />
      )}

      {view === 'theory' && (
        <TheoryScreen
          level={activeLevel}
          onBack={handleGoMap}
          onStartPractice={handleStartPractice}
        />
      )}

      {view === 'exercise' && (
        <ExerciseSession
          key={`${activeLevel.id}-${sessionKey}`}
          level={activeLevel}
          muted={progress.muted}
          onExit={handleGoMap}
          onComplete={handleCompleteLevel}
          onTriggerTakeover={enqueueTakeovers}
        />
      )}

      {view === 'complete' && lastResult && (
        <LevelComplete
          level={activeLevel}
          result={lastResult}
          allCompleted={allCompleted}
          onOpenCertificate={() => {
            playClickSound(progress.muted);
            setShowCertificate(true);
          }}
          onReplay={handleReplay}
          onBackToMap={handleGoMap}
        />
      )}

      <OhmSimulatorModal open={showSimulator} onClose={() => setShowSimulator(false)} />

      <FormulaSheetModal open={showFormulaSheet} onClose={() => setShowFormulaSheet(false)} />

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
        xp={progress.xp}
        averageAccuracy={averageAccuracy}
        completedCount={completedCount}
      />

      <MascotTakeover
        event={takeoverQueue[0] || null}
        muted={progress.muted}
        onDismiss={handleDismissTakeover}
      />
    </div>
  );
}
