import {
  DEFAULT_UNLOCKED_MERIDIAN_GROUPS,
  MERIDIAN_NODES,
  type MeridianGroupId,
} from '../utils/meridianGraph';

export type DaoThemeId =
  | 'jade-dynasty'
  | 'celestial-night'
  | 'ancient-imperial'
  | 'mystic-violet';

export type RootType = 'Heavenly' | 'Dual' | 'Triple' | 'Quad' | 'Pseudo' | 'Mutant';
export type ElementType = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water' | 'Lightning';
export type StanceType = 'Edge' | 'Guard' | 'Flow';
export type LaneId = 'cultivate' | 'journey' | 'craft';

export type CultivationMethodId =
  | 'azure-cloud'
  | 'crimson-flame'
  | 'verdant-wood'
  | 'iron-mountain'
  | 'silent-moon'
  | 'blood-eclipse';

export type CombatTechniqueId =
  | 'move-azure-edge'
  | 'move-iron-guard'
  | 'move-mist-flow'
  | 'move-vermilion-palm'
  | 'move-gale-slash'
  | 'move-asura-cleave';

export type MovementTechniqueId =
  | 'cloud-step'
  | 'shadow-thread'
  | 'lotus-ripple'
  | 'iron-root';

export type TechniqueRank = 'Mortal' | 'Yellow' | 'Earth' | 'Heaven' | 'Ancient' | 'Forbidden';
export type TechniqueAlignment = 'Righteous' | 'Unorthodox' | 'Neutral';
export type PhysicalStatId = 'str' | 'def' | 'spd' | 'dex';

export interface PhysicalStats {
  str: number;
  def: number;
  spd: number;
  dex: number;
}

export type CultivationLocationId =
  | 'ordinary-cave'
  | 'spirit-mountain'
  | 'sect-vein'
  | 'ancient-ground'
  | 'secret-realm';

export type CultivationFocusId =
  | 'qi-gathering'
  | 'qi-refinement'
  | 'dao-comprehension'
  | 'body-tempering'
  | 'heart-cultivation';

export type CultivationPathId = 'qi' | 'body' | 'soul' | 'martial' | 'dao';

export type FoundationQualityGrade = 'Flawed' | 'Ordinary' | 'Solid' | 'Excellent' | 'Perfect';

export type VesselNatureId = 'primal' | 'crystal' | 'furnace' | 'void' | 'verdant';
export type VesselOriginId = 'innate' | 'tempered' | 'inherited' | 'awakened' | 'reconstructed';
export type VesselState = 'dormant' | 'gathering' | 'refining' | 'stable' | 'strained' | 'evolving';
export type VesselDevelopmentTrack =
  | 'expansion'
  | 'refinement'
  | 'stabilization'
  | 'circulation'
  | 'resonance';

export interface VesselNatureDef {
  id: VesselNatureId;
  name: string;
  tagline: string;
  capacityMult: number;
  refinementBonus: number;
  stabilityBonus: number;
  favoredElement: ElementType | 'Balanced';
}

export interface VesselOriginDef {
  id: VesselOriginId;
  name: string;
  description: string;
}

export interface VesselHistoryEntry {
  id: string;
  title: string;
  detail: string;
}

export interface BreakthroughHistoryEntry {
  id: string;
  title: string;
  outcome: 'success' | 'failure';
  chanceUsed: number;
  detail: string;
}

export interface CultivationVessel {
  id: string;
  nature: VesselNatureId;
  origin: VesselOriginId;
  quality: FoundationQualityGrade;
  realmEvolution: string;
  capacity: number;
  stability: number; // 0..100
  refinementEfficiency: number; // 0.65..0.96
  circulationEfficiency: number; // 0.65..0.98
  resonance: ElementType | 'Balanced';
  traits: string[];
  development: Record<VesselDevelopmentTrack, number>; // 0..100 progress trackers
  strain: number; // 0..100
  state: VesselState;
  history: VesselHistoryEntry[];
}

export const VESSEL_NATURES: VesselNatureDef[] = [
  {
    id: 'primal',
    name: 'Primal Vessel',
    tagline: 'Balanced spiritual architecture compatible with any method.',
    capacityMult: 1.0,
    refinementBonus: 0.02,
    stabilityBonus: 6,
    favoredElement: 'Balanced',
  },
  {
    id: 'crystal',
    name: 'Crystal Vessel',
    tagline: 'High-capacity reservoir naturally suited to storing pure Refined Qi.',
    capacityMult: 1.3,
    refinementBonus: -0.02,
    stabilityBonus: 4,
    favoredElement: 'Water',
  },
  {
    id: 'furnace',
    name: 'Furnace Vessel',
    tagline: 'Intense internal kiln built for high refinement efficiency and purity.',
    capacityMult: 0.95,
    refinementBonus: 0.08,
    stabilityBonus: -2,
    favoredElement: 'Fire',
  },
  {
    id: 'void',
    name: 'Void Vessel',
    tagline: 'Unusual spatial structure tuned to rare energies and swift circulation.',
    capacityMult: 1.12,
    refinementBonus: 0.03,
    stabilityBonus: -6,
    favoredElement: 'Metal',
  },
  {
    id: 'verdant',
    name: 'Verdant Vessel',
    tagline: 'Living spirit lattice that harmonizes Wood Qi and speeds recovery.',
    capacityMult: 1.05,
    refinementBonus: 0.04,
    stabilityBonus: 8,
    favoredElement: 'Wood',
  },
];

export const VESSEL_ORIGINS: VesselOriginDef[] = [
  { id: 'innate', name: 'Innate', description: 'Naturally awakened spiritual structure from birth.' },
  { id: 'tempered', name: 'Tempered', description: 'Forged through extraordinary physical endurance.' },
  { id: 'inherited', name: 'Inherited', description: 'Carries subtle echoes from an ancestral lineage.' },
  { id: 'awakened', name: 'Awakened', description: 'Manifested during a fateful spiritual encounter.' },
  { id: 'reconstructed', name: 'Reconstructed', description: 'Rebuilt anew after surviving severe deviation.' },
];

export const VESSEL_EVOLUTION_STAGES: string[] = [
  'Dormant Vessel',
  'Awakened Vessel',
  'Stabilized Vessel',
  'Condensed Vessel',
  'Spiritual Vessel',
  'Transformed Vessel',
  'Spatial Vessel',
  'Harmonized Vessel',
  'Transcendent Vessel',
];

export function getVesselNatureDef(id: VesselNatureId): VesselNatureDef {
  return VESSEL_NATURES.find((v) => v.id === id) ?? VESSEL_NATURES[0];
}

export function getVesselOriginDef(id: VesselOriginId): VesselOriginDef {
  return VESSEL_ORIGINS.find((o) => o.id === id) ?? VESSEL_ORIGINS[0];
}

export function getVesselEvolutionStage(realmIndex: number): string {
  return VESSEL_EVOLUTION_STAGES[
    Math.max(0, Math.min(VESSEL_EVOLUTION_STAGES.length - 1, realmIndex - 1))
  ];
}

export interface CultivationMethodDef {
  id: CultivationMethodId;
  name: string;
  characteristic: string;
  favoredElement: ElementType | 'Balanced';
  rank: TechniqueRank;
  alignment: TechniqueAlignment;
  qiMultiplier: number;
  refinementBonus: number;
  minRealmIndex: number;
  piecesRequired: number;
  isBasicBreathing?: boolean;
}

export interface CultivationLocationDef {
  id: CultivationLocationId;
  name: string;
  advantage: string;
  favoredElement: ElementType | 'Balanced';
  locationMultiplier: number;
  minRealmIndex: number;
}

export interface CultivationFocusDef {
  id: CultivationFocusId;
  name: string;
  summary: string;
}

export interface CultivationPathDef {
  id: CultivationPathId;
  name: string;
  focus: string;
  pillars: string[];
  idealFor: string;
}

export const CULTIVATION_METHODS: CultivationMethodDef[] = [
  {
    id: 'azure-cloud',
    name: 'Azure Cloud Scripture',
    characteristic: 'Basic breathing cadence; halves Body Tempering Stone cost',
    favoredElement: 'Balanced',
    rank: 'Mortal',
    alignment: 'Righteous',
    qiMultiplier: 1.0,
    refinementBonus: 0.04,
    minRealmIndex: 1,
    piecesRequired: 4,
    isBasicBreathing: true,
  },
  {
    id: 'iron-mountain',
    name: 'Iron Mountain Canon',
    characteristic: 'Foundational body-breathing method; halves training cost',
    favoredElement: 'Earth',
    rank: 'Mortal',
    alignment: 'Neutral',
    qiMultiplier: 0.96,
    refinementBonus: 0.03,
    minRealmIndex: 1,
    piecesRequired: 4,
    isBasicBreathing: true,
  },
  {
    id: 'crimson-flame',
    name: 'Crimson Flame Manual',
    characteristic: 'High Fire Qi specialization and forceful surge',
    favoredElement: 'Fire',
    rank: 'Yellow',
    alignment: 'Neutral',
    qiMultiplier: 1.18,
    refinementBonus: 0.0,
    minRealmIndex: 1,
    piecesRequired: 4,
  },
  {
    id: 'verdant-wood',
    name: 'Verdant Wood Sutra',
    characteristic: 'Wood Qi absorption and gentle meridian recovery',
    favoredElement: 'Wood',
    rank: 'Yellow',
    alignment: 'Righteous',
    qiMultiplier: 1.12,
    refinementBonus: 0.05,
    minRealmIndex: 1,
    piecesRequired: 4,
  },
  {
    id: 'silent-moon',
    name: 'Silent Moon Scripture',
    characteristic: 'Mental stability, purity, and Dao comprehension',
    favoredElement: 'Water',
    rank: 'Earth',
    alignment: 'Righteous',
    qiMultiplier: 1.24,
    refinementBonus: 0.08,
    minRealmIndex: 2,
    piecesRequired: 4,
  },
  {
    id: 'blood-eclipse',
    name: 'Blood Eclipse Sutra',
    characteristic: 'Forbidden Qi plunder; high yield with -15% breakthrough friction',
    favoredElement: 'Fire',
    rank: 'Forbidden',
    alignment: 'Unorthodox',
    qiMultiplier: 1.42,
    refinementBonus: -0.02,
    minRealmIndex: 2,
    piecesRequired: 4,
  },
];

export interface CombatTechniqueDef {
  id: CombatTechniqueId;
  name: string;
  stance: StanceType;
  element: ElementType;
  rank: TechniqueRank;
  alignment: TechniqueAlignment;
  power: number;
  qiCost: number;
  attackBonus: number;
  defenseBonus: number;
  trainingGainBonusPct: number;
  minRealmIndex: number;
  piecesRequired: number;
  summary: string;
}

export interface MovementTechniqueDef {
  id: MovementTechniqueId;
  name: string;
  element: ElementType | 'Balanced';
  rank: TechniqueRank;
  alignment: TechniqueAlignment;
  travelTimeMult: number;
  evasionBonusPct: number;
  minRealmIndex: number;
  piecesRequired: number;
  summary: string;
}

export const COMBAT_TECHNIQUES: CombatTechniqueDef[] = [
  {
    id: 'move-azure-edge',
    name: 'Azure Edge Cleave',
    stance: 'Edge',
    element: 'Wood',
    rank: 'Yellow',
    alignment: 'Righteous',
    power: 72,
    qiCost: 14,
    attackBonus: 4,
    defenseBonus: 0,
    trainingGainBonusPct: 8,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: 'Breaks Guard (+50% dmg); +8% Body Training.',
  },
  {
    id: 'move-iron-guard',
    name: 'Jade Bell Guard',
    stance: 'Guard',
    element: 'Earth',
    rank: 'Yellow',
    alignment: 'Righteous',
    power: 48,
    qiCost: 0,
    attackBonus: 0,
    defenseBonus: 5,
    trainingGainBonusPct: 10,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: 'Counters Flow & restores Qi; +10% Body Training.',
  },
  {
    id: 'move-mist-flow',
    name: 'Flowing Mist Counter',
    stance: 'Flow',
    element: 'Water',
    rank: 'Yellow',
    alignment: 'Neutral',
    power: 60,
    qiCost: 10,
    attackBonus: 2,
    defenseBonus: 3,
    trainingGainBonusPct: 9,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: 'Slips Edge strikes smoothly; +9% Body Training.',
  },
  {
    id: 'move-vermilion-palm',
    name: 'Vermilion Flame Palm',
    stance: 'Edge',
    element: 'Fire',
    rank: 'Earth',
    alignment: 'Neutral',
    power: 78,
    qiCost: 16,
    attackBonus: 6,
    defenseBonus: 0,
    trainingGainBonusPct: 14,
    minRealmIndex: 2,
    piecesRequired: 4,
    summary: 'Fierce Fire-Qi palm burst; +14% Body Training.',
  },
  {
    id: 'move-gale-slash',
    name: 'Severing Gale Sword',
    stance: 'Flow',
    element: 'Metal',
    rank: 'Earth',
    alignment: 'Righteous',
    power: 74,
    qiCost: 14,
    attackBonus: 5,
    defenseBonus: 2,
    trainingGainBonusPct: 12,
    minRealmIndex: 2,
    piecesRequired: 4,
    summary: 'Swift metal sword arc; +12% Body Training.',
  },
  {
    id: 'move-asura-cleave',
    name: 'Asura Blood Cleave',
    stance: 'Edge',
    element: 'Fire',
    rank: 'Forbidden',
    alignment: 'Unorthodox',
    power: 94,
    qiCost: 18,
    attackBonus: 10,
    defenseBonus: 0,
    trainingGainBonusPct: 20,
    minRealmIndex: 2,
    piecesRequired: 4,
    summary: 'Forbidden strike; +20% Training but -15% breakthrough alignment.',
  },
];

