export type DaoHeartTone = 'jade' | 'bronze' | 'warning' | 'danger';

export type DaoHeartStateLabel =
  | 'Unshaken'
  | 'Serene'
  | 'Steady'
  | 'Wavering'
  | 'Turbulent';

export interface DaoHeartMetrics {
  score: number; // 0..100
  normalized: number; // 0..1
  stateLabel: DaoHeartStateLabel;
  tone: DaoHeartTone;
  accentColor: string;
  breakthroughModPct: number;
  needsStabilizing: boolean;
  internalSummary: string;
}

export function computeDaoHeartMetrics(input: {
  daoHeart: number;
  instabilityTicks?: number;
  strain?: number;
  pillToxicity?: number;
}): DaoHeartMetrics {
  const score = Math.max(0, Math.min(100, Math.round(input.daoHeart)));
  const normalized = score / 100;
  const instability = input.instabilityTicks ?? 0;
  const strain = input.strain ?? 0;
  const toxicity = input.pillToxicity ?? 0;

  let stateLabel: DaoHeartStateLabel;
  let tone: DaoHeartTone;
  let accentColor: string;

  if (score >= 85) {
    stateLabel = 'Unshaken';
    tone = 'jade';
    accentColor = 'var(--dao-accent-primary)';
  } else if (score >= 65) {
    stateLabel = 'Serene';
    tone = 'jade';
    accentColor = 'var(--dao-accent-primary)';
  } else if (score >= 45) {
    stateLabel = 'Steady';
    tone = 'bronze';
    accentColor = 'var(--dao-accent-secondary)';
  } else if (score >= 25) {
    stateLabel = 'Wavering';
    tone = 'warning';
    accentColor = 'var(--dao-warning)';
  } else {
    stateLabel = 'Turbulent';
    tone = 'danger';
    accentColor = '#E78B84';
  }

  const breakthroughModPct = Math.round((score - 50) * 0.2);
  const needsStabilizing = instability > 0 || strain >= 35 || score < 40;

  let internalSummary = `Odds ${breakthroughModPct >= 0 ? `+${breakthroughModPct}` : breakthroughModPct}%`;
  if (instability > 0) {
    internalSummary = `Instability (${instability})`;
  } else if (strain >= 35) {
    internalSummary = `Vessel Strain ${strain}`;
  } else if (toxicity >= 50) {
    internalSummary = `Toxicity ${toxicity}%`;
  }

  return {
    score,
    normalized,
    stateLabel,
    tone,
    accentColor,
    breakthroughModPct,
    needsStabilizing,
    internalSummary,
  };
}

export function computeRadialArcGeometry(
  score: number,
  radius: number,
  centerX = 60,
  centerY = centerX,
): {
  circumference: number;
  dashOffset: number;
  tipX: number;
  tipY: number;
} {
  const clamped = Math.max(0, Math.min(100, score));
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);
  // Start at 12 o'clock (-PI/2) and sweep clockwise
  const angleRad = -Math.PI / 2 + (clamped / 100) * Math.PI * 2;
  const tipX = Number((centerX + Math.cos(angleRad) * radius).toFixed(2));
  const tipY = Number((centerY + Math.sin(angleRad) * radius).toFixed(2));

  return {
    circumference,
    dashOffset,
    tipX,
    tipY,
  };
}
