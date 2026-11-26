export type MeridianGroupId =
  | 'lower_dantian'
  | 'middle_dantian'
  | 'upper_dantian'
  | 'baihui'
  | 'jianjing'
  | 'quchi'
  | 'laogong'
  | 'zusanli'
  | 'yongquan';

export interface MeridianNodeDef {
  id: string;
  groupId: MeridianGroupId;
  name: string;
  hanzi: string;
  role: string;
  x: number;
  y: number;
  side: 'center' | 'left' | 'right';
  isDantian?: boolean;
  unlockCostInsight: number;
  unlockCostStones: number;
  flowBonusPct: number;
  qiCycleBonus: number;
}

export interface MeridianPathwayDef {
  id: string;
  fromGroup: MeridianGroupId;
  toGroup: MeridianGroupId;
  points: [number, number][];
  channelKind: 'central' | 'arm' | 'leg';
}

export const DEFAULT_UNLOCKED_MERIDIAN_GROUPS: MeridianGroupId[] = [
  'lower_dantian',
  'middle_dantian',
  'upper_dantian',
  'jianjing',
  'quchi',
  'zusanli',
];

export const MERIDIAN_NODES: MeridianNodeDef[] = [
  // Three Dantians + Baihui Crown
  {
    id: 'lower_dantian',
    groupId: 'lower_dantian',
    name: 'Lower Sea of Qi',
    hanzi: '气海下丹田',
    role: 'Primary Qi reservoir where vital Jing condenses into fluid Qi.',
    x: 210,
    y: 204,
    side: 'center',
    isDantian: true,
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 4,
    qiCycleBonus: 4,
  },
  {
    id: 'middle_dantian',
    groupId: 'middle_dantian',
    name: 'Middle Scarlet Palace',
    hanzi: '绛宫中丹田',
    role: 'Heart-Qi cauldron harmonizing breath, blood, and Dao Heart poise.',
    x: 210,
    y: 132,
    side: 'center',
    isDantian: true,
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 4,
    qiCycleBonus: 4,
  },
  {
    id: 'upper_dantian',
    groupId: 'upper_dantian',
    name: 'Upper Niwan Palace',
    hanzi: '泥丸上丹田',
    role: 'Spiritual awareness seat where Qi refines into clear Shen insight.',
    x: 210,
    y: 56,
    side: 'center',
    isDantian: true,
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 4,
    qiCycleBonus: 4,
  },
  {
    id: 'baihui',
    groupId: 'baihui',
    name: 'Baihui Crown',
    hanzi: '百会穴',
    role: 'Apex of the Hundred Meetings drawing Heaven Qi straight down the central axis.',
    x: 210,
    y: 34,
    side: 'center',
    unlockCostInsight: 24,
    unlockCostStones: 18,
    flowBonusPct: 6,
    qiCycleBonus: 8,
  },

  // Symmetrical Arm Channels (Jianjing -> Quchi -> Laogong)
  {
    id: 'jianjing_l',
    groupId: 'jianjing',
    name: 'Jianjing (Left)',
    hanzi: '左肩井',
    role: 'Shoulder gate routing Scarlet Palace Qi into the upper meridian.',
    x: 162,
    y: 109,
    side: 'left',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'jianjing_r',
    groupId: 'jianjing',
    name: 'Jianjing (Right)',
    hanzi: '右肩井',
    role: 'Shoulder gate routing Scarlet Palace Qi into the upper meridian.',
    x: 258,
    y: 109,
    side: 'right',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'quchi_l',
    groupId: 'quchi',
    name: 'Quchi (Left)',
    hanzi: '左曲池',
    role: 'Elbow bend reservoir smoothing high-pressure meridian circulation.',
    x: 141,
    y: 165,
    side: 'left',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'quchi_r',
    groupId: 'quchi',
    name: 'Quchi (Right)',
    hanzi: '右曲池',
    role: 'Elbow bend reservoir smoothing high-pressure meridian circulation.',
    x: 279,
    y: 165,
    side: 'right',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'laogong_l',
    groupId: 'laogong',
    name: 'Laogong (Left Palm)',
    hanzi: '左劳宫',
    role: 'Mudra palm vortex pulling ambient Heaven-Earth Qi into the arm channels.',
    x: 120,
    y: 229,
    side: 'left',
    unlockCostInsight: 18,
    unlockCostStones: 14,
    flowBonusPct: 4,
    qiCycleBonus: 6,
  },
  {
    id: 'laogong_r',
    groupId: 'laogong',
    name: 'Laogong (Right Palm)',
    hanzi: '右劳宫',
    role: 'Mudra palm vortex pulling ambient Heaven-Earth Qi into the arm channels.',
    x: 300,
    y: 229,
    side: 'right',
    unlockCostInsight: 18,
    unlockCostStones: 14,
    flowBonusPct: 4,
    qiCycleBonus: 6,
  },

  // Symmetrical Leg Channels (Zusanli -> Yongquan)
  {
    id: 'zusanli_l',
    groupId: 'zusanli',
    name: 'Zusanli (Left Knee)',
    hanzi: '左足三里',
    role: 'Stomach-Earth longevity point anchoring vitality across crossed legs.',
    x: 122,
    y: 256,
    side: 'left',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'zusanli_r',
    groupId: 'zusanli',
    name: 'Zusanli (Right Knee)',
    hanzi: '右足三里',
    role: 'Stomach-Earth longevity point anchoring vitality across crossed legs.',
    x: 298,
    y: 256,
    side: 'right',
    unlockCostInsight: 0,
    unlockCostStones: 0,
    flowBonusPct: 2,
    qiCycleBonus: 3,
  },
  {
    id: 'yongquan_l',
    groupId: 'yongquan',
    name: 'Yongquan (Left Sole)',
    hanzi: '左涌泉',
    role: 'Bubbling Spring at the sole completing the microcosmic Earth-Qi loop.',
    x: 174,
    y: 266,
    side: 'left',
    unlockCostInsight: 22,
    unlockCostStones: 16,
    flowBonusPct: 5,
    qiCycleBonus: 7,
  },
  {
    id: 'yongquan_r',
    groupId: 'yongquan',
    name: 'Yongquan (Right Sole)',
    hanzi: '右涌泉',
    role: 'Bubbling Spring at the sole completing the microcosmic Earth-Qi loop.',
    x: 246,
    y: 266,
    side: 'right',
    unlockCostInsight: 22,
    unlockCostStones: 16,
    flowBonusPct: 5,
    qiCycleBonus: 7,
  },
];

