const STORAGE_KEY = 'voltquest_progress_v1';

export const DEFAULT_PROGRESS = {
  xp: 0,
  streak: 0,
  totalCorrect: 0,
  totalErrors: 0,
  muted: false,
  levels: {},
};

/**
 * Compute star rating (0-3) from accuracy percentage.
 */
export function calculateStars(accuracy) {
  if (accuracy >= 100) return 3;
  if (accuracy >= 75) return 2;
  if (accuracy >= 50) return 1;
  return 0;
}

/**
 * Load saved progress from localStorage safely.
 */
export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, levels: {} };
    const parsed = JSON.parse(raw);
    return {
      xp: Number.isFinite(parsed?.xp) ? parsed.xp : 0,
      streak: Number.isFinite(parsed?.streak) ? parsed.streak : 0,
      totalCorrect: Number.isFinite(parsed?.totalCorrect) ? parsed.totalCorrect : 0,
      totalErrors: Number.isFinite(parsed?.totalErrors) ? parsed.totalErrors : 0,
      muted: Boolean(parsed?.muted),
      levels: parsed?.levels && typeof parsed.levels === 'object' ? parsed.levels : {},
    };
  } catch {
    return { ...DEFAULT_PROGRESS, levels: {} };
  }
}

/**
 * Save progress state to localStorage safely.
 */
export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors silently
  }
}

/**
 * Clear saved progress and return a fresh default state.
 */
export function resetProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return { ...DEFAULT_PROGRESS, levels: {} };
}

/**
 * Update progress state after finishing all exercises in a level.
 */
export function recordLevelResult(
  prevState,
  { levelId, correctCount, errorCount, totalQuestions, xpEarned }
) {
  const totalAttempts = Math.max(1, correctCount + errorCount);
  const accuracy = Math.round((correctCount / totalAttempts) * 100);
  const starsEarned = calculateStars(accuracy);
  const prevLevel = prevState.levels?.[levelId] || {};

  const updatedLevel = {
    completed: true,
    bestScore: Math.max(prevLevel.bestScore ?? 0, correctCount),
    bestAccuracy: Math.max(prevLevel.bestAccuracy ?? 0, accuracy),
    stars: Math.max(prevLevel.stars ?? 0, starsEarned),
    attempts: (prevLevel.attempts ?? 0) + 1,
    lastPlayedAt: new Date().toISOString(),
  };

  const nextStreak = correctCount >= 3 ? (prevState.streak || 0) + 1 : prevState.streak || 0;

  return {
    ...prevState,
    xp: (prevState.xp || 0) + xpEarned,
    streak: nextStreak,
    totalCorrect: (prevState.totalCorrect || 0) + correctCount,
    totalErrors: (prevState.totalErrors || 0) + errorCount,
    levels: {
      ...(prevState.levels || {}),
      [levelId]: updatedLevel,
    },
  };
}