export const MOVEMENT_TECHNIQUES: MovementTechniqueDef[] = [
  {
    id: 'cloud-step',
    name: 'Cloud-Step Footwork',
    element: 'Balanced',
    rank: 'Mortal',
    alignment: 'Righteous',
    travelTimeMult: 0.85,
    evasionBonusPct: 6,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: '-15% travel · +6% evasion',
  },
  {
    id: 'shadow-thread',
    name: 'Shadow-Thread Stride',
    element: 'Metal',
    rank: 'Yellow',
    alignment: 'Neutral',
    travelTimeMult: 0.78,
    evasionBonusPct: 8,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: '-22% travel · +8% evasion',
  },
  {
    id: 'lotus-ripple',
    name: 'Lotus Ripple Glide',
    element: 'Water',
    rank: 'Earth',
    alignment: 'Righteous',
    travelTimeMult: 0.82,
    evasionBonusPct: 12,
    minRealmIndex: 2,
    piecesRequired: 4,
    summary: '-18% travel · +12% evasion',
  },
  {
    id: 'iron-root',
    name: 'Iron-Root Shifting',
    element: 'Earth',
    rank: 'Yellow',
    alignment: 'Neutral',
    travelTimeMult: 0.9,
    evasionBonusPct: 14,
    minRealmIndex: 1,
    piecesRequired: 4,
    summary: '-10% travel · +14% evasion',
  },
];

export const CULTIVATION_LOCATIONS: CultivationLocationDef[] = [
  {
    id: 'ordinary-cave',
    name: 'Ordinary Cave',
    advantage: 'Stable, quiet shelter with zero external interference',
    favoredElement: 'Balanced',
    locationMultiplier: 1.0,
    minRealmIndex: 1,
  },
  {
    id: 'spirit-mountain',
    name: 'Spirit Mountain',
    advantage: 'Elevated natural Qi density across ridge terraces',
    favoredElement: 'Wood',
    locationMultiplier: 1.2,
    minRealmIndex: 1,
  },
  {
    id: 'sect-vein',
    name: 'Sect Spirit Vein',
    advantage: 'Focused sect spirit-vein array and elder stewardship',
    favoredElement: 'Balanced',
    locationMultiplier: 1.28,
    minRealmIndex: 1,
  },
  {
    id: 'ancient-ground',
    name: 'Ancient Spirit Ground',
    advantage: 'Dense elemental remnants suited for specialized methods',
    favoredElement: 'Water',
    locationMultiplier: 1.4,
    minRealmIndex: 2,
  },
  {
    id: 'secret-realm',
    name: 'Secret Realm',
    advantage: 'Concentrated primeval Qi currents and rare insights',
    favoredElement: 'Fire',
    locationMultiplier: 1.65,
    minRealmIndex: 3,
  },
];

export const CULTIVATION_FOCUSES: CultivationFocusDef[] = [
  {
    id: 'qi-gathering',
    name: 'Qi Gathering',
    summary: 'Maximize Qi drawn from your method, meridians, and spirit vein',
  },
  {
    id: 'qi-refinement',
    name: 'Qi Refinement',
    summary: 'Raise Qi Purity during condensation and ambient meditation cycles',
  },
  {
    id: 'dao-comprehension',
    name: 'Dao Comprehension',
    summary: 'Channel stillness toward Insight and Dao discipline mastery',
  },
  {
    id: 'body-tempering',
    name: 'Body Tempering',
    summary: 'Harden sinew, resilience, and physical vitality alongside Qi',
  },
  {
    id: 'heart-cultivation',
    name: 'Heart Cultivation',
    summary: 'Steady Dao Heart, strengthen Soul, and clear instability',
  },
];

export const CULTIVATION_PATHS: CultivationPathDef[] = [
  {
    id: 'qi',
    name: 'Qi Cultivation',
    focus: 'Spiritual energy capacity, elemental arts, and superior refinement',
    pillars: ['+10% Refinement Efficiency', 'Higher Elemental Resonance', 'Deep Dantian Reserves'],
    idealFor: 'Versatile spellcasters and energy-focused cultivators',
  },
  {
    id: 'body',
    name: 'Body Cultivation',
    focus: 'Physical perfection, vitality, endurance, and close-combat force',
    pillars: ['+15% Max Vitality', 'Stronger Body Tempering', 'Resilience Against Backlash'],
    idealFor: 'Durable frontline fighters and iron-body practitioners',
  },
  {
    id: 'soul',
    name: 'Soul Cultivation',
    focus: 'Spiritual perception, Dao Heart poise, and mental dominance',
    pillars: ['+15% Soul Strength Growth', 'Higher Deviation Resistance', 'Calm Deep Seclusion'],
    idealFor: 'Spiritual perception specialists and formation tacticians',
  },
  {
    id: 'martial',
    name: 'Martial Cultivation',
    focus: 'Weapon mastery, stance precision, and technique execution',
    pillars: ['+12% Martial Technique Power', 'Sharper Stance Advantage', 'Faster Glimpse Learning'],
    idealFor: 'Sword, spear, fist, and weapon cultivators',
  },
  {
    id: 'dao',
    name: 'Dao Cultivation',
    focus: 'Dao comprehension, Intent alignment, and Dao Fragment synergy',
    pillars: ['+20% Insight Yield', 'Stronger Dao Fragment Effects', 'Harmonized Breakthroughs'],
    idealFor: 'Philosophical seekers pursuing rare hybrid builds',
  },
];

export interface RealmDefinition {
  index: number;
  name: string;
  hanzi: string;
  stages: number;
  lifespanCap: number;
  qiRequired: number;
  testName: string;
  newPowers: string;
  baseBreakthroughChance: number;
}

export const NINE_REALMS: RealmDefinition[] = [
  {
    index: 1,
    name: 'Mortal Tempering',
    hanzi: '炼体境',
    stages: 9,
    lifespanCap: 80,
    qiRequired: 200,
    testName: 'Body Trial: Establish Common Foundation',
    newPowers: 'Common foundation, martial arts, first sect',
    baseBreakthroughChance: 85,
  },
  {
    index: 2,
    name: 'Qi Gathering',
    hanzi: '聚气境',
    stages: 9,
    lifespanCap: 120,
    qiRequired: 480,
    testName: 'Qi Surge: Affinity & Awakened Vessel Check',
    newPowers: 'Discover elemental affinities, Heart Method slot',
    baseBreakthroughChance: 75,
  },
  {
    index: 3,
    name: 'Foundation',
    hanzi: '筑基境',
    stages: 4,
    lifespanCap: 200,
    qiRequired: 1000,
    testName: 'Foundation Trial: Stabilized Vessel Gauntlet',
    newPowers: 'Unlock Primary Cultivation Path, found a sect, 2nd Craft',
    baseBreakthroughChance: 65,
  },
  {
    index: 4,
    name: 'Golden Core',
    hanzi: '金丹境',
    stages: 4,
    lifespanCap: 500,
    qiRequired: 2200,
    testName: 'First Lightning Tribulation: Condensed Vessel',
    newPowers: 'Unlock Secondary Cultivation Path, Dao Art slot, spirit beast',
    baseBreakthroughChance: 55,
  },
  {
    index: 5,
    name: 'Nascent Soul',
    hanzi: '元婴境',
    stages: 4,
    lifespanCap: 1000,
    qiRequired: 4500,
    testName: 'Soul Tribulation: Spiritual Vessel',
    newPowers: 'Advanced hybrid combinations, 2nd Journey slot, Mystic Arts',
    baseBreakthroughChance: 45,
  },
  {
    index: 6,
    name: 'Deity Transformation',
    hanzi: '化神境',
    stages: 3,
    lifespanCap: 2000,
    qiRequired: 9000,
    testName: 'Heart-Demon Tribulation: Transformed Vessel',
    newPowers: 'Domain: personal zone in duels and sect wars',
    baseBreakthroughChance: 35,
  },
  {
    index: 7,
    name: 'Void Refinement',
    hanzi: '炼虚境',
    stages: 3,
    lifespanCap: 4000,
    qiRequired: 18000,
    testName: 'Void Tribulation (Heaven Seal < 70%)',
    newPowers: 'Hold a Secret Realm key; sect becomes a Holy Land',
    baseBreakthroughChance: 28,
  },
  {
    index: 8,
    name: 'Dao Unity',
    hanzi: '合道境',
    stages: 3,
    lifespanCap: 8000,
    qiRequired: 36000,
    testName: 'Dao Tribulation (Heaven Seal < 40%)',
    newPowers: 'Dao Law: world-scale passive',
    baseBreakthroughChance: 20,
  },
  {
    index: 9,
    name: 'Tribulation Transcendence',
    hanzi: '渡劫境',
    stages: 1,
    lifespanCap: 16000,
    qiRequired: 72000,
    testName: "Heaven's Judgment (Heaven Seal < 15%)",
    newPowers: 'Ascension trial',
    baseBreakthroughChance: 15,
  },
];

export interface LaneTimerState {
  lane: LaneId;
  active: boolean;
  actionId: string;
  actionTitle: string;
  subtitle: string;
  startedAt: number;
  endsAt: number;
  yearsCost: number;
  expectedQi: number;
  expectedInsight: number;
  expectedStones: number;
  isDeepSeclusion?: boolean;
  interrupted?: boolean;
  queuedActionTitle?: string;
}

export interface InventoryEntry {
  itemId: string;
  quantity: number;
}

export interface EquipmentSlots {
  weapon: string | null;
  armor: string | null;
  accessory: string | null;
  mount: string | null;
}

export type MasteryTrackId = 'cultivation' | 'combat' | 'movement' | 'body';

export interface MasteryTrackProgress {
  level: number;
  xp: number;
  maxXp: number;
}

export type MasteryState = Record<MasteryTrackId, MasteryTrackProgress>;

export interface EquipmentItemBonuses {
  id: string;
  name: string;
  category: 'Weapon' | 'Armor' | 'Accessory' | 'Mount';
  attackBonus?: number;
  defenseBonus?: number;
  maxHpBonus?: number;
  travelSpeedBonusPct?: number;
}

export interface ConsumableItemEffects {
  id: string;
  name: string;
  qiRestore?: number;
  toxicityDelta?: number;
  daoHeartDelta?: number;
}

export interface DaoIntentAxes {
  mercy: number; // -100 Ruthlessness .. +100 Mercy
  order: number; // -100 Freedom .. +100 Order
  bond: number; // -100 Detachment .. +100 Bond
}

export interface PlayerCharacter {
  name: string;
  origin: string;
  rootType: RootType;
  rootElements: ElementType[];
  physique: string;
  physiqueBoon: string;
  physiqueBurden: string;
  fateCard: string;
  majorDao: string;
  minorDao: string | null;
  realmIndex: number; // 1..9
  subStage: number; // 1..stages
  qi: number; // Unified Qi reserve for cultivation & breakthroughs
  rawQi: number; // Legacy field kept at 0 in unified-Qi flow
  refinementEfficiency: number; // 0.65..0.96
  qiPurity: number; // 0..100 quality property of Qi
  dantianLevel: number;
  meridianLevel: number;
  unlockedMeridians: MeridianGroupId[];
  bodyLevel: number;
  physicalStats: PhysicalStats;
  soulStrength: number;
  foundationQuality: FoundationQualityGrade;
  vessel: CultivationVessel;
  activeMethodId: CultivationMethodId;
  secondaryMethodId: CultivationMethodId | null;
  equippedCombatTechniques: CombatTechniqueId[]; // Max 2 equipped Combat Arts
  equippedMovementTechnique: MovementTechniqueId; // Max 1 equipped Movement Art
  ownedTechniques: string[];
  techniqueMastery: Record<string, MasteryTrackProgress>;
  imprintedTechniques: string[];
  activeLocationId: CultivationLocationId;
  activeFocus: CultivationFocusId; // Kept internally for VesselVisualCore compatibility
  primaryPath: CultivationPathId | null;
  secondaryPath: CultivationPathId | null;
  instabilityTicks: number; // 0 = stable; >0 = temporary post-failure instability
  lastActiveAt: number;
  insight: number;
  yearsLeft: number;
  daoHeart: number; // 0..100
  merit: number;
  sin: number;
  pillToxicity: number; // 0..100
  spiritStones: number;
  contribution: number;
  heavenJade: number;
  sectName: string;
  sectRank: string;
  sectQiVeinBonus: number; // e.g. 0.12
  currentNodeId: string;
  daoIntent: DaoIntentAxes;
  dailyPracticeDone: boolean;
  herbPlotsReady: number;
  craftMastery: {
    alchemy: number;
    forging: number;
    formation: number;
    talisman: number;
    herbGarden: number;
  };
  attackStat: number;
  defenseStat: number;
  maxHp: number;
  breakthroughHistory: BreakthroughHistoryEntry[];
  inventory: InventoryEntry[];
  equipment: EquipmentSlots;
  mastery: MasteryState;
  techniquePieces: Record<string, number>;
  completedLessons: string[];
  unlockedPerks: string[];
}

export interface BreakthroughOddsBreakdown {
  baseChance: number;
  insightBonus: number;
  rootBonus: number;
  daoHeartModifier: number;
  karmaModifier: number;
  sectVeinBonus: number;
  foundationBonus: number;
  bodyAndPerkBonus: number;
  toxicityPenalty: number;
  alignmentFrictionPenalty: number;
  finalChance: number; // clamped 5..95
  readyByQi: boolean;
  blockedByInstability: boolean;
}

export interface BreakthroughOutcome {
  success: boolean;
  chanceUsed: number;
  nextRealmIndex: number;
  nextSubStage: number;
  nextQi: number;
  nextYearsLeft: number;
  nextDaoHeart: number;
  nextInstabilityTicks: number;
  nextVessel: CultivationVessel;
  yearsDelta: number;
  summary: string;
}

export interface CombatMove {
  id: string;
  name: string;
  stance: StanceType;
  power: number;
  element: ElementType;
  qiCost: number;
  description: string;
}

export interface BattleScriptRule {
  condition: 'always' | 'low_qi' | 'enemy_edge_repeat' | 'enemy_guard_repeat';
  moveId: string;
  label: string;
}

export interface StanceRoundLog {
  round: number;
  playerMove: string;
  playerStance: StanceType;
  opponentMove: string;
  opponentStance: StanceType;
  outcome: 'Player Wins Stance' | 'Opponent Wins Stance' | 'Clash';
  playerDamageDealt: number;
  opponentDamageDealt: number;
  note: string;
}