export const MERIDIAN_PATHWAYS: MeridianPathwayDef[] = [
  // Central Axis (Baihui -> Niwan -> Scarlet Palace -> Sea of Qi)
  {
    id: 'central-crown-niwan',
    fromGroup: 'baihui',
    toGroup: 'upper_dantian',
    points: [
      [210, 34],
      [210, 45],
      [210, 56],
    ],
    channelKind: 'central',
  },
  {
    id: 'central-niwan-scarlet',
    fromGroup: 'upper_dantian',
    toGroup: 'middle_dantian',
    points: [
      [210, 56],
      [210, 94],
      [210, 132],
    ],
    channelKind: 'central',
  },
  {
    id: 'central-scarlet-sea',
    fromGroup: 'middle_dantian',
    toGroup: 'lower_dantian',
    points: [
      [210, 132],
      [210, 168],
      [210, 204],
    ],
    channelKind: 'central',
  },

  // Left & Right Arm Channels (Laogong -> Quchi -> Jianjing -> Scarlet Palace)
  {
    id: 'arm-left-palm-elbow',
    fromGroup: 'laogong',
    toGroup: 'quchi',
    points: [
      [120, 229],
      [131, 197],
      [141, 165],
    ],
    channelKind: 'arm',
  },
  {
    id: 'arm-left-elbow-shoulder',
    fromGroup: 'quchi',
    toGroup: 'jianjing',
    points: [
      [141, 165],
      [149, 134],
      [162, 109],
      [210, 132],
    ],
    channelKind: 'arm',
  },
  {
    id: 'arm-right-palm-elbow',
    fromGroup: 'laogong',
    toGroup: 'quchi',
    points: [
      [300, 229],
      [289, 197],
      [279, 165],
    ],
    channelKind: 'arm',
  },
  {
    id: 'arm-right-elbow-shoulder',
    fromGroup: 'quchi',
    toGroup: 'jianjing',
    points: [
      [279, 165],
      [271, 134],
      [258, 109],
      [210, 132],
    ],
    channelKind: 'arm',
  },

  // Left & Right Leg Channels (Yongquan -> Zusanli -> Lower Sea of Qi)
  {
    id: 'leg-left-sole-knee',
    fromGroup: 'yongquan',
    toGroup: 'zusanli',
    points: [
      [174, 266],
      [144, 265],
      [122, 256],
    ],
    channelKind: 'leg',
  },
  {
    id: 'leg-left-knee-dantian',
    fromGroup: 'zusanli',
    toGroup: 'lower_dantian',
    points: [
      [122, 256],
      [154, 236],
      [210, 204],
    ],
    channelKind: 'leg',
  },
  {
    id: 'leg-right-sole-knee',
    fromGroup: 'yongquan',
    toGroup: 'zusanli',
    points: [
      [246, 266],
      [276, 265],
      [298, 256],
    ],
    channelKind: 'leg',
  },
  {
    id: 'leg-right-knee-dantian',
    fromGroup: 'zusanli',
    toGroup: 'lower_dantian',
    points: [
      [298, 256],
      [266, 236],
      [210, 204],
    ],
    channelKind: 'leg',
  },
];

export function isMeridianPathwayUnlocked(
  pathway: MeridianPathwayDef,
  unlockedGroups: MeridianGroupId[],
): boolean {
  return (
    unlockedGroups.includes(pathway.fromGroup) &&
    unlockedGroups.includes(pathway.toGroup)
  );
}

/**
 * Samples a piecewise linear position along a meridian pathway for t in [0, 1].
 */
export function sampleMeridianPathPosition(
  points: [number, number][],
  t: number,
  reverse = false,
): { x: number; y: number } {
  if (points.length === 0) return { x: 210, y: 204 };
  if (points.length === 1) return { x: points[0][0], y: points[0][1] };

  const clamped = Math.min(1, Math.max(0, t));
  const effT = reverse ? 1 - clamped : clamped;
  const segments = points.length - 1;
  const scaled = effT * segments;
  const idx = Math.min(segments - 1, Math.floor(scaled));
  const localT = scaled - idx;

  const [x1, y1] = points[idx];
  const [x2, y2] = points[idx + 1];
  return {
    x: Number((x1 + (x2 - x1) * localT).toFixed(2)),
    y: Number((y1 + (y2 - y1) * localT).toFixed(2)),
  };
}
