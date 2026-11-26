import type { BattleScriptRule, CombatMove, ElementType } from '../game/cultivationEngine';

export interface FateChoice {
  id: string;
  label: string;
  intentTag: string;
  intentDelta: { mercy?: number; order?: number; bond?: number };
  karmaDelta: { merit?: number; sin?: number };
  daoHeartDelta?: number;
  insightDelta?: number;
  stonesDelta?: number;
  outcomeText: string;
}

export interface FateEvent {
  id: string;
  title: string;
  hanzi: string;
  laneSource: string;
  prose: string;
  choices: FateChoice[];
}

export const FATE_EVENTS: FateEvent[] = [
  {
    id: 'fate-lantern-bridge',
    title: 'The Frost-Cracked Lantern Bridge',
    hanzi: '霜桥残灯',
    laneSource: 'Journey · Dayan Plains',
    prose:
      'At dusk beside the Dayan canal, an elderly herb-picker kneels beside an overturned cart while two Outer Disciples of a rival hall demand a toll in Spirit Stones. Mist clings to the reeds; neither side has noticed your Qi.',
    choices: [
      {
        id: 'choice-pay-toll',
        label: 'Settle the toll quietly and help right the cart',
        intentTag: 'Mercy +8 · Bond +6',
        intentDelta: { mercy: 8, bond: 6 },
        karmaDelta: { merit: 6 },
        daoHeartDelta: 3,
        stonesDelta: -10,
        outcomeText:
          'You press ten low-grade stones into the disciple’s palm and steady the axle. The old gatherer leaves a bundle of Moonleaf behind, and your Dao Heart settles like still water.',
      },
      {
        id: 'choice-challenge-law',
        label: 'Invoke Dayan Court law and drive the bullies back',
        intentTag: 'Order +10 · Mercy +4',
        intentDelta: { order: 10, mercy: 4 },
        karmaDelta: { merit: 4 },
        insightDelta: 12,
        outcomeText:
          'Your sword-sheath strikes the flagstones with crisp authority. Recognizing the Pavilion crest, the disciples scatter into the fog, leaving you sharper in intent.',
      },
      {
        id: 'choice-walk-past',
        label: 'Pass unseen beneath the willow mist',
        intentTag: 'Detachment +10',
        intentDelta: { bond: -10 },
        karmaDelta: {},
        insightDelta: 15,
        outcomeText:
          'You observe the tangle of mortal greed without stepping into its wake. The stillness deepens your comprehension (+15 Insight).',
      },
    ],
  },
  {
    id: 'fate-heart-echo',
    title: 'Echoes Beneath the Jade Vein',
    hanzi: '玉脉心音',
    laneSource: 'Cultivate · Seclusion',
    prose:
      'During the third watch of seclusion, stagnant cold Qi coils around your meridians—a whisper of an old vow left unfulfilled. Pushing harder may yield deeper Qi, yet could fracture your composure.',
    choices: [
      {
        id: 'choice-temper-heart',
        label: 'Anchor breath and confront the memory calmly',
        intentTag: 'Order +8 · Bond +4',
        intentDelta: { order: 8, bond: 4 },
        karmaDelta: { merit: 3 },
        daoHeartDelta: 6,
        insightDelta: 18,
        outcomeText:
          'The phantom dissolves into clear meridian flow. Your Dao Heart steadies (+6) and comprehension sharpens (+18 Insight).',
      },
      {
        id: 'choice-seize-surge',
        label: 'Force the surge through regardless of frostbite',
        intentTag: 'Ruthlessness +10 · Freedom +6',
        intentDelta: { mercy: -10, order: -6 },
        karmaDelta: { sin: 2 },
        daoHeartDelta: -5,
        insightDelta: 28,
        outcomeText:
          'Cold fire rips open a stagnant knot. You seize +28 Insight, though a hairline chill lingers inside your Dao Heart (-5).',
      },
    ],
  },
  {
    id: 'fate-scar-meteor',
    title: 'Ash from the Cracking Seal',
    hanzi: '裂封余烬',
    laneSource: 'World · The Cracking',
    prose:
      'A thumb-sized meteor shard cools in a scorched cedar grove bearing faint golden seal script. Before the Heaven Wardens trace its resonance, a wandering scholar offers to trade notes on its inscription.',
    choices: [
      {
        id: 'choice-share-notes',
        label: 'Share rubbings and compare Dao Seeds',
        intentTag: 'Bond +10 · Mercy +5',
        intentDelta: { bond: 10, mercy: 5 },
        karmaDelta: { merit: 5 },
        insightDelta: 22,
        outcomeText:
          'Comparing fragments reveals two strokes of an older Heaven Seal. Both of you part wiser (+22 Insight, +5 Merit).',
      },
      {
        id: 'choice-claim-shard',
        label: 'Pocket the shard and erase all footprints',
        intentTag: 'Ruthlessness +8 · Detachment +8',
        intentDelta: { mercy: -8, bond: -8 },
        karmaDelta: { sin: 4 },
        stonesDelta: 35,
        outcomeText:
          'You melt the script away into raw spirit essence worth 35 Spirit Stones before a Warden patrol sweeps the ridge.',
      },
    ],
  },
];