export interface ScriptedDuelResult {
  winner: 'player' | 'opponent';
  playerHpLeft: number;
  opponentHpLeft: number;
  rounds: StanceRoundLog[];
  glimpseTriggered: boolean;
  summary: string;
}

export function getRealmDef(realmIndex: number): RealmDefinition {
  return NINE_REALMS[Math.max(0, Math.min(NINE_REALMS.length - 1, realmIndex - 1))];
}

export function getMethodDef(methodId: CultivationMethodId): CultivationMethodDef {
  return CULTIVATION_METHODS.find((m) => m.id === methodId) ?? CULTIVATION_METHODS[0];
}

export function getCombatTechniqueDef(id: CombatTechniqueId): CombatTechniqueDef {
  return COMBAT_TECHNIQUES.find((t) => t.id === id) ?? COMBAT_TECHNIQUES[0];
}

export function getMovementTechniqueDef(id: MovementTechniqueId): MovementTechniqueDef {
  return MOVEMENT_TECHNIQUES.find((t) => t.id === id) ?? MOVEMENT_TECHNIQUES[0];
}

export function getLocationDef(locationId: CultivationLocationId): CultivationLocationDef {
  return CULTIVATION_LOCATIONS.find((l) => l.id === locationId) ?? CULTIVATION_LOCATIONS[0];
}

export function getFocusDef(focusId: CultivationFocusId): CultivationFocusDef {
  return CULTIVATION_FOCUSES.find((f) => f.id === focusId) ?? CULTIVATION_FOCUSES[0];
}

export function getPathDef(pathId: CultivationPathId): CultivationPathDef {
  return CULTIVATION_PATHS.find((p) => p.id === pathId) ?? CULTIVATION_PATHS[0];
}

const REALM_STAT_CAPS = [25, 60, 130, 280, 560, 1100, 2200, 4400, 8800];
const REALM_INSIGHT_CAPS = [80, 200, 420, 850, 1700, 3400, 6800, 13500, 27000];

export const DEFAULT_OWNED_TECHNIQUES: string[] = [
  'azure-cloud',
  'crimson-flame',
  'verdant-wood',
  'iron-mountain',
  'move-azure-edge',
  'move-iron-guard',
  'move-mist-flow',
  'move-vermilion-palm',
  'cloud-step',
  'shadow-thread',
  'iron-root',
];

export function getRealmStatCap(realmIndex: number): number {
  return REALM_STAT_CAPS[Math.max(0, Math.min(REALM_STAT_CAPS.length - 1, realmIndex - 1))];
}

export function getRealmInsightCap(realmIndex: number): number {
  return REALM_INSIGHT_CAPS[Math.max(0, Math.min(REALM_INSIGHT_CAPS.length - 1, realmIndex - 1))];
}

export function getTechniqueEfficiency(rank: TechniqueRank, realmIndex: number): number {
  switch (rank) {
    case 'Mortal':
      return 1.0;
    case 'Yellow':
      return realmIndex <= 1 ? 0.9 : 1.0;
    case 'Earth':
      if (realmIndex <= 1) return 0.7;
      if (realmIndex === 2) return 0.9;
      return 1.05;
    case 'Heaven':
      if (realmIndex <= 2) return 0.65;
      if (realmIndex === 3) return 0.9;
      return 1.15;
    case 'Ancient':
      if (realmIndex <= 3) return 0.75;
      if (realmIndex === 4) return 0.95;
      return 1.25;
    case 'Forbidden':
      return realmIndex <= 1 ? 0.85 : 1.25;
  }
}

export function isFullAssemblyRank(rank: TechniqueRank): boolean {
  return rank === 'Ancient' || rank === 'Forbidden';
}

export function getTechniqueDefMeta(techniqueId: string): {
  id: string;
  name: string;
  rank: TechniqueRank;
  alignment: TechniqueAlignment;
  minRealmIndex: number;
  piecesRequired: number;
  category: 'cultivation' | 'combat' | 'movement';
} | null {
  const m = CULTIVATION_METHODS.find((x) => x.id === techniqueId);
  if (m) {
    return {
      id: m.id,
      name: m.name,
      rank: m.rank,
      alignment: m.alignment,
      minRealmIndex: m.minRealmIndex,
      piecesRequired: m.piecesRequired,
      category: 'cultivation',
    };
  }
  const c = COMBAT_TECHNIQUES.find((x) => x.id === techniqueId);
  if (c) {
    return {
      id: c.id,
      name: c.name,
      rank: c.rank,
      alignment: c.alignment,
      minRealmIndex: c.minRealmIndex,
      piecesRequired: c.piecesRequired,
      category: 'combat',
    };
  }
  const mv = MOVEMENT_TECHNIQUES.find((x) => x.id === techniqueId);
  if (mv) {
    return {
      id: mv.id,
      name: mv.name,
      rank: mv.rank,
      alignment: mv.alignment,
      minRealmIndex: mv.minRealmIndex,
      piecesRequired: mv.piecesRequired,
      category: 'movement',
    };
  }
  return null;
}

export function isTechniqueUsable(
  character: Pick<PlayerCharacter, 'ownedTechniques' | 'techniquePieces'>,
  techniqueId: string,
  rank: TechniqueRank,
): boolean {
  if (character.ownedTechniques.includes(techniqueId)) return true;
  if (isFullAssemblyRank(rank)) return false;
  return (character.techniquePieces[techniqueId] ?? 0) > 0;
}

export function getTechniquePowerScale(
  character: Pick<
    PlayerCharacter,
    'realmIndex' | 'ownedTechniques' | 'techniquePieces' | 'imprintedTechniques'
  >,
  techniqueId: string,
  rank: TechniqueRank,
): number {
  const eff = getTechniqueEfficiency(rank, character.realmIndex);
  const imprintMult = character.imprintedTechniques.includes(techniqueId) ? 1.15 : 1.0;
  if (character.ownedTechniques.includes(techniqueId)) {
    return Number((eff * imprintMult).toFixed(3));
  }
  if (isFullAssemblyRank(rank)) return 0;
  const pieces = Math.min(4, character.techniquePieces[techniqueId] ?? 0);
  if (pieces <= 0) return 0;
  return Number(((pieces / 4) * 0.75 * eff).toFixed(3));
}

export function hasForbiddenEquipped(
  character: Pick<
    PlayerCharacter,
    'activeMethodId' | 'secondaryMethodId' | 'equippedCombatTechniques' | 'equippedMovementTechnique'
  >,
): boolean {
  if (getMethodDef(character.activeMethodId).rank === 'Forbidden') return true;
  if (character.secondaryMethodId && getMethodDef(character.secondaryMethodId).rank === 'Forbidden') {
    return true;
  }
  if (
    character.equippedCombatTechniques.some((id) => getCombatTechniqueDef(id).rank === 'Forbidden')
  ) {
    return true;
  }
  if (getMovementTechniqueDef(character.equippedMovementTechnique).rank === 'Forbidden') {
    return true;
  }
  return false;
}

export function getInsightTrainingBonusPct(insight: number): number {
  return Number(Math.min(100, Math.max(0, insight * 0.25)).toFixed(1));
}

export function getInsightCultivationBonusPct(insight: number): number {
  return Number(Math.min(60, Math.max(0, insight * 0.15)).toFixed(1));
}

export function getEquippedTrainingGainBonusPct(
  character: Pick<
    PlayerCharacter,
    | 'realmIndex'
    | 'equippedCombatTechniques'
    | 'ownedTechniques'
    | 'techniquePieces'
    | 'imprintedTechniques'
  >,
): number {
  const combatIds = (character.equippedCombatTechniques ?? []).slice(0, 2);
  let total = 0;
  for (const id of combatIds) {
    const def = getCombatTechniqueDef(id);
    const scale = getTechniquePowerScale(character, id, def.rank);
    total += Math.round(def.trainingGainBonusPct * Math.max(0.5, scale));
  }
  return total;
}

export function getTrainingStoneCost(
  character: Pick<PlayerCharacter, 'activeMethodId' | 'secondaryMethodId' | 'mastery'>,
): number {
  const main = getMethodDef(character.activeMethodId);
  const secondary = character.secondaryMethodId ? getMethodDef(character.secondaryMethodId) : null;
  const basicDiscount = main.isBasicBreathing || secondary?.isBasicBreathing ? 0.5 : 1.0;
  const bodyLevel = character.mastery?.body?.level ?? 1;
  const masteryDiscount = Math.max(0.6, 1 - Math.max(0, bodyLevel - 1) * 0.05);
  return Math.max(4, Math.round(16 * basicDiscount * masteryDiscount));
}

export function previewPhysicalTrainingGain(
  character: Pick<
    PlayerCharacter,
    | 'realmIndex'
    | 'physicalStats'
    | 'mastery'
    | 'equippedCombatTechniques'
    | 'ownedTechniques'
    | 'techniquePieces'
    | 'imprintedTechniques'
    | 'insight'
    | 'unlockedPerks'
  >,
  statId: PhysicalStatId,
): { gain: number; cap: number; current: number; multiplier: number } {
  const cap = getRealmStatCap(character.realmIndex);
  const current = character.physicalStats[statId] ?? 10;
  if (current >= cap) {
    return { gain: 0, cap, current, multiplier: 1 };
  }
  const dexMult = 1 + (character.physicalStats.dex ?? 10) * 0.01;
  const bodyLv = character.mastery?.body?.level ?? 1;
  const masteryMult = 1 + Math.max(0, bodyLv - 1) * 0.03;
  const combatBonusMult = 1 + getEquippedTrainingGainBonusPct(character) / 100;
  const insightMult = 1 + getInsightTrainingBonusPct(character.insight) / 100;
  const perkMult = character.unlockedPerks?.includes('perk-iron-sinew') ? 1.08 : 1.0;

  const multiplier = Number(
    (dexMult * masteryMult * combatBonusMult * insightMult * perkMult).toFixed(2),
  );
  const rawGain = Math.max(2, Math.round(2 * multiplier));
  const gain = Math.min(cap - current, rawGain);
  return { gain, cap, current, multiplier };
}

export function trainPhysicalStat(
  character: PlayerCharacter,
  statId: PhysicalStatId,
): { nextCharacter: PlayerCharacter; applied: boolean; gain: number; cost: number; summary: string } {
  const preview = previewPhysicalTrainingGain(character, statId);
  const statLabel =
    statId === 'str'
      ? 'Strength'
      : statId === 'def'
        ? 'Defense'
        : statId === 'spd'
          ? 'Speed'
          : 'Dexterity';

  if (preview.gain <= 0) {
    return {
      nextCharacter: character,
      applied: false,
      gain: 0,
      cost: 0,
      summary: `${statLabel} reached the Realm ${character.realmIndex} cap (${preview.cap}). Advance Realm to evolve your Vessel.`,
    };
  }

  const cost = getTrainingStoneCost(character);
  if (character.spiritStones < cost) {
    return {
      nextCharacter: character,
      applied: false,
      gain: 0,
      cost,
      summary: `Requires ${cost} Spirit Stones to temper ${statLabel}.`,
    };
  }

  const nextPhysical: PhysicalStats = {
    ...character.physicalStats,
    [statId]: Math.min(preview.cap, character.physicalStats[statId] + preview.gain),
  };

  const totalTrained = nextPhysical.str + nextPhysical.def + nextPhysical.spd + nextPhysical.dex;
  const nextBodyLevel = Math.max(character.bodyLevel, 1 + Math.floor(Math.max(0, totalTrained - 40) / 14));
  const bodyDelta = nextBodyLevel - character.bodyLevel;

  const updated: PlayerCharacter = {
    ...character,
    spiritStones: character.spiritStones - cost,
    physicalStats: nextPhysical,
    bodyLevel: nextBodyLevel,
    attackStat:
      character.attackStat +
      (statId === 'str' ? preview.gain : statId === 'dex' ? Math.max(1, Math.floor(preview.gain / 2)) : 0),
    defenseStat: character.defenseStat + (statId === 'def' ? preview.gain : 0),
    maxHp:
      character.maxHp +
      (statId === 'def' ? preview.gain * 4 : statId === 'spd' ? preview.gain * 2 : preview.gain),
    vessel: {
      ...character.vessel,
      capacity: character.vessel.capacity + bodyDelta * 25,
      stability: Math.min(100, character.vessel.stability + (bodyDelta > 0 ? 1 : 0)),
    },
  };

  const withMastery = recordMasteryXp(updated, 'body', 14).nextCharacter;
  withMastery.foundationQuality = computeFoundationQuality(withMastery);

  return {
    nextCharacter: withMastery,
    applied: true,
    gain: preview.gain,
    cost,
    summary: `Tempered ${statLabel} +${preview.gain} (${nextPhysical[statId]}/${preview.cap}) for ${cost} Stones${
      bodyDelta > 0 ? ` · Body Lv.${nextBodyLevel} (+${bodyDelta * 25} Vessel Cap)` : ''
    }.`,
  };
}

export function equipSecondaryMethod(
  character: PlayerCharacter,
  methodId: CultivationMethodId | null,
): { nextCharacter: PlayerCharacter; equipped: boolean; summary: string } {
  if (!methodId) {
    const next = { ...character, secondaryMethodId: null };
    return {
      nextCharacter: { ...next, refinementEfficiency: computeRefinementEfficiency(next) },
      equipped: false,
      summary: 'Cleared Secondary Cultivation slot.',
    };
  }
  if (methodId === character.activeMethodId) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: 'Cannot equip the same scripture in both Main and Secondary slots.',
    };
  }
  const def = getMethodDef(methodId);
  if (character.realmIndex < def.minRealmIndex) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} unlocks at Realm ${def.minRealmIndex}.`,
    };
  }
  if (!isTechniqueUsable(character, methodId, def.rank)) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} requires 4/4 pieces to assemble.`,
    };
  }
  const next = { ...character, secondaryMethodId: methodId };
  return {
    nextCharacter: { ...next, refinementEfficiency: computeRefinementEfficiency(next) },
    equipped: true,
    summary: `Assigned ${def.name} to Secondary slot (50% effect).`,
  };
}

