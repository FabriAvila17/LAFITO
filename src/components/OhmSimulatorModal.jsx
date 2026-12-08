import React, { useEffect, useState } from 'react';
import { FlaskConical, Gauge, X, Zap } from 'lucide-react';
import Mascot from './Mascot.jsx';

function formatCurrent(amps) {
  if (amps < 1) {
    const mA = amps * 1000;
    return `${mA >= 100 ? mA.toFixed(0) : mA.toFixed(1)} mA`;
  }
  return `${amps.toFixed(2)} A`;
}

function formatPower(watts) {
  if (watts < 1) {
    const mW = watts * 1000;
    return `${mW >= 100 ? mW.toFixed(0) : mW.toFixed(1)} mW`;
  }
  return `${watts.toFixed(2)} W`;
}

function getVoltioMessage(voltage, resistance, currentA, lastAction) {
  if (currentA >= 1.2) {
    return '¡Corriente altísima! El foco brilla con todo y los electrones corren a máxima velocidad.';
  }
  if (currentA <= 0.015) {
    return '¡Poca corriente! Con poca presión o mucha resistencia, apenas pasa un hilo de electrones.';
  }
  switch (lastAction) {
    case 'v-up':
      return `¡Subiste el voltaje a ${voltage} V! Más presión eléctrica empuja más electrones por el circuito.`;
    case 'v-down':
      return `Bajaste el voltaje a ${voltage} V. Con menos empuje, la corriente disminuye proporcionalmente.`;
    case 'r-up':
      return `Aumentaste la resistencia a ${resistance} Ω. Es como estrechar la tubería: ahora fluye menos corriente.`;
    case 'r-down':
      return `¡Redujiste la resistencia a ${resistance} Ω! Al abrir el paso, la corriente y el brillo aumentan.`;
    default:
      return 'Mueve los deslizadores de Voltaje y Resistencia para ver en vivo cómo responde la Ley de Ohm.';
  }
}

/**
 * Interactive Ohm's Law Lab modal with live animated SVG circuit (source + bulb + resistor).
 */