export interface DailyPracticeCard {
  id: string;
  title: string;
  hanzi: string;
  insightGain: number;
  daoHeartGain: number;
  description: string;
}

export const DAILY_PRACTICE_CARDS: DailyPracticeCard[] = [
  {
    id: 'dp-stillness',
    title: 'Breath of Uncarved Jade',
    hanzi: '朴玉吐纳',
    insightGain: 24,
    daoHeartGain: 3,
    description: 'Observe inhalation without forcing speed; steadies Dao Heart and refines comprehension.',
  },
  {
    id: 'dp-sword',
    title: 'Three-Inch Edge Forms',
    hanzi: '三寸剑意',
    insightGain: 32,
    daoHeartGain: 0,
    description: 'Trace Edge, Guard, and Flow transitions against bamboo shadows.',
  },
  {
    id: 'dp-scripture',
    title: 'Fragment Rubbings Review',
    hanzi: '残篇参悟',
    insightGain: 28,
    daoHeartGain: 2,
    description: 'Study pre-Closing seal geometry to prepare for your next Realm test.',
  },
];

export interface XuanhuangNode {
  id: string;
  name: string;
  hanzi: string;
  region: string;
  realms: string;
  qiDensity: number; // 1..9
  danger: 'Low' | 'Moderate' | 'High' | 'Extreme';
  controllingFaction: string;
  resources: string[];
  travelSeconds: number; // snappy playable timer representing 5m-2h lore travel
  unlocked: boolean;
  riftActive?: string;
  description: string;
}