export function combineTechniquePieces(
  character: PlayerCharacter,
  techniqueId: string,
): { nextCharacter: PlayerCharacter; combined: boolean; summary: string } {
  const meta = getTechniqueDefMeta(techniqueId);
  if (!meta) {
    return { nextCharacter: character, combined: false, summary: 'Unknown technique scroll.' };
  }
  if (character.ownedTechniques.includes(techniqueId)) {
    return {
      nextCharacter: character,
      combined: false,
      summary: `${meta.name} is already fully assembled.`,
    };
  }
  const count = character.techniquePieces[techniqueId] ?? 0;
  if (count < meta.piecesRequired) {
    return {
      nextCharacter: character,
      combined: false,
      summary: `Need ${meta.piecesRequired - count} more piece(s) to assemble ${meta.name}.`,
    };
  }
  const nextPieces = { ...character.techniquePieces };
  delete nextPieces[techniqueId];

  const nextChar: PlayerCharacter = {
    ...character,
    techniquePieces: nextPieces,
    ownedTechniques: [...character.ownedTechniques, techniqueId],
    techniqueMastery: {
      ...character.techniqueMastery,
      [techniqueId]: character.techniqueMastery[techniqueId] ?? { level: 1, xp: 0, maxXp: 100 },
    },
  };
  return {
    nextCharacter: nextChar,
    combined: true,
    summary: `Assembled ${meta.name} (${meta.rank}) from 4/4 scroll pieces.`,
  };
}

export function combineAllReadyTechniques(character: PlayerCharacter): {
  nextCharacter: PlayerCharacter;
  count: number;
  summary: string;
} {
  let current = character;
  let combinedCount = 0;
  const readyIds = Object.keys(character.techniquePieces).filter(
    (id) => (character.techniquePieces[id] ?? 0) >= 4 && !character.ownedTechniques.includes(id),
  );
  for (const id of readyIds) {
    const res = combineTechniquePieces(current, id);
    if (res.combined) {
      current = res.nextCharacter;
      combinedCount += 1;
    }
  }
  return {
    nextCharacter: current,
    count: combinedCount,
    summary:
      combinedCount > 0
        ? `Assembled ${combinedCount} complete technique scroll${combinedCount === 1 ? '' : 's'}.`
        : 'No 4/4 technique sets ready to combine.',
  };
}

export function recordTechniqueMasteryXp(
  character: PlayerCharacter,
  techniqueId: string,
  xpGain: number,
): { nextCharacter: PlayerCharacter; leveledUp: boolean; newLevel: number } {
  const existing = character.techniqueMastery[techniqueId] ?? { level: 1, xp: 0, maxXp: 100 };
  let level = existing.level;
  let xp = existing.xp + Math.max(0, xpGain);
  let leveledUp = false;
  while (xp >= 100 && level < 9) {
    xp -= 100;
    level += 1;
    leveledUp = true;
  }
  return {
    nextCharacter: {
      ...character,
      techniqueMastery: {
        ...character.techniqueMastery,
        [techniqueId]: { level, xp, maxXp: 100 },
      },
    },
    leveledUp,
    newLevel: level,
  };
}

export function imprintTechnique(
  character: PlayerCharacter,
  techniqueId: string,
): { nextCharacter: PlayerCharacter; imprinted: boolean; summary: string } {
  const meta = getTechniqueDefMeta(techniqueId);
  if (!meta) {
    return { nextCharacter: character, imprinted: false, summary: 'Unknown technique.' };
  }
  if (!character.ownedTechniques.includes(techniqueId)) {
    return {
      nextCharacter: character,
      imprinted: false,
      summary: `Assemble ${meta.name} completely before imprinting.`,
    };
  }
  if (character.imprintedTechniques.includes(techniqueId)) {
    return {
      nextCharacter: character,
      imprinted: false,
      summary: `${meta.name} is already permanently imprinted (+15%).`,
    };
  }
  const masteryLv = character.techniqueMastery[techniqueId]?.level ?? 1;
  if (masteryLv < 3) {
    return {
      nextCharacter: character,
      imprinted: false,
      summary: `${meta.name} needs Mastery Lv.3 before imprinting (currently Lv.${masteryLv}).`,
    };
  }
  return {
    nextCharacter: {
      ...character,
      imprintedTechniques: [...character.imprintedTechniques, techniqueId],
    },
    imprinted: true,
    summary: `Imprinted ${meta.name}: permanent +15% power & yield unlocked.`,
  };
}

export function contemplateInsight(character: PlayerCharacter): {
  nextCharacter: PlayerCharacter;
  applied: boolean;
  insightGained: number;
  summary: string;
} {
  const cap = getRealmInsightCap(character.realmIndex);
  const stoneCost = 6;
  if (character.insight >= cap) {
    return {
      nextCharacter: character,
      applied: false,
      insightGained: 0,
      summary: `Insight reached the Realm ${character.realmIndex} cap (${cap}). Advance Realm to comprehend higher laws.`,
    };
  }
  if (character.spiritStones < stoneCost) {
    return {
      nextCharacter: character,
      applied: false,
      insightGained: 0,
      summary: `Requires ${stoneCost} Spirit Stones to burn incense and contemplate.`,
    };
  }
  const rawGain = Math.max(3, Math.round(14 / (1 + character.insight / Math.max(40, cap * 0.45))));
  const insightGained = Math.min(cap - character.insight, rawGain);
  const nextInsight = character.insight + insightGained;
  return {
    nextCharacter: {
      ...character,
      spiritStones: character.spiritStones - stoneCost,
      insight: nextInsight,
    },
    applied: true,
    insightGained,
    summary: `Contemplated the Dao for ${stoneCost} Stones (+${insightGained} Insight · ${nextInsight}/${cap}).`,
  };
}

export function toggleCombatTechnique(
  character: PlayerCharacter,
  techniqueId: CombatTechniqueId,
): { nextCharacter: PlayerCharacter; equipped: boolean; summary: string } {
  const def = getCombatTechniqueDef(techniqueId);
  if (character.realmIndex < def.minRealmIndex) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} unlocks at Realm ${def.minRealmIndex}.`,
    };
  }
  if (!isTechniqueUsable(character, techniqueId, def.rank)) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} (${def.rank}) requires 4/4 pieces before equipping.`,
    };
  }
  const current = (character.equippedCombatTechniques ?? ['move-azure-edge', 'move-iron-guard']).slice(0, 2);
  if (current.includes(techniqueId)) {
    if (current.length <= 1) {
      return {
        nextCharacter: character,
        equipped: true,
        summary: `Keep at least 1 Combat Art ready alongside ${def.name}.`,
      };
    }
    const nextList = current.filter((id) => id !== techniqueId);
    return {
      nextCharacter: { ...character, equippedCombatTechniques: nextList },
      equipped: false,
      summary: `Unequipped ${def.name} (${nextList.length}/2 Combat slots filled).`,
    };
  }

  const nextList = current.length >= 2 ? [current[1], techniqueId] : [...current, techniqueId];
  return {
    nextCharacter: { ...character, equippedCombatTechniques: nextList },
    equipped: true,
    summary: `Equipped ${def.name} (${nextList.length}/2 Combat Arts active).`,
  };
}

export function equipMovementTechnique(
  character: PlayerCharacter,
  techniqueId: MovementTechniqueId,
): { nextCharacter: PlayerCharacter; equipped: boolean; summary: string } {
  const def = getMovementTechniqueDef(techniqueId);
  if (character.realmIndex < def.minRealmIndex) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} unlocks at Realm ${def.minRealmIndex}.`,
    };
  }
  if (!isTechniqueUsable(character, techniqueId, def.rank)) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${def.name} (${def.rank}) requires 4/4 pieces before equipping.`,
    };
  }
  return {
    nextCharacter: { ...character, equippedMovementTechnique: techniqueId },
    equipped: true,
    summary: `Adopted ${def.name} as Movement Art (${def.summary}).`,
  };
}

export function getEffectiveCombatStats(
  character: Pick<
    PlayerCharacter,
    'attackStat' | 'defenseStat' | 'equippedCombatTechniques' | 'equippedMovementTechnique'
  > & {
    realmIndex?: number;
    ownedTechniques?: string[];
    techniquePieces?: Record<string, number>;
    imprintedTechniques?: string[];
    physicalStats?: PhysicalStats;
    equipment?: Partial<EquipmentSlots>;
    mastery?: Partial<MasteryState>;
  },
  equippedCatalogItems: EquipmentItemBonuses[] = [],
): { attackStat: number; defenseStat: number; evasionBonusPct: number; maxHpBonus: number } {
  const combatIds = (character.equippedCombatTechniques ?? ['move-azure-edge', 'move-iron-guard']).slice(0, 2);
  let atkBonus = 0;
  let defBonus = 0;
  let maxHpBonus = 0;
  const owned = character.ownedTechniques ?? DEFAULT_OWNED_TECHNIQUES;
  const pieces = character.techniquePieces ?? {};
  const imprinted = character.imprintedTechniques ?? [];
  const realmIndex = character.realmIndex ?? 2;

  for (const id of combatIds) {
    const def = getCombatTechniqueDef(id);
    const scale = getTechniquePowerScale(
      { realmIndex, ownedTechniques: owned, techniquePieces: pieces, imprintedTechniques: imprinted },
      id,
      def.rank,
    );
    atkBonus += Math.round(def.attackBonus * Math.max(0.5, scale));
    defBonus += Math.round(def.defenseBonus * Math.max(0.5, scale));
  }
  for (const item of equippedCatalogItems) {
    atkBonus += item.attackBonus ?? 0;
    defBonus += item.defenseBonus ?? 0;
    maxHpBonus += item.maxHpBonus ?? 0;
  }
  const combatMasteryLv = character.mastery?.combat?.level ?? 1;
  const moveMasteryLv = character.mastery?.movement?.level ?? 1;
  const move = getMovementTechniqueDef(character.equippedMovementTechnique ?? 'cloud-step');
  const spdBonus = Math.max(0, Math.floor(((character.physicalStats?.spd ?? 10) - 10) / 4));
  return {
    attackStat: character.attackStat + atkBonus + Math.max(0, (combatMasteryLv - 1) * 2),
    defenseStat: character.defenseStat + defBonus + Math.max(0, (combatMasteryLv - 1) * 1),
    evasionBonusPct: move.evasionBonusPct + Math.max(0, (moveMasteryLv - 1) * 2) + spdBonus,
    maxHpBonus,
  };
}

export function getEquippedCombatMoves(
  character: Pick<PlayerCharacter, 'equippedCombatTechniques'> &
    Partial<Pick<PlayerCharacter, 'realmIndex' | 'ownedTechniques' | 'techniquePieces' | 'imprintedTechniques'>>,
): CombatMove[] {
  const combatIds = (character.equippedCombatTechniques ?? ['move-azure-edge', 'move-iron-guard']).slice(0, 2);
  const owned = character.ownedTechniques ?? DEFAULT_OWNED_TECHNIQUES;
  const pieces = character.techniquePieces ?? {};
  const imprinted = character.imprintedTechniques ?? [];
  const realmIndex = character.realmIndex ?? 2;

  const equippedMoves: CombatMove[] = combatIds.map((id) => {
    const def = getCombatTechniqueDef(id);
    const scale = getTechniquePowerScale(
      { realmIndex, ownedTechniques: owned, techniquePieces: pieces, imprintedTechniques: imprinted },
      id,
      def.rank,
    );
    return {
      id: def.id,
      name: def.name,
      stance: def.stance,
      power: Math.max(20, Math.round(def.power * Math.max(0.6, scale))),
      element: def.element,
      qiCost: def.qiCost,
      description: def.summary,
    };
  });
  equippedMoves.push({
    id: 'move-basic-strike',
    name: 'Steady Strike (Basic)',
    stance: 'Edge',
    power: 45,
    element: 'Metal',
    qiCost: 0,
    description: 'Zero-Qi foundational Edge technique.',
  });
  return equippedMoves;
}

export function getEffectiveTravelSeconds(
  baseSeconds: number,
  character: Pick<PlayerCharacter, 'equippedMovementTechnique'> & {
    mastery?: Partial<MasteryState>;
  },
  mountSpeedBonusPct = 0,
): number {
  const move = getMovementTechniqueDef(character.equippedMovementTechnique ?? 'cloud-step');
  const masteryLv = character.mastery?.movement?.level ?? 1;
  const masteryMult = Math.max(0.8, 1 - Math.max(0, masteryLv - 1) * 0.03);
  const mountMult = Math.max(0.7, 1 - mountSpeedBonusPct / 100);
  return Math.max(3, Math.round(baseSeconds * move.travelTimeMult * masteryMult * mountMult));
}

export function recordMasteryXp(
  character: PlayerCharacter,
  track: MasteryTrackId,
  xpGain: number,
): { nextCharacter: PlayerCharacter; leveledUp: boolean; newLevel: number } {
  const current = character.mastery[track];
  let nextXp = current.xp + Math.max(0, xpGain);
  let nextLevel = current.level;
  let nextMax = current.maxXp;
  let leveledUp = false;

  while (nextXp >= nextMax) {
    nextXp -= nextMax;
    nextLevel += 1;
    nextMax = Math.round(nextMax * 1.45);
    leveledUp = true;
  }

  return {
    nextCharacter: {
      ...character,
      mastery: {
        ...character.mastery,
        [track]: {
          level: nextLevel,
          xp: nextXp,
          maxXp: nextMax,
        },
      },
    },
    leveledUp,
    newLevel: nextLevel,
  };
}

export function condenseQiAction(
  character: PlayerCharacter,
  solarWoodBonus = 0,
): { nextCharacter: PlayerCharacter; qiGained: number; cappedByVessel: boolean } {
  const rate = calculateQiGenerationRate(character, solarWoodBonus);
  const cultBonus = 1 + Math.max(0, (character.mastery?.cultivation?.level ?? 1) - 1) * 0.06;
  const gain = Math.max(8, Math.round(rate.qiPerCycle * 0.6 * cultBonus));
  const res = addUnifiedQiRespectingVesselCapacity(character, gain);
  const withMastery =
    res.qiAdded > 0
      ? recordMasteryXp(res.nextCharacter, 'cultivation', 6).nextCharacter
      : res.nextCharacter;
  return {
    nextCharacter: withMastery,
    qiGained: res.qiAdded,
    cappedByVessel: res.cappedByVessel,
  };
}

