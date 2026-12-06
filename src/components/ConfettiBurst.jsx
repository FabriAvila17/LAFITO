import React, { useMemo } from 'react';

const COLORS = ['#FFC800', '#1CB0F6', '#58CC02', '#FF4B4B', '#CE82FF'];

/**
 * Lightweight CSS confetti & electric sparks celebration burst.
 */
export default function ConfettiBurst() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, idx) => {
        const left = ((idx * 29) % 96) + 2;
        const delay = ((idx * 7) % 12) * 0.08;
        const duration = 2.1 + ((idx * 5) % 10) * 0.14;
        const size = 8 + (idx % 4) * 3;
        const color = COLORS[idx % COLORS.length];
        const isSpark = idx % 3 === 0;
        return { id: idx, left, delay, duration, size, color, isSpark };
      }),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="animate-confetti-fall absolute -top-6"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.isSpark ? (
            <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24">
              <path
                d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"
                fill={p.color}
                stroke="#1E293B"
                strokeWidth="1.5"
              />
            </svg>
          ) : (
            <div
              className="rounded-sm"
              style={{
                width: `${p.size}px`,
                height: `${p.size * 0.6}px`,
                backgroundColor: p.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