export const XUANHUANG_NODES: XuanhuangNode[] = [
  {
    id: 'node-dayan-gate',
    name: 'Dayan Canal Outpost',
    hanzi: '大衍津渡',
    region: 'Dayan Plains',
    realms: 'Realms 1–2',
    qiDensity: 3,
    danger: 'Low',
    controllingFaction: 'Dayan Court',
    resources: ['Dew-Kissed Spirit Grass', 'Canal Silt Iron'],
    travelSeconds: 8,
    unlocked: true,
    description: 'Walled river town bridging mortal commerce and low-tier sect errands.',
  },
  {
    id: 'node-azure-gate',
    name: 'Azure Cloud Foothills',
    hanzi: '青云山麓',
    region: 'Azure Cloud Range',
    realms: 'Realms 2–4',
    qiDensity: 6,
    danger: 'Low',
    controllingFaction: 'Azure Cloud Sword Pavilion',
    resources: ['Cloud Bamboo Heart', 'Clear Vein Quartz'],
    travelSeconds: 12,
    unlocked: true,
    description: 'Misty terraced slopes fed by a Tier-2 Spirit Vein; calm seclusion caves line the cliff.',
  },
  {
    id: 'node-bloodmist-edge',
    name: 'Bloodmist Reed Crossing',
    hanzi: '血雾芦渡',
    region: 'Bloodmist Marshes',
    realms: 'Realms 2–5',
    qiDensity: 5,
    danger: 'High',
    controllingFaction: 'Blood Lotus Hall',
    resources: ['Venom-Cap Fungus', 'Black Iron Peat'],
    travelSeconds: 16,
    unlocked: true,
    riftActive: 'Beast Tide Rift · 42m remaining',
    description: 'Poisonous marshlands concealing black-market altars and roaming Gu nests.',
  },
  {
    id: 'node-thousand-beast',
    name: 'Thousand-Beast Herb Valley',
    hanzi: '百兽药谷',
    region: 'Thousand-Beast Forest',
    realms: 'Realms 3–5',
    qiDensity: 7,
    danger: 'Moderate',
    controllingFaction: 'Thousand-Beast Lodge',
    resources: ['Century Ginseng', 'Horned Stag Core'],
    travelSeconds: 18,
    unlocked: true,
    description: 'Dense primordial forest echoing with Mountains and Seas beasts and rare alchemy flora.',
  },
  {
    id: 'node-ashen-lotus',
    name: 'Sunken Lotus Ruins',
    hanzi: '沉莲古墟',
    region: 'Ashen Desert',
    realms: 'Realms 4–6',
    qiDensity: 8,
    danger: 'High',
    controllingFaction: 'Sunken Lotus Monastery',
    resources: ['Ashen Relic Brass', 'Heart-Calm Lotus'],
    travelSeconds: 24,
    unlocked: false,
    description: 'Unlocks in Rising Epoch · Buried monastery guarding pre-Closing Dao Heart trials.',
  },
  {
    id: 'node-the-scar',
    name: 'The Heaven Scar',
    hanzi: '天痕裂隙',
    region: 'The Scar',
    realms: 'Realms 6–9',
    qiDensity: 9,
    danger: 'Extreme',
    controllingFaction: 'Heaven Wardens',
    resources: ['Fallen Dao Fragment', 'Star-Sealed Jade'],
    travelSeconds: 30,
    unlocked: false,
    description: 'The fissure in the Heaven Seal where Wardens patrol and Calamity bosses descend.',
  },
];

export interface CraftRecipe {
  id: string;
  name: string;
  hanzi: string;
  profession: 'Alchemy' | 'Forging' | 'Formation' | 'Talisman';
  masteryReq: number;
  stoneCost: number;
  durationSeconds: number;
  toxicityAdded: number;
  effect: string;
}

export const CRAFT_RECIPES: CraftRecipe[] = [
  {
    id: 'rec-qi-pill',
    name: 'Clear Mist Qi Pill (Standard)',
    hanzi: '清雾聚气丹',
    profession: 'Alchemy',
    masteryReq: 1,
    stoneCost: 18,
    durationSeconds: 10,
    toxicityAdded: 8,
    effect: '+85 Qi immediately · +8 Pill Toxicity',
  },
  {
    id: 'rec-breakthrough-pill',
    name: 'Foundation Dew Pill',
    hanzi: '筑基灵露丹',
    profession: 'Alchemy',
    masteryReq: 2,
    stoneCost: 45,
    durationSeconds: 16,
    toxicityAdded: 12,
    effect: '+8% Breakthrough odds · +12 Pill Toxicity',
  },
  {
    id: 'rec-purify-pill',
    name: 'Lotus Purge Elixir',
    hanzi: '净莲化毒散',
    profession: 'Alchemy',
    masteryReq: 2,
    stoneCost: 26,
    durationSeconds: 12,
    toxicityAdded: -18,
    effect: 'Purges -18 Pill Toxicity & restores +4 Dao Heart',
  },
  {
    id: 'rec-cloud-blade',
    name: 'Awakened Azure Jian',
    hanzi: '青霜灵剑',
    profession: 'Forging',
    masteryReq: 2,
    stoneCost: 60,
    durationSeconds: 18,
    toxicityAdded: 0,
    effect: '+8 Attack Stat (Soulbounds on awaken)',
  },
  {
    id: 'rec-still-array',
    name: 'Tranquil Spirit Cave Array',
    hanzi: '静灵聚阵',
    profession: 'Formation',
    masteryReq: 1,
    stoneCost: 35,
    durationSeconds: 14,
    toxicityAdded: 0,
    effect: '+10% Seclusion Qi rate inside your cave',
  },
  {
    id: 'rec-ward-talisman',
    name: 'Golden Bell Escape Talisman',
    hanzi: '金钟遁符',
    profession: 'Talisman',
    masteryReq: 1,
    stoneCost: 20,
    durationSeconds: 8,
    toxicityAdded: 0,
    effect: 'Single-use shield reducing Journey injury risk',
  },
];