export function addItemToInventory(
  character: PlayerCharacter,
  itemId: string,
  amount = 1,
): PlayerCharacter {
  const existing = character.inventory.find((entry) => entry.itemId === itemId);
  const nextInventory = existing
    ? character.inventory.map((entry) =>
        entry.itemId === itemId ? { ...entry, quantity: entry.quantity + amount } : entry,
      )
    : [...character.inventory, { itemId, quantity: amount }];
  return { ...character, inventory: nextInventory };
}

export function equipInventoryItem(
  character: PlayerCharacter,
  item: EquipmentItemBonuses,
): { nextCharacter: PlayerCharacter; equipped: boolean; summary: string } {
  const slotKey: keyof EquipmentSlots =
    item.category === 'Weapon'
      ? 'weapon'
      : item.category === 'Armor'
        ? 'armor'
        : item.category === 'Accessory'
          ? 'accessory'
          : 'mount';
  const alreadyEquipped = character.equipment[slotKey] === item.id;
  if (alreadyEquipped) {
    return {
      nextCharacter: {
        ...character,
        equipment: { ...character.equipment, [slotKey]: null },
      },
      equipped: false,
      summary: `Unequipped ${item.name} from ${item.category} slot.`,
    };
  }
  const hasInBag = character.inventory.some((e) => e.itemId === item.id && e.quantity > 0);
  if (!hasInBag) {
    return {
      nextCharacter: character,
      equipped: false,
      summary: `${item.name} is not in your bag.`,
    };
  }
  return {
    nextCharacter: {
      ...character,
      equipment: { ...character.equipment, [slotKey]: item.id },
    },
    equipped: true,
    summary: `Equipped ${item.name} in ${item.category} slot.`,
  };
}

export function useInventoryConsumable(
  character: PlayerCharacter,
  item: ConsumableItemEffects,
): { nextCharacter: PlayerCharacter; used: boolean; summary: string } {
  const entry = character.inventory.find((e) => e.itemId === item.id);
  if (!entry || entry.quantity <= 0) {
    return {
      nextCharacter: character,
      used: false,
      summary: `No ${item.name} remaining in inventory.`,
    };
  }
  const nextInventory = character.inventory
    .map((e) => (e.itemId === item.id ? { ...e, quantity: e.quantity - 1 } : e))
    .filter((e) => e.quantity > 0);

  let nextChar: PlayerCharacter = {
    ...character,
    inventory: nextInventory,
    pillToxicity: Math.max(0, Math.min(100, character.pillToxicity + (item.toxicityDelta ?? 0))),
    daoHeart: Math.max(0, Math.min(100, character.daoHeart + (item.daoHeartDelta ?? 0))),
  };
  let qiDelta = 0;
  if ((item.qiRestore ?? 0) > 0) {
    const res = addUnifiedQiRespectingVesselCapacity(nextChar, item.qiRestore ?? 0);
    nextChar = res.nextCharacter;
    qiDelta = res.qiAdded;
  }

  return {
    nextCharacter: nextChar,
    used: true,
    summary: `Used ${item.name}${qiDelta > 0 ? ` (+${qiDelta} Qi)` : ''}${
      (item.toxicityDelta ?? 0) < 0 ? ` (${item.toxicityDelta} Toxicity)` : ''
    }.`,
  };
}

export function completeAcademyLesson(
  character: PlayerCharacter,
  lesson: {
    id: string;
    title: string;
    stoneCost: number;
    insightGain: number;
    minRealmIndex: number;
    prereqLessonId?: string;
    perkId?: string;
    perkLabel?: string;
    bonusLabel?: string;
  },
): { nextCharacter: PlayerCharacter; completed: boolean; summary: string } {
  if (character.completedLessons.includes(lesson.id)) {
    return {
      nextCharacter: character,
      completed: false,
      summary: `${lesson.title} already mastered.`,
    };
  }
  if (lesson.prereqLessonId && !character.completedLessons.includes(lesson.prereqLessonId)) {
    return {
      nextCharacter: character,
      completed: false,
      summary: `Master Lesson 1 in this discipline before studying ${lesson.title}.`,
    };
  }
  if (character.realmIndex < lesson.minRealmIndex) {
    return {
      nextCharacter: character,
      completed: false,
      summary: `Requires Realm ${lesson.minRealmIndex} to study ${lesson.title}.`,
    };
  }
  if (character.spiritStones < lesson.stoneCost) {
    return {
      nextCharacter: character,
      completed: false,
      summary: `Needs ${lesson.stoneCost} Spirit Stones to attend ${lesson.title}.`,
    };
  }

  const insightCap = getRealmInsightCap(character.realmIndex);
  const nextInsight = Math.min(insightCap, character.insight + lesson.insightGain);
  const nextPerks =
    lesson.perkId && !(character.unlockedPerks ?? []).includes(lesson.perkId)
      ? [...(character.unlockedPerks ?? []), lesson.perkId]
      : character.unlockedPerks ?? [];

  let next: PlayerCharacter = {
    ...character,
    spiritStones: character.spiritStones - lesson.stoneCost,
    insight: nextInsight,
    completedLessons: [...character.completedLessons, lesson.id],
    unlockedPerks: nextPerks,
  };

  if (lesson.id === 'acad-meridian-1') {
    next = {
      ...next,
      vessel: {
        ...next.vessel,
        circulationEfficiency: Number(Math.min(0.98, next.vessel.circulationEfficiency + 0.02).toFixed(2)),
      },
    };
  } else if (lesson.id === 'acad-meridian-2') {
    next = {
      ...next,
      vessel: {
        ...next.vessel,
        stability: Math.min(100, next.vessel.stability + 4),
      },
    };
  } else if (lesson.id === 'acad-combat-1') {
    next = {
      ...next,
      attackStat: next.attackStat + 2,
      physicalStats: { ...next.physicalStats, str: Math.min(getRealmStatCap(next.realmIndex), next.physicalStats.str + 2) },
    };
  } else if (lesson.id === 'acad-combat-2') {
    next = {
      ...next,
      defenseStat: next.defenseStat + 2,
      physicalStats: { ...next.physicalStats, def: Math.min(getRealmStatCap(next.realmIndex), next.physicalStats.def + 2) },
    };
  } else if (lesson.id === 'acad-elem-1') {
    next = { ...next, qiPurity: Math.min(100, next.qiPurity + 2) };
  } else if (lesson.id === 'acad-elem-2') {
    next = { ...next, pillToxicity: Math.max(0, next.pillToxicity - 6) };
  } else if (lesson.id === 'acad-dao-1') {
    next = { ...next, daoHeart: Math.min(100, next.daoHeart + 3) };
  } else if (lesson.id === 'acad-dao-2') {
    next = { ...next, soulStrength: next.soulStrength + 2 };
  }

  return {
    nextCharacter: next,
    completed: true,
    summary: `Mastered ${lesson.title}: +${nextInsight - character.insight} Insight${
      lesson.perkLabel ? ` · Unlocked ${lesson.perkLabel}` : lesson.bonusLabel ? ` · ${lesson.bonusLabel}` : ''
    }.`,
  };
}

export function grantTechniquePiece(
  character: PlayerCharacter,
  techniqueId: string,
  amount = 1,
): PlayerCharacter {
  const prevCount = character.techniquePieces[techniqueId] ?? 0;
  return {
    ...character,
    techniquePieces: {
      ...character.techniquePieces,
      [techniqueId]: Math.min(4, prevCount + amount),
    },
  };
}

export function getRootQiMultiplier(rootType: RootType): number {
  switch (rootType) {
    case 'Heavenly':
      return 1.5;
    case 'Dual':
      return 1.25;
    case 'Triple':
      return 1.0;
    case 'Quad':
      return 0.85;
    case 'Pseudo':
      return 0.7;
    case 'Mutant':
      return 1.2;
  }
}

export function computeRefinementEfficiency(
  character: Pick<
    PlayerCharacter,
    'dantianLevel' | 'meridianLevel' | 'activeMethodId' | 'primaryPath' | 'instabilityTicks'
  > & { secondaryMethodId?: CultivationMethodId | null; vessel?: Partial<CultivationVessel> },
): number {
  const method = getMethodDef(character.activeMethodId ?? 'azure-cloud');
  const secondary = character.secondaryMethodId ? getMethodDef(character.secondaryMethodId) : null;
  const dantian = character.dantianLevel ?? 2;
  const meridian = character.meridianLevel ?? 2;
  const base =
    0.76 +
    dantian * 0.02 +
    meridian * 0.015 +
    method.refinementBonus +
    (secondary ? secondary.refinementBonus * 0.5 : 0);
  const pathBonus = character.primaryPath === 'qi' ? 0.05 : 0;
  const strainPenalty = (character.vessel?.strain ?? 0) >= 40 ? 0.06 : 0;
  const instabilityPenalty = (character.instabilityTicks ?? 0) > 0 ? 0.08 : 0;
  return Number(
    Math.max(0.65, Math.min(0.96, base + pathBonus - strainPenalty - instabilityPenalty)).toFixed(2),
  );
}

export function computeFoundationQuality(
  character: Pick<
    PlayerCharacter,
    'dantianLevel' | 'meridianLevel' | 'bodyLevel' | 'soulStrength' | 'qiPurity' | 'instabilityTicks'
  >,
): FoundationQualityGrade {
  if ((character.instabilityTicks ?? 0) > 0) return 'Flawed';
  const score =
    (character.dantianLevel ?? 1) * 8 +
    (character.meridianLevel ?? 1) * 8 +
    (character.bodyLevel ?? 1) * 6 +
    Math.round((character.soulStrength ?? 20) * 0.4) +
    Math.round((character.qiPurity ?? 70) * 0.35);

  if (score >= 120) return 'Perfect';
  if (score >= 95) return 'Excellent';
  if (score >= 70) return 'Solid';
  if (score >= 45) return 'Ordinary';
  return 'Flawed';
}

export function computeVesselCapacity(
  realmIndex: number,
  natureId: VesselNatureId,
  dantianLevel: number,
  expansionBonus = 0,
  bodyLevel = 2,
): number {
  const realm = getRealmDef(realmIndex);
  const nature = getVesselNatureDef(natureId);
  const bodyBonus = Math.max(0, bodyLevel - 1) * 25;
  const baseCap = Math.round(realm.qiRequired * 2.1 + dantianLevel * 60 + bodyBonus + expansionBonus);
  return Math.max(realm.qiRequired + 100, Math.round(baseCap * nature.capacityMult));
}

export function deriveVesselState(
  vessel: Pick<CultivationVessel, 'strain' | 'stability'>,
  instabilityTicks: number,
  isActivelyCultivating = false,
): VesselState {
  if (instabilityTicks > 0 || vessel.strain >= 35 || vessel.stability < 35) {
    return 'strained';
  }
  if (isActivelyCultivating) return 'gathering';
  return 'stable';
}

