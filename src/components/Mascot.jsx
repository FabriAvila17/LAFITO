import React from 'react';

const SIZE_MAP = {
  sm: 'w-14 h-14 sm:w-16 sm:h-16',
  md: 'w-20 h-20 sm:w-24 sm:h-24',
  lg: 'w-28 h-28 sm:w-32 sm:h-32',
  xl: 'w-44 h-44 sm:w-56 sm:h-56',
};

const ANIMATION_MAP = {
  happy: 'animate-voltio-float',
  thinking: 'animate-voltio-wiggle',
  encouraging: 'animate-voltio-float',
  celebrating: 'animate-voltio-bounce',
  streak: 'animate-voltio-bounce',
  welcome: 'animate-voltio-float',
  hyped: 'animate-voltio-bounce',
  supercharged: 'animate-voltio-supercharge',
  champion: 'animate-voltio-bounce',
};

/**
 * Voltio: Original animated Duolingo-style electric battery/spark mascot.
 * Supports inline moods (happy, thinking, encouraging, celebrating, streak)
 * and dramatic takeover moods (welcome, hyped, supercharged, encouraging, champion).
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
  const isWelcome = mood === 'welcome';
  const isHyped = mood === 'hyped';
  const isSupercharged = mood === 'supercharged';
  const isChampion = mood === 'champion';

  const isHighEnergy = isCelebrating || isStreak || isHyped || isSupercharged || isChampion;

  const bodyFill = isSupercharged
    ? '#FFE135'
    : isHyped || isStreak || isChampion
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
          {/* Intense dual electric aura for supercharged */}
          {isSupercharged && (
            <>
              <circle
                cx="60"
                cy="62"
                r="54"
                fill="#FFC800"
                opacity="0.22"
                className="animate-spark-pulse"
              />
              <circle
                cx="60"
                cy="62"
                r="45"
                fill="#1CB0F6"
                opacity="0.2"
                className="animate-spark-pulse"
              />
            </>
          )}

          {/* Ambient aura for streak / celebration / hyped / champion / welcome */}
          {(isStreak || isCelebrating || isHyped || isChampion) && !isSupercharged && (
            <circle
              cx="60"
              cy="64"
              r="48"
              fill={isChampion ? '#FFC800' : isHyped || isStreak ? '#FFC800' : '#CE82FF'}
              opacity="0.2"
              className="animate-spark-pulse"
            />
          )}

          {isWelcome && (
            <circle
              cx="60"
              cy="64"
              r="46"
              fill="#1CB0F6"
              opacity="0.16"
              className="animate-spark-pulse"
            />
          )}

          {/* Soft blue aura when encouraging */}
          {isEncouraging && (
            <circle cx="60" cy="64" r="42" fill="#1CB0F6" opacity="0.16" />
          )}

          {/* Ground shadow */}
          <ellipse cx="60" cy="109" rx="26" ry="5" fill="#1E293B" opacity="0.14" />

          {/* Battery positive terminal cap */}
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

          {/* Champion Royal Crown sitting cleanly above terminal cap */}
          {isChampion ? (
            <g className="animate-spark-pulse">
              <path
                d="M41 16 L38 2 L50 10 L60 -2 L70 10 L82 2 L79 16 Z"
                fill="#FFC800"
                stroke="#1E293B"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <circle cx="60" cy="7" r="2.6" fill="#FF4B4B" stroke="#1E293B" strokeWidth="1.2" />
              <circle cx="48" cy="11" r="2.1" fill="#1CB0F6" stroke="#1E293B" strokeWidth="1.1" />
              <circle cx="72" cy="11" r="2.1" fill="#58CC02" stroke="#1E293B" strokeWidth="1.1" />
            </g>
          ) : (
            <path
              d="M63 4 L52 17 H60 L57 26 L69 13 H61 Z"
              fill="#FFC800"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
              className={isHighEnergy ? 'animate-spark-pulse' : ''}
            />
          )}

          {/* Left Arm */}
          {isHighEnergy || isWelcome ? (
            <path
              d="M27 56 C14 42, 13 30, 21 26"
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
          {isHighEnergy ? (
            <path
              d="M93 56 C106 42, 107 30, 99 26"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : isWelcome ? (
            <path
              d="M93 58 C106 48, 107 38, 100 33"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : isEncouraging ? (
            /* Supportive thumbs-up gesture */
            <g>
              <path
                d="M93 64 C103 63, 106 55, 104 50"
                fill="none"
                stroke="#1E293B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="104" cy="52" r="4.5" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.2" />
              <path
                d="M104 48 L104 42"
                fill="none"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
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

          {/* Small cute band-aid on upper-left battery body when encouraging */}
          {isEncouraging && (
            <g transform="translate(33, 28) rotate(-25)">
              <rect
                x="0"
                y="0"
                width="16"
                height="7.5"
                rx="3.5"
                fill="#FFF1F2"
                stroke="#1E293B"
                strokeWidth="1.6"
              />
              <rect x="5" y="0.8" width="6" height="5.9" fill="#FDA4AF" opacity="0.65" />
              <circle cx="3" cy="3.7" r="0.7" fill="#94A3B8" />
              <circle cx="13" cy="3.7" r="0.7" fill="#94A3B8" />
            </g>
          )}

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
          {isSupercharged ? (
            /* Cool angular dark sunglasses with diagonal specular shine */
            <g>
              <line x1="36" y1="50" x2="84" y2="50" stroke="#1E293B" strokeWidth="2.8" />
              <path
                d="M38 45 H57 L55 57 C54 59, 41 59, 39 56 Z"
                fill="#0F172A"
                stroke="#1E293B"
                strokeWidth="2"
              />
              <path
                d="M63 45 H82 L81 56 C79 59, 66 59, 65 57 Z"
                fill="#0F172A"
                stroke="#1E293B"
                strokeWidth="2"
              />
              <path d="M42 47 L46 56 M48 47 L51 54" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M67 47 L71 56 M73 47 L76 54" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ) : isCelebrating || isChampion ? (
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
          ) : isStreak || isHyped ? (
            <>
              {/* Blazing star eyes */}
              <circle cx="48" cy="52" r="6" fill="#1E293B" />
              <circle cx="72" cy="52" r="6" fill="#1E293B" />
              <path
                d="M48 47.5 L49.6 50.8 L53 52 L49.6 53.2 L48 56.5 L46.4 53.2 L43 52 L46.4 50.8 Z"
                fill="#FFC800"
              />
              <path
                d="M72 47.5 L73.6 50.8 L77 52 L73.6 53.2 L72 56.5 L70.4 53.2 L67 52 L70.4 50.8 Z"
                fill="#FFC800"
              />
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
              {/* Happy & Welcome big glossy eyes */}
              <circle cx="48" cy="52" r="5.6" fill="#1E293B" />
              <circle cx="72" cy="52" r="5.6" fill="#1E293B" />
              <circle cx="50" cy="49.8" r="2.2" fill="#FFFFFF" />
              <circle cx="74" cy="49.8" r="2.2" fill="#FFFFFF" />
              <circle cx="46" cy="54.2" r="1.1" fill="#FFFFFF" />
              <circle cx="70" cy="54.2" r="1.1" fill="#FFFFFF" />
            </>
          )}

          {/* MOUTH BY MOOD */}
          {isHighEnergy || isWelcome ? (
            <path
              d="M51 61 Q60 72 69 61 Z"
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

          {/* Torso badge: Champion medal OR Charge level indicator bars */}
          {isChampion ? (
            <g>
              <path d="M51 74 L56 85 H64 L69 74" fill="#1CB0F6" stroke="#1E293B" strokeWidth="1.8" />
              <circle cx="60" cy="87" r="7.5" fill="#FFD426" stroke="#1E293B" strokeWidth="2.2" />
              <path
                d="M60 82 L61.4 85 L64.6 85.4 L62.2 87.6 L62.8 90.8 L60 89.2 L57.2 90.8 L57.8 87.6 L55.4 85.4 L58.6 85 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="0.9"
              />
            </g>
          ) : (
            <>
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
            </>
          )}

          {/* Little feet */}
          <rect x="40" y="99" width="13" height="8" rx="4" fill="#1E293B" />
          <rect x="67" y="99" width="13" height="8" rx="4" fill="#1E293B" />

          {/* Floating Sparks / Lightning arcs for high-energy & takeover moods */}
          {(isCelebrating || isStreak || isChampion) && (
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

          {(isHyped || isSupercharged) && (
            <>
              <path
                d="M10 34 L18 26 L15 34 L22 34 L13 44 L16 36 Z"
                fill="#FFC800"
                stroke="#1E293B"
                strokeWidth="1.5"
                className="animate-spark-pulse"
              />
              <path
                d="M108 32 L100 24 L103 32 L96 32 L105 42 L102 34 Z"
                fill="#1CB0F6"
                stroke="#1E293B"
                strokeWidth="1.5"
                className="animate-spark-pulse"
              />
              <path
                d="M15 74 L21 71 L18 77 L24 79 L16 83 L18 78 Z"
                fill="#CE82FF"
                stroke="#1E293B"
                strokeWidth="1.3"
                className="animate-spark-pulse"
              />
              <path
                d="M106 72 L100 69 L103 75 L97 77 L105 81 L103 76 Z"
                fill="#58CC02"
                stroke="#1E293B"
                strokeWidth="1.3"
                className="animate-spark-pulse"
              />
            </>
          )}

          {isWelcome && (
            <>
              <path
                d="M103 22 L106 28 L112 29 L107 33 L108 39 L103 36 L98 39 L99 33 L94 29 L100 28 Z"
                fill="#FFC800"
                stroke="#1E293B"
                strokeWidth="1.5"
                className="animate-spark-pulse"
              />
              <circle cx="15" cy="74" r="4" fill="#1CB0F6" className="animate-spark-pulse" />
            </>
          )}

          {isEncouraging && (
            <circle cx="107" cy="28" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" className="animate-spark-pulse" />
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
              ? 'border-sky-200 bg-sky-50 text-slate-800 dark:border-sky-500/40 dark:bg-sky-950/60 dark:text-sky-100'
              : isStreak || isHyped
                ? 'border-amber-300 bg-amber-50 text-slate-900 dark:border-amber-400/50 dark:bg-amber-950/50 dark:text-amber-100'
                : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