export interface MarketListing {
  id: string;
  itemName: string;
  seller: string;
  category: string;
  priceStones: number;
  timeLeft: string;
  note: string;
}

export const MARKET_LISTINGS: MarketListing[] = [
  {
    id: 'mkt-1',
    itemName: 'Century Spirit Ginseng ×2',
    seller: 'Elder Yan (Qingxu)',
    category: 'Herb',
    priceStones: 42,
    timeLeft: '14h 20m',
    note: 'Pure Wood affinity material for Foundation pills',
  },
  {
    id: 'mkt-2',
    itemName: 'Wandering Cloud Movement Manual',
    seller: 'Ten Thousand Treasure Pavilion',
    category: 'Manual',
    priceStones: 95,
    timeLeft: '31h 05m',
    note: 'Improves Flow stance initiative and Journey escape',
  },
  {
    id: 'mkt-3',
    itemName: 'Cold-Iron Sword Hilt',
    seller: 'Smith Zhao',
    category: 'Forging',
    priceStones: 58,
    timeLeft: '06h 48m',
    note: 'High durability core component for Realm 2–3 Jian',
  },
];

export interface LaunchSect {
  id: string;
  name: string;
  hanzi: string;
  alignment: 'Righteous' | 'Demonic' | 'Neutral';
  seat: string;
  daoFocus: string;
  creed: string;
  veinBonus: number;
}

export const LAUNCH_SECTS: LaunchSect[] = [
  {
    id: 'sect-azure',
    name: 'Azure Cloud Sword Pavilion',
    hanzi: '青云剑阁',
    alignment: 'Righteous',
    seat: 'Azure Cloud Range',
    daoFocus: 'Sword & Body',
    creed: 'The sword protects order; rules come before ambition.',
    veinBonus: 0.12,
  },
  {
    id: 'sect-qingxu',
    name: 'Qingxu Daoist Hall',
    hanzi: '清虚道观',
    alignment: 'Righteous',
    seat: 'Azure Cloud Range',
    daoFocus: 'Alchemy & Formation',
    creed: 'Balance and restraint; stewardship over spirit veins.',
    veinBonus: 0.14,
  },
  {
    id: 'sect-bloodlotus',
    name: 'Blood Lotus Hall',
    hanzi: '血莲宗',
    alignment: 'Demonic',
    seat: 'Bloodmist Marshes',
    daoFocus: 'Gu, Poison & Beast',
    creed: 'Freedom through power; sacrifice is currency.',
    veinBonus: 0.13,
  },
  {
    id: 'sect-yellowsprings',
    name: 'Yellow Springs Court',
    hanzi: '黄泉殿',
    alignment: 'Demonic',
    seat: 'Beneath Bloodmist',
    daoFocus: 'Music & Fate',
    creed: 'Death is a door; the dead can be bargained with.',
    veinBonus: 0.11,
  },
  {
    id: 'sect-sunkenlotus',
    name: 'Sunken Lotus Monastery',
    hanzi: '沉莲寺',
    alignment: 'Neutral',
    seat: 'Ashen Desert',
    daoFocus: 'Body & Dao Heart',
    creed: 'Heart over strength; guards a hidden Dao Fragment.',
    veinBonus: 0.12,
  },
  {
    id: 'sect-beastlodge',
    name: 'Thousand-Beast Lodge',
    hanzi: '万兽山庄',
    alignment: 'Neutral',
    seat: 'Thousand-Beast Forest',
    daoFocus: 'Beast Dao',
    creed: 'Coexistence and pact-forging with ancient beasts.',
    veinBonus: 0.11,
  },
];

