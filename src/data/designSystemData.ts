import type { DaoThemeId } from '../game/cultivationEngine';

export interface MartialTechnique {
  id: string;
  name: string;
  discipline: string;
  role: 'Offensive' | 'Recovery' | 'Counter' | 'Control';
  powerRatio: number;
  qiCost: number;
  description: string;
}

export interface PaletteTokenSpec {
  id: DaoThemeId;
  name: string;
  hanzi: string;
  atmosphere: string;
  description: string;
  swatches: {
    token: string;
    label: string;
    hex: string;
    role: string;
  }[];
}

export const PALETTE_THEMES: PaletteTokenSpec[] = [
  {
    id: 'jade-dynasty',
    name: 'Jade Dynasty',
    hanzi: '翡翠玄青',
    atmosphere: 'Natural, mystical, elegant, and traditional',
    description:
      'Deep ink-jade foundations paired with muted sage typography, celadon primary actions, and restrained antique bronze accents.',
    swatches: [
      { token: '--dao-bg-primary', label: 'Primary Background', hex: '#0A0F0E', role: '60% Base canvas' },
      { token: '--dao-bg-secondary', label: 'Secondary Background', hex: '#101715', role: 'Shell rail & bars' },
      { token: '--dao-surface', label: 'Panel Surface', hex: '#141E1B', role: '30% Card containers' },
      { token: '--dao-surface-elevated', label: 'Elevated Surface', hex: '#1A2723', role: 'Modals & popovers' },
      { token: '--dao-text-primary', label: 'Text Primary', hex: '#ECE7DA', role: 'Warm ivory headings' },
      { token: '--dao-text-secondary', label: 'Text Secondary', hex: '#A4B1A9', role: 'Body descriptions' },
      { token: '--dao-accent-primary', label: 'Primary Accent', hex: '#3B8C74', role: '10% Jade CTAs & Qi' },
      { token: '--dao-accent-secondary', label: 'Secondary Accent', hex: '#B99552', role: 'Bronze borders & seals' },
      { token: '--dao-border', label: 'Hairline Border', hex: '#25342F', role: 'Structural dividers' },
      { token: '--dao-success', label: 'Success State', hex: '#4EA885', role: 'Refinement & gates' },
      { token: '--dao-warning', label: 'Warning State', hex: '#C88E3B', role: 'Qi pressure 60%+' },
      { token: '--dao-danger', label: 'Danger State', hex: '#BA4D45', role: 'Pressure critical / loss' },
    ],
  },
  {
    id: 'celestial-night',
    name: 'Celestial Night',
    hanzi: '星穹夜幕',
    atmosphere: 'Mysterious, spiritual, celestial, and sophisticated',
    description:
      'Midnight indigo depths with astral teal spiritual accents and pale starlight typography suited for nocturnal observatory and meditation layouts.',
    swatches: [
      { token: '--dao-bg-primary', label: 'Primary Background', hex: '#090D14', role: '60% Base canvas' },
      { token: '--dao-bg-secondary', label: 'Secondary Background', hex: '#0F1520', role: 'Shell rail & bars' },
      { token: '--dao-surface', label: 'Panel Surface', hex: '#141D2C', role: '30% Card containers' },
      { token: '--dao-surface-elevated', label: 'Elevated Surface', hex: '#1B2638', role: 'Modals & popovers' },
      { token: '--dao-text-primary', label: 'Text Primary', hex: '#EAEEF5', role: 'Starlight headings' },
      { token: '--dao-text-secondary', label: 'Text Secondary', hex: '#9AA7BD', role: 'Body descriptions' },
      { token: '--dao-accent-primary', label: 'Primary Accent', hex: '#3D8F9E', role: '10% Astral teal CTAs' },
      { token: '--dao-accent-secondary', label: 'Secondary Accent', hex: '#C2A76B', role: 'Celestial brass trim' },
      { token: '--dao-border', label: 'Hairline Border', hex: '#233044', role: 'Structural dividers' },
      { token: '--dao-success', label: 'Success State', hex: '#48A28B', role: 'Refinement & gates' },
      { token: '--dao-warning', label: 'Warning State', hex: '#CB9442', role: 'Qi pressure 60%+' },
      { token: '--dao-danger', label: 'Danger State', hex: '#BE514D', role: 'Pressure critical / loss' },
    ],
  },
  {
    id: 'ancient-imperial',
    name: 'Ancient Imperial',
    hanzi: '玄檀朱印',
    atmosphere: 'Historical, prestigious, classical, and refined',
    description:
      'Roasted umber and dark lacquer surfaces anchored by cinnabar seal accents, burnished bronze dividers, and warm parchment ivory prose.',
    swatches: [
      { token: '--dao-bg-primary', label: 'Primary Background', hex: '#110D0B', role: '60% Base canvas' },
      { token: '--dao-bg-secondary', label: 'Secondary Background', hex: '#191310', role: 'Shell rail & bars' },
      { token: '--dao-surface', label: 'Panel Surface', hex: '#211915', role: '30% Card containers' },
      { token: '--dao-surface-elevated', label: 'Elevated Surface', hex: '#2A201B', role: 'Modals & popovers' },
      { token: '--dao-text-primary', label: 'Text Primary', hex: '#F0E7D8', role: 'Parchment headings' },
      { token: '--dao-text-secondary', label: 'Text Secondary', hex: '#B5A694', role: 'Body descriptions' },
      { token: '--dao-accent-primary', label: 'Primary Accent', hex: '#A84740', role: '10% Cinnabar seal CTAs' },
      { token: '--dao-accent-secondary', label: 'Secondary Accent', hex: '#C49B52', role: 'Imperial bronze trim' },
      { token: '--dao-border', label: 'Hairline Border', hex: '#362A23', role: 'Structural dividers' },
      { token: '--dao-success', label: 'Success State', hex: '#5B9972', role: 'Refinement & gates' },
      { token: '--dao-warning', label: 'Warning State', hex: '#CD923D', role: 'Qi pressure 60%+' },
      { token: '--dao-danger', label: 'Danger State', hex: '#C44F47', role: 'Pressure critical / loss' },
    ],
  },
  {
    id: 'mystic-violet',
    name: 'Mystic Violet',
    hanzi: '紫府灵渊',
    atmosphere: 'Spiritual, arcane, mysterious, and otherworldly',
    description:
      'Deep void plum and obsidian shadow calibrated with muted spirit violet and antique gold, avoiding synthetic neon saturation.',
    swatches: [
      { token: '--dao-bg-primary', label: 'Primary Background', hex: '#0D0A13', role: '60% Base canvas' },
      { token: '--dao-bg-secondary', label: 'Secondary Background', hex: '#14101D', role: 'Shell rail & bars' },
      { token: '--dao-surface', label: 'Panel Surface', hex: '#1B1627', role: '30% Card containers' },
      { token: '--dao-surface-elevated', label: 'Elevated Surface', hex: '#231C33', role: 'Modals & popovers' },
      { token: '--dao-text-primary', label: 'Text Primary', hex: '#EDEAF5', role: 'Pale pearl headings' },
      { token: '--dao-text-secondary', label: 'Text Secondary', hex: '#A49CB8', role: 'Body descriptions' },
      { token: '--dao-accent-primary', label: 'Primary Accent', hex: '#7F66B5', role: '10% Arcane violet CTAs' },
      { token: '--dao-accent-secondary', label: 'Secondary Accent', hex: '#BC9A5E', role: 'Gold talisman trim' },
      { token: '--dao-border', label: 'Hairline Border', hex: '#2E2640', role: 'Structural dividers' },
      { token: '--dao-success', label: 'Success State', hex: '#52A183', role: 'Refinement & gates' },
      { token: '--dao-warning', label: 'Warning State', hex: '#C98F40', role: 'Qi pressure 60%+' },
      { token: '--dao-danger', label: 'Danger State', hex: '#C05258', role: 'Pressure critical / loss' },
    ],
  },
];

