/**
 * Physical unit definitions mapped to their SI base quantity and multiplier.
 * Case-sensitive prefixes ('m' = milli 1e-3 vs 'M' = mega 1e6) are preserved.
 */
const UNIT_CATALOG = {
  // Current (base: A)
  A: { quantity: 'current', factor: 1, label: 'A' },
  a: { quantity: 'current', factor: 1, label: 'A' },
  amp: { quantity: 'current', factor: 1, label: 'A' },
  amps: { quantity: 'current', factor: 1, label: 'A' },
  amperes: { quantity: 'current', factor: 1, label: 'A' },
  amperios: { quantity: 'current', factor: 1, label: 'A' },
  mA: { quantity: 'current', factor: 1e-3, label: 'mA' },
  ma: { quantity: 'current', factor: 1e-3, label: 'mA' },
  uA: { quantity: 'current', factor: 1e-6, label: 'µA' },
  'µA': { quantity: 'current', factor: 1e-6, label: 'µA' },
  kA: { quantity: 'current', factor: 1e3, label: 'kA' },

  // Voltage (base: V)
  V: { quantity: 'voltage', factor: 1, label: 'V' },
  v: { quantity: 'voltage', factor: 1, label: 'V' },
  volt: { quantity: 'voltage', factor: 1, label: 'V' },
  volts: { quantity: 'voltage', factor: 1, label: 'V' },
  voltios: { quantity: 'voltage', factor: 1, label: 'V' },
  mV: { quantity: 'voltage', factor: 1e-3, label: 'mV' },
  mv: { quantity: 'voltage', factor: 1e-3, label: 'mV' },
  kV: { quantity: 'voltage', factor: 1e3, label: 'kV' },
  kv: { quantity: 'voltage', factor: 1e3, label: 'kV' },

  // Resistance (base: Ω)
  'Ω': { quantity: 'resistance', factor: 1, label: 'Ω' },
  ohm: { quantity: 'resistance', factor: 1, label: 'Ω' },
  ohms: { quantity: 'resistance', factor: 1, label: 'Ω' },
  ohmios: { quantity: 'resistance', factor: 1, label: 'Ω' },
  'kΩ': { quantity: 'resistance', factor: 1e3, label: 'kΩ' },
  'KΩ': { quantity: 'resistance', factor: 1e3, label: 'kΩ' },
  kohm: { quantity: 'resistance', factor: 1e3, label: 'kΩ' },
  kohms: { quantity: 'resistance', factor: 1e3, label: 'kΩ' },
  'MΩ': { quantity: 'resistance', factor: 1e6, label: 'MΩ' },
  Mohm: { quantity: 'resistance', factor: 1e6, label: 'MΩ' },
  Mohms: { quantity: 'resistance', factor: 1e6, label: 'MΩ' },
  'mΩ': { quantity: 'resistance', factor: 1e-3, label: 'mΩ' },
  mohm: { quantity: 'resistance', factor: 1e-3, label: 'mΩ' },

  // Power (base: W)
  W: { quantity: 'power', factor: 1, label: 'W' },
  w: { quantity: 'power', factor: 1, label: 'W' },
  watt: { quantity: 'power', factor: 1, label: 'W' },
  watts: { quantity: 'power', factor: 1, label: 'W' },
  mW: { quantity: 'power', factor: 1e-3, label: 'mW' },
  mw: { quantity: 'power', factor: 1e-3, label: 'mW' },
  kW: { quantity: 'power', factor: 1e3, label: 'kW' },
  kw: { quantity: 'power', factor: 1e3, label: 'kW' },

  // Charge (base: C)
  C: { quantity: 'charge', factor: 1, label: 'C' },
  c: { quantity: 'charge', factor: 1, label: 'C' },
  coulomb: { quantity: 'charge', factor: 1, label: 'C' },
  coulombs: { quantity: 'charge', factor: 1, label: 'C' },
  mC: { quantity: 'charge', factor: 1e-3, label: 'mC' },
  mc: { quantity: 'charge', factor: 1e-3, label: 'mC' },
  uC: { quantity: 'charge', factor: 1e-6, label: 'µC' },
  'µC': { quantity: 'charge', factor: 1e-6, label: 'µC' },
};

const QUANTITY_LABELS_ES = {
  current: 'corriente (A / mA)',
  voltage: 'voltaje (V / mV)',
  resistance: 'resistencia (Ω / kΩ)',
  power: 'potencia (W / mW / kW)',
  charge: 'carga eléctrica (C / mC)',
};

const UNIT_DROPDOWN_OPTIONS = {
  current: ['A', 'mA', 'V', 'Ω'],
  voltage: ['V', 'mV', 'A', 'W'],
  resistance: ['Ω', 'kΩ', 'V', 'A'],
  power: ['W', 'mW', 'kW', 'V'],
  charge: ['C', 'mC', 'A', 'V'],
};

