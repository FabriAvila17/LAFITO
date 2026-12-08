import React, { useEffect, useState } from 'react';
import { ArrowRightLeft, BookOpen, X } from 'lucide-react';

const FORMULA_GROUPS = [
  {
    unit: 'Unidad 1 · Fundamentos y Ley de Ohm',
    accent: 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/30',
    badge: 'bg-[#58CC02] text-white',
    items: [
      { sym: 'I = Q / t', desc: 'Corriente (A) = Carga (C) / tiempo (s)' },
      { sym: 'V = I · R', desc: 'Ley de Ohm · Despejes: I = V/R, R = V/I' },
      { sym: 'P = V · I = I²·R = V²/R', desc: 'Potencia eléctrica disipada en Watts (W)' },
    ],
  },
  {
    unit: 'Unidad 2 · Serie, Paralelo y Divisores',
    accent: 'border-sky-300 bg-sky-50/70 dark:border-sky-500/40 dark:bg-sky-950/30',
    badge: 'bg-[#1CB0F6] text-white',
    items: [
      { sym: 'Req = R₁ + R₂ + ...', desc: 'Serie: misma corriente I, resistencias se suman' },
      { sym: 'Req = (R₁·R₂)/(R₁+R₂)', desc: 'Paralelo (2): mismo voltaje V, producto entre suma' },
      { sym: 'Vout = Vs · R₂/(R₁+R₂)', desc: 'Divisor de voltaje en serie (sobre R₂)' },
      { sym: 'I₁ = IT · R₂/(R₁+R₂)', desc: 'Divisor de corriente (2 ramas: opuesta arriba)' },
    ],
  },
  {
    unit: 'Unidad 3 · Kirchhoff, Nodos y Mallas',
    accent: 'border-purple-300 bg-purple-50/70 dark:border-purple-500/40 dark:bg-purple-950/30',
    badge: 'bg-[#CE82FF] text-slate-900',
    items: [
      { sym: 'Σ I_entran = Σ I_salen', desc: 'LCK: conservación de corriente en todo nodo' },
      { sym: 'Σ V_subidas = Σ V_caídas', desc: 'LVK: suma algebraica de voltajes = 0 en malla' },
      { sym: 'Σ (VA − Vk)/Rk = 0', desc: 'Análisis Nodal tomando Tierra (GND) como 0 V' },
      { sym: 'Σ R·I₁ − Rcomp·I₂ = Σ V', desc: 'Análisis de Mallas restando la malla vecina' },
    ],
  },
];

const MAGNITUDES = [
  { id: 'V', label: 'Voltios (V)', symbol: 'V' },
  { id: 'A', label: 'Amperios (A)', symbol: 'A' },
  { id: 'Ω', label: 'Ohmios (Ω)', symbol: 'Ω' },
];

const PREFIXES = [
  { id: 'u', label: 'Micro (µ)', prefix: 'µ', factor: 1e-6 },
  { id: 'm', label: 'Mili (m)', prefix: 'm', factor: 1e-3 },
  { id: 'base', label: 'Base', prefix: '', factor: 1 },
  { id: 'k', label: 'Kilo (k)', prefix: 'k', factor: 1e3 },
  { id: 'M', label: 'Mega (M)', prefix: 'M', factor: 1e6 },
];

function formatConvertedNumber(value) {
  if (!Number.isFinite(value)) return '—';
  if (value === 0) return '0';

  const abs = Math.abs(value);
  if (abs >= 1e9 || abs < 1e-7) {
    return value.toExponential(4).replace(/\.?0+e/, 'e');
  }

  // Round to 10 significant digits to eliminate IEEE-754 noise like 500.00000000000006
  const rounded = Number(value.toPrecision(10));
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 8,
  }).format(rounded);
}

/**
 * Global formula sheet + instant SI prefix converter modal accessible from TopBar anytime.
 */