export interface TechniqueManualRow {
  id: string;
  name: string;
  hanzi: string;
  book: 'Gathering' | 'Refinement' | 'Meridian';
  grade: 'Mortal' | 'Earth' | 'Heaven';
  modifierLabel: string;
  tradeoff: string;
  gateRequirement: number;
  status: 'Active' | 'Learned' | 'Locked';
}

export const TECHNIQUE_MANUALS: TechniqueManualRow[] = [
  {
    id: 'tech-breath',
    name: 'Misty Bamboo Breathing',
    hanzi: '青竹吐纳诀',
    book: 'Gathering',
    grade: 'Mortal',
    modifierLabel: '+18% Ambient Draw',
    tradeoff: 'Steady absorption; zero pressure surge',
    gateRequirement: 1,
    status: 'Active',
  },
  {
    id: 'tech-tide',
    name: 'Tidal Spirit Sutra',
    hanzi: '沧溟引气经',
    book: 'Gathering',
    grade: 'Earth',
    modifierLabel: '+34% Ambient Draw',
    tradeoff: '+12% Raw Qi volatility near 80% cap',
    gateRequirement: 4,
    status: 'Learned',
  },
  {
    id: 'tech-kiln',
    name: 'Clear Jade Furnace',
    hanzi: '净玉炼真法',
    book: 'Refinement',
    grade: 'Earth',
    modifierLabel: '+14% Core Purity',
    tradeoff: 'Slower batch throughput; minimal dross',
    gateRequirement: 3,
    status: 'Active',
  },
  {
    id: 'tech-ember',
    name: 'Vermilion Cauldron Cycle',
    hanzi: '赤鼎化元录',
    book: 'Refinement',
    grade: 'Heaven',
    modifierLabel: '+28% Conversion Speed',
    tradeoff: 'Higher thermal dissipation loss',
    gateRequirement: 7,
    status: 'Locked',
  },
  {
    id: 'tech-river',
    name: 'Twelve Rivers Circulation',
    hanzi: '十二正经行气图',
    book: 'Meridian',
    grade: 'Earth',
    modifierLabel: '+16% Conductivity',
    tradeoff: 'Requires 4 open meridian gates',
    gateRequirement: 4,
    status: 'Active',
  },
  {
    id: 'tech-celestial',
    name: 'Nine-Heavens Vein Weaving',
    hanzi: '九霄贯脉篇',
    book: 'Meridian',
    grade: 'Heaven',
    modifierLabel: '+26% Gate Stability',
    tradeoff: 'Consumes Spirit Stones during breakthrough',
    gateRequirement: 9,
    status: 'Locked',
  },
];

