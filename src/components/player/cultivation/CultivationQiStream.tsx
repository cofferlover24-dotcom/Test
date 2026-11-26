import React, { useEffect, useMemo, useRef } from 'react';
import { curveCatmullRom, line, select, timer } from 'd3';
import type { VesselNatureId } from '../../../game/cultivationEngine';
import {
  buildMeridianChannelPoints,
  computeQiStreamConfig,
  interpolateQiParticleColor,
  sampleStreamPosition,
} from '../../../utils/qiStreamMath';

interface CultivationQiStreamProps {
  rawQi: number;
  storedQi: number;
  capacity: number;
  refinementEfficiency: number;
  qiPurity: number;
  nature: VesselNatureId;
  isStrained: boolean;
  isSeclusionActive: boolean;
  surgeNonce: number;
  surgeMode: 'gather' | 'refine' | 'idle';
}

interface QiParticle {
  id: number;
  t: number;
  laneOffset: number;
  speedMult: number;
  radius: number;
  phase: number;
  dissipate: boolean;
  burst: boolean;
}

const STREAM_WIDTH = 400;
const STREAM_HEIGHT = 108;
const LANE_OFFSETS = [-18, -9, 0, 9, 18];

export function CultivationQiStream({
  rawQi,
  storedQi,
  capacity,
  refinementEfficiency,
  qiPurity,
  nature,
  isStrained,
  isSeclusionActive,
  surgeNonce,
  surgeMode,
}: CultivationQiStreamProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const particlesRef = useRef<QiParticle[]>([]);
  const nextIdRef = useRef(1);
  const lastSurgeNonceRef = useRef(surgeNonce);

  const config = useMemo(
    () =>
      computeQiStreamConfig({
        rawQi,
        storedQi,
        capacity,
        refinementEfficiency,
        nature,
        isStrained,
        isGathering: isSeclusionActive || surgeMode === 'gather',
        isRefining: surgeMode === 'refine',
      }),
    [rawQi, storedQi, capacity, refinementEfficiency, nature, isStrained, isSeclusionActive, surgeMode],
  );

  const configRef = useRef(config);
  configRef.current = config;

  // Build compact D3 curved meridian channel paths
  const meridianPaths = useMemo(() => {
    const gen = line<[number, number]>()
      .x((d) => d[0])
      .y((d) => d[1])
      .curve(curveCatmullRom.alpha(0.5));
    return LANE_OFFSETS.map(
      (offset) => gen(buildMeridianChannelPoints(offset, STREAM_WIDTH, STREAM_HEIGHT)) ?? '',
    );
  }, []);

  // Spawn a calm, bounded pulse when Draw Breath or Refine Qi is clicked
  useEffect(() => {
    if (surgeNonce === lastSurgeNonceRef.current) return;
    lastSurgeNonceRef.current = surgeNonce;

    const burstCount = surgeMode === 'refine' ? 8 : 6;
    for (let i = 0; i < burstCount; i++) {
      const laneOffset = LANE_OFFSETS[i % LANE_OFFSETS.length] + ((i % 3) - 1) * 2;
      particlesRef.current.push({
        id: nextIdRef.current++,
        t: surgeMode === 'refine' ? 0.36 + (i % 4) * 0.03 : (i % 3) * 0.025,
        laneOffset,
        speedMult: surgeMode === 'refine' ? 1.25 + (i % 3) * 0.1 : 1.1 + (i % 3) * 0.08,
        radius: 1.5 + (i % 3) * 0.35,
        phase: i * 0.65,
        dissipate: false,
        burst: true,
      });
    }
  }, [surgeNonce, surgeMode]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = select(svgEl);
    const particleLayer = svg.select<SVGGElement>('.d3-particle-layer');
    const vortexRingOuter = svg.select<SVGCircleElement>('.d3-vortex-outer');
    const vortexRingInner = svg.select<SVGCircleElement>('.d3-vortex-inner');

    if (particlesRef.current.length === 0) {
      const initial: QiParticle[] = [];
      for (let i = 0; i < configRef.current.particleCount; i++) {
        const laneOffset = LANE_OFFSETS[i % LANE_OFFSETS.length];
        initial.push({
          id: nextIdRef.current++,
          t: i / Math.max(1, configRef.current.particleCount),
          laneOffset,
          speedMult: 0.8 + ((i * 5) % 8) * 0.04,
          radius: 1.15 + ((i * 3) % 3) * 0.3,
          phase: i * 0.8,
          dissipate:
            i / Math.max(1, configRef.current.particleCount) > 0.45
              ? false
              : i % 8 === 0 && configRef.current.retentionRatio < 0.92,
          burst: false,
        });
      }
      particlesRef.current = initial;
    }

    const renderParticles = () => {
      const cfg = configRef.current;
      const nodes = particlesRef.current;

      particleLayer
        .selectAll<SVGCircleElement, QiParticle>('circle.d3-qi-mote')
        .data(nodes, (d) => String(d.id))
        .join(
          (enter) =>
            enter
              .append('circle')
              .attr('class', 'd3-qi-mote')
              .attr(
                'cx',
                (d) =>
                  sampleStreamPosition(d.t, d.laneOffset, cfg.turbulence, d.phase, STREAM_WIDTH, STREAM_HEIGHT).x,
              )
              .attr(
                'cy',
                (d) =>
                  sampleStreamPosition(d.t, d.laneOffset, cfg.turbulence, d.phase, STREAM_WIDTH, STREAM_HEIGHT).y,
              )
              .attr('r', (d) => d.radius),
          (update) => update,
          (exit) => exit.remove(),
        )
        .attr(
          'cx',
          (d) =>
            sampleStreamPosition(d.t, d.laneOffset, cfg.turbulence, d.phase, STREAM_WIDTH, STREAM_HEIGHT).x,
        )
        .attr('cy', (d) => {
          const base = sampleStreamPosition(
            d.t,
            d.laneOffset,
            cfg.turbulence,
            d.phase,
            STREAM_WIDTH,
            STREAM_HEIGHT,
          );
          if (d.dissipate && d.t > 0.52) {
            return base.y - (d.t - 0.52) * 24;
          }
          return base.y;
        })
        .attr('r', (d) => {
          if (d.dissipate && d.t > 0.52) {
            return Math.max(0.4, d.radius * (1 - (d.t - 0.52) * 1.4));
          }
          return d.burst ? d.radius * 1.1 : d.radius;
        })
        .attr('fill', (d) =>
          d.dissipate && d.t > 0.5
            ? cfg.palette.dissipate
            : interpolateQiParticleColor(d.t, cfg.palette.raw, cfg.palette.refined),
        )
        .attr('opacity', (d) => {
          const edgeFade = Math.min(1, d.t * 6) * Math.min(1, (1 - d.t) * 6);
          if (d.dissipate && d.t > 0.52) {
            return Math.max(0, 0.5 * (1 - (d.t - 0.52) * 2.2));
          }
          return (d.burst ? 0.85 : 0.65) * edgeFade;
        });
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderParticles();
    if (reducedMotion) return;

    let lastElapsed = 0;
    const loop = timer((elapsed) => {
      const dt = Math.min(48, Math.max(8, elapsed - lastElapsed));
      lastElapsed = elapsed;
      const cfg = configRef.current;
      const stepFactor = dt / 16.67;

      const ambientCount = particlesRef.current.filter((p) => !p.burst).length;
      if (ambientCount < cfg.particleCount) {
        particlesRef.current.push({
          id: nextIdRef.current++,
          t: Math.random() * 0.1,
          laneOffset: LANE_OFFSETS[nextIdRef.current % LANE_OFFSETS.length],
          speedMult: 0.8 + Math.random() * 0.35,
          radius: 1.1 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          dissipate: Math.random() > cfg.retentionRatio,
          burst: false,
        });
      }

      const nextParticles: QiParticle[] = [];
      let ambientKept = 0;
      for (const p of particlesRef.current) {
        p.t += cfg.flowSpeed * p.speedMult * stepFactor;
        p.phase += 0.02 * stepFactor;

        if (p.t >= 1 || (p.dissipate && p.t >= 0.86)) {
          if (!p.burst && ambientKept < cfg.particleCount) {
            p.t = Math.random() * 0.05;
            p.dissipate = Math.random() > cfg.retentionRatio;
            nextParticles.push(p);
            ambientKept++;
          }
          continue;
        }
        if (!p.burst) ambientKept++;
        nextParticles.push(p);
      }
      particlesRef.current = nextParticles;

      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.0024);
      const midX = STREAM_WIDTH / 2;
      const midY = STREAM_HEIGHT / 2;
      vortexRingOuter
        .attr('r', 14.5 + pulse * 1.6)
        .attr('stroke-opacity', 0.22 + cfg.vortexIntensity * 0.28);
      vortexRingInner
        .attr('transform', `rotate(${(elapsed * 0.028) % 360} ${midX} ${midY})`)
        .attr('stroke-opacity', 0.35 + cfg.vortexIntensity * 0.35);

      renderParticles();
    });

    return () => {
      loop.stop();
    };
  }, []);

  const efficiencyPct = Math.round(refinementEfficiency * 100);
  const midX = STREAM_WIDTH / 2;
  const midY = STREAM_HEIGHT / 2;

  return (
    <div className="relative w-full rounded-[6px] bg-[var(--dao-surface)]/25 px-2 py-1.5">
      <svg
        ref={svgRef}
        data-testid="d3-qi-stream"
        viewBox={`0 0 ${STREAM_WIDTH} ${STREAM_HEIGHT}`}
        className="w-full h-24 sm:h-28 overflow-hidden select-none"
        role="img"
        aria-label={`Fluid Qi refinement stream: ${rawQi} Raw Qi refining at ${efficiencyPct}% efficiency into Vessel`}
      >
        <defs>
          <linearGradient id="d3-stream-channel-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={config.palette.raw} stopOpacity="0.06" />
            <stop offset="50%" stopColor={config.palette.glow} stopOpacity="0.28" />
            <stop offset="100%" stopColor={config.palette.refined} stopOpacity="0.12" />
          </linearGradient>

          <radialGradient id="d3-vortex-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={config.palette.refined} stopOpacity="0.24" />
            <stop offset="60%" stopColor={config.palette.glow} stopOpacity="0.09" />
            <stop offset="100%" stopColor={config.palette.glow} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="d3-raw-source-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={config.palette.raw} stopOpacity="0.24" />
            <stop offset="100%" stopColor={config.palette.raw} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left Raw Qi Source Aura */}
        <circle cx="24" cy={midY} r="15" fill="url(#d3-raw-source-glow)" />
        <circle
          cx="24"
          cy={midY}
          r="7"
          fill="none"
          stroke={config.palette.raw}
          strokeWidth="0.9"
          strokeOpacity="0.5"
          strokeDasharray="2.5 3.5"
        />

        {/* D3 Meridian Fluid Channels */}
        <g className="d3-meridian-channels">
          {meridianPaths.map((d, idx) => (
            <path
              key={LANE_OFFSETS[idx]}
              d={d}
              fill="none"
              stroke="url(#d3-stream-channel-grad)"
              strokeWidth={idx === 2 ? '1.15' : '0.7'}
            />
          ))}
        </g>

        {/* Compact Central Refinement Vortex */}
        <g className="d3-vortex">
          <circle cx={midX} cy={midY} r="24" fill="url(#d3-vortex-glow)" />
          <circle
            className="d3-vortex-outer"
            cx={midX}
            cy={midY}
            r="15"
            fill="none"
            stroke={config.palette.glow}
            strokeWidth="0.9"
            strokeOpacity="0.4"
          />
          <circle
            className="d3-vortex-inner"
            cx={midX}
            cy={midY}
            r="9.5"
            fill="none"
            stroke={config.palette.refined}
            strokeWidth="1"
            strokeDasharray="5 4"
            strokeOpacity="0.6"
          />
          <text
            x={midX}
            y={midY + 3}
            textAnchor="middle"
            className="font-data text-[8px] fill-[var(--dao-text-primary)]"
          >
            {efficiencyPct}%
          </text>
        </g>

        {/* D3 Particle Layer */}
        <g className="d3-particle-layer" />
      </svg>

      {/* Minimal Numeric Stream Markers */}
      <div className="flex items-center justify-between text-[11px] text-[var(--dao-text-muted)] px-1 pt-0.5">
        <span>
          Raw{' '}
          <strong className="font-data text-[var(--dao-text-primary)] font-medium">{rawQi}</strong>
        </span>
        <span>
          Purity{' '}
          <strong className="font-data text-[var(--dao-accent-secondary)] font-medium">
            {qiPurity}%
          </strong>
        </span>
        <span>
          Stored{' '}
          <strong className="font-data text-[var(--dao-accent-primary)] font-medium">
            {storedQi}
          </strong>
        </span>
      </div>
    </div>
  );
}