export default function OhmSimulatorModal({ open, onClose }) {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(100);
  const [lastAction, setLastAction] = useState('init');

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [open, onClose]);

  if (!open) return null;

  const currentA = voltage / resistance;
  const powerW = voltage * currentA;

  // Brightness normalized 0..1 (reaches strong glow around 0.8 A+)
  const brightness = Math.min(1, Math.max(0.06, Math.pow(currentA / 0.8, 0.45)));
  // Animation period in seconds: faster when current is higher
  const flowDuration = Math.max(0.18, Math.min(3.2, 0.45 / Math.pow(Math.max(currentA, 0.004), 0.45)));

  const handleVoltageChange = (nextV) => {
    setLastAction(nextV > voltage ? 'v-up' : 'v-down');
    setVoltage(nextV);
  };

  const handleResistanceChange = (nextR) => {
    setLastAction(nextR > resistance ? 'r-up' : 'r-down');
    setResistance(nextR);
  };

  const voltioMsg = getVoltioMessage(voltage, resistance, currentA, lastAction);
  const voltioMood = currentA >= 1 ? 'streak' : currentA <= 0.02 ? 'thinking' : 'happy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-2.5 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ohm-sim-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-[#D97706] dark:bg-amber-950 dark:text-[#FFC800]">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                Laboratorio Interactivo
              </p>
              <h2 id="ohm-sim-title" className="text-lg font-black text-slate-900 dark:text-slate-100 sm:text-xl">
                Simulador de Ley de Ohm
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar laboratorio"
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live SVG Circuit Canvas */}
        <div className="mt-4 rounded-2xl border-2 border-slate-200 bg-white p-3 shadow-xs dark:border-sky-500/40 dark:bg-slate-100">
          <svg
            viewBox="0 0 380 210"
            className="mx-auto block h-auto w-full max-w-[420px]"
            role="img"
            aria-label={`Circuito en vivo con ${voltage} V y ${resistance} Ω`}
          >
            <rect x="0" y="0" width="380" height="210" rx="12" fill="#F8FAFC" />

            {/* Base Copper/Slate Circuit Loop */}
            <rect
              x="76"
              y="38"
              width="228"
              height="134"
              rx="10"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
            />

            {/* Animated Current Flow Dashes */}
            <rect
              x="76"
              y="38"
              width="228"
              height="134"
              rx="10"
              fill="none"
              stroke={currentA >= 1 ? '#FFC800' : '#1CB0F6'}
              strokeWidth="3.2"
              strokeDasharray="8 16"
              strokeLinecap="round"
              style={{
                animation: `current-dash-flow ${flowDuration}s linear infinite`,
              }}
            />

            {/* Left: DC Voltage Source */}
            <g>
              <circle cx="76" cy="105" r="22" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.8" />
              <text x="76" y="100" textAnchor="middle" fontSize="14" fontWeight="900" fill="#D97706">
                +
              </text>
              <text x="76" y="119" textAnchor="middle" fontSize="14" fontWeight="900" fill="#475569">
                −
              </text>
              <rect x="12" y="90" width="38" height="28" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
              <text x="31" y="109" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
                {voltage} V
              </text>
            </g>

            {/* Top Label: Direction & Speed */}
            <g>
              <rect x="134" y="12" width="112" height="22" rx="8" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
              <text x="190" y="27" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0369A1">
                I = {formatCurrent(currentA)} →
              </text>
            </g>

            {/* Right: Dynamic Light Bulb */}
            <g>
              {/* Outer dynamic halo */}
              <circle
                cx="304"
                cy="102"
                r={26 + brightness * 24}
                fill="#FFC800"
                opacity={0.12 + brightness * 0.36}
              />
              {/* Radial light rays */}
              {brightness > 0.2 &&
                [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const r1 = 27;
                  const r2 = 29 + brightness * 13;
                  return (
                    <line
                      key={deg}
                      x1={304 + r1 * Math.cos(rad)}
                      y1={102 + r1 * Math.sin(rad)}
                      x2={304 + r2 * Math.cos(rad)}
                      y2={102 + r2 * Math.sin(rad)}
                      stroke="#F59E0B"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      opacity={Math.min(1, brightness)}
                    />
                  );
                })}
              {/* Bulb glass */}
              <circle
                cx="304"
                cy="102"
                r="21"
                fill={`rgba(255, 214, 51, ${0.15 + brightness * 0.85})`}
                stroke="#1E293B"
                strokeWidth="2.8"
              />
              {/* Filament */}
              <path
                d="M 296 112 L 299 98 L 304 105 L 309 98 L 312 112"
                fill="none"
                stroke={brightness > 0.4 ? '#B45309' : '#64748B'}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="295" y="121" width="18" height="8" rx="3" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
            </g>

            {/* Bottom: IEEE Zig-Zag Resistor */}
            <g>
              <rect x="155" y="160" width="70" height="24" rx="5" fill="#F8FAFC" />
              <path
                d="M 158 172 l 7 0 l 4 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 4 -8 l 7 0"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="148" y="185" width="84" height="20" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="190" y="199" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1E293B">
                R = {resistance} Ω
              </text>
            </g>
          </svg>
        </div>

        {/* Real-time Output Cards */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-3 dark:border-sky-500/40 dark:bg-sky-950/40">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-sky-700 dark:text-[#1CB0F6]">
              <Gauge className="h-4 w-4" />
              Corriente (I = V / R)
            </div>
            <p className="mt-1 text-2xl font-black text-sky-950 dark:text-white">
              {formatCurrent(currentA)}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 dark:border-amber-400/50 dark:bg-amber-950/40">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-amber-800 dark:text-[#FFC800]">
              <Zap className="h-4 w-4 fill-current" />
              Potencia (P = V · I)
            </div>
            <p className="mt-1 text-2xl font-black text-amber-950 dark:text-white">
              {formatPower(powerW)}
            </p>
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-4 space-y-3 rounded-2xl border-2 border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-black">
              <label htmlFor="sim-voltage" className="text-slate-700 dark:text-slate-200">
                Voltaje (V)
              </label>
              <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-amber-900 dark:bg-amber-950 dark:text-[#FFC800]">
                {voltage} V
              </span>
            </div>
            <input
              id="sim-voltage"
              type="range"
              min={1}
              max={24}
              step={1}
              value={voltage}
              onChange={(e) => handleVoltageChange(Number(e.target.value))}
              className="h-3 w-full cursor-pointer accent-[#FFC800]"
            />
            <div className="mt-0.5 flex justify-between text-[11px] font-bold text-slate-400">
              <span>1 V</span>
              <span>12 V</span>
              <span>24 V</span>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm font-black">
              <label htmlFor="sim-resistance" className="text-slate-700 dark:text-slate-200">
                Resistencia (R)
              </label>
              <span className="rounded-lg bg-sky-100 px-2.5 py-0.5 text-[#0369A1] dark:bg-sky-950 dark:text-[#1CB0F6]">
                {resistance} Ω
              </span>
            </div>
            <input
              id="sim-resistance"
              type="range"
              min={10}
              max={1000}
              step={10}
              value={resistance}
              onChange={(e) => handleResistanceChange(Number(e.target.value))}
              className="h-3 w-full cursor-pointer accent-[#1CB0F6]"
            />
            <div className="mt-0.5 flex justify-between text-[11px] font-bold text-slate-400">
              <span>10 Ω</span>
              <span>500 Ω</span>
              <span>1000 Ω</span>
            </div>
          </div>
        </div>

        {/* Voltio Dynamic Commentary */}
        <div className="mt-4">
          <Mascot mood={voltioMood} size="sm" message={voltioMsg} />
        </div>
      </div>
    </div>
  );
}