export const PLAYER_COMBAT_MOVES: CombatMove[] = [
  {
    id: 'move-azure-edge',
    name: 'Azure Edge Cleave',
    stance: 'Edge',
    power: 72,
    element: 'Wood',
    qiCost: 14,
    description: 'Breaks Guard (+50% damage); loses to Flow.',
  },
  {
    id: 'move-iron-guard',
    name: 'Jade Bell Guard',
    stance: 'Guard',
    power: 48,
    element: 'Earth',
    qiCost: 0,
    description: 'Counters Flow and refunds +12 combat Qi.',
  },
  {
    id: 'move-mist-flow',
    name: 'Flowing Mist Counter',
    stance: 'Flow',
    power: 60,
    element: 'Water',
    qiCost: 10,
    description: 'Slips Edge strikes and turns momentum back.',
  },
  {
    id: 'move-basic-strike',
    name: 'Steady Strike (Basic)',
    stance: 'Edge',
    power: 45,
    element: 'Metal',
    qiCost: 0,
    description: 'Zero-Qi foundational Edge technique.',
  },
];

export const DEFAULT_BATTLE_SCRIPT: BattleScriptRule[] = [
  { condition: 'low_qi', moveId: 'move-iron-guard', label: 'If Qi < 30%, use Jade Bell Guard' },
  {
    condition: 'enemy_edge_repeat',
    moveId: 'move-mist-flow',
    label: 'If opponent uses Edge twice, use Flowing Mist Counter',
  },
  { condition: 'always', moveId: 'move-azure-edge', label: 'Otherwise execute Azure Edge Cleave' },
];

export const ARENA_RIVALS: {
  id: string;
  name: string;
  hanzi: string;
  sect: string;
  realmLabel: string;
  attack: number;
  defense: number;
  hp: number;
  element: ElementType;
  favoriteStance: string;
  moves: CombatMove[];
}[] = [
  {
    id: 'rival-lu',
    name: 'Lu Zhen',
    hanzi: '陆振',
    sect: 'Dayan Guard',
    realmLabel: 'Qi Gathering · Layer 8',
    attack: 36,
    defense: 30,
    hp: 250,
    element: 'Metal',
    favoriteStance: 'Heavy Edge opener',
    moves: [
      { id: 'r1', name: 'Halberd Sweep', stance: 'Edge', power: 58, element: 'Metal', qiCost: 12, description: '' },
      { id: 'r2', name: 'Halberd Sweep', stance: 'Edge', power: 58, element: 'Metal', qiCost: 12, description: '' },
      { id: 'r3', name: 'Shield Wall', stance: 'Guard', power: 40, element: 'Earth', qiCost: 0, description: '' },
    ],
  },
  {
    id: 'rival-bai',
    name: 'Bai Ling',
    hanzi: '白菱',
    sect: 'Qingxu Daoist Hall',
    realmLabel: 'Qi Gathering · Layer 9',
    attack: 40,
    defense: 34,
    hp: 280,
    element: 'Water',
    favoriteStance: 'Balanced Guard & Flow',
    moves: [
      { id: 'b1', name: 'Water Mirror Parry', stance: 'Guard', power: 46, element: 'Water', qiCost: 0, description: '' },
      { id: 'b2', name: 'Ripple Palm', stance: 'Flow', power: 60, element: 'Water', qiCost: 10, description: '' },
      { id: 'b3', name: 'Cold Thrust', stance: 'Edge', power: 55, element: 'Water', qiCost: 12, description: '' },
    ],
  },
];

export interface SolarTermInfo {
  id: string;
  name: string;
  hanzi: string;
  modifier: string;
  woodBonus: number;
}

export const SOLAR_TERMS: SolarTermInfo[] = [
  {
    id: 'jingzhe',
    name: 'Awakening of Insects (Jingzhe)',
    hanzi: '惊蛰',
    modifier: 'Wood Qi +20%; herb gardens grow 20% faster',
    woodBonus: 0.2,
  },
  {
    id: 'guyu',
    name: 'Grain Rain (Guyu)',
    hanzi: '谷雨',
    modifier: 'Water arts +10%; alchemy yield +5%',
    woodBonus: 0,
  },
  {
    id: 'xiazhi',
    name: 'Summer Solstice (Xiazhi)',
    hanzi: '夏至',
    modifier: 'Fire arts +15%; Qi deviation chance +5 points',
    woodBonus: 0,
  },
  {
    id: 'shuangjiang',
    name: "Frost's Descent (Shuangjiang)",
    hanzi: '霜降',
    modifier: 'Metal arts +10%; Journey timers 10% longer',
    woodBonus: 0,
  },
];

