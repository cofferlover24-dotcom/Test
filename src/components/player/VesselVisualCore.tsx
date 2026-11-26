import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { curveCatmullRom, line, select, timer } from 'd3';
import {
  Activity,
  Compass,
  Droplets,
  Flame,
  Heart,
  Info,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  getPathDef,
  getRealmDef,
  type CultivationFocusId,
  type CultivationPathId,
  type CultivationVessel,
  type FoundationQualityGrade,
} from '../../game/cultivationEngine';
import { DaoHoverTip } from '../DaoPrimitives';
import {
  RADIAL_INFLOW_ANGLES,
  buildRadialInflowPathPoints,
  computeQiStreamConfig,
  interpolateQiParticleColor,
  sampleRadialInflowPosition,
} from '../../utils/qiStreamMath';
import {
  computeDaoHeartMetrics,
  computeRadialArcGeometry,
} from '../../utils/daoHeartMetrics';
import { computeVesselVisualPalette } from '../../utils/vesselColorPalette';
import {
  DEFAULT_UNLOCKED_MERIDIAN_GROUPS,
  MERIDIAN_NODES,
  MERIDIAN_PATHWAYS,
  isMeridianPathwayUnlocked,
  sampleMeridianPathPosition,
  type MeridianGroupId,
} from '../../utils/meridianGraph';

export type LotusViewMode = 'normal' | 'cultivation' | 'heart' | 'body';

interface VesselVisualCoreProps {
  vessel: CultivationVessel;
  storedQi: number;
  realmIndex: number;
  subStage: number;
  refinementEfficiency?: number;
  qiPurity?: number;
  daoHeart?: number;
  soulStrength?: number;
  insight?: number;
  spiritStones?: number;
  instabilityTicks?: number;
  pillToxicity?: number;
  bodyLevel?: number;
  dantianLevel?: number;
  meridianLevel?: number;
  unlockedMeridians?: MeridianGroupId[];
  attackStat?: number;
  defenseStat?: number;
  maxHp?: number;
  foundationQuality?: FoundationQualityGrade;
  majorDao?: string;
  primaryPath?: CultivationPathId | null;
  secondaryPath?: CultivationPathId | null;
  activeFocus?: CultivationFocusId;
  isSeclusionActive?: boolean;
  surgeNonce?: number;
  surgeMode?: 'gather' | 'breakthrough' | 'idle';
  onUnlockMeridian?: (groupId: MeridianGroupId) => void;
  layout?: 'row' | 'centered';
}

interface CanvasQiParticle {
  id: number;
  kind: 'radial' | 'meridian';
  t: number;
  laneIdx: number;
  pathwayIdx: number;
  reverse: boolean;
  speedMult: number;
  radius: number;
  phase: number;
  burst: boolean;
}

const LOTUS_VIEWS: { id: LotusViewMode; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'cultivation', label: 'Cultivation' },
  { id: 'heart', label: 'Heart & Mind' },
  { id: 'body', label: 'Body' },
];

// Unified 420x326 canvas centered on the lotus cultivator with lower-abdomen Dantian Vessel
const VIEW_W = 420;
const VIEW_H = 326;
const DANTIAN_CX = 210;
const DANTIAN_CY = 204;
const DANTIAN_R = 34;
const HEART_CX = 210;
const HEART_CY = 132;
const HEAD_CX = 210;
const HEAD_CY = 61;
const INFLOW_OUTER_R = 178;
const INFLOW_INNER_R = 38;

const HEART_SCALE_TICKS = [0, 25, 50, 75];