export function normalizeCharacter(raw: Partial<PlayerCharacter>): PlayerCharacter {
  const now = Date.now();
  const realmIndex = raw.realmIndex ?? 2;
  const dantianLevel = raw.dantianLevel ?? 2;
  const meridianLevel = raw.meridianLevel ?? 2;
  const bodyLevel = raw.bodyLevel ?? 2;
  const vesselNature: VesselNatureId = 'primal';
  const vesselOrigin: VesselOriginId = raw.vessel?.origin ?? 'innate';
  const natureDef = getVesselNatureDef(vesselNature);

  const defaultVessel: CultivationVessel = {
    id: raw.vessel?.id ?? 'vessel-primary',
    nature: vesselNature,
    origin: vesselOrigin,
    quality: raw.vessel?.quality ?? 'Solid',
    realmEvolution: getVesselEvolutionStage(realmIndex),
    capacity:
      raw.vessel?.capacity ??
      computeVesselCapacity(realmIndex, vesselNature, dantianLevel, 0, bodyLevel),
    stability: raw.vessel?.stability ?? Math.min(100, 82 + natureDef.stabilityBonus),
    refinementEfficiency: raw.vessel?.refinementEfficiency ?? 0.86,
    circulationEfficiency:
      raw.vessel?.circulationEfficiency ?? Number(Math.min(0.98, 0.72 + meridianLevel * 0.03).toFixed(2)),
    resonance: raw.vessel?.resonance ?? 'Balanced',
    traits: raw.vessel?.traits ?? ['Clear Circulation'],
    development: raw.vessel?.development ?? {
      expansion: 42,
      refinement: 56,
      stabilization: 64,
      circulation: 48,
      resonance: 34,
    },
    strain: raw.vessel?.strain ?? 0,
    state: raw.vessel?.state ?? 'stable',
    history: raw.vessel?.history ?? [
      {
        id: 'vh-awakening',
        title: 'Vessel Awakened',
        detail: `${getVesselEvolutionStage(realmIndex)} stabilized during Qi Gathering.`,
      },
    ],
  };

  const ownedTechniques =
    raw.ownedTechniques && raw.ownedTechniques.length > 0
      ? raw.ownedTechniques
      : [...DEFAULT_OWNED_TECHNIQUES];

  const defaultTechMastery: Record<string, MasteryTrackProgress> = {
    'azure-cloud': { level: 3, xp: 20, maxXp: 100 },
    'move-azure-edge': { level: 2, xp: 40, maxXp: 100 },
    'move-iron-guard': { level: 2, xp: 30, maxXp: 100 },
    'cloud-step': { level: 2, xp: 50, maxXp: 100 },
  };

  const base: PlayerCharacter = {
    name: raw.name ?? 'Lin Xuan',
    origin: raw.origin ?? 'Fallen Clan Heir',
    rootType: raw.rootType ?? 'Dual',
    rootElements: raw.rootElements ?? ['Wood', 'Water'],
    physique: raw.physique ?? 'Clear Spirit Meridian',
    physiqueBoon: raw.physiqueBoon ?? '+10% Seclusion Qi flow',
    physiqueBurden: raw.physiqueBurden ?? 'Slower recovery from Poison',
    fateCard: raw.fateCard ?? 'Unbroken Lantern',
    majorDao: raw.majorDao ?? 'Dao of Sword & Stillness',
    minorDao: raw.minorDao ?? null,
    realmIndex,
    subStage: raw.subStage ?? 7,
    qi: raw.qi ?? 420,
    rawQi: raw.rawQi ?? 0,
    refinementEfficiency: raw.refinementEfficiency ?? 0.86,
    qiPurity: raw.qiPurity ?? 82,
    dantianLevel,
    meridianLevel,
    unlockedMeridians:
      raw.unlockedMeridians && raw.unlockedMeridians.length > 0
        ? raw.unlockedMeridians
        : [...DEFAULT_UNLOCKED_MERIDIAN_GROUPS],
    bodyLevel,
    physicalStats: raw.physicalStats ?? {
      str: 18,
      def: 16,
      spd: 14,
      dex: 16,
    },
    soulStrength: raw.soulStrength ?? 28,
    foundationQuality: raw.foundationQuality ?? 'Solid',
    vessel: defaultVessel,
    activeMethodId: raw.activeMethodId ?? 'azure-cloud',
    secondaryMethodId:
      raw.secondaryMethodId !== undefined
        ? raw.secondaryMethodId === (raw.activeMethodId ?? 'azure-cloud')
          ? null
          : raw.secondaryMethodId
        : 'verdant-wood',
    equippedCombatTechniques:
      raw.equippedCombatTechniques && raw.equippedCombatTechniques.length > 0
        ? raw.equippedCombatTechniques.slice(0, 2)
        : ['move-azure-edge', 'move-iron-guard'],
    equippedMovementTechnique: raw.equippedMovementTechnique ?? 'cloud-step',
    ownedTechniques,
    techniqueMastery: {
      ...defaultTechMastery,
      ...(raw.techniqueMastery ?? {}),
    },
    imprintedTechniques: raw.imprintedTechniques ?? [],
    activeLocationId: raw.activeLocationId ?? 'sect-vein',
    activeFocus: 'qi-gathering',
    primaryPath: raw.primaryPath ?? null,
    secondaryPath: raw.secondaryPath ?? null,
    instabilityTicks: raw.instabilityTicks ?? 0,
    lastActiveAt: raw.lastActiveAt ?? now,
    insight: raw.insight ?? 120,
    yearsLeft: raw.yearsLeft ?? 98,
    daoHeart: raw.daoHeart ?? 74,
    merit: raw.merit ?? 18,
    sin: raw.sin ?? 4,
    pillToxicity: raw.pillToxicity ?? 8,
    spiritStones: raw.spiritStones ?? 165,
    contribution: raw.contribution ?? 340,
    heavenJade: raw.heavenJade ?? 0,
    sectName: raw.sectName ?? 'Azure Cloud Sword Pavilion',
    sectRank: raw.sectRank ?? 'Inner Disciple',
    sectQiVeinBonus: raw.sectQiVeinBonus ?? 0.12,
    currentNodeId: raw.currentNodeId ?? 'node-azure-gate',
    daoIntent: raw.daoIntent ?? { mercy: 18, order: 24, bond: -22 },
    dailyPracticeDone: raw.dailyPracticeDone ?? false,
    herbPlotsReady: raw.herbPlotsReady ?? 2,
    craftMastery: raw.craftMastery ?? {
      alchemy: 2,
      forging: 2,
      formation: 1,
      talisman: 1,
      herbGarden: 2,
    },
    attackStat: raw.attackStat ?? 42,
    defenseStat: raw.defenseStat ?? 34,
    maxHp: raw.maxHp ?? 285,
    breakthroughHistory: raw.breakthroughHistory ?? [
      {
        id: 'bh-init-2',
        title: 'Qi Gathering Stage 7',
        outcome: 'success',
        chanceUsed: 84,
        detail: 'Condensed refined Wood & Water Qi along the Sect Spirit Vein (+12 Years).',
      },
      {
        id: 'bh-init-1',
        title: 'Ascended to Qi Gathering',
        outcome: 'success',
        chanceUsed: 88,
        detail: 'Completed the Mortal Tempering Body Trial and awakened your Vessel.',
      },
    ],
    inventory:
      raw.inventory && raw.inventory.length > 0
        ? raw.inventory
        : [
            { itemId: 'item-healing-pill', quantity: 2 },
            { itemId: 'item-purify-decoction', quantity: 1 },
            { itemId: 'item-common-herbs', quantity: 3 },
            { itemId: 'item-iron-sword', quantity: 1 },
            { itemId: 'item-leather-vest', quantity: 1 },
          ],
    equipment: {
      weapon: raw.equipment?.weapon ?? null,
      armor: raw.equipment?.armor ?? null,
      accessory: raw.equipment?.accessory ?? null,
      mount: raw.equipment?.mount ?? null,
    },
    mastery: {
      cultivation: raw.mastery?.cultivation ?? { level: 1, xp: 36, maxXp: 120 },
      combat: raw.mastery?.combat ?? { level: 1, xp: 24, maxXp: 100 },
      movement: raw.mastery?.movement ?? { level: 1, xp: 18, maxXp: 80 },
      body: raw.mastery?.body ?? { level: 1, xp: 15, maxXp: 50 },
    },
    techniquePieces: raw.techniquePieces ?? {
      'silent-moon': 2,
      'move-gale-slash': 4,
      'lotus-ripple': 2,
      'blood-eclipse': 1,
      'move-asura-cleave': 1,
    },
    completedLessons: raw.completedLessons ?? [],
    unlockedPerks: raw.unlockedPerks ?? [],
  };

  const eff = computeRefinementEfficiency(base);
  const fQuality = computeFoundationQuality(base);
  base.refinementEfficiency = eff;
  base.foundationQuality = fQuality;
  base.vessel = {
    ...base.vessel,
    refinementEfficiency: eff,
    realmEvolution: getVesselEvolutionStage(base.realmIndex),
    state: deriveVesselState(base.vessel, base.instabilityTicks),
  };

  return base;
}

export function getActiveDaoFragments(intent: DaoIntentAxes): { name: string; effect: string }[] {
  const fragments: { name: string; effect: string }[] = [];
  if (intent.mercy >= 20 && intent.bond >= 20) {
    fragments.push({ name: 'Dao of Shelter', effect: 'Healing auras; allies share damage' });
  }
  if (intent.mercy <= -20 && intent.order <= -20) {
    fragments.push({ name: 'Dao of the Wolf', effect: 'Bonus damage against wounded foes; high Sin cost' });
  }
  if (intent.order >= 20 && intent.bond <= -20) {
    fragments.push({ name: 'Dao of Stillness', effect: 'Doubles Stillness seclusion bonus (+20% Qi)' });
  }
  if (intent.mercy >= 20 && intent.order <= -20) {
    fragments.push({ name: 'Dao of the Wandering Cloud', effect: 'Faster Journey; clean escapes from ambush' });
  }
  return fragments;
}

/**
 * Q_g = B_q * M * R * S + meridians
 */
export function calculateQiGenerationRate(
  character: Pick<
    PlayerCharacter,
    | 'realmIndex'
    | 'rootType'
    | 'rootElements'
    | 'activeMethodId'
    | 'activeLocationId'
    | 'sectQiVeinBonus'
    | 'instabilityTicks'
  > & {
    secondaryMethodId?: CultivationMethodId | null;
    insight?: number;
    ownedTechniques?: string[];
    techniquePieces?: Record<string, number>;
    imprintedTechniques?: string[];
    unlockedPerks?: string[];
    vessel?: Partial<CultivationVessel>;
    unlockedMeridians?: MeridianGroupId[];
  },
  solarWoodBonus = 0,
): {
  baseBq: number;
  locationMult: number;
  methodMult: number;
  rootMult: number;
  situationalMult: number;
  qiPerCycle: number;
} {
  const baseBq = 12 + (character.realmIndex - 1) * 6;
  const method = getMethodDef(character.activeMethodId ?? 'azure-cloud');
  const secondary = character.secondaryMethodId ? getMethodDef(character.secondaryMethodId) : null;
  const owned = character.ownedTechniques ?? DEFAULT_OWNED_TECHNIQUES;
  const pieces = character.techniquePieces ?? {};
  const imprinted = character.imprintedTechniques ?? [];

  const mainScale = getTechniquePowerScale(
    { realmIndex: character.realmIndex, ownedTechniques: owned, techniquePieces: pieces, imprintedTechniques: imprinted },
    method.id,
    method.rank,
  );
  const secondaryContribution =
    secondary && secondary.id !== method.id
      ? Math.max(0, (secondary.qiMultiplier - 1) * 0.5) +
        (secondary.favoredElement !== 'Balanced' &&
        character.rootElements.includes(secondary.favoredElement)
          ? 0.04
          : 0.02)
      : 0;

  const effectiveMethodMult = Number(
    (method.qiMultiplier * Math.max(0.7, mainScale) + secondaryContribution).toFixed(2),
  );

  const rootMult = getRootQiMultiplier(character.rootType);

  const methodSynergy =
    method.favoredElement !== 'Balanced' && character.rootElements.includes(method.favoredElement)
      ? 1.1
      : 1.0;

  const unlocked = character.unlockedMeridians ?? DEFAULT_UNLOCKED_MERIDIAN_GROUPS;
  const meridianBonus = MERIDIAN_NODES.reduce((sum, node) => {
    if (!unlocked.includes(node.groupId)) return sum;
    return sum + (node.side === 'right' ? 0 : node.qiCycleBonus * 0.5);
  }, 0);

  const sectBonus = character.sectQiVeinBonus;
  const insightBonus = getInsightCultivationBonusPct(character.insight ?? 0) / 100;
  const perkBonus = character.unlockedPerks?.includes('perk-meridian-efficiency') ? 0.05 : 0;
  const strainPenalty = (character.vessel?.strain ?? 0) >= 35 ? 0.8 : 1.0;
  const instabilityFactor = (character.instabilityTicks ?? 0) > 0 ? 0.75 : 1.0;

  const situationalMult = Number(
    (
      (1 + sectBonus + solarWoodBonus + insightBonus + perkBonus) *
      methodSynergy *
      strainPenalty *
      instabilityFactor
    ).toFixed(2),
  );

  const qiPerCycle = Math.max(
    4,
    Math.round(baseBq * effectiveMethodMult * rootMult * situationalMult + meridianBonus),
  );

  return {
    baseBq,
    locationMult: 1.0,
    methodMult: effectiveMethodMult,
    rootMult,
    situationalMult,
    qiPerCycle,
  };
}

export function addUnifiedQiRespectingVesselCapacity(
  character: PlayerCharacter,
  incomingQi: number,
): { nextCharacter: PlayerCharacter; qiAdded: number; cappedByVessel: boolean } {
  const availableSpace = Math.max(0, character.vessel.capacity - character.qi);
  const qiAdded = Math.min(incomingQi, availableSpace);
  const cappedByVessel = qiAdded < incomingQi;
  const purityGain = character.activeFocus === 'qi-refinement' && qiAdded > 0 ? 1 : 0;

  return {
    nextCharacter: {
      ...character,
      qi: character.qi + qiAdded,
      rawQi: 0,
      qiPurity: Math.min(100, character.qiPurity + purityGain),
      vessel: {
        ...character.vessel,
        state: 'gathering',
        development: {
          ...character.vessel.development,
          expansion: Math.min(100, character.vessel.development.expansion + (qiAdded > 0 ? 2 : 0)),
          circulation: Math.min(100, character.vessel.development.circulation + (qiAdded > 0 ? 2 : 0)),
        },
      },
    },
    qiAdded,
    cappedByVessel,
  };
}

export function unlockMeridianChannel(
  character: PlayerCharacter,
  groupId: MeridianGroupId,
): { nextCharacter: PlayerCharacter; unlocked: boolean; summary: string } {
  const current = character.unlockedMeridians ?? [...DEFAULT_UNLOCKED_MERIDIAN_GROUPS];
  if (current.includes(groupId)) {
    return {
      nextCharacter: character,
      unlocked: false,
      summary: 'Meridian channel is already open and circulating Qi.',
    };
  }

  const def = MERIDIAN_NODES.find((n) => n.groupId === groupId);
  if (!def) {
    return { nextCharacter: character, unlocked: false, summary: 'Unknown meridian gate.' };
  }

  if (character.insight < def.unlockCostInsight || character.spiritStones < def.unlockCostStones) {
    return {
      nextCharacter: character,
      unlocked: false,
      summary: `Needs ${def.unlockCostInsight} Insight & ${def.unlockCostStones} Spirit Stones to open ${def.name.replace(/ \((Left|Right).*?\)/, '')}.`,
    };
  }

  const nextUnlocked = [...current, groupId];
  const nextFlow = Number(
    Math.min(0.98, character.vessel.circulationEfficiency + def.flowBonusPct / 100).toFixed(2),
  );
  const nextVessel: CultivationVessel = {
    ...character.vessel,
    circulationEfficiency: nextFlow,
    development: {
      ...character.vessel.development,
      circulation: Math.min(100, character.vessel.development.circulation + 20),
    },
  };

  const nextChar: PlayerCharacter = {
    ...character,
    insight: character.insight - def.unlockCostInsight,
    spiritStones: character.spiritStones - def.unlockCostStones,
    meridianLevel: character.meridianLevel + 1,
    unlockedMeridians: nextUnlocked,
    vessel: nextVessel,
  };
  nextChar.refinementEfficiency = computeRefinementEfficiency(nextChar);
  nextChar.vessel.refinementEfficiency = nextChar.refinementEfficiency;
  nextChar.foundationQuality = computeFoundationQuality(nextChar);

  const label = def.name.replace(/ \((Left|Right).*?\)/, '');
  return {
    nextCharacter: nextChar,
    unlocked: true,
    summary: `Unblocked ${label} (${def.hanzi}): +${def.flowBonusPct}% Circulation Flow & live Qi streaming.`,
  };
}

