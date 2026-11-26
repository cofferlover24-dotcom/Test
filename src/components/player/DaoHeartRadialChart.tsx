import React, { useId } from 'react';
import {
  computeDaoHeartMetrics,
  computeRadialArcGeometry,
} from '../../utils/daoHeartMetrics';

interface DaoHeartRadialChartProps {
  daoHeart: number;
  soulStrength: number;
  strain: number;
  instabilityTicks: number;
  pillToxicity: number;
}

const SCALE_TICKS = [0, 25, 50, 75];

export function DaoHeartRadialChart({
  daoHeart,
  soulStrength,
  strain,
  instabilityTicks,
  pillToxicity,
}: DaoHeartRadialChartProps) {
  const uid = useId().replace(/:/g, '');
  const arcGradId = `dao-heart-arc-${uid}`;

  const metrics = computeDaoHeartMetrics({
    daoHeart,
    instabilityTicks,
    strain,
    pillToxicity,
  });

  const radius = 43;
  const center = 60;
  const arc = computeRadialArcGeometry(metrics.score, radius, center);

  const secondaryColor =
    metrics.tone === 'danger'
      ? '#F0A19A'
      : metrics.tone === 'warning'
        ? 'var(--dao-warning)'
        : 'var(--dao-accent-secondary)';

  return (
    <div
      data-testid="dao-heart-radial-chart"
      className="w-full md:w-auto flex items-center gap-3.5 py-2 px-3 rounded-[8px] bg-[var(--dao-bg-primary)]/45 ring-1 ring-[var(--dao-border)]/45 backdrop-blur-[2px]"
      role="img"
      aria-label={`Dao Heart ${metrics.score} out of 100, status ${metrics.stateLabel}, ${metrics.internalSummary}`}
    >
      {/* Radial 0-100 Gauge */}
      <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={metrics.accentColor} />
              <stop offset="100%" stopColor={secondaryColor} />
            </linearGradient>
          </defs>

          {/* Outer scale tick ring */}
          <circle
            cx={center}
            cy={center}
            r="52"
            fill="none"
            stroke="var(--dao-border)"
            strokeOpacity="0.45"
            strokeWidth="0.75"
            strokeDasharray="2 4"
          />

          {/* 0 / 25 / 50 / 75 radial ticks */}
          {SCALE_TICKS.map((tick) => {
            const angle = -Math.PI / 2 + (tick / 100) * Math.PI * 2;
            const x1 = center + Math.cos(angle) * 48;
            const y1 = center + Math.sin(angle) * 48;
            const x2 = center + Math.cos(angle) * 54;
            const y2 = center + Math.sin(angle) * 54;
            return (
              <line
                key={tick}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--dao-accent-secondary)"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Track Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--dao-surface)"
            strokeWidth="6.5"
          />

          {/* Inner contemplative ring */}
          <circle
            cx={center}
            cy={center}
            r="33"
            fill="var(--dao-bg-secondary)"
            fillOpacity="0.55"
            stroke="var(--dao-border)"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />

          {/* Active 0-100 Progress Arc */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={`url(#${arcGradId})`}
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={arc.circumference}
            strokeDashoffset={arc.dashOffset}
            transform={`rotate(-90 ${center} ${center})`}
            style={{
              transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Glowing current value endpoint */}
          {metrics.score > 0 && (
            <circle
              cx={arc.tipX}
              cy={arc.tipY}
              r="3.2"
              fill={secondaryColor}
              stroke="var(--dao-bg-primary)"
              strokeWidth="1"
            />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-data text-base font-semibold text-[var(--dao-text-primary)] leading-none tabular-nums">
            {metrics.score}
          </span>
          <span className="font-data text-[9px] text-[var(--dao-text-muted)] leading-tight mt-0.5">
            /100
          </span>
        </div>
      </div>

      {/* Internal State Readout */}
      <div className="min-w-0 space-y-0.5 text-xs">
        <div className="text-[10px] uppercase tracking-wider text-[var(--dao-text-muted)]">
          Dao Heart
        </div>
        <div
          className="font-medium leading-tight"
          style={{ color: metrics.tone === 'bronze' ? 'var(--dao-accent-secondary)' : metrics.accentColor }}
        >
          {metrics.stateLabel}
        </div>
        <div className="font-data text-[11px] text-[var(--dao-text-secondary)] whitespace-nowrap">
          {metrics.internalSummary} · Soul {soulStrength}
        </div>
      </div>
    </div>
  );
}
