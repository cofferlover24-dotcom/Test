export interface CodexPillar {
  id: 'cultivation' | 'exploration' | 'martial' | 'crafts' | 'world';
  roman: string;
  name: string;
  tagline: string;
  features: string[];
  connections: {
    targetPillarId: 'cultivation' | 'exploration' | 'martial' | 'crafts' | 'world';
    targetName: string;
    relationship: string;
  }[];
}

export interface CodexThread {
  id: string;
  pillarId: CodexPillar['id'];
  title: string;
  author: string;
  updated: string;
  summary: string;
  featuresCovered: string[];
  bodyParagraphs: string[];
  keyTable?: {
    headers: string[];
    rows: string[][];
  };
  connectedThreadIds: string[];
}

export const CODEX_PILLARS: CodexPillar[] = [
  {
    id: 'cultivation',
    roman: 'I',
    name: 'Cultivation & Realms',
    tagline:
      'Absorb Raw Qi, refine it into Refined Qi, strengthen your Dantian and Foundation, choose a Hybrid Path, and ascend the Nine Realms.',
    features: [
      'Seven Interconnected Cultivation Systems',
      'Spiritual Vessel Architecture (Nature, Quality & Evolution)',
      'Methods, Locations & Focus (Passive & Offline Qi)',
      'Raw Qi, Refined Qi & Qi Purity Rating',
      'Foundation Development (Dantian, Meridians, Body, Soul) & Quality Grades',
      'Shared Foundation -> Hybrid Five-Path Specialization',
      'Transparent Breakthrough Odds (5%–95%) & Recoverable Instability',
    ],
    connections: [
      {
        targetPillarId: 'crafts',
        targetName: 'Hundred Crafts',
        relationship: 'Pills boost Qi and odds, while Pill Toxicity penalizes Breakthroughs until purged.',
      },
      {
        targetPillarId: 'martial',
        targetName: 'Martial Arts',
        relationship: 'Body Tempering raises Vitality/Attack/Defense and Realms unlock Heart Method, Dao Art, and Mystic slots.',
      },
      {
        targetPillarId: 'world',
        targetName: 'Sects & World',
        relationship: 'Sect Spirit Veins and Solar Terms multiply Qi gathering; Heaven Seal thresholds gate Realms 7–9.',
      },
    ],
  },
  {
    id: 'exploration',
    roman: 'II',
    name: 'Exploration & Fate',
    tagline: 'Roam the Xuanhuang Continent, brave Rifts, and make moral choices that carve your Dao.',
    features: [
      'Xuanhuang Regional Nodes & Qi Density',
      'Instant Skirmishes & Spirit Spring Discoveries',
      'Timed Expeditions & Patrols',
      'Fate Events & Moral Intent Consequences',
      'Secret Realms & Beast Tide Rifts',
    ],
    connections: [
      {
        targetPillarId: 'cultivation',
        targetName: 'Cultivation',
        relationship: 'Exploration is a primary source of Insight alongside Fate choices that shape Dao Heart and Dao Intent.',
      },
      {
        targetPillarId: 'crafts',
        targetName: 'Hundred Crafts',
        relationship: 'Wild nodes yield Spirit Stones and rare herbs needed for higher-tier Alchemy and Forging.',
      },
    ],
  },
  {
    id: 'martial',
    roman: 'III',
    name: 'Martial Arts & Stances',
    tagline: 'Outread rivals through the Edge–Guard–Flow triangle and programmable Battle Scripts.',
    features: [
      'Nine-Slot Martial Loadout',
      'Edge > Guard > Flow > Edge Stance Triangle',
      'If-Then Battle Script Rules',
      '12-Round Deterministic Sparring',
      'Glimpse Technique Learning',
    ],
    connections: [
      {
        targetPillarId: 'crafts',
        targetName: 'Hundred Crafts',
        relationship: 'Forged weapons add Attack power and awaken soulbound traits in duels.',
      },
      {
        targetPillarId: 'world',
        targetName: 'Sects & World',
        relationship: 'Sparring victories earn Sect Contribution and spread your name on the Rumor Board.',
      },
    ],
  },
  {
    id: 'crafts',
    roman: 'IV',
    name: 'Hundred Crafts & Economy',
    tagline: 'Master five lifespan-free professions and trade surplus treasures through the Pavilion.',
    features: [
      'Alchemy Pills & Pill Toxicity Management',
      'Soulbound Weapon Forging',
      'Cave Spirit Formations & Escape Talismans',
      'Cave Herb Garden Plots',
      'Treasure Pavilion Market',
    ],
    connections: [
      {
        targetPillarId: 'cultivation',
        targetName: 'Cultivation',
        relationship: 'Cultivation arrays raise Qi refinement rates; Lotus Purge Elixirs cleanse toxicity and soothe instability.',
      },
      {
        targetPillarId: 'world',
        targetName: 'Sects & World',
        relationship: 'Awakening of Insects (Jingzhe) accelerates Herb Garden growth and Wood Qi.',
      },
    ],
  },
  {
    id: 'world',
    roman: 'V',
    name: 'Sects & Living World',
    tagline: 'A shared clock of 24 Solar Terms, six sects, weekly Vein Wars, and a cracking Heaven Seal.',
    features: [
      'Six Joinable Launch Sects',
      'Sect Spirit Vein Bonuses & Contribution',
      '24 Solar Terms Seasonal Modifiers',
      'Server-Wide Heaven Seal Integrity',
      'Rumor Board & Chronicles',
    ],
    connections: [
      {
        targetPillarId: 'cultivation',
        targetName: 'Cultivation',
        relationship: 'Lowering the Heaven Seal below 70%, 40%, and 15% opens the highest realms.',
      },
      {
        targetPillarId: 'exploration',
        targetName: 'Exploration',
        relationship: 'As Epochs advance, locked frontier regions like Ashen Desert and The Scar open.',
      },
    ],
  },
];