export function addRawQiRespectingVesselCapacity(
  character: PlayerCharacter,
  incomingRawQi: number,
): { nextCharacter: PlayerCharacter; rawAdded: number; cappedByVessel: boolean } {
  const totalStored = character.qi + character.rawQi;
  const availableSpace = Math.max(0, character.vessel.capacity - totalStored);
  const rawAdded = Math.min(incomingRawQi, availableSpace);
  const cappedByVessel = rawAdded < incomingRawQi;

  return {
    nextCharacter: {
      ...character,
      rawQi: character.rawQi + rawAdded,
      vessel: {
        ...character.vessel,
        state: 'gathering',
        development: {
          ...character.vessel.development,
          expansion: Math.min(100, character.vessel.development.expansion + (rawAdded > 0 ? 3 : 0)),
        },
      },
    },
    rawAdded,
    cappedByVessel,
  };
}

export function refineRawQi(character: PlayerCharacter): {
  nextCharacter: PlayerCharacter;
  refinedGained: number;
  lostQi: number;
  purityGain: number;
  strainDelta: number;
} {
  if (character.rawQi <= 0) {
    return {
      nextCharacter: character,
      refinedGained: 0,
      lostQi: 0,
      purityGain: 0,
      strainDelta: 0,
    };
  }
  const eff = computeRefinementEfficiency(character);
  const refinedGained = Math.max(1, Math.round(character.rawQi * eff));
  const lostQi = Math.max(0, character.rawQi - refinedGained);
  const purityGain = character.rawQi >= 20 ? 1 : 0;
  const nextPurity = Math.min(100, (character.qiPurity ?? 80) + purityGain);

  // Excessive single-surge refinement (>35% of Vessel capacity) adds slight temporary strain
  const surgeRatio = character.rawQi / Math.max(1, character.vessel.capacity);
  const strainDelta = surgeRatio > 0.35 ? 10 : 0;
  const nextStrain = Math.min(100, character.vessel.strain + strainDelta);
  const nextStability = Math.max(10, character.vessel.stability - (strainDelta > 0 ? 4 : 0));

  const nextVessel: CultivationVessel = {
    ...character.vessel,
    refinementEfficiency: eff,
    strain: nextStrain,
    stability: nextStability,
    development: {
      ...character.vessel.development,
      refinement: Math.min(100, character.vessel.development.refinement + 8),
    },
    state: deriveVesselState({ strain: nextStrain, stability: nextStability }, character.instabilityTicks),
  };

  const updated: PlayerCharacter = {
    ...character,
    rawQi: 0,
    qi: Math.min(character.vessel.capacity, character.qi + refinedGained),
    refinementEfficiency: eff,
    qiPurity: nextPurity,
    vessel: nextVessel,
  };
  updated.foundationQuality = computeFoundationQuality(updated);

  return {
    nextCharacter: updated,
    refinedGained,
    lostQi,
    purityGain,
    strainDelta,
  };
}

export function commitVesselDevelopmentMilestone(
  character: PlayerCharacter,
  track: VesselDevelopmentTrack,
): { nextCharacter: PlayerCharacter; upgraded: boolean; summary: string } {
  const currentProgress = character.vessel.development[track] ?? 0;
  if (currentProgress < 100) {
    return {
      nextCharacter: character,
      upgraded: false,
      summary: `${track} progress is at ${currentProgress}/100. Continue cultivating to reach milestone readiness.`,
    };
  }

  let nextVessel: CultivationVessel = {
    ...character.vessel,
    development: {
      ...character.vessel.development,
      [track]: 0,
    },
    history: [...character.vessel.history],
  };

  let summary = '';
  const qualityOrder: FoundationQualityGrade[] = [
    'Flawed',
    'Ordinary',
    'Solid',
    'Excellent',
    'Perfect',
  ];

  if (track === 'expansion') {
    nextVessel.capacity += 180;
    summary = `Expanded Vessel Capacity to ${nextVessel.capacity}.`;
  } else if (track === 'refinement') {
    nextVessel.refinementEfficiency = Number(
      Math.min(0.96, nextVessel.refinementEfficiency + 0.02).toFixed(2),
    );
    const curIdx = qualityOrder.indexOf(nextVessel.quality);
    if (curIdx >= 0 && curIdx < qualityOrder.length - 1) {
      nextVessel.quality = qualityOrder[curIdx + 1];
    }
    summary = `Refined Vessel lattice to ${nextVessel.quality} Quality (${Math.round(nextVessel.refinementEfficiency * 100)}% eff).`;
  } else if (track === 'stabilization') {
    nextVessel.stability = Math.min(100, nextVessel.stability + 8);
    nextVessel.strain = Math.max(0, nextVessel.strain - 20);
    summary = `Stabilized Vessel core to ${nextVessel.stability}/100 Stability.`;
  } else if (track === 'circulation') {
    nextVessel.circulationEfficiency = Number(
      Math.min(0.98, nextVessel.circulationEfficiency + 0.03).toFixed(2),
    );
    summary = `Cleared Vessel circulation channels to ${Math.round(nextVessel.circulationEfficiency * 100)}%.`;
  } else {
    if (!nextVessel.traits.includes('Harmonized Conduit')) {
      nextVessel.traits = [...nextVessel.traits, 'Harmonized Conduit'];
    }
    summary = 'Deepened Vessel Resonance and unlocked Harmonized Conduit trait.';
  }

  nextVessel.history = [
    {
      id: `vh-${Date.now()}`,
      title: `Vessel ${track.charAt(0).toUpperCase() + track.slice(1)} Milestone`,
      detail: summary,
    },
    ...nextVessel.history.slice(0, 11),
  ];
  nextVessel.state = deriveVesselState(nextVessel, character.instabilityTicks);

  return {
    nextCharacter: {
      ...character,
      refinementEfficiency: nextVessel.refinementEfficiency,
      vessel: nextVessel,
    },
    upgraded: true,
    summary,
  };
}

export function selectVesselNature(
  character: PlayerCharacter,
  natureId: VesselNatureId,
): PlayerCharacter {
  const def = getVesselNatureDef(natureId);
  const nextCap = computeVesselCapacity(character.realmIndex, natureId, character.dantianLevel);
  const nextStability = Math.min(100, Math.max(40, 82 + def.stabilityBonus));
  const nextVessel: CultivationVessel = {
    ...character.vessel,
    nature: natureId,
    capacity: nextCap,
    stability: nextStability,
    resonance: def.favoredElement,
    history: [
      {
        id: `vh-${Date.now()}`,
        title: `Attuned to ${def.name}`,
        detail: def.tagline,
      },
      ...character.vessel.history.slice(0, 11),
    ],
  };
  const updated = { ...character, vessel: nextVessel };
  const eff = computeRefinementEfficiency(updated);
  updated.refinementEfficiency = eff;
  updated.vessel.refinementEfficiency = eff;
  return updated;
}

export function trainFoundationComponent(
  character: PlayerCharacter,
  component: 'dantian' | 'meridians' | 'body' | 'soul',
): {
  nextCharacter: PlayerCharacter;
  applied: boolean;
  summary: string;
} {
  const stoneCost = 18;
  if (character.spiritStones < stoneCost) {
    return {
      nextCharacter: character,
      applied: false,
      summary: `Requires ${stoneCost} Spirit Stones to temper your ${component}.`,
    };
  }

  let next = {
    ...character,
    spiritStones: character.spiritStones - stoneCost,
    vessel: {
      ...character.vessel,
      development: { ...character.vessel.development },
    },
  };

  let label = '';
  if (component === 'dantian') {
    next.dantianLevel += 1;
    next.qiPurity = Math.min(100, next.qiPurity + 2);
    next.vessel.capacity += 60;
    next.vessel.development.expansion = Math.min(100, next.vessel.development.expansion + 18);
    label = `Expanded Dantian to Lv.${next.dantianLevel} (+60 Vessel Capacity, +2% Qi Purity).`;
  } else if (component === 'meridians') {
    next.meridianLevel += 1;
    next.vessel.circulationEfficiency = Number(
      Math.min(0.98, next.vessel.circulationEfficiency + 0.02).toFixed(2),
    );
    next.vessel.development.circulation = Math.min(100, next.vessel.development.circulation + 20);
    label = `Cleared Meridians to Lv.${next.meridianLevel} (+2% Circulation Efficiency).`;
  } else if (component === 'body') {
    next.bodyLevel += 1;
    next.maxHp += 18;
    next.attackStat += 2;
    next.defenseStat += 3;
    next.vessel.stability = Math.min(100, next.vessel.stability + 2);
    next.vessel.development.stabilization = Math.min(100, next.vessel.development.stabilization + 12);
    label = `Tempered Physical Body to Lv.${next.bodyLevel} (+18 Vitality, +2 Vessel Stability).`;
  } else {
    next.soulStrength += 5;
    next.daoHeart = Math.min(100, next.daoHeart + 3);
    next.vessel.development.resonance = Math.min(100, next.vessel.development.resonance + 18);
    label = `Fortified Soul Strength to ${next.soulStrength} (+3 Dao Heart, +Resonance progress).`;
  }

  const eff = computeRefinementEfficiency(next);
  next.refinementEfficiency = eff;
  next.vessel.refinementEfficiency = eff;
  next.foundationQuality = computeFoundationQuality(next);
  next.vessel.quality =
    next.foundationQuality === 'Perfect' || next.foundationQuality === 'Excellent'
      ? next.foundationQuality
      : next.vessel.quality;

  return {
    nextCharacter: next,
    applied: true,
    summary: label,
  };
}

export function recoverCultivationInstability(character: PlayerCharacter): PlayerCharacter {
  const nextStability = Math.min(100, character.vessel.stability + 12);
  const nextStrain = Math.max(0, character.vessel.strain - 25);
  const nextTicks = Math.max(0, (character.instabilityTicks ?? 0) - 1);

  const next: PlayerCharacter = {
    ...character,
    instabilityTicks: nextTicks,
    daoHeart: Math.min(100, character.daoHeart + 6),
    soulStrength: character.soulStrength + 1,
    vessel: {
      ...character.vessel,
      stability: nextStability,
      strain: nextStrain,
      state: deriveVesselState({ strain: nextStrain, stability: nextStability }, nextTicks),
      development: {
        ...character.vessel.development,
        stabilization: Math.min(100, character.vessel.development.stabilization + 12),
      },
    },
  };
  const eff = computeRefinementEfficiency(next);
  next.refinementEfficiency = eff;
  next.vessel.refinementEfficiency = eff;
  next.foundationQuality = computeFoundationQuality(next);
  return next;
}

export function calculateOfflineCultivation(
  character: PlayerCharacter,
  elapsedSeconds: number,
  solarWoodBonus = 0,
  maxOfflineSeconds = 8 * 3600,
): {
  effectiveSeconds: number;
  rawQiGained: number;
  refinedQiGained: number;
  insightGained: number;
  daoHeartGain: number;
} {
  const clamped = Math.max(0, Math.min(maxOfflineSeconds, Math.floor(elapsedSeconds)));
  if (clamped < 30) {
    return {
      effectiveSeconds: 0,
      rawQiGained: 0,
      refinedQiGained: 0,
      insightGained: 0,
      daoHeartGain: 0,
    };
  }

  const cycles = clamped / 30;
  const rate = calculateQiGenerationRate(character, solarWoodBonus);
  const capacityRemaining = Math.max(0, character.vessel.capacity - (character.qi + character.rawQi));
  const rawUncapped = Math.max(1, Math.round(rate.qiPerCycle * cycles * 0.35));
  const rawQiGained = Math.min(rawUncapped, capacityRemaining);
  const insightCap = getRealmInsightCap(character.realmIndex);
  const insightGained = Math.min(
    Math.max(0, insightCap - character.insight),
    Math.floor(cycles * 0.2),
  );

  return {
    effectiveSeconds: clamped,
    rawQiGained,
    refinedQiGained: 0,
    insightGained,
    daoHeartGain: 0,
  };
}

export function calculateSeclusionPayout(
  character: Pick<PlayerCharacter, 'rootType' | 'sectQiVeinBonus' | 'daoIntent' | 'daoHeart'> &
    Partial<
      Pick<
        PlayerCharacter,
        | 'activeMethodId'
        | 'secondaryMethodId'
        | 'equippedCombatTechniques'
        | 'equippedMovementTechnique'
        | 'mastery'
        | 'imprintedTechniques'
      >
    >,
  baseQi: number,
  isDeep: boolean,
  uninterrupted: boolean,
  solarWoodBonus = 0,
): { qiGained: number; stillnessApplied: boolean; deviationRiskPct: number } {
  const rootMult = getRootQiMultiplier(character.rootType);
  const depthMult = isDeep ? 2.0 : 1.0;
  const hasStillnessDao =
    character.daoIntent.order >= 20 && character.daoIntent.bond <= -20;
  const stillnessBonus = uninterrupted ? (hasStillnessDao ? 0.2 : 0.1) : 0;
  const mainMethod = getMethodDef(character.activeMethodId ?? 'azure-cloud');
  const secondaryMethod = character.secondaryMethodId ? getMethodDef(character.secondaryMethodId) : null;
  const imprintBonus = character.imprintedTechniques?.includes(mainMethod.id) ? 0.15 : 0;
  const methodMult =
    mainMethod.qiMultiplier +
    (secondaryMethod ? Math.max(0, (secondaryMethod.qiMultiplier - 1) * 0.5) : 0) +
    imprintBonus;

  const totalMult =
    rootMult *
    depthMult *
    methodMult *
    (1 + character.sectQiVeinBonus + stillnessBonus + solarWoodBonus);
  const qiGained = Math.max(1, Math.round(baseQi * totalMult));

  let deviationRiskPct = 0;
  if (isDeep) {
    const baseRisk = character.rootType === 'Mutant' ? 15 : 6;
    const heartMitigation = character.daoHeart * 0.04;
    const bodyMasteryLv = character.mastery?.body?.level ?? 1;
    const masteryMitigation = Math.max(0, bodyMasteryLv - 1) * 1.5;
    const forbiddenRisk =
      character.activeMethodId &&
      character.equippedCombatTechniques &&
      character.equippedMovementTechnique &&
      hasForbiddenEquipped({
        activeMethodId: character.activeMethodId,
        secondaryMethodId: character.secondaryMethodId ?? null,
        equippedCombatTechniques: character.equippedCombatTechniques,
        equippedMovementTechnique: character.equippedMovementTechnique,
      })
        ? 4
        : 0;
    const rawRisk = Math.max(1, baseRisk + forbiddenRisk - heartMitigation - masteryMitigation);
    deviationRiskPct = character.daoHeart < 20 ? rawRisk * 2 : Number(rawRisk.toFixed(1));
  }

  return {
    qiGained,
    stillnessApplied: uninterrupted,
    deviationRiskPct,
  };
}

