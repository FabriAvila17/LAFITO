import React from 'react';

const WIRE_COLOR = '#1E293B';
const CURRENT_COLOR = '#1CB0F6';
const MESH_COLOR = '#A55EEA';

/**
 * DC Voltage Source symbol (circle with + and - polarity and label).
 */
export function VoltageSource({
  cx,
  cy,
  label = 'Vs',
  value = '',
  polarityTop = true,
  labelSide = 'left',
}) {
  const topSign = polarityTop ? '+' : '−';
  const bottomSign = polarityTop ? '−' : '+';
  const textX = labelSide === 'right' ? cx + 26 : cx - 26;
  const anchor = labelSide === 'right' ? 'start' : 'end';

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r="19"
        fill="#FFFBEB"
        stroke={WIRE_COLOR}
        strokeWidth="2.5"
      />
      <text
        x={cx}
        y={cy - 5}
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill={polarityTop ? '#D97706' : '#475569'}
      >
        {topSign}
      </text>
      <text
        x={cx}
        y={cy + 13}
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill={polarityTop ? '#475569' : '#D97706'}
      >
        {bottomSign}
      </text>
      {label && (
        <text
          x={textX}
          y={cy - 4}
          textAnchor={anchor}
          fontSize="11.5"
          fontWeight="800"
          fill="#475569"
        >
          {label}
        </text>
      )}
      {value && (
        <text
          x={textX}
          y={cy + 11}
          textAnchor={anchor}
          fontSize="12.5"
          fontWeight="900"
          fill="#B45309"
        >
          {value}
        </text>
      )}
    </g>
  );
}

/**
 * DC Current Source symbol (circle with directional arrow).
 */