export const INITIAL_RUMORS = [
  {
    id: 'rum-1',
    time: '12m ago',
    source: 'Rumor Board',
    text: 'Elder Song of Qingxu Daoist Hall reached Nascent Soul amid three lightning waves.',
  },
  {
    id: 'rum-2',
    time: '38m ago',
    source: 'World Director',
    text: 'A Beast Tide Rift opened on Bloodmist Reed Crossing (42m remaining).',
  },
  {
    id: 'rum-3',
    time: '1h ago',
    source: 'Sect Herald',
    text: 'Azure Cloud Sword Pavilion holds the Tier-2 East Ridge Vein until Sunday prime time.',
  },
];

export const CHRONICLES_CHAPTERS = [
  {
    week: 'Week 1 · Act I: The Seal',
    title: 'Ashes of the Closing Year',
    hanzi: '封天残卷',
    excerpt:
      'For nine thousand nine hundred and ninety years the Nine Heavens stood bolted. Only now, as cracks widen along the Scar, have dormant Dao Seeds begun stirring inside mortal chests—drawing both sect elders and Heaven Wardens.',
  },
  {
    week: 'Week 2 · Act I: The Seal',
    title: 'The Dayan Tax & the Vagrant Seedbearer',
    hanzi: '大衍税契',
    excerpt:
      'In the walled cities of the Dayan Plains, mortals measure cultivators by the Court Levy and the lantern bells at dusk. Those who carry a Fragment learn quickly: every realm gained is a debt owed to time.',
  },
];

export interface RegionEncounter {
  id: string;
  nodeId: string;
  title: string;
  kind: 'skirmish' | 'discovery';
  prose: string;
  enemyName?: string;
  enemyStats?: { attack: number; defense: number; hp: number; element: ElementType };
  enemyMoves?: CombatMove[];
  rewardStones: number;
  rewardInsight: number;
  rewardQi: number;
}

export const REGION_ENCOUNTERS: RegionEncounter[] = [
  {
    id: 'enc-dayan-bandit',
    nodeId: 'node-dayan-gate',
    title: 'Canal Toll Extortionist',
    kind: 'skirmish',
    prose:
      'A rogue outer-sect blade blocks the stone towpath beside the reeds, demanding spirit stones from passing herb carts.',
    enemyName: 'Rogue Blade Zhao',
    enemyStats: { attack: 28, defense: 22, hp: 185, element: 'Metal' },
    enemyMoves: [
      { id: 'zb1', name: 'Heavy Slash', stance: 'Edge', power: 50, element: 'Metal', qiCost: 10, description: '' },
      { id: 'zb2', name: 'Iron Buckler', stance: 'Guard', power: 38, element: 'Earth', qiCost: 0, description: '' },
    ],
    rewardStones: 26,
    rewardInsight: 14,
    rewardQi: 18,
  },
  {
    id: 'enc-azure-bamboo',
    nodeId: 'node-azure-gate',
    title: 'Mist-Veiled Spirit Spring',
    kind: 'discovery',
    prose:
      'Behind a curtain of jade bamboo, dew collects in an ancient stone basin. Drinking slowly clears dust from your meridians.',
    rewardStones: 18,
    rewardInsight: 22,
    rewardQi: 42,
  },
  {
    id: 'enc-bloodmist-beast',
    nodeId: 'node-bloodmist-edge',
    title: 'Mirefang Serpent Ambush',
    kind: 'skirmish',
    prose:
      'Pale bubbles burst in the reed marsh as a horned mire-serpent coils out of the fog, scales glistening with cold venom.',
    enemyName: 'Mirefang Serpent',
    enemyStats: { attack: 35, defense: 28, hp: 230, element: 'Water' },
    enemyMoves: [
      { id: 'ms1', name: 'Venom Lunge', stance: 'Flow', power: 56, element: 'Water', qiCost: 10, description: '' },
      { id: 'ms2', name: 'Coil Crush', stance: 'Edge', power: 54, element: 'Wood', qiCost: 10, description: '' },
    ],
    rewardStones: 38,
    rewardInsight: 20,
    rewardQi: 24,
  },
  {
    id: 'enc-forest-ginseng',
    nodeId: 'node-thousand-beast',
    title: 'Century Ginseng Root',
    kind: 'discovery',
    prose:
      'A faint golden thread trembles beneath mossy cedar roots—a wild century ginseng untouched by beast patrols.',
    rewardStones: 45,
    rewardInsight: 18,
    rewardQi: 30,
  },
];