export function calculateBreakthroughOdds(character: PlayerCharacter): BreakthroughOddsBreakdown {
  const realmDef = getRealmDef(character.realmIndex);
  const baseChance = realmDef.baseBreakthroughChance;
  const insightBonus = Math.min(18, Math.round(character.insight / 25));
  const rootBonus = character.rootType === 'Heavenly' ? 10 : 0;
  const daoHeartModifier = Math.round((character.daoHeart - 50) * 0.2);
  const karmaModifier = Math.round((character.merit - character.sin) * 0.15);
  const sectVeinBonus = Math.round(character.sectQiVeinBonus * 100 * 0.5);
  const vesselQualityBonus =
    character.vessel.quality === 'Perfect'
      ? 6
      : character.vessel.quality === 'Excellent'
        ? 3
        : character.vessel.quality === 'Flawed'
          ? -4
          : 0;
  const bodyBonus = Math.min(8, Math.max(0, character.bodyLevel - 1));
  const perkBonus = (character.unlockedPerks ?? []).includes('perk-dao-transcendence') ? 6 : 0;
  const bodyAndPerkBonus = bodyBonus + perkBonus;
  const toxicityPenalty = Math.round(character.pillToxicity * 0.35);
  const alignmentFrictionPenalty = hasForbiddenEquipped(character) ? 15 : 0;

  const rawFinal =
    baseChance +
    insightBonus +
    rootBonus +
    daoHeartModifier +
    karmaModifier +
    sectVeinBonus +
    vesselQualityBonus +
    bodyAndPerkBonus -
    toxicityPenalty -
    alignmentFrictionPenalty;

  const finalChance = Math.max(5, Math.min(95, rawFinal));

  return {
    baseChance,
    insightBonus,
    rootBonus,
    daoHeartModifier,
    karmaModifier,
    sectVeinBonus,
    foundationBonus: vesselQualityBonus,
    bodyAndPerkBonus,
    toxicityPenalty,
    alignmentFrictionPenalty,
    finalChance,
    readyByQi: character.qi >= realmDef.qiRequired,
    blockedByInstability: (character.instabilityTicks ?? 0) > 0,
  };
}

export function resolveBreakthrough(
  character: PlayerCharacter,
  rollPercent: number,
): BreakthroughOutcome {
  const odds = calculateBreakthroughOdds(character);
  const currentRealm = getRealmDef(character.realmIndex);

  if (odds.blockedByInstability) {
    return {
      success: false,
      chanceUsed: odds.finalChance,
      nextRealmIndex: character.realmIndex,
      nextSubStage: character.subStage,
      nextQi: character.qi,
      nextYearsLeft: character.yearsLeft,
      nextDaoHeart: character.daoHeart,
      nextInstabilityTicks: character.instabilityTicks ?? 0,
      nextVessel: character.vessel,
      yearsDelta: 0,
      summary: `Vessel and meridians suffer from Cultivation Instability (${character.instabilityTicks} recovery step${character.instabilityTicks === 1 ? '' : 's'} remaining). Stabilize your Heart before attempting breakthrough.`,
    };
  }

  if (!odds.readyByQi) {
    return {
      success: false,
      chanceUsed: odds.finalChance,
      nextRealmIndex: character.realmIndex,
      nextSubStage: character.subStage,
      nextQi: character.qi,
      nextYearsLeft: character.yearsLeft,
      nextDaoHeart: character.daoHeart,
      nextInstabilityTicks: character.instabilityTicks ?? 0,
      nextVessel: character.vessel,
      yearsDelta: 0,
      summary: `Qi reserve insufficient (${character.qi}/${currentRealm.qiRequired}). Condense more Qi before dispersing for breakthrough.`,
    };
  }

  if (rollPercent <= odds.finalChance) {
    const isFinalSubStage = character.subStage >= currentRealm.stages;
    const nextRealmIndex =
      isFinalSubStage && character.realmIndex < NINE_REALMS.length
        ? character.realmIndex + 1
        : character.realmIndex;
    const nextSubStage = isFinalSubStage ? 1 : character.subStage + 1;
    const nextRealm = getRealmDef(nextRealmIndex);
    const lifespanGain =
      nextRealmIndex > character.realmIndex
        ? nextRealm.lifespanCap - currentRealm.lifespanCap
        : 12;

    const evolvedStage = getVesselEvolutionStage(nextRealmIndex);
    const realmChanged = nextRealmIndex > character.realmIndex;
    const nextVessel: CultivationVessel = {
      ...character.vessel,
      realmEvolution: evolvedStage,
      capacity: realmChanged
        ? computeVesselCapacity(
            nextRealmIndex,
            character.vessel.nature,
            character.dantianLevel,
            0,
            character.bodyLevel,
          )
        : character.vessel.capacity,
      stability: Math.min(100, character.vessel.stability + (realmChanged ? 6 : 2)),
      state: realmChanged ? 'evolving' : 'stable',
      history: realmChanged
        ? [
            {
              id: `vh-${Date.now()}`,
              title: `Evolved to ${evolvedStage}`,
              detail: `Vessel evolved upon ascending to ${nextRealm.name} (Stat Cap ${getRealmStatCap(nextRealmIndex)}, Insight Cap ${getRealmInsightCap(nextRealmIndex)}).`,
            },
            ...character.vessel.history.slice(0, 11),
          ]
        : character.vessel.history,
    };

    return {
      success: true,
      chanceUsed: odds.finalChance,
      nextRealmIndex,
      nextSubStage,
      nextQi: Math.max(0, character.qi - currentRealm.qiRequired),
      nextYearsLeft: character.yearsLeft + lifespanGain,
      nextDaoHeart: Math.min(100, character.daoHeart + 4),
      nextInstabilityTicks: 0,
      nextVessel,
      yearsDelta: lifespanGain,
      summary: realmChanged
        ? `Dispersed Dantian Qi through every meridian (${odds.finalChance}% odds) — ascended to ${nextRealm.name}, evolved into a ${evolvedStage}, and gained +${lifespanGain} Years.`
        : `Dispersed Qi through the meridians (${odds.finalChance}% odds) — advanced to ${nextRealm.name} Stage ${nextSubStage} (+${lifespanGain} Years).`,
    };
  }

  const qiLost = Math.round(character.qi * 0.3);
  const yearsLost = character.realmIndex >= 4 ? 15 : 8;
  const nextStrain = Math.min(100, character.vessel.strain + 25);
  const nextStability = Math.max(15, character.vessel.stability - 12);

  // Never permanently reduces Vessel Quality or removes Vessel Traits
  const strainedVessel: CultivationVessel = {
    ...character.vessel,
    strain: nextStrain,
    stability: nextStability,
    state: 'strained',
  };

  return {
    success: false,
    chanceUsed: odds.finalChance,
    nextRealmIndex: character.realmIndex,
    nextSubStage: character.subStage,
    nextQi: Math.max(0, character.qi - qiLost),
    nextYearsLeft: Math.max(1, character.yearsLeft - yearsLost),
    nextDaoHeart: Math.max(0, character.daoHeart - 10),
    nextInstabilityTicks: 2,
    nextVessel: strainedVessel,
    yearsDelta: -yearsLost,
    summary: `Qi deviation during dispersion (${odds.finalChance}% odds). Lost ${qiLost} Qi, ${yearsLost} Years, 10 Dao Heart, and strained the Vessel temporarily.`,
  };
}

export function resolveStanceWinner(
  a: StanceType,
  b: StanceType,
): 'a' | 'b' | 'clash' {
  if (a === b) return 'clash';
  if (
    (a === 'Edge' && b === 'Guard') ||
    (a === 'Guard' && b === 'Flow') ||
    (a === 'Flow' && b === 'Edge')
  ) {
    return 'a';
  }
  return 'b';
}

export function computeHitDamage(
  movePower: number,
  attackStat: number,
  defenseStat: number,
  elementMult: 0.8 | 1.0 | 1.25,
  stanceMult: 0.6 | 1.0 | 1.5,
): number {
  const ratio = attackStat / Math.max(1, attackStat + defenseStat);
  return Math.max(4, Math.round(movePower * ratio * elementMult * stanceMult));
}

export function simulateScriptedDuel(
  player: Pick<PlayerCharacter, 'name' | 'attackStat' | 'defenseStat' | 'maxHp' | 'rootElements' | 'qi'> &
    Partial<Pick<PlayerCharacter, 'equippedCombatTechniques' | 'equippedMovementTechnique' | 'mastery'>>,
  playerMoves: CombatMove[],
  playerScript: BattleScriptRule[],
  opponentName: string,
  opponentStats: { attack: number; defense: number; hp: number; element: ElementType },
  opponentMoves: CombatMove[],
  seed = 17,
  equippedCatalogItems: EquipmentItemBonuses[] = [],
): ScriptedDuelResult {
  const effectiveStats = player.equippedCombatTechniques
    ? getEffectiveCombatStats(
        {
          attackStat: player.attackStat,
          defenseStat: player.defenseStat,
          equippedCombatTechniques: player.equippedCombatTechniques,
          equippedMovementTechnique: player.equippedMovementTechnique ?? 'cloud-step',
          mastery: player.mastery,
        },
        equippedCatalogItems,
      )
    : {
        attackStat: player.attackStat,
        defenseStat: player.defenseStat,
        evasionBonusPct: 0,
        maxHpBonus: 0,
      };

  let playerHp = player.maxHp + effectiveStats.maxHpBonus;
  let opponentHp = opponentStats.hp;
  let playerCombatQi = 100;
  const logs: StanceRoundLog[] = [];
  const oppHistory: StanceType[] = [];

  const getMoveById = (id: string) =>
    playerMoves.find((m) => m.id === id) ?? playerMoves[0];

  for (let round = 1; round <= 12 && playerHp > 0 && opponentHp > 0; round++) {
    let chosenPlayerMove = playerMoves[0];
    for (const rule of playerScript) {
      if (rule.condition === 'low_qi' && playerCombatQi < 30) {
        chosenPlayerMove = getMoveById(rule.moveId);
        break;
      }
      if (
        rule.condition === 'enemy_edge_repeat' &&
        oppHistory.length >= 2 &&
        oppHistory[oppHistory.length - 1] === 'Edge' &&
        oppHistory[oppHistory.length - 2] === 'Edge'
      ) {
        chosenPlayerMove = getMoveById(rule.moveId);
        break;
      }
      if (
        rule.condition === 'enemy_guard_repeat' &&
        oppHistory.length >= 2 &&
        oppHistory[oppHistory.length - 1] === 'Guard' &&
        oppHistory[oppHistory.length - 2] === 'Guard'
      ) {
        chosenPlayerMove = getMoveById(rule.moveId);
        break;
      }
      if (rule.condition === 'always') {
        chosenPlayerMove = getMoveById(rule.moveId);
        break;
      }
    }

    const oppMove = opponentMoves[(round + seed) % opponentMoves.length];
    oppHistory.push(oppMove.stance);

    const stanceRes = resolveStanceWinner(chosenPlayerMove.stance, oppMove.stance);
    const playerHasRoot = player.rootElements.includes(chosenPlayerMove.element);
    const playerElemMult: 0.8 | 1.0 | 1.25 = playerHasRoot ? 1.25 : 0.8;

    const pStanceMult: 0.6 | 1.0 | 1.5 =
      stanceRes === 'a' ? 1.5 : stanceRes === 'b' ? 0.6 : 1.0;
    const oStanceMult: 0.6 | 1.0 | 1.5 =
      stanceRes === 'b' ? 1.5 : stanceRes === 'a' ? 0.6 : 1.0;

    const pDmg = computeHitDamage(
      chosenPlayerMove.power,
      effectiveStats.attackStat,
      opponentStats.defense,
      playerElemMult,
      pStanceMult,
    );
    const rawODmg = computeHitDamage(
      oppMove.power,
      opponentStats.attack,
      effectiveStats.defenseStat,
      1.0,
      oStanceMult,
    );
    const oDmg = Math.max(
      3,
      Math.round(rawODmg * (1 - Math.min(0.3, effectiveStats.evasionBonusPct / 100))),
    );

    if (stanceRes === 'a' && chosenPlayerMove.stance === 'Guard') {
      playerCombatQi = Math.min(100, playerCombatQi + 12);
    } else {
      playerCombatQi = Math.max(0, playerCombatQi - chosenPlayerMove.qiCost);
    }

    opponentHp = Math.max(0, opponentHp - pDmg);
    if (opponentHp > 0) {
      playerHp = Math.max(0, playerHp - oDmg);
    }

    logs.push({
      round,
      playerMove: chosenPlayerMove.name,
      playerStance: chosenPlayerMove.stance,
      opponentMove: oppMove.name,
      opponentStance: oppMove.stance,
      outcome:
        stanceRes === 'a'
          ? 'Player Wins Stance'
          : stanceRes === 'b'
            ? 'Opponent Wins Stance'
            : 'Clash',
      playerDamageDealt: pDmg,
      opponentDamageDealt: opponentHp > 0 ? oDmg : 0,
      note:
        stanceRes === 'a'
          ? `${chosenPlayerMove.stance} overcame ${oppMove.stance} (×1.5 stance advantage).`
          : stanceRes === 'b'
            ? `${oppMove.stance} countered ${chosenPlayerMove.stance}.`
            : `Both fighters clashed in ${chosenPlayerMove.stance}.`,
    });
  }

  const winner: 'player' | 'opponent' = playerHp >= opponentHp ? 'player' : 'opponent';
  const glimpseTriggered = winner === 'player' && seed % 7 === 3;

  return {
    winner,
    playerHpLeft: playerHp,
    opponentHpLeft: opponentHp,
    rounds: logs,
    glimpseTriggered,
    summary:
      winner === 'player'
        ? `${player.name} defeated ${opponentName} in ${logs.length} rounds (${playerHp} Vitality remaining).`
        : `${opponentName} prevailed over ${player.name} in ${logs.length} rounds.`,
  };
}
