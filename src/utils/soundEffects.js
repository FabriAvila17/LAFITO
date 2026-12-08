let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq, startOffset = 0, duration = 0.14, type = 'sine', volume = 0.14, endFreq }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Cheerful ascending arpeggio on correct answer.
 */
export function playCorrectSound(muted) {
  if (muted) return;
  try {
    playTone({ freq: 523.25, startOffset: 0, duration: 0.11, type: 'triangle', volume: 0.15 });
    playTone({ freq: 659.25, startOffset: 0.08, duration: 0.12, type: 'triangle', volume: 0.15 });
    playTone({ freq: 783.99, startOffset: 0.16, duration: 0.2, type: 'sine', volume: 0.17 });
  } catch {
    // Audio playback blocked or unsupported
  }
}

/**
 * Gentle, non-jarring descending tone on error.
 */
export function playWrongSound(muted) {
  if (muted) return;
  try {
    playTone({ freq: 246.94, startOffset: 0, duration: 0.14, type: 'sine', volume: 0.13 });
    playTone({ freq: 196.0, startOffset: 0.12, duration: 0.22, type: 'sine', volume: 0.13 });
  } catch {
    // Ignore
  }
}

/**
 * Bright curiosity ping when showing a hint or unit reminder.
 */
export function playHintSound(muted) {
  if (muted) return;
  try {
    playTone({ freq: 392.0, startOffset: 0, duration: 0.09, type: 'sine', volume: 0.11 });
    playTone({ freq: 493.88, startOffset: 0.07, duration: 0.14, type: 'triangle', volume: 0.12 });
  } catch {
    // Ignore
  }
}

/**
 * Subtle tactile pop for button clicks.
 */
export function playClickSound(muted) {
  if (muted) return;
  try {
    playTone({ freq: 460, endFreq: 340, startOffset: 0, duration: 0.045, type: 'sine', volume: 0.07 });
  } catch {
    // Ignore
  }
}

/**
 * Celebratory fanfare when finishing a level.
 */
export function playLevelCompleteSound(muted) {
  if (muted) return;
  try {
    const notes = [
      { freq: 523.25, offset: 0, dur: 0.12 },
      { freq: 659.25, offset: 0.1, dur: 0.12 },
      { freq: 783.99, offset: 0.2, dur: 0.12 },
      { freq: 1046.5, offset: 0.31, dur: 0.35 },
    ];
    notes.forEach((n) =>
      playTone({ freq: n.freq, startOffset: n.offset, duration: n.dur, type: 'triangle', volume: 0.15 })
    );
    playTone({ freq: 523.25, startOffset: 0.31, duration: 0.35, type: 'sine', volume: 0.09 });
    playTone({ freq: 783.99, startOffset: 0.31, duration: 0.35, type: 'sine', volume: 0.09 });
  } catch {
    // Ignore
  }
}

/**
 * Distinct synthesized audio effects for full-screen Voltio takeovers.
 */
export function playTakeoverSound(type, muted) {
  if (muted) return;
  try {
    switch (type) {
      case 'welcome':
        playTone({ freq: 523.25, startOffset: 0, duration: 0.12, type: 'triangle', volume: 0.13 });
        playTone({ freq: 659.25, startOffset: 0.09, duration: 0.12, type: 'triangle', volume: 0.13 });
        playTone({ freq: 783.99, startOffset: 0.18, duration: 0.14, type: 'sine', volume: 0.14 });
        playTone({ freq: 1046.5, startOffset: 0.27, duration: 0.28, type: 'sine', volume: 0.15 });
        break;

      case 'hyped':
        playTone({ freq: 587.33, startOffset: 0, duration: 0.09, type: 'triangle', volume: 0.15 });
        playTone({ freq: 739.99, startOffset: 0.07, duration: 0.09, type: 'triangle', volume: 0.15 });
        playTone({ freq: 880.0, startOffset: 0.14, duration: 0.1, type: 'triangle', volume: 0.16 });
        playTone({ freq: 1174.66, startOffset: 0.21, duration: 0.28, type: 'sine', volume: 0.17 });
        break;

      case 'encouraging':
        playTone({ freq: 261.63, startOffset: 0, duration: 0.16, type: 'sine', volume: 0.12 });
        playTone({ freq: 329.63, startOffset: 0.11, duration: 0.16, type: 'sine', volume: 0.12 });
        playTone({ freq: 392.0, startOffset: 0.22, duration: 0.18, type: 'sine', volume: 0.13 });
        playTone({ freq: 493.88, startOffset: 0.33, duration: 0.3, type: 'sine', volume: 0.13 });
        break;

      case 'supercharged':
        playTone({ freq: 330, endFreq: 880, startOffset: 0, duration: 0.24, type: 'sawtooth', volume: 0.08 });
        playTone({ freq: 659.25, startOffset: 0.22, duration: 0.34, type: 'triangle', volume: 0.13 });
        playTone({ freq: 830.61, startOffset: 0.22, duration: 0.34, type: 'sine', volume: 0.12 });
        playTone({ freq: 987.77, startOffset: 0.22, duration: 0.34, type: 'sine', volume: 0.11 });
        playTone({ freq: 1318.51, startOffset: 0.24, duration: 0.38, type: 'triangle', volume: 0.14 });
        break;

      case 'unit_complete':
        [
          { freq: 523.25, offset: 0, dur: 0.11 },
          { freq: 659.25, offset: 0.09, dur: 0.11 },
          { freq: 783.99, offset: 0.18, dur: 0.11 },
          { freq: 880.0, offset: 0.27, dur: 0.11 },
          { freq: 1046.5, offset: 0.36, dur: 0.4 },
        ].forEach((n) =>
          playTone({ freq: n.freq, startOffset: n.offset, duration: n.dur, type: 'triangle', volume: 0.15 })
        );
        playTone({ freq: 523.25, startOffset: 0.36, duration: 0.4, type: 'sine', volume: 0.1 });
        playTone({ freq: 783.99, startOffset: 0.36, duration: 0.4, type: 'sine', volume: 0.1 });
        break;

      case 'course_complete':
        [
          { freq: 523.25, offset: 0, dur: 0.1 },
          { freq: 659.25, offset: 0.08, dur: 0.1 },
          { freq: 783.99, offset: 0.16, dur: 0.1 },
          { freq: 1046.5, offset: 0.24, dur: 0.12 },
          { freq: 783.99, offset: 0.35, dur: 0.1 },
          { freq: 1046.5, offset: 0.44, dur: 0.48 },
        ].forEach((n) =>
          playTone({ freq: n.freq, startOffset: n.offset, duration: n.dur, type: 'triangle', volume: 0.15 })
        );
        playTone({ freq: 523.25, startOffset: 0.44, duration: 0.48, type: 'sine', volume: 0.11 });
        playTone({ freq: 659.25, startOffset: 0.44, duration: 0.48, type: 'sine', volume: 0.1 });
        playTone({ freq: 783.99, startOffset: 0.44, duration: 0.48, type: 'sine', volume: 0.1 });
        break;

      default:
        playLevelCompleteSound(muted);
    }
  } catch {
    // Audio playback blocked or unsupported
  }
}