export interface MeridianDefinition {
  id: number;
  name: string;
  hanzi: string;
  element: string;
  conductivity: number;
  integrity: number;
  level: number;
  gateOpen: boolean;
}

export const TWELVE_MERIDIANS: MeridianDefinition[] = [
  { id: 1, name: 'Hand Taiyin Lung', hanzi: '手太阴肺经', element: 'Metal', conductivity: 96, integrity: 92, level: 4, gateOpen: true },
  { id: 2, name: 'Hand Yangming Large Intestine', hanzi: '手阳明大肠经', element: 'Metal', conductivity: 91, integrity: 88, level: 3, gateOpen: true },
  { id: 3, name: 'Foot Yangming Stomach', hanzi: '足阳明胃经', element: 'Earth', conductivity: 94, integrity: 90, level: 4, gateOpen: true },
  { id: 4, name: 'Foot Taiyin Spleen', hanzi: '足太阴脾经', element: 'Earth', conductivity: 89, integrity: 86, level: 3, gateOpen: true },
  { id: 5, name: 'Hand Shaoyin Heart', hanzi: '手少阴心经', element: 'Fire', conductivity: 95, integrity: 84, level: 3, gateOpen: true },
  { id: 6, name: 'Hand Taiyang Small Intestine', hanzi: '手太阳小肠经', element: 'Fire', conductivity: 82, integrity: 79, level: 2, gateOpen: false },
  { id: 7, name: 'Foot Taiyang Bladder', hanzi: '足太阳膀胱经', element: 'Water', conductivity: 78, integrity: 81, level: 2, gateOpen: false },
  { id: 8, name: 'Foot Shaoyin Kidney', hanzi: '足少阴肾经', element: 'Water', conductivity: 85, integrity: 77, level: 2, gateOpen: false },
  { id: 9, name: 'Hand Jueyin Pericardium', hanzi: '手厥阴心包经', element: 'Wood', conductivity: 74, integrity: 76, level: 1, gateOpen: false },
  { id: 10, name: 'Hand Shaoyang Sanjiao', hanzi: '手少阳三焦经', element: 'Fire', conductivity: 71, integrity: 74, level: 1, gateOpen: false },
  { id: 11, name: 'Foot Shaoyang Gallbladder', hanzi: '足少阳胆经', element: 'Wood', conductivity: 68, integrity: 72, level: 1, gateOpen: false },
  { id: 12, name: 'Foot Jueyin Liver', hanzi: '足厥阴肝经', element: 'Wood', conductivity: 65, integrity: 70, level: 1, gateOpen: false },
];