export type InventoryItemCategory = 'Consumable' | 'Material' | 'Weapon' | 'Armor' | 'Accessory' | 'Mount';

export interface InventoryItemDef {
  id: string;
  name: string;
  category: InventoryItemCategory;
  rank: 'Mortal' | 'Yellow' | 'Earth' | 'Heaven';
  description: string;
  attackBonus?: number;
  defenseBonus?: number;
  maxHpBonus?: number;
  travelSpeedBonusPct?: number;
  qiRestore?: number;
  toxicityDelta?: number;
  daoHeartDelta?: number;
  tradeable?: boolean;
}

export const ITEM_CATALOG: InventoryItemDef[] = [
  {
    id: 'item-healing-pill',
    name: 'Healing Pill',
    category: 'Consumable',
    rank: 'Mortal',
    description: 'Settles meridian Qi and restores +65 Qi into your Vessel.',
    qiRestore: 65,
    toxicityDelta: 4,
    tradeable: true,
  },
  {
    id: 'item-purify-decoction',
    name: 'Lotus Purifying Dew',
    category: 'Consumable',
    rank: 'Yellow',
    description: 'Flushes -12 Pill Toxicity and calms Dao Heart (+4).',
    toxicityDelta: -12,
    daoHeartDelta: 4,
    tradeable: true,
  },
  {
    id: 'item-common-herbs',
    name: 'Cloud Spirit Grass',
    category: 'Material',
    rank: 'Mortal',
    description: 'Fresh spiritual flora used for Qi recovery pills.',
    tradeable: true,
  },
  {
    id: 'item-spirit-herbs',
    name: 'Century Ginseng Root',
    category: 'Material',
    rank: 'Yellow',
    description: 'Dense Wood-affinity herb prized for Foundation elixirs.',
    tradeable: true,
  },
  {
    id: 'item-iron-sword',
    name: 'Cold-Iron Jian',
    category: 'Weapon',
    rank: 'Yellow',
    description: 'Balanced outer-sect blade forged with Clear Vein ore.',
    attackBonus: 6,
    tradeable: true,
  },
  {
    id: 'item-azure-blade',
    name: 'Awakened Azure Jian',
    category: 'Weapon',
    rank: 'Earth',
    description: 'Resonant spirit blade aligned with Sword & Wood Qi.',
    attackBonus: 14,
    tradeable: false,
  },
  {
    id: 'item-leather-vest',
    name: 'Cloud-Weave Robe',
    category: 'Armor',
    rank: 'Yellow',
    description: 'Light defensive silk woven with subtle guard runes.',
    defenseBonus: 5,
    maxHpBonus: 25,
    tradeable: true,
  },
  {
    id: 'item-jade-pendant',
    name: 'Quiet Heart Jade',
    category: 'Accessory',
    rank: 'Yellow',
    description: 'Cool mountain jade that steadies breath and defense.',
    defenseBonus: 3,
    maxHpBonus: 20,
    tradeable: true,
  },
  {
    id: 'item-cloud-crane',
    name: 'Wind-Step Courser',
    category: 'Mount',
    rank: 'Yellow',
    description: 'Spirit-fed mountain steed that shortens expedition travel.',
    travelSpeedBonusPct: 12,
    tradeable: true,
  },
];

export interface AcademyLessonDef {
  id: string;
  title: string;
  summary: string;
  stoneCost: number;
  insightGain: number;
  minRealmIndex: number;
  prereqLessonId?: string;
  perkId?: string;
  perkLabel?: string;
  bonusLabel?: string;
}