export const CODEX_THREADS: CodexThread[] = [
  {
    id: 'thread-seven-systems',
    pillarId: 'cultivation',
    title: 'The Seven Cultivation Systems, Refinement & Hybrid Paths',
    author: 'Archive Keeper',
    updated: 'Core Loop',
    summary:
      'How Raw Qi, Qi Refinement, Foundation Quality, and the Five Hybrid Cultivation Paths work together without locking you into a rigid early class.',
    featuresCovered: [
      'Raw Qi vs Refined Qi & Purity',
      'Methods, Locations & Focus',
      'Foundation Quality Grades',
      'Five Hybrid Paths',
    ],
    bodyParagraphs: [
      'A cultivator does not grow powerful merely by hoarding energy. Cultivation unfolds across seven interconnected systems: Qi Cultivation, Qi Refinement, Foundation Development, Dao Comprehension, Heart & Soul Cultivation, Cultivation Specialization, and Realm Advancement.',
      'Passive and offline meditation draw Raw Qi according to your chosen Cultivation Method, Location, Focus, and Spirit Root compatibility. Refining converts Raw Qi into Refined Qi (RefinedQi = RawQi × RefinementEfficiency) and raises Qi Purity—the quality rating that governs breakthrough stability and technique mastery.',
      'Every cultivator builds a shared foundation across Dantian, Meridians, Physical Body, and Soul Strength, earning Foundation Quality grades from Flawed through Perfect. Upon reaching Foundation Establishment, you choose a Primary Path (Qi, Body, Soul, Martial, or Dao) and unlock a Secondary Path at Golden Core.',
    ],
    keyTable: {
      headers: ['Cultivation Path', 'Core Focus', 'Ideal Style'],
      rows: [
        ['Qi Cultivation', 'Energy capacity, refinement efficiency, elemental arts', 'Versatile spellcasters & array practitioners'],
        ['Body Cultivation', 'Strength, Vitality, physical defense & tempering', 'Frontline iron-body fighters'],
        ['Soul Cultivation', 'Soul Strength, mental resistance, deviation control', 'Spiritual perception & formation tacticians'],
        ['Martial Cultivation', 'Weapon mastery, stance power, technique proficiency', 'Sword, spear, and sabre duelists'],
        ['Dao Cultivation', 'Insight growth, Dao Intent, Dao Fragment synergy', 'Philosophical hybrid specialists'],
      ],
    },
    connectedThreadIds: ['thread-vessel-system', 'thread-realms-roots', 'thread-dao-intent', 'thread-alchemy-toxicity'],
  },
  {
    id: 'thread-vessel-system',
    pillarId: 'cultivation',
    title: 'The Vessel System: Inner Architecture, Natures & Evolution',
    author: 'Archive Keeper',
    updated: 'Core Architecture',
    summary:
      'How your permanent spiritual Vessel coordinates Dantian, Meridians, Body, Soul, and Dao Heart through Origins, Natures, Quality, five non-currency development tracks, and Realm transformation.',
    featuresCovered: [
      'Vessel vs Dantian & Meridians',
      'Vessel Origin, Nature, Quality & Traits',
      'Five Development Tracks & Realm Evolution',
      'Vessel Capacity, Strain & Recovery',
    ],
    bodyParagraphs: [
      'Every cultivator possesses one permanent spiritual Vessel—not an equipment item or a simple alias for the Dantian, but the central internal architecture governing Absorption, Storage, Refinement, Circulation, and Transformation.',
      'Your fluid Qi Vessel anchors the Gather & Refine home screen as raw Qi streams into it for purification, while internal training sits in Foundation & Dao and realm trials resolve in Breakthrough.',
      'Your Vessel carries an Origin (Innate, Tempered, Inherited, Awakened, or Reconstructed), a Nature (Primal, Crystal, Furnace, Void, or Verdant), an improvable Quality grade (Flawed to Perfect), and distinct Traits. Rare Natures shape how energy is handled rather than conferring automatic superiority.',
      'Accumulated Raw Qi and Refined Qi cannot exceed Vessel Capacity. Pushing massive surges into refinement or suffering a failed breakthrough adds temporary Vessel Strain without ever permanently destroying Quality or Traits; recovery and Heart Cultivation clear Strain and restore Stability.',
      'Development progresses across five dedicated tracks—Expansion, Refinement, Stabilization, Circulation, and Resonance—earned organically through Qi gathering, refining, Foundation training, and Insight, transforming your Vessel across nine evolutionary stages as you ascend.',
    ],
    keyTable: {
      headers: ['Realm', 'Vessel Evolution', 'Dominant Role'],
      rows: [
        ['1. Mortal Tempering', 'Dormant Vessel', 'Establishes baseline storage and tolerance'],
        ['2. Qi Gathering', 'Awakened Vessel', 'Manifests Nature resonance and active absorption'],
        ['3. Foundation', 'Stabilized Vessel', 'Balances Dantian pressure and meridian circulation'],
        ['4. Golden Core', 'Condensed Vessel', 'Compresses refined purity at high capacity'],
        ['5. Nascent Soul', 'Spiritual Vessel', 'Harmonizes Soul perception with Vessel Resonance'],
        ['6. Deity Transformation', 'Transformed Vessel', 'Projects Domain resonance without deviation'],
        ['7. Void Refinement', 'Spatial Vessel', 'Channels high-density cosmic Qi safely'],
        ['8. Dao Unity', 'Harmonized Vessel', 'Unifies all five development tracks with Dao Law'],
        ['9. Tribulation Transcendence', 'Transcendent Vessel', 'Withstands Heaven Judgment during ascension'],
      ],
    },
    connectedThreadIds: ['thread-seven-systems', 'thread-realms-roots', 'thread-dao-intent'],
  },
  {
    id: 'thread-realms-roots',
    pillarId: 'cultivation',
    title: 'Nine Realms, Spirit Roots & Recoverable Breakthroughs',
    author: 'Archive Keeper',
    updated: 'Core Mechanics',
    summary: 'How Spirit Root multipliers, Foundation Quality, Dao Heart, and Pill Toxicity shape Realm advancement and recovery.',
    featuresCovered: ['Nine Realms Ladder', 'Breakthrough Formula (5%–95%)', 'Cultivation Instability & Recovery'],
    bodyParagraphs: [
      'Every cultivator begins mortal with a finite Lifespan clock. Reaching a higher Realm expands your maximum lifespan, unlocks new martial slots, and raises base Qi generation.',
      'Before attempting a breakthrough, every modifier is shown transparently: Base Realm Chance + Insight Bonus + Root Bonus + Dao Heart + Karma + Sect Spirit Vein + Foundation Readiness minus Pill Toxicity, strictly clamped between 5% and 95%.',
      'A failed breakthrough costs 30% of Refined Qi, 8–15 Years of Life, 10 Dao Heart, and inflicts temporary Cultivation Instability—preventing reckless back-to-back attempts until you stabilize through Heart Cultivation, meditation, or healing elixirs.',
    ],
    keyTable: {
      headers: ['Realm', 'Stages', 'Lifespan Cap', 'Key Unlock'],
      rows: [
        ['1. Mortal Tempering', '9', '80 yrs', 'Common foundation, martial arts, first sect'],
        ['2. Qi Gathering', '9', '120 yrs', 'Elemental affinities, Heart Method, Major Dao'],
        ['3. Foundation', '4', '200 yrs', 'Primary Cultivation Path, found sect, 2nd Craft'],
        ['4. Golden Core', '4', '500 yrs', 'Secondary Path, Dao Art slot, Minor Dao'],
        ['5. Nascent Soul', '4', '1,000 yrs', 'Hybrid path synthesis, Mystic Art slots'],
        ['6. Deity Transformation', '3', '2,000 yrs', 'Personal Domain in duels'],
        ['7. Void Refinement', '3', '4,000 yrs', 'Secret Realm key (Seal < 70%)'],
        ['8. Dao Unity', '3', '8,000 yrs', 'World-scale Dao Law (Seal < 40%)'],
        ['9. Tribulation Transcendence', '1', '16,000 yrs', 'Ascension trial (Seal < 15%)'],
      ],
    },
    connectedThreadIds: ['thread-seven-systems', 'thread-vessel-system', 'thread-dao-intent', 'thread-alchemy-toxicity', 'thread-heaven-seal'],
  },
  {
    id: 'thread-dao-intent',
    pillarId: 'cultivation',
    title: 'Heart, Soul, Karma & the Three Intent Axes',
    author: 'Archive Keeper',
    updated: 'Character & Morality',
    summary: 'Separating Dao Heart, Soul Strength, and Dao Intent while awakening Dao Fragments from Fate choices.',
    featuresCovered: ['Dao Heart (0–100)', 'Soul Strength', 'Dao Intent & Fragments'],
    bodyParagraphs: [
      'Heart & Soul cultivation separates three distinct pillars: Dao Heart (0–100 mental stability and deep-seclusion poise), Soul Strength (an attribute governing perception and spiritual resistance), and Dao Intent (personal alignment across three moral axes).',
      'Your three living moral axes run from -100 to +100: Mercy vs Ruthlessness, Order vs Freedom, and Bond vs Detachment. Fate Events shift these axes and record Merit or Sin.',
      'Pushing two axes past ±20 awakens permanent Dao Fragments—such as Dao of Stillness (Order +20, Detachment -20), which doubles uninterrupted seclusion Qi bonuses from +10% to +20%.',
    ],
    connectedThreadIds: ['thread-seven-systems', 'thread-realms-roots', 'thread-explore-fate'],
  },
  {
    id: 'thread-explore-fate',
    pillarId: 'exploration',
    title: 'Xuanhuang Regions, Skirmishes & Fate Encounters',
    author: 'Wayfarer Guild',
    updated: 'World Travel',
    summary: 'Navigating Qi Density tiers, Beast Tide Rifts, instant wild encounters, and long patrols.',
    featuresCovered: ['Regional Qi Density', 'Explore & Encounter Now', 'Beast Tide Rifts'],
    bodyParagraphs: [
      'The Xuanhuang Continent spans distinct regions rated by Qi Density (1–9) and Danger. Four launch zones—Dayan Plains, Azure Cloud Range, Bloodmist Marshes, and Thousand-Beast Forest—are open immediately.',
      'When visiting any unlocked node, you can immediately trigger an exploration encounter—facing rogue cultivators or marsh beasts in stance combat or discovering hidden spirit springs—or dispatch a timed patrol for Spirit Stones and Insight.',
      'Temporary Beast Tide Rifts flare up across regions, raising rewards and feeding events back into the World Rumor Board.',
    ],
    connectedThreadIds: ['thread-dao-intent', 'thread-stances-duels'],
  },
  {
    id: 'thread-stances-duels',
    pillarId: 'martial',
    title: 'Stance Triangle & Programmable Battle Scripts',
    author: 'Sword Pavilion',
    updated: 'Combat System',
    summary: 'Master Edge, Guard, and Flow counters alongside deterministic 12-round Battle Scripts.',
    featuresCovered: ['Edge > Guard > Flow Triangle', 'Damage Formula', 'If-Then Battle Script'],
    bodyParagraphs: [
      'Combat resolves across up to 12 deterministic rounds using three stances: Edge breaks Guard for ×1.5 damage; Guard absorbs Flow and restores +12 combat Qi; Flow slips past Edge for counter-strikes.',
      'Your Battle Script evaluates ordered conditions—such as switching to Jade Bell Guard when combat Qi dips below 30%, or countering with Flowing Mist if an opponent repeats Edge twice.',
      'Techniques matching your Spirit Root elements deal 1.25× elemental affinity damage instead of 0.8×, rewarding builds that harmonize weapon arts with innate roots.',
    ],
    keyTable: {
      headers: ['Stance', 'Beats', 'Loses To', 'Special Effect'],
      rows: [
        ['Edge', 'Guard', 'Flow', '×1.5 breakthrough strike against Guard'],
        ['Guard', 'Flow', 'Edge', 'Refunds +12 combat Qi on favorable read'],
        ['Flow', 'Edge', 'Guard', 'Evades heavy momentum and counters'],
      ],
    },
    connectedThreadIds: ['thread-realms-roots', 'thread-sects-veins'],
  },
  {
    id: 'thread-alchemy-toxicity',
    pillarId: 'crafts',
    title: 'Professions, Pill Toxicity & the Treasure Pavilion',
    author: 'Hundred Crafts Hall',
    updated: 'Crafting & Trade',
    summary: 'Why crafting costs zero Years of Life, how Pill Toxicity accumulates, and how to purge it.',
    featuresCovered: ['0-Lifespan Crafting', 'Pill Toxicity Penalty', 'Herb Garden & Market'],
    bodyParagraphs: [
      'Unlike seclusion or distant travel, Alchemy, Forging, Formation arrays, and Talismans cost zero Years of Life—making crafts the primary way to turn Spirit Stones into lasting power without aging.',
      'Consuming Qi and Breakthrough pills builds Pill Toxicity (0–100). Each point of Toxicity reduces breakthrough odds, so wise cultivators brew Lotus Purge Elixirs before attempting major Realm leaps.',
      'Your personal Cave Herb Garden steadily matures spirit herbs, while the Treasure Pavilion lets you acquire rare manuals and forging cores.',
    ],
    connectedThreadIds: ['thread-realms-roots', 'thread-heaven-seal'],
  },
  {
    id: 'thread-sects-veins',
    pillarId: 'world',
    title: 'The Six Sects & Spirit Vein Stewardship',
    author: 'Dayan Herald',
    updated: 'Sects & Politics',
    summary: 'Choosing between Righteous, Demonic, and Neutral sects to claim Spirit Vein bonuses.',
    featuresCovered: ['Six Launch Sects', 'Vein Qi Bonus', 'Sect Contribution'],
    bodyParagraphs: [
      'Six major sects hold seats across Xuanhuang: Azure Cloud Sword Pavilion and Qingxu Daoist Hall uphold Righteous order; Blood Lotus Hall and Yellow Springs Court pursue Demonic power; Sunken Lotus Monastery and Thousand-Beast Lodge walk Neutral paths.',
      'Membership grants an immediate Spirit Vein Qi multiplier (+11% to +14%) that strengthens both cave seclusion and Realm breakthrough odds. Sparring victories build Contribution toward Sect rank.',
    ],
    connectedThreadIds: ['thread-stances-duels', 'thread-heaven-seal'],
  },
  {
    id: 'thread-heaven-seal',
    pillarId: 'world',
    title: "Solar Terms & Heaven's Seal Integrity",
    author: 'Observatory Elder',
    updated: 'Cosmology',
    summary: 'How the 24 Solar Terms shift cultivation yields and how the weakening Seal unlocks higher Realms.',
    featuresCovered: ['24 Solar Terms', 'Heaven Seal Milestones', 'Chronicles & Rumor Board'],
    bodyParagraphs: [
      'The world advances through seasonal Solar Terms such as Awakening of Insects (Jingzhe, boosting Wood Qi and Herb Gardens by +20%) and Grain Rain (Guyu, favoring Water arts and Alchemy).',
      "Above every cultivator hangs the Heaven Seal. Starting near 84%, the Seal's gradual cracking unlocks Void Refinement (<70%), Dao Unity (<40%), and Tribulation Transcendence (<15%) for the entire world.",
    ],
    connectedThreadIds: ['thread-realms-roots', 'thread-alchemy-toxicity', 'thread-sects-veins'],
  },
];