export interface WildsHex {
  id: string;
  name: string;
  hanzi: string;
  biome: string;
  spiritDensity: number;
  danger: 'Low' | 'Moderate' | 'High';
  travelMinutes: number;
  resources: string[];
  beast: string;
  description: string;
  x: number; // hex grid display column
  y: number; // hex grid display row
  neighbors: string[];
}

export const WILDS_HEXES: WildsHex[] = [
  {
    id: 'hex-bamboo',
    name: 'Misty Bamboo Valley',
    hanzi: '青竹幽谷',
    biome: 'Bamboo Forest',
    spiritDensity: 1.15,
    danger: 'Low',
    travelMinutes: 6,
    resources: ['Dew-Kissed Spirit Grass', 'Green Bamboo Heart'],
    beast: 'Jade-Tail Fox',
    description: 'Calm valley outside the pavilion where morning mist carries gentle Wood-aligned Qi.',
    x: 1,
    y: 1,
    neighbors: ['hex-river', 'hex-ridge', 'hex-cavern'],
  },
  {
    id: 'hex-river',
    name: 'Jade Mist River',
    hanzi: '碧雾长川',
    biome: 'Riverbank',
    spiritDensity: 1.28,
    danger: 'Low',
    travelMinutes: 10,
    resources: ['River Silt Jade', 'Moonleaf Lotus'],
    beast: 'Scale-Fin Carp',
    description: 'Slow mineral waters infused with cold vein Qi ideal for steady herbalism.',
    x: 2,
    y: 0,
    neighbors: ['hex-bamboo', 'hex-ruins'],
  },
  {
    id: 'hex-ridge',
    name: 'Ironwood Ridge',
    hanzi: '玄木山脊',
    biome: 'Mountain Ridge',
    spiritDensity: 1.22,
    danger: 'Moderate',
    travelMinutes: 14,
    resources: ['Cold Iron Ore', 'Ancient Pine Resin'],
    beast: 'Stonehide Boar',
    description: 'Wind-carved granite outcrops yielding dense metallic veins for blacksmithing.',
    x: 0,
    y: 2,
    neighbors: ['hex-bamboo', 'hex-den'],
  },
  {
    id: 'hex-cavern',
    name: 'Spirit Vein Cavern',
    hanzi: '灵脉古洞',
    biome: 'Subterranean Vein',
    spiritDensity: 1.52,
    danger: 'Moderate',
    travelMinutes: 18,
    resources: ['Raw Spirit Crystal', 'Echo Moss'],
    beast: 'Shadowfang Bat',
    description: 'Concentrated subterranean Qi fissure prized for high-density meditation.',
    x: 2,
    y: 2,
    neighbors: ['hex-bamboo', 'hex-ruins', 'hex-altar'],
  },
  {
    id: 'hex-ruins',
    name: 'Fallen Star Ruins',
    hanzi: '落星古墟',
    biome: 'Ancient Ruins',
    spiritDensity: 1.45,
    danger: 'High',
    travelMinutes: 24,
    resources: ['Inscribed Bronze Shard', 'Starfall Dust'],
    beast: 'Stone Sentinel Construct',
    description: 'Shattered courtyard of a bygone sect; ancient formation runes still hum beneath slate.',
    x: 3,
    y: 1,
    neighbors: ['hex-river', 'hex-cavern'],
  },
  {
    id: 'hex-den',
    name: 'Crimson Wolf Den',
    hanzi: '赤狼荒窟',
    biome: 'Beast Territory',
    spiritDensity: 1.18,
    danger: 'High',
    travelMinutes: 20,
    resources: ['Crimson Beast Core', 'Blood-Vein Vine'],
    beast: 'Ashen Flame Wolf',
    description: 'Hostile gorge patrolled by pack predators; yields rare alchemy beast cores.',
    x: 1,
    y: 3,
    neighbors: ['hex-ridge', 'hex-altar'],
  },
  {
    id: 'hex-altar',
    name: 'Cloudpeak Altar',
    hanzi: '云巅古坛',
    biome: 'High Summit',
    spiritDensity: 1.75,
    danger: 'High',
    travelMinutes: 30,
    resources: ['Cloud-Condensed Dew', 'Heaven-Touched Amber'],
    beast: 'Gale Roc',
    description: 'Above the cloud sea where celestial Qi converges before realm breakthroughs.',
    x: 2,
    y: 3,
    neighbors: ['hex-cavern', 'hex-den'],
  },
];

