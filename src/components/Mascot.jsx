import React from 'react';

const SIZE_MAP = {
  sm: 'w-14 h-14 sm:w-16 sm:h-16',
  md: 'w-20 h-20 sm:w-24 sm:h-24',
  lg: 'w-28 h-28 sm:w-32 sm:h-32',
};

const ANIMATION_MAP = {
  happy: 'animate-voltio-float',
  thinking: 'animate-voltio-wiggle',
  encouraging: 'animate-voltio-float',
  celebrating: 'animate-voltio-bounce',
  streak: 'animate-voltio-bounce',
};

/**
 * Voltio: Original animated Duolingo-style electric battery/spark mascot.
 * Supports 5 distinct SVG moods: happy, thinking, encouraging, celebrating, streak.
 */
export default function Mascot({
  mood = 'happy',
  size = 'md',
  message = '',
  layout = 'row',
  animate = true,
  className = '',
}) {
  const animClass = animate ? ANIMATION_MAP[mood] || 'animate-voltio-float' : '';
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  const isCelebrating = mood === 'celebrating';
  const isStreak = mood === 'streak';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  const bodyFill = isStreak
    ? '#FFC800'
    : isCelebrating
      ? '#FFD426'
      : isEncouraging
        ? '#38BDF8'
        : '#FFC800';

  const bodyShadow = isEncouraging ? '#0284C7' : '#E5A900';

  return (
    <div
      className={`flex ${
        layout === 'column'
          ? 'flex-col items-center text-center gap-3'
          : 'flex-row items-center gap-3 sm:gap-4'
      } ${className}`}
    >
      <div className={`relative shrink-0 ${sizeClass} ${animClass}`}>
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full overflow-visible drop-shadow-sm"
          role="img"
          aria-label={`Mascota Voltio (${mood})`}
        >
          {/* Ambient aura for streak / celebration */}
          {(isStreak || isCelebrating) && (
            <circle
              cx="60"
              cy="64"
              r="46"
              fill={isStreak ? '#FFC800' : '#CE82FF'}
              opacity="0.18"
              className="animate-spark-pulse"
            />
          )}

          {/* Soft blue aura when encouraging */}
          {isEncouraging && (
            <circle cx="60" cy="64" r="42" fill="#1CB0F6" opacity="0.14" />
          )}

          {/* Ground shadow */}
          <ellipse cx="60" cy="109" rx="26" ry="5" fill="#1E293B" opacity="0.12" />

          {/* Battery positive terminal cap + lightning crest */}
          <rect
            x="45"
            y="14"
            width="30"
            height="12"
            rx="5"
            fill="#1CB0F6"
            stroke="#1E293B"
            strokeWidth="3"
          />
          <path
            d="M63 4 L52 17 H60 L57 26 L69 13 H61 Z"
            fill="#FFC800"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
            className={isStreak || isCelebrating ? 'animate-spark-pulse' : ''}
          />

          {/* Left Arm */}
          {isCelebrating || isStreak ? (
            <path
              d="M27 56 C15 44, 14 34, 21 30"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : isThinking ? (
            <path
              d="M27 64 C16 68, 22 80, 32 76"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M27 62 C15 54, 14 44, 21 40"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* Right Arm */}
          {isCelebrating || isStreak ? (
            <path
              d="M93 56 C105 44, 106 34, 99 30"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : isThinking ? (
            <path
              d="M93 64 C104 68, 97 79, 77 77"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M93 64 C104 68, 102 79, 95 81"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* Main Battery Body */}
          <rect
            x="27"
            y="24"
            width="66"
            height="76"
            rx="22"
            fill={bodyFill}
            stroke="#1E293B"
            strokeWidth="3.5"
          />

          {/* Bottom 3D shading band */}
          <path
            d="M30 82 C30 92, 37 98, 49 98 H71 C83 98, 90 92, 90 82 V86 C90 94, 83 98, 71 98 H49 C37 98, 30 94, 30 86 Z"
            fill={bodyShadow}
          />

          {/* Glossy highlight on left side */}
          <rect x="34" y="32" width="7" height="32" rx="3.5" fill="#FFFFFF" opacity="0.45" />

          {/* Visor / Face plate */}
          <rect
            x="36"
            y="38"
            width="48"
            height="36"
            rx="14"
            fill="#FFFFFF"
            stroke="#1E293B"
            strokeWidth="2.5"
          />

          {/* Cheeks */}
          <circle cx="43" cy="64" r="3.5" fill="#FF7B7B" opacity="0.55" />
          <circle cx="77" cy="64" r="3.5" fill="#FF7B7B" opacity="0.55" />

          {/* EYES BY MOOD */}
          {isCelebrating ? (
            <>
              <path
                d="M43 54 Q48 47 53 54"
                fill="none"
                stroke="#1E293B"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M67 54 Q72 47 77 54"
                fill="none"
                stroke="#1E293B"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </>
          ) : isStreak ? (
            <>
              {/* Starry excited eyes */}
              <circle cx="48" cy="52" r="6" fill="#1E293B" />
              <circle cx="72" cy="52" r="6" fill="#1E293B" />
              <path d="M48 48 L49.5 51 L52.5 52 L49.5 53 L48 56 L46.5 53 L43.5 52 L46.5 51 Z" fill="#FFC800" />
              <path d="M72 48 L73.5 51 L76.5 52 L73.5 53 L72 56 L70.5 53 L67.5 52 L70.5 51 Z" fill="#FFC800" />
            </>
          ) : isThinking ? (
            <>
              {/* Curious thinking eyes + raised brow */}
              <path
                d="M42 44 Q48 41 53 44"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M67 42 Q72 38 78 42"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="48" cy="52" r="5" fill="#1E293B" />
              <circle cx="72" cy="51" r="5.5" fill="#1E293B" />
              <circle cx="49.5" cy="50" r="1.8" fill="#FFFFFF" />
              <circle cx="73.5" cy="49" r="2" fill="#FFFFFF" />
            </>
          ) : isEncouraging ? (
            <>
              {/* Warm supportive eyes */}
              <path
                d="M43 44 L53 46"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M77 44 L67 46"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="48" cy="53" r="5.2" fill="#1E293B" />
              <circle cx="72" cy="53" r="5.2" fill="#1E293B" />
              <circle cx="49.8" cy="51" r="2" fill="#FFFFFF" />
              <circle cx="73.8" cy="51" r="2" fill="#FFFFFF" />
            </>
          ) : (
            <>
              {/* Default happy big glossy eyes */}
              <circle cx="48" cy="52" r="5.5" fill="#1E293B" />
              <circle cx="72" cy="52" r="5.5" fill="#1E293B" />
              <circle cx="50" cy="50" r="2.1" fill="#FFFFFF" />
              <circle cx="74" cy="50" r="2.1" fill="#FFFFFF" />
              <circle cx="46" cy="54" r="1" fill="#FFFFFF" />
              <circle cx="70" cy="54" r="1" fill="#FFFFFF" />
            </>
          )}

          {/* MOUTH BY MOOD */}
          {isCelebrating || isStreak ? (
            <path
              d="M52 61 Q60 72 68 61 Z"
              fill="#FF4B4B"
              stroke="#1E293B"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ) : isThinking ? (
            <path
              d="M55 64 Q60 62 65 65"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          ) : isEncouraging ? (
            <path
              d="M53 63 Q60 67 67 63"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M51 61 Q60 69 69 61"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}

          {/* Charge level indicator bars on torso */}
          <rect x="44" y="81" width="32" height="10" rx="5" fill="#1E293B" opacity="0.14" />
          <rect x="47" y="83.5" width="7" height="5" rx="2" fill="#58CC02" />
          <rect x="56.5" y="83.5" width="7" height="5" rx="2" fill="#58CC02" />
          <rect
            x="66"
            y="83.5"
            width="7"
            height="5"
            rx="2"
            fill={isEncouraging ? '#E2E8F0' : '#58CC02'}
          />

          {/* Little feet */}
          <rect x="40" y="99" width="13" height="8" rx="4" fill="#1E293B" />
          <rect x="67" y="99" width="13" height="8" rx="4" fill="#1E293B" />

          {/* Floating Sparks for celebrating / streak / thinking */}
          {(isCelebrating || isStreak) && (
            <>
              <path
                d="M12 24 L15 30 L21 31 L16 35 L17 41 L12 37 L7 41 L8 35 L3 31 L9 30 Z"
                fill="#FFC800"
                stroke="#1E293B"
                strokeWidth="1.5"
                className="animate-spark-pulse"
              />
              <path
                d="M107 20 L109 25 L114 26 L110 29 L111 34 L107 31 L103 34 L104 29 L100 26 L105 25 Z"
                fill="#CE82FF"
                stroke="#1E293B"
                strokeWidth="1.5"
                className="animate-spark-pulse"
              />
              <circle cx="105" cy="76" r="4" fill="#58CC02" className="animate-spark-pulse" />
            </>
          )}

          {isThinking && (
            <g className="animate-spark-pulse">
              <circle
                cx="104"
                cy="24"
                r="10"
                fill="#FEF08A"
                stroke="#1E293B"
                strokeWidth="2"
              />
              <path
                d="M105 18 L100 25 H104 L103 30 L109 23 H105 Z"
                fill="#FFC800"
                stroke="#1E293B"
                strokeWidth="1.2"
              />
            </g>
          )}
        </svg>
      </div>

      {message && (
        <div
          className={`relative rounded-2xl border-2 px-3.5 py-2.5 text-sm font-bold leading-snug shadow-sm ${
            isEncouraging
              ? 'border-sky-200 bg-sky-50 text-slate-800'
              : isStreak
                ? 'border-amber-300 bg-amber-50 text-slate-900'
                : 'border-slate-200 bg-white text-slate-800'
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
