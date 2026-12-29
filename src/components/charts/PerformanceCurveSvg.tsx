interface PerformanceCurveSvgProps {
  modelCode: string;
  maxFlowM3H: number;
  maxHeadM: number;
  maxSpeedRPM: number;
  flowLabel: string;
  headLabel: string;
}

/**
 * Generates an engineering H-Q hydraulic envelope curve SVG derived from the pump's
 * rated capacity, total dynamic head, and speed envelope.
 */
export function PerformanceCurveSvg({
  modelCode,
  maxFlowM3H,
  maxHeadM,
  maxSpeedRPM,
  flowLabel,
  headLabel,
}: PerformanceCurveSvgProps) {
  const w = 520;
  const h = 240;
  const padL = 56;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const xTicks = [0, 0.25, 0.5, 0.75, 1];

  // Build parabolic H-Q curves at 100% and 82% rated speed
  const buildCurve = (scale: number) => {
    const pts: string[] = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const qFrac = t * scale;
      const headFrac = scale * scale * (1 - 0.36 * t * t - 0.08 * t);
      const x = padL + qFrac * plotW;
      const y = padT + (1 - Math.max(0.05, Math.min(1, headFrac))) * plotH;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Best Efficiency Point (BEP) around 68% Q, 78% H
  const bepX = padL + 0.68 * plotW;
  const bepY = padT + (1 - 0.78) * plotH;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-auto rounded-lg bg-bg-deep border border-border-subtle/70"
      role="img"
      aria-label={`${modelCode} H-Q hydraulic curve up to ${maxFlowM3H} m³/h and ${maxHeadM} m`}
    >
      {/* Grid lines */}
      {yTicks.map((t) => {
        const y = padT + (1 - t) * plotH;
        const val = Math.round(maxHeadM * t);
        return (
          <g key={`y-${t}`}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#1a2438" strokeWidth="1" />
            <text
              x={padL - 8}
              y={y + 3}
              textAnchor="end"
              fill="#6f8498"
              fontSize="10"
              fontFamily="monospace"
            >
              {val}m
            </text>
          </g>
        );
      })}

      {xTicks.map((t) => {
        const x = padL + t * plotW;
        const val = Math.round(maxFlowM3H * t);
        return (
          <g key={`x-${t}`}>
            <line x1={x} y1={padT} x2={x} y2={h - padB} stroke="#1a2438" strokeWidth="1" />
            <text
              x={x}
              y={h - padB + 15}
              textAnchor="middle"
              fill="#6f8498"
              fontSize="10"
              fontFamily="monospace"
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* 82% speed curve */}
      <polyline
        fill="none"
        stroke="#1a8fe8"
        strokeWidth="2"
        strokeDasharray="5 4"
        points={buildCurve(0.82)}
      />

      {/* 100% rated speed curve */}
      <polyline
        fill="none"
        stroke="#e85c1a"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={buildCurve(1)}
      />

      {/* BEP marker */}
      <circle cx={bepX} cy={bepY} r="5" fill="#e85c1a" stroke="#080c10" strokeWidth="2" />
      <text
        x={bepX - 8}
        y={bepY - 10}
        textAnchor="end"
        fill="#f59e0b"
        fontSize="10"
        fontFamily="monospace"
        fontWeight="bold"
      >
        BEP · {Math.round(maxSpeedRPM * 0.8)} RPM
      </text>

      {/* Axis labels */}
      <text
        x={padL + plotW / 2}
        y={h - 8}
        textAnchor="middle"
        fill="#8ba0b4"
        fontSize="10"
        fontFamily="monospace"
      >
        {flowLabel} (m³/h)
      </text>
      <text
        x={14}
        y={padT + plotH / 2}
        textAnchor="middle"
        fill="#8ba0b4"
        fontSize="10"
        fontFamily="monospace"
        transform={`rotate(-90 14 ${padT + plotH / 2})`}
      >
        {headLabel} (m)
      </text>

      {/* Legend */}
      <g transform={`translate(${w - 170}, ${padT + 6})`}>
        <rect x="0" y="0" width="140" height="36" rx="4" fill="#111a24" stroke="#243048" />
        <line x1="8" y1="12" x2="26" y2="12" stroke="#e85c1a" strokeWidth="2.5" />
        <text x="32" y="15" fill="#e8f0f8" fontSize="9" fontFamily="monospace">
          {maxSpeedRPM} RPM Max
        </text>
        <line x1="8" y1="26" x2="26" y2="26" stroke="#1a8fe8" strokeWidth="2" strokeDasharray="4 3" />
        <text x="32" y="29" fill="#8ba0b4" fontSize="9" fontFamily="monospace">
          {Math.round(maxSpeedRPM * 0.82)} RPM Duty
        </text>
      </g>
    </svg>
  );
}
