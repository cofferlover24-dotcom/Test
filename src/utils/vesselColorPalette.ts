import { interpolateRgb } from 'd3';
import { getRealmDef, type VesselNatureId } from '../game/cultivationEngine';

export interface VesselColorInput {
  realmIndex: number;
  subStage: number;
  qiPurity: number;
  nature: VesselNatureId;
  isStrained?: boolean;
}

export interface VesselVisualPalette {
  deep: string;
  glow: string;
  surface: string;
  aura: string;
  clarityOpacity: number;
  purityGrade: 'Turbid' | 'Settling' | 'Clear' | 'Luminous';
  realmTintName: string;
}

interface RealmChromaticBase {
  deep: string;
  glow: string;
  surface: string;
  name: string;
}

const REALM_CHROMATIC_BASES: Record<number, RealmChromaticBase> = {
  1: { deep: '#695036', glow: '#A88153', surface: '#D8BC8E', name: 'Earthen Amber' },
  2: { deep: '#1D5B4E', glow: '#389179', surface: '#8CE0C2', name: 'Spirit Jade' },
  3: { deep: '#19566E', glow: '#3390B2', surface: '#8EE3F5', name: 'Azure Tide' },
  4: { deep: '#7F5512', glow: '#CC962E', surface: '#FCE188', name: 'Golden Core' },
  5: { deep: '#473276', glow: '#8669DA', surface: '#D2C2FF', name: 'Nascent Violet' },
  6: { deep: '#275279', glow: '#5BA3DF', surface: '#C8EDFF', name: 'Celestial Cyan' },
  7: { deep: '#362260', glow: '#7A5AD4', surface: '#A3E6DF', name: 'Void Amethyst' },
  8: { deep: '#525D44', glow: '#B3A05E', surface: '#FFF3C9', name: 'Primordial Gold' },
  9: { deep: '#652445', glow: '#CE6788', surface: '#FFE6A8', name: 'Astral Lotus' },
};

const NATURE_ACCENT_HINTS: Record<VesselNatureId, string> = {
  primal: '#3B8C74',
  crystal: '#56B8C9',
  furnace: '#D97B48',
  void: '#8D7EE0',
  verdant: '#49A37C',
};

const TURBID_SLATE = '#3A3E39';
const LUMINOUS_PEARL = '#EEFAF6';
const STRAIN_COLORS = {
  deep: '#732824',
  glow: '#D46860',
  surface: '#F0A19A',
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function mixHex(a: string, b: string, t: number): string {
  return interpolateRgb(a, b)(clamp(t, 0, 1));
}

export function getPurityGrade(qiPurity: number): 'Turbid' | 'Settling' | 'Clear' | 'Luminous' {
  const p = clamp(qiPurity, 0, 100);
  if (p >= 92) return 'Luminous';
  if (p >= 78) return 'Clear';
  if (p >= 60) return 'Settling';
  return 'Turbid';
}

/**
 * Computes the lower-abdomen Vessel liquid & aura colors dynamically from:
 * - Cultivation Realm & Stage (realmIndex 1..9, subStage 1..stages)
 * - Qi Purity (0..100: turbid murky at low purity -> crisp luminous spirit-water at peak purity)
 * - Subtle Vessel Nature resonance + Strained alert override
 */
export function computeVesselVisualPalette(input: VesselColorInput): VesselVisualPalette {
  const clampedRealm = Math.round(clamp(input.realmIndex, 1, 9));
  const realmDef = getRealmDef(clampedRealm);
  const maxStages = Math.max(1, realmDef.stages);
  const stageRatio =
    maxStages <= 1
      ? 1
      : clamp((input.subStage - 1) / (maxStages - 1), 0, 1);

  const base = REALM_CHROMATIC_BASES[clampedRealm] ?? REALM_CHROMATIC_BASES[2];
  const natureHint = NATURE_ACCENT_HINTS[input.nature] ?? NATURE_ACCENT_HINTS.primal;

  // Stage progression brightens glow and adds subtle radiance within the realm's spectrum
  let deep = mixHex(base.deep, base.glow, stageRatio * 0.22);
  let glow = mixHex(base.glow, natureHint, 0.14);
  glow = mixHex(glow, base.surface, stageRatio * 0.2);
  let surface = mixHex(base.surface, LUMINOUS_PEARL, stageRatio * 0.18);

  // Purity modulates murkiness (<60) vs luminous clarity (>=78)
  const purityNorm = clamp(input.qiPurity, 0, 100) / 100;
  const purityGrade = getPurityGrade(input.qiPurity);

  if (purityNorm < 0.65) {
    const turbidFactor = ((0.65 - purityNorm) / 0.65) * 0.62;
    deep = mixHex(deep, TURBID_SLATE, turbidFactor);
    glow = mixHex(glow, TURBID_SLATE, turbidFactor * 0.88);
    surface = mixHex(surface, '#82877F', turbidFactor * 0.72);
  } else {
    const clarityFactor = ((purityNorm - 0.65) / 0.35) * 0.34;
    glow = mixHex(glow, surface, clarityFactor * 0.42);
    surface = mixHex(surface, LUMINOUS_PEARL, clarityFactor * 0.75);
  }

  if (input.isStrained) {
    deep = mixHex(deep, STRAIN_COLORS.deep, 0.72);
    glow = mixHex(glow, STRAIN_COLORS.glow, 0.76);
    surface = mixHex(surface, STRAIN_COLORS.surface, 0.72);
  }

  const clarityOpacity = Number((0.72 + purityNorm * 0.24).toFixed(2));

  return {
    deep,
    glow,
    surface,
    aura: glow,
    clarityOpacity,
    purityGrade,
    realmTintName: base.name,
  };
}