/**
 * Returns the dropdown unit options for a given physical quantity.
 */
export function getUnitOptionsForQuantity(quantity) {
  return UNIT_DROPDOWN_OPTIONS[quantity] || ['V', 'A', 'Ω', 'W'];
}

function resolveUnit(unitToken) {
  if (!unitToken) return null;
  const trimmed = unitToken.trim();
  if (UNIT_CATALOG[trimmed]) return UNIT_CATALOG[trimmed];
  const lower = trimmed.toLowerCase();
  if (UNIT_CATALOG[lower]) return UNIT_CATALOG[lower];
  return null;
}

function isWithinTolerance(actual, target, tolerance = 0.03) {
  const allowedDiff = Math.max(Math.abs(target) * tolerance, 1e-9);
  return Math.abs(actual - target) <= allowedDiff;
}

/**
 * Parse a student's numeric input (supporting comma or dot decimal and optional inline unit)
 * and validate against the expected SI base value with ±3% rounding tolerance.
 */
export function validateNumericAnswer(rawInput, selectedUnit, exercise) {
  const { expectedBaseValue, quantity } = exercise;
  const trimmed = (rawInput ?? '').trim();

  if (!trimmed) {
    return {
      status: 'invalid_input',
      feedbackMessage: 'Escribe un número antes de comprobar tu respuesta.',
    };
  }

  // Match optional sign, digits with dot or comma decimal, optional trailing unit text
  const match = trimmed.match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))\s*([a-zA-ZΩµμ]*)$/);
  if (!match) {
    return {
      status: 'invalid_input',
      feedbackMessage: 'Formato no reconocido. Escribe un número (ej. 12, 0.5 o 200 mA).',
    };
  }

  const normalizedNumberStr = match[1].replace(',', '.');
  const numericValue = Number(normalizedNumberStr);
  if (!Number.isFinite(numericValue)) {
    return {
      status: 'invalid_input',
      feedbackMessage: 'Ingresa un valor numérico válido.',
    };
  }

  const inlineUnitToken = match[2];
  const effectiveUnitToken = inlineUnitToken || selectedUnit;

  if (!effectiveUnitToken) {
    return {
      status: 'missing_unit',
      feedbackMessage:
        '¡Casi! Indica la unidad escribiéndola junto al número o eligiéndola en el menú de al lado.',
    };
  }

  const unitInfo = resolveUnit(effectiveUnitToken);

  if (!unitInfo) {
    return {
      status: 'invalid_unit',
      feedbackMessage: `No reconocí la unidad "${effectiveUnitToken}". Usa por ejemplo A, mA, V, Ω, kΩ, W o C.`,
    };
  }

  const userBaseValue = numericValue * unitInfo.factor;

  // 1. Exact physical quantity + value within ±3% tolerance
  if (unitInfo.quantity === quantity && isWithinTolerance(userBaseValue, expectedBaseValue)) {
    return { status: 'correct' };
  }

  // 2. Wrong physical quantity, but the numeric value matches the expected SI number (or milli/kilo display)
  if (unitInfo.quantity !== quantity) {
    const matchesBase = isWithinTolerance(numericValue, expectedBaseValue);
    const matchesMilli = isWithinTolerance(numericValue / 1000, expectedBaseValue);
    const matchesKilo = isWithinTolerance(numericValue * 1000, expectedBaseValue);
    if (matchesBase || matchesMilli || matchesKilo) {
      return {
        status: 'wrong_unit',
        feedbackMessage: `¡El número va muy bien, pero revisa la unidad! Estás calculando ${QUANTITY_LABELS_ES[quantity]} y usaste "${unitInfo.label}".`,
      };
    }
  }

  // 3. Same physical quantity, but wrong metric prefix (e.g., 200 A instead of 200 mA, or 0.2 mA instead of 0.2 A)
  if (unitInfo.quantity === quantity) {
    const prefixFactors = [1, 1e-3, 1e3, 1e-6, 1e6];
    const matchesWithDifferentPrefix = prefixFactors.some((factor) =>
      isWithinTolerance(numericValue * factor, expectedBaseValue)
    );
    if (matchesWithDifferentPrefix) {
      return {
        status: 'wrong_unit',
        feedbackMessage: `¡Tu cálculo numérico coincide, pero revisa el prefijo de la unidad! Verifica si corresponde a la unidad base o a mili/kilo (por ejemplo ${QUANTITY_LABELS_ES[quantity]}).`,
      };
    }
  }

  return {
    status: 'incorrect',
  };
}