export function CurrentSource({
  cx,
  cy,
  label = 'Is',
  value = '',
  direction = 'up',
  labelSide = 'left',
}) {
  const textX = labelSide === 'right' ? cx + 26 : cx - 26;
  const anchor = labelSide === 'right' ? 'start' : 'end';

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r="19"
        fill="#EFF6FF"
        stroke={WIRE_COLOR}
        strokeWidth="2.5"
      />
      {direction === 'up' ? (
        <path
          d={`M ${cx} ${cy + 10} V ${cy - 8} M ${cx - 5} ${cy - 3} L ${cx} ${cy - 10} L ${cx + 5} ${cy - 3}`}
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M ${cx} ${cy - 10} V ${cy + 8} M ${cx - 5} ${cy + 3} L ${cx} ${cy + 10} L ${cx + 5} ${cy + 3}`}
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {label && (
        <text
          x={textX}
          y={cy - 4}
          textAnchor={anchor}
          fontSize="11.5"
          fontWeight="800"
          fill="#475569"
        >
          {label}
        </text>
      )}
      {value && (
        <text
          x={textX}
          y={cy + 11}
          textAnchor={anchor}
          fontSize="12.5"
          fontWeight="900"
          fill="#0369A1"
        >
          {value}
        </text>
      )}
    </g>
  );
}

/**
 * Horizontal IEEE Zig-Zag Resistor centered at (x, y), total span 56px.
 */
export function ResistorH({
  x,
  y,
  name = '',
  value = '',
  labelPos = 'top',
  highlight = false,
}) {
  const startX = x - 28;
  const path = `M ${startX} ${y} l 6 0 l 4 -8 l 7 16 l 7 -16 l 7 16 l 7 -16 l 7 16 l 4 -8 l 7 0`;
  const textY = labelPos === 'bottom' ? y + 23 : y - 15;
  const valueY = labelPos === 'bottom' ? y + 36 : y - 28;

  return (
    <g>
      <rect
        x={startX + 4}
        y={y - 11}
        width="48"
        height="22"
        rx="4"
        fill={highlight ? '#FAF5FF' : '#FFFFFF'}
      />
      <path
        d={path}
        fill="none"
        stroke={highlight ? MESH_COLOR : WIRE_COLOR}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {name && (
        <text
          x={x}
          y={value ? (labelPos === 'bottom' ? textY : valueY) : textY}
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#64748B"
        >
          {name}
        </text>
      )}
      {value && (
        <text
          x={x}
          y={labelPos === 'bottom' ? (name ? valueY : textY) : textY}
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="900"
          fill="#1E293B"
        >
          {value}
        </text>
      )}
    </g>
  );
}

/**
 * Vertical IEEE Zig-Zag Resistor centered at (x, y), total span 56px.
 */
export function ResistorV({
  x,
  y,
  name = '',
  value = '',
  labelPos = 'right',
  highlight = false,
}) {
  const startY = y - 28;
  const path = `M ${x} ${startY} l 0 6 l -8 4 l 16 7 l -16 7 l 16 7 l -16 7 l 16 7 l -8 4 l 0 7`;
  const textX = labelPos === 'left' ? x - 15 : x + 15;
  const anchor = labelPos === 'left' ? 'end' : 'start';

  return (
    <g>
      <rect
        x={x - 11}
        y={startY + 4}
        width="22"
        height="48"
        rx="4"
        fill={highlight ? '#FAF5FF' : '#FFFFFF'}
      />
      <path
        d={path}
        fill="none"
        stroke={highlight ? MESH_COLOR : WIRE_COLOR}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {name && (
        <text
          x={textX}
          y={value ? y - 3 : y + 4}
          textAnchor={anchor}
          fontSize="11"
          fontWeight="800"
          fill={highlight ? '#7E22CE' : '#64748B'}
        >
          {name}
        </text>
      )}
      {value && (
        <text
          x={textX}
          y={name ? y + 12 : y + 4}
          textAnchor={anchor}
          fontSize="12.5"
          fontWeight="900"
          fill={highlight ? '#7E22CE' : '#1E293B'}
        >
          {value}
        </text>
      )}
    </g>
  );
}

/**
 * Standard GND reference symbol descending from (x, y).
 */
export function GroundSymbol({ x, y, label = '0 V' }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 10} stroke={WIRE_COLOR} strokeWidth="2.4" />
      <line x1={x - 12} y1={y + 10} x2={x + 12} y2={y + 10} stroke={WIRE_COLOR} strokeWidth="2.5" strokeLinecap="round" />
      <line x1={x - 8} y1={y + 15} x2={x + 8} y2={y + 15} stroke={WIRE_COLOR} strokeWidth="2.3" strokeLinecap="round" />
      <line x1={x - 4} y1={y + 20} x2={x + 4} y2={y + 20} stroke={WIRE_COLOR} strokeWidth="2.1" strokeLinecap="round" />
      {label && (
        <text x={x + 16} y={y + 16} fontSize="10.5" fontWeight="800" fill="#64748B">
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Highlighted circuit node dot with optional label.
 */
export function NodeDot({ x, y, label = '', labelDx = 0, labelDy = -12, color = '#1CB0F6' }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.8" fill={color} stroke={WIRE_COLOR} strokeWidth="1.8" />
      {label && (
        <text
          x={x + labelDx}
          y={y + labelDy}
          textAnchor="middle"
          fontSize="12"
          fontWeight="900"
          fill="#0369A1"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Directional current arrow between two coordinates with optional label.
 */
export function CurrentArrow({
  x1,
  y1,
  x2,
  y2,
  label = '',
  labelDx = 0,
  labelDy = -9,
  color = CURRENT_COLOR,
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 8;
  const ax1 = x2 - headLen * Math.cos(angle - Math.PI / 6);
  const ay1 = y2 - headLen * Math.sin(angle - Math.PI / 6);
  const ax2 = x2 - headLen * Math.cos(angle + Math.PI / 6);
  const ay2 = y2 - headLen * Math.sin(angle + Math.PI / 6);
  const midX = (x1 + x2) / 2 + labelDx;
  const midY = (y1 + y2) / 2 + labelDy;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${ax1} ${ay1} L ${x2} ${y2} L ${ax2} ${ay2}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {label && (
        <text
          x={midX}
          y={midY}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="900"
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Clockwise curved mesh current indicator at (cx, cy).
 */
export function MeshArrow({ cx, cy, r = 22, label = 'I₁' }) {
  const startX = cx - r * 0.7;
  const startY = cy - r * 0.7;
  const endX = cx - r * 0.7;
  const endY = cy + r * 0.7;

  return (
    <g>
      <path
        d={`M ${startX} ${startY} A ${r} ${r} 0 1 1 ${endX} ${endY}`}
        fill="none"
        stroke={MESH_COLOR}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="4 2"
      />
      {/* Arrowhead pointing up-left at end */}
      <path
        d={`M ${endX - 5} ${endY + 3} L ${endX} ${endY} L ${endX + 4} ${endY + 6}`}
        fill="none"
        stroke={MESH_COLOR}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="900"
        fill="#7E22CE"
      >
        {label}
      </text>
    </g>
  );
}
