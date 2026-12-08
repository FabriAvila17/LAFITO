import React from 'react';
import {
  VoltageSource,
  CurrentSource,
  ResistorH,
  ResistorV,
  GroundSymbol,
  NodeDot,
  CurrentArrow,
  MeshArrow,
} from './circuit/CircuitSymbols.jsx';

const WIRE = '#1E293B';

/**
 * Reusable declarative SVG circuit renderer.
 * Uses fixed viewBox="0 0 380 230" so diagrams scale cleanly on mobile and desktop without clipping.
 */
export default function CircuitDiagram({ diagram, compact = false }) {
  if (!diagram) return null;

  return (
    <div
      className={`w-full rounded-2xl border-2 border-slate-200 bg-white shadow-sm dark:border-sky-500/40 dark:bg-slate-100 dark:shadow-[0_0_24px_rgba(28,176,246,0.12)] ${
        compact ? 'p-2 sm:p-3' : 'p-3 sm:p-4'
      }`}
    >
      <svg
        viewBox="0 0 380 230"
        className="mx-auto block h-auto w-full max-w-[420px]"
        role="img"
        aria-label={`Diagrama de circuito: ${diagram.type}`}
      >
        <rect x="0" y="0" width="380" height="230" rx="14" fill="#F8FAFC" opacity="0.55" />
        {renderTopology(diagram)}
      </svg>
    </div>
  );
}