export function VesselVisualCore({
  vessel,
  storedQi,
  realmIndex,
  subStage,
  refinementEfficiency,
  qiPurity = 82,
  daoHeart = 74,
  soulStrength = 28,
  insight = 120,
  spiritStones = 165,
  instabilityTicks = 0,
  pillToxicity = 0,
  bodyLevel = 2,
  dantianLevel = 2,
  meridianLevel = 2,
  unlockedMeridians = DEFAULT_UNLOCKED_MERIDIAN_GROUPS,
  attackStat = 42,
  defenseStat = 34,
  maxHp = 285,
  foundationQuality = 'Solid',
  majorDao = 'Dao of Sword & Stillness',
  primaryPath = null,
  secondaryPath = null,
  isSeclusionActive = false,
  surgeNonce = 0,
  surgeMode = 'idle',
  onUnlockMeridian,
  layout = 'centered',
}: VesselVisualCoreProps) {
  const [viewMode, setViewMode] = useState<LotusViewMode>('cultivation');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('lower_dantian');
  const [dispersionFlash, setDispersionFlash] = useState(false);

  const uid = useId().replace(/:/g, '');
  const clipId = `vessel-fluid-clip-${uid}`;
  const gradFrontId = `vessel-grad-front-${uid}`;
  const gradBackId = `vessel-grad-back-${uid}`;
  const centerMistId = `vessel-center-mist-${uid}`;
  const bodyGradId = `vessel-body-grad-${uid}`;
  const abdomenAuraId = `vessel-abdomen-aura-${uid}`;
  const radialGradId = `vessel-radial-grad-${uid}`;
  const heartArcGradId = `vessel-heart-arc-${uid}`;
  const enlightenmentGradId = `vessel-enlightenment-grad-${uid}`;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const particlesRef = useRef<CanvasQiParticle[]>([]);
  const nextIdRef = useRef(1);
  const lastSurgeNonceRef = useRef(surgeNonce);

  const eff = refinementEfficiency ?? vessel.refinementEfficiency;
  const realmDef = getRealmDef(realmIndex);
  const isStrained = vessel.state === 'strained' || vessel.strain >= 35;

  // Vessel chromatic palette driven dynamically by Cultivation Realm/Stage + Purity
  const palette = useMemo(
    () =>
      computeVesselVisualPalette({
        realmIndex,
        subStage,
        qiPurity,
        nature: vessel.nature,
        isStrained,
      }),
    [realmIndex, subStage, qiPurity, vessel.nature, isStrained],
  );

  const heartMetrics = useMemo(
    () =>
      computeDaoHeartMetrics({
        daoHeart,
        instabilityTicks,
        strain: vessel.strain,
        pillToxicity,
      }),
    [daoHeart, instabilityTicks, vessel.strain, pillToxicity],
  );

  const heartArc = useMemo(
    () => computeRadialArcGeometry(heartMetrics.score, 19, HEART_CX, HEART_CY),
    [heartMetrics.score],
  );

  const unlockedPathways = useMemo(
    () =>
      MERIDIAN_PATHWAYS.filter((pathway) =>
        isMeridianPathwayUnlocked(pathway, unlockedMeridians),
      ),
    [unlockedMeridians],
  );
  const unlockedPathwaysRef = useRef(unlockedPathways);
  unlockedPathwaysRef.current = unlockedPathways;

  const streamConfig = useMemo(() => {
    const base = computeQiStreamConfig({
      rawQi: 0,
      storedQi,
      capacity: vessel.capacity,
      refinementEfficiency: eff,
      nature: vessel.nature,
      isStrained,
      isGathering: isSeclusionActive || surgeMode === 'gather',
      isRefining: surgeMode === 'breakthrough',
    });
    return {
      ...base,
      palette: {
        ...base.palette,
        raw: palette.glow,
        refined: palette.surface,
        glow: palette.glow,
      },
    };
  }, [storedQi, vessel.capacity, eff, vessel.nature, isStrained, isSeclusionActive, surgeMode, palette]);

  const configRef = useRef(streamConfig);
  configRef.current = streamConfig;

  const radialPaths = useMemo(() => {
    const gen = line<[number, number]>()
      .x((d) => d[0])
      .y((d) => d[1])
      .curve(curveCatmullRom.alpha(0.5));

    return RADIAL_INFLOW_ANGLES.map(
      (lane) =>
        gen(
          buildRadialInflowPathPoints(
            lane.angleRad,
            lane.curveSign,
            DANTIAN_CX,
            DANTIAN_CY,
            INFLOW_OUTER_R,
            INFLOW_INNER_R,
          ),
        ) ?? '',
    );
  }, []);

  const meridianSvgPaths = useMemo(() => {
    const gen = line<[number, number]>()
      .x((d) => d[0])
      .y((d) => d[1])
      .curve(curveCatmullRom.alpha(0.5));

    return MERIDIAN_PATHWAYS.map((pathway) => ({
      ...pathway,
      d: gen(pathway.points) ?? '',
    }));
  }, []);

  // Spawn Qi pulses: inward gathering OR outward body-wide Breakthrough dispersion
  useEffect(() => {
    if (surgeNonce === lastSurgeNonceRef.current) return;
    lastSurgeNonceRef.current = surgeNonce;

    const activePaths = unlockedPathwaysRef.current;
    if (surgeMode === 'breakthrough') {
      setViewMode('cultivation');
      setDispersionFlash(true);
      const t = window.setTimeout(() => setDispersionFlash(false), 1100);

      // Disperse Dantian Qi outward across every unlocked meridian channel & radial aura
      activePaths.forEach((_, idx) => {
        for (let k = 0; k < 2; k++) {
          particlesRef.current.push({
            id: nextIdRef.current++,
            kind: 'meridian',
            t: 0.04 + k * 0.14,
            laneIdx: idx % RADIAL_INFLOW_ANGLES.length,
            pathwayIdx: idx,
            reverse: true,
            speedMult: 1.8,
            radius: 2.1,
            phase: idx * 0.5,
            burst: true,
          });
        }
      });
      for (let i = 0; i < RADIAL_INFLOW_ANGLES.length; i++) {
        particlesRef.current.push({
          id: nextIdRef.current++,
          kind: 'radial',
          t: 0.92,
          laneIdx: i,
          pathwayIdx: 0,
          reverse: true,
          speedMult: -1.6,
          radius: 1.9,
          phase: i * 0.6,
          burst: true,
        });
      }
      return () => window.clearTimeout(t);
    }

    for (let i = 0; i < 6; i++) {
      particlesRef.current.push({
        id: nextIdRef.current++,
        kind: activePaths.length > 0 && i % 2 === 0 ? 'meridian' : 'radial',
        t: 0.05,
        laneIdx: i % RADIAL_INFLOW_ANGLES.length,
        pathwayIdx: i % Math.max(1, activePaths.length),
        reverse: false,
        speedMult: 1.25,
        radius: 1.6,
        phase: i * 0.7,
        burst: true,
      });
    }
  }, [surgeNonce, surgeMode]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = select(svgEl);
    const particleLayer = svg.select<SVGGElement>('.d3-particle-layer');
    const orbitRing = svg.select<SVGCircleElement>('.d3-dantian-orbit');

    if (particlesRef.current.length === 0) {
      const initial: CanvasQiParticle[] = [];
      const activePaths = unlockedPathwaysRef.current;
      const total = Math.max(14, configRef.current.particleCount + 4);
      for (let i = 0; i < total; i++) {
        const useMeridian = activePaths.length > 0 && i % 2 === 0;
        initial.push({
          id: nextIdRef.current++,
          kind: useMeridian ? 'meridian' : 'radial',
          t: i / total,
          laneIdx: i % RADIAL_INFLOW_ANGLES.length,
          pathwayIdx: i % Math.max(1, activePaths.length),
          reverse: false,
          speedMult: 0.8 + ((i * 5) % 8) * 0.05,
          radius: useMeridian ? 1.55 : 1.15 + ((i * 3) % 3) * 0.25,
          phase: i * 0.85,
          burst: false,
        });
      }
      particlesRef.current = initial;
    }

    const renderParticles = () => {
      const cfg = configRef.current;
      const activePaths = unlockedPathwaysRef.current;
      const nodes = particlesRef.current;

      const getPos = (d: CanvasQiParticle) => {
        if (d.kind === 'meridian' && activePaths.length > 0) {
          const pathway = activePaths[d.pathwayIdx % activePaths.length];
          return sampleMeridianPathPosition(pathway.points, d.t, d.reverse);
        }
        const lane = RADIAL_INFLOW_ANGLES[d.laneIdx % RADIAL_INFLOW_ANGLES.length];
        return sampleRadialInflowPosition(
          d.t,
          lane.angleRad,
          lane.curveSign,
          cfg.turbulence,
          d.phase,
          DANTIAN_CX,
          DANTIAN_CY,
          INFLOW_OUTER_R,
          INFLOW_INNER_R,
        );
      };

      particleLayer
        .selectAll<SVGCircleElement, CanvasQiParticle>('circle.d3-qi-mote')
        .data(nodes, (d) => String(d.id))
        .join(
          (enter) =>
            enter
              .append('circle')
              .attr('class', 'd3-qi-mote')
              .attr('r', (d) => d.radius),
          (update) => update,
          (exit) => exit.remove(),
        )
        .attr('cx', (d) => getPos(d).x)
        .attr('cy', (d) => getPos(d).y)
        .attr('r', (d) => (d.burst ? d.radius * 1.15 : d.radius))
        .attr('fill', (d) =>
          d.kind === 'meridian'
            ? cfg.palette.refined
            : interpolateQiParticleColor(d.t, cfg.palette.raw, cfg.palette.refined),
        )
        .attr('opacity', (d) => {
          const fade = Math.min(1, d.t * 4.5) * Math.min(1, (1 - d.t) * 5 + 0.22);
          return (d.burst ? 0.92 : d.kind === 'meridian' ? 0.82 : 0.6) * fade;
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
      const activePaths = unlockedPathwaysRef.current;
      const stepFactor = dt / 16.67;

      const targetAmbient = cfg.particleCount + Math.min(10, activePaths.length);
      const ambientCount = particlesRef.current.filter((p) => !p.burst).length;
      if (ambientCount < targetAmbient) {
        const useMeridian = activePaths.length > 0 && nextIdRef.current % 2 === 0;
        particlesRef.current.push({
          id: nextIdRef.current++,
          kind: useMeridian ? 'meridian' : 'radial',
          t: Math.random() * 0.1,
          laneIdx: nextIdRef.current % RADIAL_INFLOW_ANGLES.length,
          pathwayIdx: nextIdRef.current % Math.max(1, activePaths.length),
          reverse: false,
          speedMult: 0.8 + Math.random() * 0.35,
          radius: useMeridian ? 1.55 : 1.15 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          burst: false,
        });
      }

      const nextParticles: CanvasQiParticle[] = [];
      let ambientKept = 0;
      for (const p of particlesRef.current) {
        const speedDelta =
          (p.kind === 'meridian' ? cfg.flowSpeed * 1.45 : cfg.flowSpeed) *
          p.speedMult *
          stepFactor;
        p.t += speedDelta;
        p.phase += 0.02 * stepFactor;

        if (p.t >= 1 || p.t <= 0) {
          if (!p.burst && ambientKept < targetAmbient) {
            p.t = Math.random() * 0.05;
            p.laneIdx = (p.laneIdx + 1) % RADIAL_INFLOW_ANGLES.length;
            p.pathwayIdx = (p.pathwayIdx + 1) % Math.max(1, activePaths.length);
            nextParticles.push(p);
            ambientKept++;
          }
          continue;
        }
        if (!p.burst) ambientKept++;
        nextParticles.push(p);
      }
      particlesRef.current = nextParticles;

      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.0022);
      orbitRing.attr('stroke-opacity', 0.35 + pulse * 0.25);

      renderParticles();
    });

    return () => {
      loop.stop();
    };
  }, []);

  const fillPct = Math.min(
    100,
    Math.max(0, Math.round((storedQi / Math.max(1, vessel.capacity)) * 100)),
  );

  // Dantian circle spans y = 170 .. 238 (radius 34).
  const surfaceY = 240 - (fillPct / 100) * 72;

  const stateLabel =
    dispersionFlash
      ? 'Dispersing'
      : vessel.state === 'strained'
        ? 'Strained'
        : vessel.state === 'gathering'
          ? 'Condensing'
          : vessel.state === 'evolving'
            ? 'Evolving'
            : 'Stable';

  const efficiencyPct = Math.round(eff * 100);
  const isCentered = layout === 'centered';

  const heartSecondaryColor =
    heartMetrics.tone === 'danger'
      ? '#F0A19A'
      : heartMetrics.tone === 'warning'
        ? 'var(--dao-warning)'
        : 'var(--dao-accent-secondary)';

  const enlightenmentIntensity = Math.min(1, 0.38 + soulStrength / 95 + insight / 420);
  const bodyTemperRatio = Math.min(1, 0.35 + bodyLevel * 0.08);
  const bodyToneStroke =
    foundationQuality === 'Perfect' || foundationQuality === 'Excellent'
      ? '#D9B166'
      : '#C28A55';

  const activePathsLabel = [
    primaryPath ? getPathDef(primaryPath).name.replace(' Cultivation', '') : null,
    secondaryPath ? getPathDef(secondaryPath).name.replace(' Cultivation', '') : null,
  ]
    .filter(Boolean)
    .join(' + ');

  const selectedNode =
    MERIDIAN_NODES.find((n) => n.id === selectedNodeId) ?? MERIDIAN_NODES[0];
  const selectedNodeUnlocked = unlockedMeridians.includes(selectedNode.groupId);
  const canAffordSelectedUnlock =
    insight >= selectedNode.unlockCostInsight &&
    spiritStones >= selectedNode.unlockCostStones;

  return (
    <div
      data-testid="lotus-vessel-core"
      className={`flex flex-col items-center ${isCentered ? 'text-center' : 'text-center sm:text-left'} space-y-2.5 [contain:layout]`}
    >
      {/* 4 Lotus Posture View Modes: Normal / Cultivation / Heart & Mind / Body */}
      <div
        role="tablist"
        aria-label="Lotus posture view modes"
        className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-[7px] bg-[var(--dao-surface)]/45 ring-1 ring-[var(--dao-border)]/45 text-[11px] sm:text-xs [contain:layout]"
      >
        {LOTUS_VIEWS.map((tab) => {
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setViewMode(tab.id)}
              className={`px-2.5 sm:px-3 py-1 rounded-[5px] whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/45'
                  : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Unified Lotus Posture Visual Stage */}
      <div className="relative z-10 w-full max-w-[440px] aspect-[420/326] max-h-[340px] mx-auto [contain:layout]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full blur-2xl opacity-25 transition-colors duration-700 pointer-events-none"
          style={{
            background:
              viewMode === 'heart'
                ? heartMetrics.accentColor
                : viewMode === 'body'
                  ? bodyToneStroke
                  : palette.glow,
          }}
        />

        <svg
          ref={svgRef}
          data-testid="d3-qi-stream"
          data-view-mode={viewMode}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="w-full h-full max-h-[340px] overflow-hidden select-none relative block [contain:layout]"
          role="img"
          aria-label={`Lotus cultivator ${viewMode} view, ${realmDef.name} Stage ${subStage}, Qi ${fillPct}% at ${qiPurity}% purity (${palette.purityGrade})`}
        >
          <defs>
            <clipPath id={clipId}>
              <circle cx={DANTIAN_CX} cy={DANTIAN_CY} r={DANTIAN_R} />
            </clipPath>

            <radialGradient id={radialGradId} cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor={palette.glow} stopOpacity="0.18" />
              <stop offset="55%" stopColor={palette.deep} stopOpacity="0.06" />
              <stop offset="100%" stopColor={palette.deep} stopOpacity="0" />
            </radialGradient>

            <linearGradient id={bodyGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#172421" stopOpacity="0.93" />
              <stop offset="55%" stopColor="#0E1715" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#0A100E" stopOpacity="0.98" />
            </linearGradient>

            <radialGradient id={abdomenAuraId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.glow} stopOpacity="0.44" />
              <stop offset="60%" stopColor={palette.deep} stopOpacity="0.16" />
              <stop offset="100%" stopColor={palette.deep} stopOpacity="0" />
            </radialGradient>

            <linearGradient id={gradFrontId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.glow} stopOpacity={palette.clarityOpacity} />
              <stop offset="55%" stopColor={palette.deep} stopOpacity="0.96" />
              <stop offset="100%" stopColor="#080E0D" stopOpacity="0.98" />
            </linearGradient>

            <linearGradient id={gradBackId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.surface} stopOpacity="0.48" />
              <stop offset="100%" stopColor={palette.deep} stopOpacity="0.62" />
            </linearGradient>

            <radialGradient id={centerMistId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#090F0E" stopOpacity="0.72" />
              <stop offset="68%" stopColor="#090F0E" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#090F0E" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={heartArcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={heartMetrics.accentColor} />
              <stop offset="100%" stopColor={heartSecondaryColor} />
            </linearGradient>

            <radialGradient id={enlightenmentGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E6C987" stopOpacity={0.45 * enlightenmentIntensity} />
              <stop offset="55%" stopColor="#72B8A4" stopOpacity={0.18 * enlightenmentIntensity} />
              <stop offset="100%" stopColor="#72B8A4" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Atmospheric Field Around Cultivator */}
          <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${radialGradId})`} />

          {/* Breakthrough Dispersion Shockwave Ring */}
          {dispersionFlash && (
            <circle
              cx={DANTIAN_CX}
              cy="158"
              r="142"
              fill="none"
              stroke={palette.surface}
              strokeWidth="1.6"
              strokeOpacity="0.68"
              strokeDasharray="10 6"
            />
          )}

          {/* Ambient All-Direction Radial Qi Inflow Channels (Cultivation View) */}
          {viewMode === 'cultivation' && (
            <g className="d3-radial-channels">
              {radialPaths.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke={idx % 2 === 0 ? palette.glow : palette.surface}
                  strokeWidth="0.85"
                  strokeOpacity="0.2"
                  strokeDasharray="4 5"
                />
              ))}
            </g>
          )}

          {/* Subtle Sacred Halo Rings Behind Cultivator */}
          <circle
            cx="210"
            cy={viewMode === 'heart' ? HEAD_CY : 158}
            r={viewMode === 'heart' ? 46 : 116}
            fill={viewMode === 'heart' ? `url(#${enlightenmentGradId})` : 'none'}
            stroke={palette.surface}
            strokeWidth={viewMode === 'heart' ? '0.9' : '0.65'}
            strokeOpacity={viewMode === 'normal' ? '0.1' : viewMode === 'heart' ? '0.45' : '0.18'}
          />
          {viewMode !== 'normal' && (
            <circle
              cx="210"
              cy={viewMode === 'heart' ? HEAD_CY : 158}
              r={viewMode === 'heart' ? 62 : 98}
              fill="none"
              stroke={viewMode === 'heart' ? '#D6B46A' : viewMode === 'body' ? bodyToneStroke : palette.glow}
              strokeWidth="0.75"
              strokeOpacity={viewMode === 'heart' ? '0.38' : '0.22'}
              strokeDasharray="6 6 2 6"
            />
          )}

          {/* Grounded Lotus Meditation Seat Rings */}
          <ellipse
            cx="210"
            cy="282"
            rx="118"
            ry="18"
            fill="none"
            stroke={viewMode === 'body' ? bodyToneStroke : palette.surface}
            strokeWidth="1"
            strokeOpacity="0.38"
          />
          <ellipse
            cx="210"
            cy="282"
            rx="94"
            ry="12.5"
            fill={viewMode === 'body' ? bodyToneStroke : palette.glow}
            fillOpacity="0.06"
            stroke={viewMode === 'body' ? bodyToneStroke : palette.glow}
            strokeWidth="0.75"
            strokeOpacity="0.28"
          />

          {/* Cultivator Silhouette in Full Lotus Posture */}
          <g>
            <path
              d="M 158 218
                 C 132 225, 96 242, 98 260
                 C 100 276, 142 281, 184 276
                 C 200 274, 220 274, 236 276
                 C 278 281, 320 276, 322 260
                 C 324 242, 288 225, 262 218 Z"
              fill={`url(#${bodyGradId})`}
              stroke={viewMode === 'body' ? bodyToneStroke : palette.glow}
              strokeWidth="1.2"
              strokeOpacity="0.62"
            />

            <path
              d="M 126 264 C 162 254, 192 258, 210 266 C 228 258, 258 254, 294 264"
              fill="none"
              stroke={palette.surface}
              strokeWidth="0.8"
              strokeOpacity="0.32"
            />

            <path
              d="M 196 84
                 L 195 94
                 C 170 98, 152 109, 145 128
                 C 138 148, 131 178, 117 206
                 C 110 218, 108 229, 116 235
                 C 124 241, 133 232, 137 219
                 C 144 197, 152 172, 161 149
                 C 162 172, 161 197, 158 220
                 C 170 234, 189 241, 210 241
                 C 231 241, 250 234, 262 220
                 C 259 197, 258 172, 259 149
                 C 268 172, 276 197, 283 219
                 C 287 232, 296 241, 304 235
                 C 312 229, 310 218, 303 206
                 C 289 178, 282 148, 275 128
                 C 268 109, 250 98, 225 94
                 L 224 84 Z"
              fill={`url(#${bodyGradId})`}
              stroke={viewMode === 'body' ? bodyToneStroke : palette.glow}
              strokeWidth="1.25"
              strokeOpacity="0.66"
            />

            {/* Mudra Hands */}
            <circle
              cx="120"
              cy="229"
              r="6"
              fill="#0C1412"
              stroke={palette.surface}
              strokeWidth="0.95"
              strokeOpacity="0.54"
            />
            <circle
              cx="300"
              cy="229"
              r="6"
              fill="#0C1412"
              stroke={palette.surface}
              strokeWidth="0.95"
              strokeOpacity="0.54"
            />

            {/* Topknot & Head */}
            <path
              d="M 202 36 C 202 29, 218 29, 218 36 C 218 41, 202 41, 202 36 Z"
              fill={`url(#${bodyGradId})`}
              stroke={viewMode === 'heart' ? '#E6C987' : palette.glow}
              strokeWidth="1.05"
              strokeOpacity="0.65"
            />
            <ellipse
              cx={HEAD_CX}
              cy={HEAD_CY}
              rx="17.5"
              ry="21.5"
              fill={`url(#${bodyGradId})`}
              stroke={viewMode === 'heart' ? '#E6C987' : palette.glow}
              strokeWidth={viewMode === 'heart' ? '1.5' : '1.25'}
              strokeOpacity={viewMode === 'heart' ? '0.88' : '0.68'}
            />
          </g>

          {/* VIEW 1: NORMAL */}
          {viewMode === 'normal' && (
            <g fill="none" strokeLinecap="round">
              <path
                d="M 193 96 L 213 136 L 227 96"
                stroke={palette.surface}
                strokeWidth="0.95"
                strokeOpacity="0.42"
              />
              <path
                d="M 199 108 L 188 162"
                stroke={palette.glow}
                strokeWidth="0.75"
                strokeOpacity="0.28"
              />
              <path
                d="M 161 164 Q 210 172 259 164"
                stroke={palette.surface}
                strokeWidth="1"
                strokeOpacity="0.34"
              />
              <path
                d="M 200 59 Q 203.5 61 207 59 M 213 59 Q 216.5 61 220 59"
                stroke={palette.surface}
                strokeWidth="0.85"
                strokeOpacity="0.48"
              />
              <path
                d="M 206 70 Q 210 72.5 214 70"
                stroke={palette.surface}
                strokeWidth="0.75"
                strokeOpacity="0.35"
              />
            </g>
          )}

          {/* VIEW 2: CULTIVATION = INTERACTIVE LOTUS MERIDIAN CANVAS */}
          {viewMode === 'cultivation' && (
            <g data-testid="lotus-meridian-canvas">
              {/* All Meridian Pathways (Unlocked solid luminous vs Sealed dashed) */}
              <g fill="none" strokeLinecap="round">
                {meridianSvgPaths.map((pathway) => {
                  const unlocked = isMeridianPathwayUnlocked(pathway, unlockedMeridians);
                  return (
                    <path
                      key={pathway.id}
                      d={pathway.d}
                      stroke={unlocked ? palette.surface : palette.glow}
                      strokeWidth={unlocked ? (pathway.channelKind === 'central' ? 1.55 : 1.15) : 0.75}
                      strokeOpacity={unlocked ? (dispersionFlash ? 0.95 : 0.58) : 0.2}
                      strokeDasharray={unlocked ? undefined : '3 4'}
                    />
                  );
                })}
              </g>

              {/* Interactive Meridian Nodes (3 Dantians + Baihui + Left/Right Arm & Leg Acupoints) */}
              {MERIDIAN_NODES.map((node) => {
                const isOpen = unlockedMeridians.includes(node.groupId);
                const isSelected = selectedNodeId === node.id;
                if (node.id === 'lower_dantian') {
                  // Lower Sea of Qi sits at the Vessel core — provide a clickable ring around Dantian
                  return (
                    <circle
                      key={node.id}
                      cx={node.x}
                      cy={node.y}
                      r={DANTIAN_R + 5}
                      fill="transparent"
                      stroke={isSelected ? '#FFF3C9' : 'transparent'}
                      strokeWidth="1"
                      strokeOpacity="0.65"
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.name} — ${isOpen ? 'Open' : 'Sealed'}`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                    />
                  );
                }

                const nodeRadius = node.isDantian ? 4.4 : isOpen ? 3.2 : 2.8;
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.name} — ${isOpen ? 'Open' : 'Sealed'}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? nodeRadius + 4.5 : nodeRadius + 2.8}
                      fill={isSelected ? palette.surface : 'transparent'}
                      fillOpacity={isSelected ? 0.22 : 0}
                      stroke={isSelected ? '#FFF3C9' : isOpen ? palette.glow : palette.surface}
                      strokeWidth={isSelected ? 1.1 : 0.7}
                      strokeOpacity={isSelected ? 0.95 : isOpen ? 0.48 : 0.28}
                      strokeDasharray={isOpen ? undefined : '2 2'}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={nodeRadius}
                      fill={isOpen ? palette.surface : '#0C1412'}
                      fillOpacity={isOpen ? 0.92 : 0.9}
                      stroke={isOpen ? palette.glow : palette.surface}
                      strokeWidth="1"
                      strokeOpacity={isOpen ? 0.9 : 0.45}
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* D3 Live Qi Particles Along Unlocked Meridian Pathways + Radial Gathering */}
          <g
            className="d3-particle-layer"
            style={{
              opacity: viewMode === 'cultivation' ? 1 : 0,
              transition: 'opacity 250ms ease',
            }}
          />

          {/* VIEW 3: DAO HEART (Chest) & ENLIGHTENMENT (Head) */}
          {viewMode === 'heart' && (
            <g data-testid="lotus-heart-enlightenment-layer">
              <g>
                {Array.from({ length: 8 }).map((_, idx) => {
                  const angle = (idx / 8) * Math.PI * 2 - Math.PI / 2;
                  const x1 = HEAD_CX + Math.cos(angle) * 26;
                  const y1 = HEAD_CY + Math.sin(angle) * 26;
                  const x2 = HEAD_CX + Math.cos(angle) * (38 + enlightenmentIntensity * 8);
                  const y2 = HEAD_CY + Math.sin(angle) * (38 + enlightenmentIntensity * 8);
                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#E6C987"
                      strokeWidth="1"
                      strokeOpacity={0.35 + enlightenmentIntensity * 0.35}
                      strokeLinecap="round"
                    />
                  );
                })}
                <circle
                  cx={HEAD_CX}
                  cy="34"
                  r="4.2"
                  fill="#F0D898"
                  fillOpacity={0.75 + enlightenmentIntensity * 0.25}
                />
                <circle
                  cx={HEAD_CX}
                  cy="54"
                  r="4.5"
                  fill="#78C2AD"
                  fillOpacity="0.35"
                  stroke="#E6C987"
                  strokeWidth="1"
                />
                <circle cx={HEAD_CX} cy="54" r="2.2" fill="#FFF3C9" />
              </g>

              <line
                x1={HEART_CX}
                y1="36"
                x2={HEART_CX}
                y2={HEART_CY - 23}
                stroke="#E6C987"
                strokeWidth="1.4"
                strokeOpacity="0.72"
              />
              <line
                x1={HEART_CX}
                y1={HEART_CY + 24}
                x2={HEART_CX}
                y2={DANTIAN_CY - DANTIAN_R}
                stroke={palette.surface}
                strokeWidth="0.9"
                strokeOpacity="0.38"
                strokeDasharray="3 3"
              />

              <g data-testid="dao-heart-radial-chart">
                <circle
                  cx={HEART_CX}
                  cy={HEART_CY}
                  r="27"
                  fill="none"
                  stroke={heartMetrics.accentColor}
                  strokeOpacity="0.28"
                  strokeWidth="0.75"
                  strokeDasharray="2 3"
                />
                {HEART_SCALE_TICKS.map((tick) => {
                  const angle = -Math.PI / 2 + (tick / 100) * Math.PI * 2;
                  return (
                    <line
                      key={tick}
                      x1={HEART_CX + Math.cos(angle) * 23}
                      y1={HEART_CY + Math.sin(angle) * 23}
                      x2={HEART_CX + Math.cos(angle) * 26.5}
                      y2={HEART_CY + Math.sin(angle) * 26.5}
                      stroke="var(--dao-accent-secondary)"
                      strokeOpacity="0.7"
                      strokeWidth="1"
                    />
                  );
                })}
                <circle
                  cx={HEART_CX}
                  cy={HEART_CY}
                  r="19"
                  fill="#0A1110"
                  fillOpacity="0.88"
                  stroke="var(--dao-surface)"
                  strokeWidth="4.2"
                />
                <circle
                  cx={HEART_CX}
                  cy={HEART_CY}
                  r="19"
                  fill="none"
                  stroke={`url(#${heartArcGradId})`}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeDasharray={heartArc.circumference}
                  strokeDashoffset={heartArc.dashOffset}
                  transform={`rotate(-90 ${HEART_CX} ${HEART_CY})`}
                />
                {heartMetrics.score > 0 && (
                  <circle
                    cx={heartArc.tipX}
                    cy={heartArc.tipY}
                    r="2.4"
                    fill={heartSecondaryColor}
                    stroke="#0A1110"
                    strokeWidth="0.8"
                  />
                )}
                <text
                  x={HEART_CX}
                  y={HEART_CY + 2}
                  textAnchor="middle"
                  className="font-data text-[10.5px] font-semibold fill-[var(--dao-text-primary)]"
                >
                  {heartMetrics.score}
                </text>
                <text
                  x={HEART_CX}
                  y={HEART_CY + 9.5}
                  textAnchor="middle"
                  className="text-[5.5px] uppercase tracking-wider fill-[var(--dao-text-muted)]"
                >
                  Heart
                </text>
              </g>
            </g>
          )}

          {/* VIEW 4: BODY CULTIVATION */}
          {viewMode === 'body' && (
            <g data-testid="lotus-body-tempering-layer" fill="none" strokeLinecap="round">
              <line
                x1="210"
                y1="86"
                x2="210"
                y2="169"
                stroke={bodyToneStroke}
                strokeWidth="1.5"
                strokeOpacity={0.45 + bodyTemperRatio * 0.4}
                strokeDasharray="3 2.5"
              />
              <path
                d="M 164 106 Q 210 114 256 106"
                stroke={bodyToneStroke}
                strokeWidth="1.25"
                strokeOpacity="0.72"
              />
              <path
                d="M 208 118 C 194 114, 174 116, 166 127 C 176 138, 194 139, 208 134"
                stroke={bodyToneStroke}
                strokeWidth="1.1"
                strokeOpacity="0.78"
              />
              <path
                d="M 212 118 C 226 114, 246 116, 254 127 C 244 138, 226 139, 212 134"
                stroke={bodyToneStroke}
                strokeWidth="1.1"
                strokeOpacity="0.78"
              />
              <path
                d="M 163 107 C 149 114, 145 129, 152 141 M 148 138 C 140 156, 134 176, 128 197 M 144 148 C 138 164, 132 182, 123 217"
                stroke={bodyToneStroke}
                strokeWidth="0.95"
                strokeOpacity="0.68"
              />
              <path
                d="M 257 107 C 271 114, 275 129, 268 141 M 272 138 C 280 156, 286 176, 292 197 M 276 148 C 282 164, 288 182, 297 217"
                stroke={bodyToneStroke}
                strokeWidth="0.95"
                strokeOpacity="0.68"
              />
              <path
                d="M 178 144 C 174 159, 170 175, 169 194 M 242 144 C 246 159, 250 175, 251 194"
                stroke={bodyToneStroke}
                strokeWidth="0.95"
                strokeOpacity="0.62"
              />
              <path
                d="M 189 144 Q 210 148 231 144 M 186 157 Q 210 161 234 157"
                stroke={bodyToneStroke}
                strokeWidth="0.95"
                strokeOpacity="0.66"
              />
              <path
                d="M 172 232 C 146 239, 120 247, 107 257 C 134 252, 160 250, 186 254"
                stroke={bodyToneStroke}
                strokeWidth="1"
                strokeOpacity="0.7"
              />
              <path
                d="M 248 232 C 274 239, 300 247, 313 257 C 286 252, 260 250, 234 254"
                stroke={bodyToneStroke}
                strokeWidth="1"
                strokeOpacity="0.7"
              />
              {[
                { x: 162, y: 109, r: 2.6 },
                { x: 258, y: 109, r: 2.6 },
                { x: 141, y: 165, r: 2.2 },
                { x: 279, y: 165, r: 2.2 },
                { x: 120, y: 229, r: 2.3 },
                { x: 300, y: 229, r: 2.3 },
                { x: 112, y: 257, r: 2.5 },
                { x: 308, y: 257, r: 2.5 },
                { x: 210, y: 126, r: 2.8 },
              ].map((seal, idx) => (
                <circle
                  key={idx}
                  cx={seal.x}
                  cy={seal.y}
                  r={seal.r}
                  fill={bodyToneStroke}
                  fillOpacity="0.88"
                />
              ))}
            </g>
          )}

          {/* LOWER ABDOMEN (LOWER SEA OF QI) WATERY VESSEL — Colored by Realm/Stage & Purity */}
          <g opacity={viewMode === 'heart' ? 0.62 : 1} className="pointer-events-none">
            <circle cx={DANTIAN_CX} cy={DANTIAN_CY} r="49" fill={`url(#${abdomenAuraId})`} />

            <circle
              className="d3-dantian-orbit"
              cx={DANTIAN_CX}
              cy={DANTIAN_CY}
              r="42"
              fill="none"
              stroke={palette.glow}
              strokeWidth="0.95"
              strokeOpacity={viewMode === 'normal' ? 0.28 : 0.48}
              strokeDasharray={isStrained ? '3 4' : '11 5 3 5'}
            />

            {viewMode !== 'normal' &&
              vessel.traits.slice(0, 4).map((trait, idx) => {
                const angle =
                  (idx / Math.max(1, Math.min(4, vessel.traits.length))) * Math.PI * 2 - Math.PI / 2;
                const x = DANTIAN_CX + Math.cos(angle) * 42;
                const y = DANTIAN_CY + Math.sin(angle) * 42;
                return (
                  <circle
                    key={trait}
                    cx={x}
                    cy={y}
                    r="2.5"
                    fill={palette.surface}
                    fillOpacity="0.92"
                  />
                );
              })}

            <circle
              cx={DANTIAN_CX}
              cy={DANTIAN_CY}
              r={DANTIAN_R}
              fill="#0A100F"
              fillOpacity="0.92"
              stroke={palette.surface}
              strokeWidth="1.25"
              strokeOpacity="0.72"
            />

            <g clipPath={`url(#${clipId})`}>
              <g
                style={{
                  transform: `translateY(${surfaceY}px)`,
                  transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <path
                  className="dao-liquid-back"
                  d="M 120 2 Q 150 -6 180 2 T 240 2 Q 270 -6 300 2 T 360 2 Q 390 -6 420 2 L 420 130 L 120 130 Z"
                  fill={`url(#${gradBackId})`}
                />
                <path
                  className="dao-liquid-front"
                  d="M 120 0 Q 150 5 180 0 T 240 0 Q 270 5 300 0 T 360 0 Q 390 5 420 0 L 420 130 L 120 130 Z"
                  fill={`url(#${gradFrontId})`}
                />
                <path
                  className="dao-liquid-front"
                  d="M 120 0 Q 150 5 180 0 T 240 0 Q 270 5 300 0 T 360 0 Q 390 5 420 0"
                  fill="none"
                  stroke={palette.surface}
                  strokeWidth="1.4"
                  strokeOpacity="0.92"
                />
              </g>

              {fillPct > 8 && (
                <>
                  <circle
                    cx="194"
                    cy="224"
                    r="1.7"
                    fill={palette.surface}
                    className="dao-liquid-mote"
                    style={{ animationDelay: '0s' }}
                  />
                  <circle
                    cx="213"
                    cy="228"
                    r="1.4"
                    fill={palette.surface}
                    className="dao-liquid-mote"
                    style={{ animationDelay: '1.2s' }}
                  />
                  <circle
                    cx="226"
                    cy="220"
                    r="1.8"
                    fill={palette.glow}
                    className="dao-liquid-mote"
                    style={{ animationDelay: '2.3s' }}
                  />
                </>
              )}

              <circle cx={DANTIAN_CX} cy={DANTIAN_CY} r="22" fill={`url(#${centerMistId})`} />
              <circle
                cx={DANTIAN_CX}
                cy={DANTIAN_CY}
                r={DANTIAN_R - 0.8}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.1"
                strokeWidth="1.5"
              />
            </g>

            <text
              x={DANTIAN_CX}
              y={DANTIAN_CY - 1}
              textAnchor="middle"
              className="font-data text-[14px] font-semibold fill-[var(--dao-text-primary)]"
              style={{ textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}
            >
              {fillPct}%
            </text>
            <text
              x={DANTIAN_CX}
              y={DANTIAN_CY + 11}
              textAnchor="middle"
              className="text-[8px] uppercase tracking-wider"
              fill={isStrained ? '#F0A19A' : palette.surface}
              style={{ textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}
            >
              {stateLabel}
            </text>
          </g>
        </svg>
      </div>

      {/* Contextual Icon-Centric Readout Below Unified Visual (Fixed Height to Prevent Layout Shift) */}
      <div className="relative z-20 w-full max-w-md h-[84px] flex flex-col justify-center [contain:layout_size]">
        {viewMode === 'normal' && (
          <div className="space-y-2 text-center w-full">
          <div className="font-display text-lg font-semibold text-[var(--dao-text-primary)]">
            {realmDef.name} · Stage {subStage}
          </div>
          <div className="flex items-center justify-center text-xs">
            <DaoHoverTip
              title="Cultivator Aura"
              subtitle={palette.purityGrade}
              description="Reflects your Qi clarity, realm resonance, and inner poise."
              rows={[
                { label: 'Qi Purity', value: `${qiPurity}%`, tone: 'secondary' },
                { label: 'Refinement', value: `${efficiencyPct}%`, tone: 'primary' },
                { label: 'Aura Tint', value: palette.realmTintName },
                { label: 'State', value: stateLabel },
              ]}
            >
              <span
                tabIndex={0}
                className="inline-flex items-center gap-3 px-3 py-1 rounded-[6px] bg-[var(--dao-surface)]/40 text-[var(--dao-text-primary)] cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
                  <span className="font-data">{qiPurity}%</span>
                </span>
                <span className="text-[var(--dao-border-strong)]" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--dao-text-secondary)]">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: palette.surface }} aria-hidden="true" />
                  <span>{palette.realmTintName}</span>
                </span>
              </span>
            </DaoHoverTip>
          </div>
          </div>
        )}

        {viewMode === 'cultivation' && (
          <div className="space-y-2 text-center w-full">
            {/* Compact Single-Row Meridian Inspector */}
            <div className="relative z-20 h-9 px-3.5 rounded-[7px] bg-[var(--dao-surface)]/45 ring-1 ring-[var(--dao-border)]/45 flex items-center justify-between gap-3 text-xs [contain:layout_size]">
            <div className="flex items-center gap-2 min-w-0">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor: selectedNodeUnlocked ? palette.surface : 'var(--dao-text-muted)',
                }}
              />
              <span className="font-medium text-[var(--dao-text-primary)] truncate">
                {selectedNode.name}
              </span>
              <DaoHoverTip
                align="left"
                title={selectedNode.name}
                subtitle={selectedNodeUnlocked ? 'Open' : 'Sealed'}
                description={selectedNode.role}
                rows={[
                  { label: 'Flow Bonus', value: `+${selectedNode.flowBonusPct}%`, tone: 'primary' },
                  { label: 'Qi / Cycle', value: `+${selectedNode.qiCycleBonus}`, tone: 'secondary' },
                  ...(!selectedNodeUnlocked
                    ? [
                        {
                          label: 'Unlock Cost',
                          value: `${selectedNode.unlockCostInsight}i · ${selectedNode.unlockCostStones}s`,
                        },
                      ]
                    : []),
                ]}
              >
                <button
                  type="button"
                  aria-label={`Details for ${selectedNode.name}`}
                  className="p-0.5 rounded-[4px] text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
                >
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </DaoHoverTip>
            </div>

            {selectedNodeUnlocked ? (
              <span className="font-data text-[11px] text-[var(--dao-accent-primary)] shrink-0">
                +{selectedNode.flowBonusPct}% Flow
              </span>
            ) : onUnlockMeridian ? (
              <button
                type="button"
                disabled={!canAffordSelectedUnlock}
                onClick={() => onUnlockMeridian(selectedNode.groupId)}
                className="px-2.5 py-1 rounded-[5px] text-[11px] font-medium bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-accent-secondary)] hover:bg-[var(--dao-accent-secondary)]/25 disabled:opacity-45 transition-colors shrink-0"
              >
                Open ({selectedNode.unlockCostInsight}i · {selectedNode.unlockCostStones}s)
              </button>
            ) : null}
          </div>

          <div className="flex items-center justify-center text-xs">
            <DaoHoverTip
              title="Meridians & Paths"
              subtitle={`${unlockedMeridians.length}/9 Open`}
              description="Click any acupoint on the figure to inspect or unseal its channel."
              rows={[
                { label: 'Meridian Lv', value: `Lv.${meridianLevel}`, tone: 'primary' },
                { label: 'Dantian Lv', value: `Lv.${dantianLevel}`, tone: 'secondary' },
                { label: 'Efficiency', value: `${efficiencyPct}%` },
                {
                  label: 'Primary Path',
                  value: primaryPath ? getPathDef(primaryPath).name : 'Unlocks Realm 3',
                },
                ...(secondaryPath
                  ? [{ label: 'Secondary Path', value: getPathDef(secondaryPath).name }]
                  : []),
              ]}
            >
              <span
                tabIndex={0}
                className="inline-flex items-center gap-3 px-3 py-1 rounded-[6px] bg-[var(--dao-surface)]/35 text-[var(--dao-text-secondary)] cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                  <span className="font-data text-[var(--dao-text-primary)]">
                    {unlockedMeridians.length}/9
                  </span>
                </span>
                <span className="text-[var(--dao-border-strong)]" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
                  <span>{activePathsLabel || 'Paths (R3)'}</span>
                </span>
              </span>
            </DaoHoverTip>
          </div>
        </div>
      )}

      {viewMode === 'heart' && (
        <div className="space-y-2 text-center w-full max-w-md">
          <div className="font-display text-lg font-semibold text-[var(--dao-text-primary)]">
            {heartMetrics.score}/100 · {heartMetrics.stateLabel}
          </div>
          <div className="flex items-center justify-center text-xs">
            <DaoHoverTip
              title="Dao Heart & Insight"
              subtitle={majorDao}
              description="Steadies breakthroughs, resists Qi deviation, and deepens enlightenment."
              rows={[
                { label: 'Dao Heart', value: `${heartMetrics.score}/100 (${heartMetrics.internalSummary})`, tone: 'primary' },
                { label: 'Soul Strength', value: `${soulStrength}`, tone: 'secondary' },
                { label: 'Insight', value: `${insight}`, tone: 'primary' },
                { label: 'Toxicity', value: `${pillToxicity}`, tone: pillToxicity > 0 ? 'warning' : 'default' },
              ]}
            >
              <span
                tabIndex={0}
                className="inline-flex items-center gap-3 px-3 py-1 rounded-[6px] bg-[var(--dao-surface)]/40 cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" style={{ color: heartMetrics.accentColor }} aria-hidden="true" />
                  <span className="font-data text-[var(--dao-text-primary)]">{heartMetrics.internalSummary}</span>
                </span>
                <span className="text-[var(--dao-border-strong)]" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
                  <span className="font-data text-[var(--dao-text-primary)]">
                    {soulStrength} · {insight}
                  </span>
                </span>
              </span>
            </DaoHoverTip>
          </div>
        </div>
      )}

      {viewMode === 'body' && (
        <div className="space-y-2 text-center w-full max-w-md">
          <div className="font-display text-lg font-semibold text-[var(--dao-text-primary)]">
            Body Mastery · Lv.{bodyLevel}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <DaoHoverTip
              title="Combat Vitality"
              subtitle={`${foundationQuality} Foundation`}
              rows={[
                { label: 'Max HP', value: `${maxHp}`, tone: 'primary' },
                { label: 'Attack', value: `${attackStat}`, tone: 'secondary' },
                { label: 'Defense', value: `${defenseStat}` },
                { label: 'Stability', value: `${vessel.stability}/100` },
              ]}
            >
              <span
                tabIndex={0}
                className="inline-flex items-center gap-3 px-3 py-1 rounded-[6px] bg-[var(--dao-surface)]/40 font-data cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
              >
                <span className="inline-flex items-center gap-1 text-[var(--dao-text-primary)]">
                  <Flame className="w-3.5 h-3.5 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                  {maxHp}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--dao-accent-secondary)]">
                  <Swords className="w-3.5 h-3.5" aria-hidden="true" />
                  {attackStat}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--dao-text-secondary)]">
                  <Shield className="w-3.5 h-3.5 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                  {defenseStat}
                </span>
              </span>
            </DaoHoverTip>
          </div>
          </div>
        )}
      </div>
    </div>
  );
}
