import { interpolateRgb } from 'd3';
import type { VesselNatureId } from '../game/cultivationEngine';

export interface QiStreamPalette {
  raw: string;
  refined: string;
  glow: string;
  dissipate: string;
}

export const QI_STREAM_PALETTES: Record<VesselNatureId, QiStreamPalette> = {
  primal: {
    raw: '#6EA896',
    refined: '#B99552',
    glow: '#3B8C74',
    dissipate: '#6E7D75',
  },
  crystal: {
    raw: '#68B4C7',
    refined: '#CFEFF5',
    glow: '#56B8C9',
    dissipate: '#7A9AA6',
  },
  furnace: {
    raw: '#D97B48',
    refined: '#F0BD70',
    glow: '#E08F4F',
    dissipate: '#8F6A58',
  },
  void: {
    raw: '#8D7EE0',
    refined: '#8CD7D2',
    glow: '#6C5EC4',
    dissipate: '#777199',
  },
  verdant: {
    raw: '#5FA882',
    refined: '#C2D97E',
    glow: '#49A37C',
    dissipate: '#6B8572',
  },
};

export const STRAINED_STREAM_PALETTE: QiStreamPalette = {
  raw: '#D46860',
  refined: '#F0A19A',
  glow: '#BA4D45',
  dissipate: '#8C5B58',
};

export interface QiStreamInput {
  rawQi: number;
  storedQi: number;
  capacity: number;
  refinementEfficiency: number;
  nature: VesselNatureId;
  isStrained: boolean;
  isGathering?: boolean;
  isRefining?: boolean;
}

export interface QiStreamConfig {
  particleCount: number;
  flowSpeed: number;
  turbulence: number;
  retentionRatio: number;
  vortexIntensity: number;
  palette: QiStreamPalette;
}

export function computeQiStreamConfig(input: QiStreamInput): QiStreamConfig {
  const safeCap = Math.max(1, input.capacity);
  const rawLoad = Math.min(1, Math.max(0, input.rawQi / (safeCap * 0.25)));
  const retention = Math.min(0.98, Math.max(0.55, input.refinementEfficiency));

  const baseCount = 8;
  const rawBonus = Math.round(rawLoad * 10);
  const activeBonus = (input.isGathering ? 3 : 0) + (input.isRefining ? 4 : 0);
  const particleCount = Math.min(24, baseCount + rawBonus + activeBonus);

  const flowSpeed =
    0.0026 +
    rawLoad * 0.0014 +
    (input.isRefining ? 0.0018 : 0) +
    (input.isGathering ? 0.0008 : 0);

  const turbulence = input.isStrained
    ? 6.5
    : 1.8 + (1 - retention) * 4.5 + rawLoad * 1.5;

  const palette = input.isStrained
    ? STRAINED_STREAM_PALETTE
    : (QI_STREAM_PALETTES[input.nature] ?? QI_STREAM_PALETTES.primal);

  return {
    particleCount,
    flowSpeed,
    turbulence,
    retentionRatio: retention,
    vortexIntensity: Math.min(1, 0.3 + retention * 0.4 + (input.isRefining ? 0.18 : 0)),
    palette,
  };
}

/**
 * Evaluates a smooth meridian stream position across normalized progress t in [0, 1].
 * Left (t = 0) originates in the Raw Qi source, converges at the Refinement Vortex (t = 0.5),
 * and fans smoothly into the Vessel Core (t = 1.0).
 */
export function sampleStreamPosition(
  t: number,
  laneOffset: number,
  amplitude: number,
  phase: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const clampedT = Math.min(1, Math.max(0, t));
  const padX = 24;
  const usableW = Math.max(40, width - padX * 2);
  const x = padX + clampedT * usableW;
  const midY = height * 0.5;

  // Pinch streams smoothly through the central refinement vortex at t = 0.5
  const distFromCenter = Math.abs(clampedT - 0.5) * 2; // 1 at edges, 0 at vortex
  const pinch = 0.22 + 0.78 * Math.pow(distFromCenter, 1.35);

  const wave = Math.sin(clampedT * Math.PI * 3 + phase) * amplitude * pinch;
  const y = midY + laneOffset * pinch + wave;

  return { x, y };
}

export function interpolateQiParticleColor(
  t: number,
  rawColor: string,
  refinedColor: string,
): string {
  // Transition occurs smoothly across the central vortex (t = 0.38 .. 0.65)
  const blend = Math.min(1, Math.max(0, (t - 0.38) / 0.27));
  return interpolateRgb(rawColor, refinedColor)(blend);
}

export function buildMeridianChannelPoints(
  laneOffset: number,
  width: number,
  height: number,
  steps = 12,
): [number, number][] {
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const { x, y } = sampleStreamPosition(t, laneOffset, 2, laneOffset * 0.06, width, height);
    points.push([x, y]);
  }
  return points;
}

export const RADIAL_INFLOW_ANGLES: { angleRad: number; curveSign: number }[] = [
  { angleRad: -Math.PI * 0.84, curveSign: 1 },  // upper-left sky
  { angleRad: -Math.PI * 0.62, curveSign: -1 }, // high-left crown
  { angleRad: -Math.PI * 0.38, curveSign: 1 },  // high-right crown
  { angleRad: -Math.PI * 0.16, curveSign: -1 }, // upper-right sky
  { angleRad: Math.PI * 0.06, curveSign: 1 },   // right flank
  { angleRad: Math.PI * 0.24, curveSign: -1 },  // lower-right knee
  { angleRad: Math.PI * 0.76, curveSign: 1 },   // lower-left knee
  { angleRad: Math.PI * 0.94, curveSign: -1 },  // left flank
];

/**
 * Evaluates a smooth radial Qi inflow trajectory pulling inward from all directions
 * (t = 0 at outerRadius) into the lower-abdomen Vessel core (t = 1 at innerRadius).
 */
export function sampleRadialInflowPosition(
  t: number,
  angleRad: number,
  curveSign: number,
  amplitude: number,
  phase: number,
  targetX: number,
  targetY: number,
  outerRadius: number,
  innerRadius: number,
): { x: number; y: number } {
  const clampedT = Math.min(1, Math.max(0, t));
  // Smooth ease-in-out radial convergence toward the abdomen Vessel
  const eased = Math.pow(clampedT, 0.92);
  const r = outerRadius - (outerRadius - innerRadius) * eased;

  // Gentle tangential arc sweep that tightens to zero at the Vessel rim
  const swirl = Math.sin(clampedT * Math.PI) * curveSign * 0.18 * (1 - clampedT * 0.45);
  const waveAngle =
    Math.sin(clampedT * Math.PI * 2 + phase) * (amplitude * 0.0045) * (1 - clampedT);
  const theta = angleRad + swirl + waveAngle;

  return {
    x: Number((targetX + Math.cos(theta) * r).toFixed(2)),
    y: Number((targetY + Math.sin(theta) * r).toFixed(2)),
  };
}

export function buildRadialInflowPathPoints(
  angleRad: number,
  curveSign: number,
  targetX: number,
  targetY: number,
  outerRadius: number,
  innerRadius: number,
  steps = 12,
): [number, number][] {
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const { x, y } = sampleRadialInflowPosition(
      t,
      angleRad,
      curveSign,
      0,
      0,
      targetX,
      targetY,
      outerRadius,
      innerRadius,
    );
    points.push([x, y]);
  }
  return points;
}

