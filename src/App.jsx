import React, { useEffect, useState } from 'react';
import ExerciseSession from './components/ExerciseSession.jsx';
import LearningPath from './components/LearningPath.jsx';
import LevelComplete from './components/LevelComplete.jsx';
import TheoryScreen from './components/TheoryScreen.jsx';
import TopBar from './components/TopBar.jsx';
import { getLevelById } from './data/curriculum.js';
import { playClickSound, playLevelCompleteSound } from './utils/soundEffects.js';
import {
  loadProgress,
  recordLevelResult,
  resetProgress,
  saveProgress,
} from './utils/storage.js';

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  // view: 'map' | 'theory' | 'exercise' | 'complete'
  const [view, setView] = useState('map');
  const [activeLevelId, setActiveLevelId] = useState(1);
  const [sessionKey, setSessionKey] = useState(0);
  const [lastResult, setLastResult] = useState(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeLevel = getLevelById(activeLevelId);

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
    playLevelCompleteSound(progress.muted);
    setProgress((prev) =>
      recordLevelResult(prev, {
        levelId: activeLevel.id,
        correctCount,
        errorCount,
        totalQuestions,
        xpEarned,
      })
    );
    setLastResult({ correctCount, errorCount, totalQuestions, xpEarned });
    setView('complete');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleResetProgress = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setView('map');
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1E293B]">
      <TopBar
        xp={progress.xp}
        streak={progress.streak}
        muted={progress.muted}
        onToggleMute={handleToggleMute}
        onResetProgress={handleResetProgress}
        onGoHome={handleGoMap}
        showHomeLink={view !== 'map'}
      />

      {view === 'map' && (
        <LearningPath progress={progress} onSelectLevel={handleSelectLevel} />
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
        />
      )}

      {view === 'complete' && lastResult && (
        <LevelComplete
          level={activeLevel}
          result={lastResult}
          onReplay={handleReplay}
          onBackToMap={handleGoMap}
        />
      )}
    </div>
  );
}