export default function FormulaSheetModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState('formulas');
  const [rawValue, setRawValue] = useState('0.5');
  const [magnitude, setMagnitude] = useState('A');
  const [originPrefix, setOriginPrefix] = useState('base');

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

  const parsedNum = Number((rawValue || '').trim().replace(',', '.'));
  const validNum = rawValue.trim() !== '' && Number.isFinite(parsedNum);
  const originObj = PREFIXES.find((p) => p.id === originPrefix) || PREFIXES[2];
  const baseValue = validNum ? parsedNum * originObj.factor : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-2.5 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-formula-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-[#1CB0F6] dark:bg-sky-950">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                Herramienta Global
              </p>
              <h2
                id="global-formula-title"
                className="text-lg font-black text-slate-900 dark:text-slate-100 sm:text-xl"
              >
                Formulario y Conversor SI
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario global"
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('formulas')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black transition sm:text-sm ${
              activeTab === 'formulas'
                ? 'bg-white text-[#0369A1] shadow-xs dark:bg-slate-900 dark:text-[#1CB0F6]'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Formulario rápido
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('converter')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black transition sm:text-sm ${
              activeTab === 'converter'
                ? 'bg-white text-[#0369A1] shadow-xs dark:bg-slate-900 dark:text-[#1CB0F6]'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <ArrowRightLeft className="h-4 w-4" />
            Conversor de prefijos
          </button>
        </div>

        {/* Tab 1: Global Formula Summary */}
        {activeTab === 'formulas' && (
          <div className="mt-4 space-y-4">
            {FORMULA_GROUPS.map((group) => (
              <section
                key={group.unit}
                className={`rounded-2xl border-2 p-3.5 sm:p-4 ${group.accent}`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-xs font-black uppercase tracking-wide ${group.badge}`}
                >
                  {group.unit}
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item.sym}
                      className="rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
                    >
                      <p className="text-sm font-black text-[#0369A1] dark:text-[#1CB0F6]">
                        {item.sym}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Tab 2: Instant Prefix Converter */}
        {activeTab === 'converter' && (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="prefix-input-val"
                    className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400"
                  >
                    Valor a convertir
                  </label>
                  <input
                    id="prefix-input-val"
                    type="text"
                    inputMode="decimal"
                    value={rawValue}
                    onChange={(e) => setRawValue(e.target.value)}
                    placeholder="Ej. 0.5 o 4,7"
                    className="w-full rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2.5 text-lg font-black text-slate-900 outline-none focus:border-[#1CB0F6] dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <span className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Magnitud
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {MAGNITUDES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMagnitude(m.id)}
                        className={`rounded-xl border-2 py-2.5 text-xs font-black transition ${
                          magnitude === m.id
                            ? 'border-[#1CB0F6] bg-[#1CB0F6] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {m.symbol}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <span className="mb-1.5 block text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Unidad de origen
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {PREFIXES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setOriginPrefix(p.id)}
                      className={`rounded-xl border-2 px-1 py-2 text-xs font-black transition sm:text-sm ${
                        originPrefix === p.id
                          ? 'border-[#E5A900] bg-[#FFC800] text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {p.prefix}
                      {magnitude}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Instant Equivalence Table */}
            <div className="space-y-2">
              {PREFIXES.map((p) => {
                const isOrigin = p.id === originPrefix;
                const converted = baseValue !== null ? baseValue / p.factor : null;
                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 ${
                      isOrigin
                        ? 'border-amber-300 bg-amber-50 dark:border-amber-400/50 dark:bg-amber-950/40'
                        : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {p.label}
                      </span>
                      {isOrigin && (
                        <span className="rounded-full bg-[#FFC800] px-2 py-0.5 text-[10px] font-black uppercase text-slate-900">
                          Origen
                        </span>
                      )}
                    </div>
                    <p className="text-base font-black text-slate-900 dark:text-white sm:text-lg">
                      {converted !== null
                        ? `${formatConvertedNumber(converted)} ${p.prefix}${magnitude}`
                        : 'Ingresa un número válido'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