export const SECT_MISSIONS = [
  {
    id: 'mission-patrol',
    title: 'Survey Bamboo Valley Qi Nodes',
    category: 'Reconnaissance',
    rewardContribution: 45,
    rewardStones: 20,
    duration: '15m',
    status: 'Available' as const,
  },
  {
    id: 'mission-herbs',
    title: 'Deliver 4× Dew-Kissed Spirit Grass',
    category: 'Alchemy Supply',
    rewardContribution: 70,
    rewardStones: 35,
    duration: 'Immediate',
    status: 'In Progress' as const,
  },
  {
    id: 'mission-spar',
    title: 'Outer Hall Martial Calibration',
    category: 'Martial Duty',
    rewardContribution: 60,
    rewardStones: 25,
    duration: '1 Duel',
    status: 'Available' as const,
  },
];

export const MARTIAL_LOADOUT_LIBRARY: MartialTechnique[] = [
  {
    id: 'cloud-sword',
    name: 'Cloud-Splitting Thrust',
    discipline: 'Swordsmanship',
    role: 'Offensive',
    powerRatio: 1.35,
    qiCost: 14,
    description: 'Focused linear sword strike piercing outer guard.',
  },
  {
    id: 'jade-veil',
    name: 'Jade Mist Circulation',
    discipline: 'Internal Arts',
    role: 'Recovery',
    powerRatio: 1.0,
    qiCost: 12,
    description: 'Steadies meridian breath to restore combat vitality.',
  },
  {
    id: 'willow-step',
    name: 'Willow Wind Step',
    discipline: 'Movement Arts',
    role: 'Counter',
    powerRatio: 1.15,
    qiCost: 10,
    description: 'Evades heavy momentum and counters exposed flanks.',
  },
  {
    id: 'bronze-seal',
    name: 'Bronze Bell Guard',
    discipline: 'Defensive Arts',
    role: 'Control',
    powerRatio: 1.2,
    qiCost: 16,
    description: 'Projects condensed Qi shockwave to disrupt rhythm.',
  },
];

export const DUEL_OPPONENTS = [
  {
    id: 'opp-shen',
    name: 'Shen Mo',
    hanzi: '沈墨',
    sect: 'Iron Ridge Pavilion',
    realm: 'Qi Gathering · Late',
    discipline: 'Saber Arts',
    rank: 42,
    attrs: {
      strength: 19,
      constitution: 17,
      agility: 14,
      vitality: 14,
      spiritualPower: 14,
      perception: 15,
      control: 14,
    },
  },
  {
    id: 'opp-su',
    name: 'Su Qinghe',
    hanzi: '苏清荷',
    sect: 'Azure Cloud Pavilion',
    realm: 'Qi Gathering · Peak',
    discipline: 'Internal & Palm',
    rank: 28,
    attrs: {
      strength: 15,
      constitution: 16,
      agility: 19,
      vitality: 18,
      spiritualPower: 22,
      perception: 20,
      control: 19,
    },
  },
  {
    id: 'opp-han',
    name: 'Han Tieshan',
    hanzi: '韩铁山',
    sect: 'Crimson Anvil Hall',
    realm: 'Foundation Establishment · Early',
    discipline: 'Spear Arts',
    rank: 17,
    attrs: {
      strength: 24,
      constitution: 22,
      agility: 17,
      vitality: 19,
      spiritualPower: 18,
      perception: 18,
      control: 18,
    },
  },
];

export const TOKEN_SPEC_JSON = {
  brand: 'DAO',
  aesthetic: 'Hybrid Eastern Fantasy (Dark Jade × Classical Chinese Art × Modern Game Shell)',
  typography: {
    display: '"Cinzel", "Noto Serif SC", Georgia, serif',
    body: '"Plus Jakarta Sans", sans-serif',
    numerical: '"JetBrains Mono", monospace (tabular-nums)',
    hanzi: '"Noto Serif SC", serif',
  },
  spacingBasePx: 4,
  spacingScale: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
  },
  radius: {
    sharp: '2px',
    panel: '6px',
    control: '6px',
    modal: '8px',
    dantianCore: '9999px',
  },
  layout: {
    navRailExpandedWidth: '248px',
    navRailCollapsedWidth: '68px',
    topBarHeight: '56px',
    contextSidePanelWidth: '304px',
    maxContentWidth: '1280px',
  },
};