export interface AcademyDisciplineDef {
  id: string;
  name: string;
  description: string;
  lessons: AcademyLessonDef[];
}

export const ACADEMY_DISCIPLINES: AcademyDisciplineDef[] = [
  {
    id: 'meridian-theory',
    name: 'Meridian Theory',
    description: 'Map primary channels and eliminate stagnation.',
    lessons: [
      {
        id: 'acad-meridian-1',
        title: 'Lesson 1: Twelve Main Pathways',
        summary: 'Trace Qi circulation from the Lower Sea of Qi to Baihui.',
        stoneCost: 15,
        insightGain: 14,
        minRealmIndex: 1,
        bonusLabel: '+2% Flow',
      },
      {
        id: 'acad-meridian-2',
        title: 'Lesson 2: Clearing Stagnant Knots',
        summary: 'Apply gentle breath cadence to reduce channel resistance.',
        stoneCost: 28,
        insightGain: 22,
        minRealmIndex: 2,
        prereqLessonId: 'acad-meridian-1',
        perkId: 'perk-meridian-efficiency',
        perkLabel: 'Meridian Efficiency (+5% Qi)',
        bonusLabel: '+4 Stability · Perk',
      },
    ],
  },
  {
    id: 'combat-philosophy',
    name: 'Combat Philosophy',
    description: 'Master Edge, Guard, and Flow stance transitions.',
    lessons: [
      {
        id: 'acad-combat-1',
        title: 'Lesson 1: Reading Stance Shifts',
        summary: 'Identify openings before a rival commits to an Edge strike.',
        stoneCost: 18,
        insightGain: 16,
        minRealmIndex: 1,
        bonusLabel: '+2 STR',
      },
      {
        id: 'acad-combat-2',
        title: 'Lesson 2: Footwork & Sinew Poise',
        summary: 'Blend Movement Arts with rooted defensive stance recovery.',
        stoneCost: 34,
        insightGain: 24,
        minRealmIndex: 2,
        prereqLessonId: 'acad-combat-1',
        perkId: 'perk-iron-sinew',
        perkLabel: 'Iron Sinew (+8% Training)',
        bonusLabel: '+2 DEF · Perk',
      },
    ],
  },
  {
    id: 'elemental-studies',
    name: 'Elemental & Alchemy',
    description: 'Harmonize Five Elements and clear medicinal residue.',
    lessons: [
      {
        id: 'acad-elem-1',
        title: 'Lesson 1: Wood & Water Resonance',
        summary: 'Pair elemental scriptures with matching Spirit Roots.',
        stoneCost: 20,
        insightGain: 18,
        minRealmIndex: 1,
        bonusLabel: '+2% Purity',
      },
      {
        id: 'acad-elem-2',
        title: 'Lesson 2: Pill Residue Dispersion',
        summary: 'Separate coarse medicinal ash from pure refined Qi.',
        stoneCost: 38,
        insightGain: 26,
        minRealmIndex: 2,
        prereqLessonId: 'acad-elem-1',
        perkId: 'perk-pill-quality',
        perkLabel: 'Pill Quality (-6 Toxicity)',
        bonusLabel: '-4 Toxicity · Perk',
      },
    ],
  },
  {
    id: 'dao-comprehension',
    name: 'Dao Comprehension',
    description: 'Contemplate Intent balance and Heaven Seal geometry.',
    lessons: [
      {
        id: 'acad-dao-1',
        title: 'Lesson 1: Stillness Amid Motion',
        summary: 'Maintain Dao Heart poise through sudden spiritual surges.',
        stoneCost: 25,
        insightGain: 20,
        minRealmIndex: 1,
        bonusLabel: '+3 Dao Heart',
      },
      {
        id: 'acad-dao-2',
        title: 'Lesson 2: Seal Transcendence',
        summary: 'Study cracking Heaven Seal patterns to reinforce breakthroughs.',
        stoneCost: 48,
        insightGain: 32,
        minRealmIndex: 2,
        prereqLessonId: 'acad-dao-1',
        perkId: 'perk-dao-transcendence',
        perkLabel: 'Dao Transcendence (+6% Breakthrough)',
        bonusLabel: '+2 Soul · Perk',
      },
    ],
  },
];