function renderTopology(d) {
  switch (d.type) {
    case 'charge-flow':
      return (
        <g>
          {/* Conductor cylinder */}
          <rect
            x="56"
            y="84"
            width="268"
            height="62"
            rx="31"
            fill="#E0F2FE"
            stroke={WIRE}
            strokeWidth="2.8"
          />
          <ellipse cx="72" cy="115" rx="14" ry="29" fill="#BAE6FD" stroke={WIRE} strokeWidth="2.2" />
          {/* Moving charges */}
          {[132, 184, 236, 286].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="115" r="11" fill="#FFC800" stroke={WIRE} strokeWidth="2" />
              <text x={cx} y="119" textAnchor="middle" fontSize="13" fontWeight="900" fill={WIRE}>
                +
              </text>
            </g>
          ))}
          <CurrentArrow x1="125" y1="62" x2="255" y2="62" label={d.current || 'I'} labelDy={-10} />
          <rect x="75" y="164" width="104" height="32" rx="10" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="2" />
          <text x="127" y="185" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B45309">
            {d.charge}
          </text>
          <rect x="200" y="164" width="104" height="32" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
          <text x="252" y="185" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0369A1">
            {d.time}
          </text>
        </g>
      );

    case 'resistor-label':
      return (
        <g>
          <line x1="72" y1="115" x2="308" y2="115" stroke={WIRE} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="72" cy="115" r="6" fill="#FFFFFF" stroke={WIRE} strokeWidth="2.5" />
          <circle cx="308" cy="115" r="6" fill="#FFFFFF" stroke={WIRE} strokeWidth="2.5" />
          {/* Resistor body card */}
          <rect x="130" y="88" width="120" height="54" rx="14" fill="#FEF3C7" stroke={WIRE} strokeWidth="2.8" />
          {/* Color bands */}
          <rect x="150" y="90" width="9" height="50" fill="#FACC15" />
          <rect x="169" y="90" width="9" height="50" fill="#A855F7" />
          <rect x="188" y="90" width="9" height="50" fill="#EF4444" />
          <rect x="218" y="90" width="8" height="50" fill="#D97706" />
          <text x="190" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#64748B">
            {d.name || 'R'}
          </text>
          <rect x="135" y="158" width="110" height="34" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="190" y="180" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1E293B">
            {d.value}
          </text>
        </g>
      );

    case 'simple-loop':
      return (
        <g>
          <rect
            x="92"
            y="48"
            width="196"
            height="136"
            rx="4"
            fill="none"
            stroke={WIRE}
            strokeWidth="2.8"
          />
          <VoltageSource cx={92} cy={116} label="V" value={d.voltage} />
          <ResistorV x={288} y={116} name="R" value={d.resistance} labelPos="right" />
          <CurrentArrow
            x1="154"
            y1="32"
            x2="228"
            y2="32"
            label={d.currentLabel || 'I'}
            labelDy={-8}
          />
          {d.powerBadge && (
            <g>
              <rect
                x="145"
                y="102"
                width="92"
                height="28"
                rx="9"
                fill="#FEF2F2"
                stroke="#FCA5A5"
                strokeWidth="2"
              />
              <text x="191" y="121" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#DC2626">
                {d.powerBadge}
              </text>
            </g>
          )}
        </g>
      );

    case 'series-3':
      return (
        <g>
          <rect
            x="72"
            y="58"
            width="244"
            height="128"
            rx="4"
            fill="none"
            stroke={WIRE}
            strokeWidth="2.8"
          />
          <VoltageSource cx={72} cy={122} label="V" value={d.voltage} />
          <ResistorH x={144} y={58} name="R₁" value={d.r1} labelPos="top" />
          <ResistorH x={244} y={58} name="R₂" value={d.r2} labelPos="top" />
          <ResistorV x={316} y={122} name="R₃" value={d.r3} labelPos="right" />
          <CurrentArrow
            x1="156"
            y1="204"
            x2="232"
            y2="204"
            label={d.currentLabel || 'I'}
            labelDy={16}
          />
        </g>
      );

    case 'parallel-2':
      return (
        <g>
          {/* Outer loop + inner branch */}
          <rect x="86" y="48" width="214" height="136" fill="none" stroke={WIRE} strokeWidth="2.8" />
          <line x1="200" y1="48" x2="200" y2="184" stroke={WIRE} strokeWidth="2.8" />
          <NodeDot x={200} y={48} />
          <NodeDot x={200} y={184} />
          <VoltageSource cx={86} cy={116} label="V" value={d.voltage} />
          <ResistorV x={200} y={116} name="R₁" value={d.r1} labelPos="left" />
          <ResistorV x={300} y={116} name="R₂" value={d.r2} labelPos="right" />
          <CurrentArrow x1="114" y1="32" x2="174" y2="32" label="IT" labelDy={-8} />
        </g>
      );

    case 'series-parallel':
      return (
        <g>
          {/* Left source to top-right parallel block */}
          <path
            d="M 80 54 H 308 V 182 H 80 Z"
            fill="none"
            stroke={WIRE}
            strokeWidth="2.8"
          />
          <line x1="216" y1="54" x2="216" y2="182" stroke={WIRE} strokeWidth="2.8" />
          <NodeDot x={216} y={54} />
          <NodeDot x={216} y={182} />
          <VoltageSource cx={80} cy={118} label="V" value={d.voltage} />
          <ResistorH x={148} y={54} name="R₁" value={d.r1} labelPos="top" />
          <ResistorV x={216} y={118} name="R₂" value={d.r2} labelPos="left" />
          <ResistorV x={308} y={118} name="R₃" value={d.r3} labelPos="right" />
        </g>
      );

    case 'voltage-divider':
      return (
        <g>
          {/* Main divider loop */}
          <rect x="86" y="42" width="134" height="148" fill="none" stroke={WIRE} strokeWidth="2.8" />
          {/* Output measurement taps */}
          <line x1="220" y1="116" x2="294" y2="116" stroke={WIRE} strokeWidth="2.4" />
          <line x1="220" y1="190" x2="294" y2="190" stroke={WIRE} strokeWidth="2.4" />
          <NodeDot x={220} y={116} />
          <NodeDot x={220} y={190} />
          <circle cx="296" cy="116" r="4.5" fill="#FFFFFF" stroke={WIRE} strokeWidth="2.2" />
          <circle cx="296" cy="190" r="4.5" fill="#FFFFFF" stroke={WIRE} strokeWidth="2.2" />
          <VoltageSource cx={86} cy={116} label="Vs" value={d.voltage} />
          <ResistorV x={220} y={79} name="R₁" value={d.r1} labelPos="left" />
          <ResistorV x={220} y={153} name="R₂" value={d.r2} labelPos="left" />
          {/* Vout badge */}
          <text x="296" y="136" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#16A34A">
            +
          </text>
          <rect x="256" y="139" width="84" height="28" rx="9" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
          <text x="298" y="158" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#047857">
            {d.vout || 'Vout'}
          </text>
          <text x="296" y="182" textAnchor="middle" fontSize="13" fontWeight="900" fill="#64748B">
            −
          </text>
        </g>
      );

    case 'current-divider':
      return (
        <g>
          <rect x="84" y="48" width="214" height="136" fill="none" stroke={WIRE} strokeWidth="2.8" />
          <line x1="196" y1="48" x2="196" y2="184" stroke={WIRE} strokeWidth="2.8" />
          <NodeDot x={196} y={48} />
          <NodeDot x={196} y={184} />
          <CurrentSource cx={84} cy={116} label="IT" value={d.itotal} direction="up" />
          <CurrentArrow x1="112" y1="32" x2="174" y2="32" label={`IT = ${d.itotal}`} labelDy={-8} />
          <ResistorV x={196} y={116} name="R₁" value={d.r1} labelPos="left" />
          <ResistorV x={298} y={116} name="R₂" value={d.r2} labelPos="right" />
          <CurrentArrow x1="184" y1="62" x2="184" y2="86" label={d.i1 || 'I₁'} labelDx={-18} labelDy={4} />
          <CurrentArrow x1="286" y1="62" x2="286" y2="86" label={d.i2 || 'I₂'} labelDx={-18} labelDy={4} />
        </g>
      );

    case 'kcl-node': {
      const i4In = d.i4Direction === 'in';
      return (
        <g>
          {/* Four branches meeting at central node A (190, 115) */}
          <line x1="58" y1="62" x2="190" y2="115" stroke={WIRE} strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="168" x2="190" y2="115" stroke={WIRE} strokeWidth="3" strokeLinecap="round" />
          <line x1="190" y1="115" x2="322" y2="62" stroke={WIRE} strokeWidth="3" strokeLinecap="round" />
          <line x1="190" y1="115" x2="322" y2="168" stroke={WIRE} strokeWidth="3" strokeLinecap="round" />

          {/* Branch arrows */}
          <CurrentArrow x1="78" y1="70" x2="136" y2="93" color="#16A34A" />
          <text x="95" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803D">
            I₁ = {d.i1}
          </text>

          <CurrentArrow x1="78" y1="160" x2="136" y2="137" color="#16A34A" />
          <text x="95" y="192" textAnchor="middle" fontSize="12" fontWeight="900" fill="#15803D">
            I₂ = {d.i2}
          </text>

          <CurrentArrow x1="244" y1="93" x2="302" y2="70" color="#DC2626" />
          <text x="285" y="54" textAnchor="middle" fontSize="12" fontWeight="900" fill="#B91C1C">
            I₃ = {d.i3}
          </text>

          {i4In ? (
            <CurrentArrow x1="302" y1="160" x2="244" y2="137" color="#7E22CE" />
          ) : (
            <CurrentArrow x1="244" y1="137" x2="302" y2="160" color="#7E22CE" />
          )}
          <text x="282" y="192" textAnchor="middle" fontSize="12" fontWeight="900" fill="#7E22CE">
            {d.i4}
          </text>

          <circle cx="190" cy="115" r="14" fill="#1CB0F6" stroke={WIRE} strokeWidth="2.8" />
          <text x="190" y="120" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">
            A
          </text>
        </g>
      );
    }

    case 'kvl-loop':
      return (
        <g>
          <rect x="78" y="48" width="224" height="136" fill="none" stroke={WIRE} strokeWidth="2.8" />
          <VoltageSource cx={78} cy={116} label="Vs" value={d.vs} />
          <ResistorH x={190} y={48} name={d.v1} value="+  R₁  −" labelPos="top" />
          <ResistorV x={302} y={116} name={d.v2} value="R₂" labelPos="right" />
          <ResistorH x={190} y={184} name={d.v3} value="−  R₃  +" labelPos="bottom" />
          <MeshArrow cx={190} cy={116} r={22} label="LVK" />
        </g>
      );

    case 'kvl-two-sources':
      return (
        <g>
          <rect x="84" y="48" width="212" height="136" fill="none" stroke={WIRE} strokeWidth="2.8" />
          {/* Left source aids clockwise (+ at top) */}
          <VoltageSource cx={84} cy={116} label="V₁" value={d.v1} polarityTop={true} labelSide="left" />
          {/* Right source opposes clockwise (+ at top means pushing counter-clockwise into top wire) */}
          <VoltageSource cx={296} cy={116} label="V₂" value={d.v2} polarityTop={true} labelSide="right" />
          <ResistorH x={190} y={48} name="R₁" value={d.r1} labelPos="top" />
          <ResistorH x={190} y={184} name="R₂" value={d.r2} labelPos="bottom" />
          <MeshArrow cx={190} cy={116} r={24} label={d.currentLabel || 'I'} />
        </g>
      );

    case 'nodal-single': {
      const hasRightSource = Boolean(d.r3 && d.v2);
      return (
        <g>
          {/* Reference bottom wire + GND */}
          <line x1="76" y1="176" x2="304" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <GroundSymbol x={190} y={176} label="GND (0 V)" />

          {/* Left voltage source + R1 to VA */}
          <line x1="76" y1="176" x2="76" y2="56" stroke={WIRE} strokeWidth="2.8" />
          <line x1="76" y1="56" x2="190" y2="56" stroke={WIRE} strokeWidth="2.8" />
          <VoltageSource cx={76} cy={116} label="V₁" value={d.v1} />
          <ResistorH x={134} y={56} name="R₁" value={d.r1} labelPos="top" />

          {/* Center branch R2 to GND */}
          <line x1="190" y1="56" x2="190" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <ResistorV x={190} y={116} name="R₂" value={d.r2} labelPos={d.isCurrent ? 'left' : 'right'} />

          {/* Right branch: either R3 + V2 OR Current Source Is */}
          {hasRightSource ? (
            <>
              <line x1="190" y1="56" x2="304" y2="56" stroke={WIRE} strokeWidth="2.8" />
              <line x1="304" y1="56" x2="304" y2="176" stroke={WIRE} strokeWidth="2.8" />
              <ResistorH x={248} y={56} name="R₃" value={d.r3} labelPos="top" />
              <VoltageSource cx={304} cy={116} label="V₂" value={d.v2} labelSide="right" />
            </>
          ) : (
            <>
              <line x1="190" y1="56" x2="296" y2="56" stroke={WIRE} strokeWidth="2.8" />
              <line x1="296" y1="56" x2="296" y2="176" stroke={WIRE} strokeWidth="2.8" />
              <CurrentSource cx={296} cy={116} label="Is" value={d.isCurrent} direction="up" labelSide="right" />
            </>
          )}

          <NodeDot x={190} y={56} label="VA" labelDy={-14} />
        </g>
      );
    }

    case 'nodal-current-source':
      return (
        <g>
          {/* Top node VA bus & bottom GND bus */}
          <line x1="88" y1="54" x2="296" y2="54" stroke={WIRE} strokeWidth="2.8" />
          <line x1="88" y1="176" x2="296" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <GroundSymbol x={192} y={176} label="0 V" />

          {/* Left Is */}
          <line x1="88" y1="54" x2="88" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <CurrentSource cx={88} cy={115} label="Is" value={d.isVal} direction="up" />

          {/* Middle R1 */}
          <line x1="192" y1="54" x2="192" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <ResistorV x={192} y={115} name="R₁" value={d.r1} labelPos="right" />

          {/* Right R2 */}
          <line x1="296" y1="54" x2="296" y2="176" stroke={WIRE} strokeWidth="2.8" />
          <ResistorV x={296} y={115} name="R₂" value={d.r2} labelPos="right" />

          <NodeDot x={192} y={54} label="VA" labelDy={-14} />
        </g>
      );

    case 'mesh-two-loops':
      return (
        <g>
          {/* Two adjacent rectangular loops */}
          <rect x="74" y="54" width="234" height="132" fill="none" stroke={WIRE} strokeWidth="2.8" />
          <line x1="191" y1="54" x2="191" y2="186" stroke={WIRE} strokeWidth="2.8" />
          <NodeDot x={191} y={54} />
          <NodeDot x={191} y={186} />

          <VoltageSource cx={74} cy={120} label="V₁" value={d.v1} />
          <ResistorH x={132} y={54} name="R₁" value={d.r1} labelPos="top" />
          <ResistorV
            x={191}
            y={120}
            name="R₃"
            value={d.r3}
            labelPos="right"
            highlight={Boolean(d.highlightR3)}
          />
          <ResistorH x={250} y={54} name="R₂" value={d.r2} labelPos="top" />

          <MeshArrow cx={132} cy={124} r={22} label="I₁" />
          <MeshArrow cx={258} cy={124} r={22} label="I₂" />
        </g>
      );

    default:
      return null;
  }
}
