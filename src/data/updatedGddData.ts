export interface GddSectionRecord {
  id: string;
  title: string;
  hanzi: string;
  summary: string;
  diagramImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  tables?: {
    caption: string;
    headers: string[];
    rows: string[][];
  }[];
  bullets?: string[];
}

export const UPDATED_GDD_META = {
  title: 'DAO — Game Design Document (Finalized Cultivation Spec)',
  author: '@Yin',
  date: 'Nov 25, 2026',
  genre: 'Xianxia / Wuxia Persistent Browser Game (PBBG)',
  serverModel: 'Worlds up to 5,000 active players · 12-week Epoch · 24 Solar Terms',
  monetizationRule: 'Free to play · Cosmetics & convenience only · Zero sale of Qi, Stones, or Breakthrough power',
};

export const UPDATED_GDD_SECTIONS: GddSectionRecord[] = [
  {
    id: 'vision',
    title: 'Vision, Pillars & Lessons',
    hanzi: '立意宗旨',
    summary:
      'DAO is a persistent browser game where one cultivator’s life—from a mortal body slowly dying to a being able to unseal Heaven—plays out in a shared world running on server clocks.',
    bullets: [
      'Locked Progression Model: Hybrid — passive/offline cultivation combined with active gameplay and meaningful decisions.',
      'Locked Cultivation Paths: Hybrid — every cultivator shares a common foundation, then develops specialized cultivation paths.',
      'Locked Breakthrough Failure: Meaningful — failure triggers backlash & temporary instability, yet remains recoverable.',
      'Philosophy: A cultivator must absorb spiritual energy, refine it, understand it, strengthen their foundation, and prove worthy of advancing.',
      'Ten minutes is enough, two hours is rewarded: capped at three timer lanes with decisions inside waits.',
    ],
    tables: [
      {
        caption: 'Reference Synthesis',
        headers: ['Reference', 'What DAO Takes', 'What DAO Changes'],
        rows: [
          ['Amazing Cultivation Simulator', 'Sect home base, crafts, Qi-vein feng shui, Qi deviation', 'One cultivator instead of a colony; depth organized into clean Chamber tabs'],
          ['Where Winds Meet', 'Weapon + Mystic Arts, rival learning, cosmetic-only F2P', 'Action combat becomes stance-based exchanges; original world'],
          ['Tale of Immortal', 'Independent NPC families/grudges, Mountains & Seas beasts, Fate events', 'Shared server world with public consequences'],
          ['Idle Xianxia PBBGs', 'Offline timers, Dao paths, rebirth legacy, lifespan clock', 'No unbounded pile-up; decisions sit inside waits'],
        ],
      },
    ],
  },
  {
    id: 'finalized-cultivation-architecture',
    title: 'Finalized Cultivation: 7 Systems & Loop',
    hanzi: '七元修道',
    summary:
      'Cultivation consists of seven interconnected systems feeding into one primary cycle that players may interrupt at any time for exploration, crafting, or PvP.',
    diagramImage: {
      src: '/assets/aistudio/mermaid-diagram_70fff99d.png',
      alt: 'DAO Primary Cultivation Loop Flowchart',
      caption: 'Primary Cultivation Loop: Method -> Location & Focus -> Passive/Offline Qi -> Refine -> Foundation -> Dao Comprehension -> Path -> Resources -> Breakthrough Evaluation -> Result & Recovery.',
    },
    tables: [
      {
        caption: 'The Seven Interconnected Cultivation Systems',
        headers: ['#', 'System', 'Role', 'Core Purpose'],
        rows: [
          ['01', 'Qi Cultivation', 'Activity', 'Absorb and accumulate Raw Qi via Method, Location, Focus, and Offline clock'],
          ['02', 'Qi Refinement', 'Foundation', 'Convert Raw Qi into Refined Qi (RefinedQi = RawQi × Efficiency) and raise Qi Purity'],
          ['03', 'Foundation Development', 'Foundation', 'Strengthen Dantian, Meridians, Physical Body, and earn Foundation Quality grades'],
          ['04', 'Dao Comprehension', 'Progression', 'Develop Insight, five Dao Disciplines, Dao Intent axes, and Dao Fragments'],
          ['05', 'Heart & Soul Cultivation', 'Foundation', 'Separate Dao Heart (0–100), Soul Strength attribute, and Dao Intent alignment'],
          ['06', 'Cultivation Specialization', 'Progression', 'Advance from shared foundation into Primary & Secondary Hybrid Paths'],
          ['07', 'Realm Advancement', 'Milestone', 'Prepare checklists, resolve transparent odds (5%–95%), and handle backlash/recovery'],
        ],
      },
      {
        caption: 'Cultivation Methods, Locations & Focuses',
        headers: ['Category', 'Entries', 'Key Modifiers / Advantage'],
        rows: [
          ['Methods', 'Azure Cloud Scripture, Crimson Flame Manual, Verdant Wood Sutra, Iron Mountain Canon, Silent Moon Scripture', 'Qi absorption (×0.95–1.18), elemental resonance, refinement efficiency (+0–8%)'],
          ['Locations', 'Ordinary Cave, Spirit Mountain, Sect Spirit Vein, Ancient Spirit Ground, Secret Realm', 'Location multiplier L (×1.00–1.65) and regional elemental bias'],
          ['Focuses', 'Qi Gathering, Qi Refinement, Dao Comprehension, Body Tempering, Heart Cultivation', 'Directs offline and passive session output toward Raw Qi, Refinement, Insight, Body, or Heart'],
        ],
      },
    ],
    bullets: [
      'Qi Generation Formula: Q_g = B_q × L × M × R × S (Base × Location × Method × Root × Situational).',
      'Offline Cultivation Rules: server timestamps, configurable offline cap (8h), no overlapping cultivation sessions.',
      'Lifespan Clock Rule: lifespan acts as an in-game aging clock synced with the world clock rather than arbitrary click fees (Crafting costs 0 Years).',
    ],
  },
  {
    id: 'finalized-cultivation-mechanics',
    title: 'Refinement, Foundation & Hybrid Paths',
    hanzi: '炼精筑基',
    summary:
      'Raw Qi and Refined Qi remain strictly distinct; Qi Purity is a quality rating rather than a spendable currency; players share a common foundation before branching into Hybrid Paths.',
    tables: [
      {
        caption: 'Foundation Components & Quality Grades',
        headers: ['Dimension', 'Progression Scope', 'Quality / Output'],
        rows: [
          ['Dantian', 'Capacity, stability, compression, circulation', 'Raises Refinement Efficiency & Qi Purity'],
          ['Meridians', 'Capacity, circulation speed, resilience, control', 'Protects against backlash & raises Efficiency'],
          ['Body Cultivation', 'Strength, Vitality, Endurance, Constitution, Recovery', 'Supports frontline & Martial builds'],
          ['Foundation Quality', 'Flawed → Ordinary → Solid → Excellent → Perfect', 'Earned via preparation; flawed foundations remain improvable'],
        ],
      },
      {
        caption: 'Five Hybrid Cultivation Paths & Unlock Schedule',
        headers: ['Path / Milestone', 'Focus / Unlock Rule', 'Primary Synergy'],
        rows: [
          ['1. Qi Cultivation', 'Spiritual energy capacity, elemental arts, advanced refinement', 'Spellcasters & array specialists'],
          ['2. Body Cultivation', 'Physical perfection, strength, vitality, close combat', 'Durable frontline fighters'],
          ['3. Soul Cultivation', 'Soul Strength attribute, spiritual perception, deviation resistance', 'Mental combat & formation tacticians'],
          ['4. Martial Cultivation', 'Weapon mastery, stances, technique proficiency', 'Sword, spear, and fist duelists'],
          ['5. Dao Cultivation', 'Dao comprehension, Intent alignment, Dao Fragments', 'Unusual & hybrid Dao builds'],
          ['Unlock Schedule', 'Mortal (Common) → Qi Gathering (Affinities) → Foundation (Primary) → Golden Core (Secondary) → Nascent Soul (Hybrid)', 'Prevents early class lock-in'],
        ],
      },
    ],
    bullets: [
      'Heart & Soul Separation: Dao Heart (0–100 stability), Soul Strength (character attribute), Dao Intent (3 moral axes: Mercy/Ruthlessness, Order/Freedom, Bond/Detachment).',
      'Breakthrough Failure & Instability: loses 30% Qi, 8–15 Years, 10 Dao Heart, and inflicts temporary Cultivation Instability until stabilized via Heart Cultivation, Meditation, or Healing Pills.',
    ],
  },
  {
    id: 'finalized-cultivation-balancing',
    title: 'Balancing Safeguards & 10-Phase Order',
    hanzi: '平衡法度',
    summary:
      'Engineering safeguards, still-to-be-tuned numerical coefficients, and the 10-phase implementation sequence from Mortal Tempering through world integration.',
    tables: [
      {
        caption: 'Implementation Safeguards & Numerical Spec Matrix',
        headers: ['System', 'Locked Design Rule', 'Numerical Parameters Requiring Live Tuning'],
        rows: [
          ['Qi Generation & Refinement', 'Q_g = B_q × L × M × R × S; RefinedQi = RawQi × Eff', 'Base B_q per Realm, method multipliers, offline accumulation cap'],
          ['Offline & Lifespan Clock', 'Server-authoritative timestamps; atomic breakthrough transactions', 'Lifespan-to-real-time ratio, offline tick caps'],
          ['Breakthroughs & Recovery', 'P = clamp(5, 95, B + I + R + D + K + S - T); recoverable backlash', 'Instability recovery duration, Perfect Breakthrough bonus curve'],
        ],
      },
      {
        caption: 'Recommended 10-Phase Development Order',
        headers: ['Phase', 'Scope'],
        rows: [
          ['1–2', 'Character attributes, Spirit Roots, Realm structure, Qi Gathering & offline progression'],
          ['3–4', 'Qi Refinement, Dantian, Meridians, Insight, Dao Heart & Dao Intent'],
          ['5–6', 'Breakthrough preparation/resolution, Foundation Quality & instability recovery'],
          ['7–8', 'Hybrid Cultivation Specialization, Deep Seclusion & advanced cultivation'],
          ['9–10', 'Body/Soul higher Dao systems & full Xuanhuang living-world integration'],
        ],
      },
    ],
  },
  {
    id: 'vessel-system-spec',
    title: 'The Vessel System Specification',
    hanzi: '灵躯器道',
    summary:
      'The Vessel is each cultivator’s unique central spiritual architecture coordinating Dantian, Meridians, Body, Soul, and Dao Heart—governed by Origin, Nature, Quality, Traits, five non-currency development tracks, and Realm evolution.',
    bullets: [
      'Five Core Responsibilities: Absorption (receive Raw Qi), Storage (hold up to Vessel Capacity), Refinement (convert Raw Qi into Refined Qi), Circulation (route Qi through meridians), and Transformation (evolve across Realms).',
      'Identity Separation: Origin (Innate, Tempered, Inherited, Awakened, Reconstructed) + Nature (Primal, Crystal, Furnace, Void, Verdant) + Quality (Flawed → Perfect) + Traits. Rare Natures grant distinct strengths rather than automatic superiority.',
      'Core Formulas: Q_stored <= Q_capacity (full Vessel halts overflow gathering); Q_refined = Q_raw × E_refinement; Q_gathered = Q_base × L × M × R × S.',
      'Vessel Strain & Recovery: Excessive single-surge refinement (>35% capacity) or failed breakthroughs add temporary Vessel Strain, never permanently destroying Vessel Quality or Traits; recovery restores Stability and clears Strain.',
      'Conceptual Data Contract (CultivationVessel): id, nature, origin, quality, realmEvolution, capacity, stability, refinementEfficiency, circulationEfficiency, resonance, traits[], development{expansion, refinement, stabilization, circulation, resonance}, strain, state, history[].',
    ],
    tables: [
      {
        caption: 'Primary Vessel Attributes & Five Development Tracks (Progress 0–100, Not Currencies)',
        headers: ['Attribute / Track', 'Governing System / Effect', 'Primary Advancement Source'],
        rows: [
          ['Vessel Capacity (Expansion)', 'Upper storage bound for Raw + Refined Qi', 'Qi Gathering & Dantian expansion'],
          ['Refinement Efficiency & Quality (Refinement)', 'Conversion ratio of Raw Qi -> Refined Qi & Vessel Quality grade', 'Qi Refinement & Alchemy sessions'],
          ['Vessel Stability (Stabilization)', 'Resistance to surge Strain and breakthrough deviation', 'Body Tempering, Heart Cultivation & Recovery'],
          ['Circulation Efficiency (Circulation)', 'Meridian delivery speed, combat Qi flow & control', 'Meridian training & Martial drills'],
          ['Vessel Resonance (Resonance)', 'Elemental & method synergy plus resonant Trait awakening', 'Soul cultivation, Dao Insight & Root mastery'],
        ],
      },
      {
        caption: 'Streamlined Cultivation Navigation Hierarchy (3 Unified Tabs, <= 2 Clicks Everywhere)',
        headers: ['Primary Tab', 'Scope', 'Player Intention & Rules'],
        rows: [
          ['Gather & Refine (Default)', 'D3 Qi Stream + Liquid Vessel + Gather/Refine/Setup/Tracks', 'Unified Cultivation home showing the D3 fluid Raw Qi particle stream converging into the Liquid Qi Vessel, direct Draw/Refine/Seclusion actions, Method/Location/Focus selectors, Nature attunement, and 5 Vessel tracks'],
          ['Foundation & Dao', 'Foundation, Heart/Soul, Intent Axes & Paths', 'Side-by-side internal training (Dantian/Meridians/Body/Soul), Instability recovery, visual Dao Intent balance axes, and Hybrid Five Paths'],
          ['Breakthrough', 'Requirements, Radial Odds & History', 'Current vs Next Realm/Stage, icon checklist readiness, radial 5%–95% odds gauge, failure cost, and breakthrough history'],
        ],
      },
      {
        caption: 'Vessel Realm Evolution & MVP Implementation Roadmap',
        headers: ['Phase / Realm Tier', 'Evolution Stage / Scope', 'Milestone Deliverable'],
        rows: [
          ['Realms 1–3', 'Dormant → Awakened → Stabilized Vessel', 'Phase 1 MVP: Nature, Quality, Capacity, Stability, Refinement, 4-Tab Cultivation Navigation'],
          ['Realms 4–6', 'Condensed → Spiritual → Transformed Vessel', 'Phase 2: Five development tracks, Traits, Circulation, Resonance, animated states'],
          ['Realms 7–9', 'Spatial → Harmonized → Transcendent Vessel', 'Phase 3–4: Inherited/Reconstructed origins, Dao Fragment links, NPC & Sect teachings'],
        ],
      },
    ],
  },
  {
    id: 'core-loop',
    title: 'Core Loop & Three Timer Lanes',
    hanzi: '三途循环',
    summary:
      'Every visit follows one rhythm: collect what finished, answer one Fate Event decision (~1 in 3 timers), queue the next timers, leave.',
    tables: [
      {
        caption: 'Three Simultaneous Timer Lanes',
        headers: ['Lane', 'Activities', 'Output', 'Risk'],
        rows: [
          ['Cultivate', 'Seclusion in cave, method, depth (max 12h)', 'Raw/Refined Qi, Insight, Dao Comprehension', 'Costs Years of Life; deep seclusion risks Qi deviation'],
          ['Journey', 'Missions, travel, exploration, Secret Realms (max 4h)', 'Drops, Reputation, Fate Events', 'Injury, ambush, karmic debt'],
          ['Craft', 'Alchemy, forging, formations, herb garden (max 8h)', 'Pills, gear, talismans, Mastery', 'Failed batches; pill toxicity (0 Years spent)'],
        ],
      },
    ],
  },
  {
    id: 'creation',
    title: 'Character Creation: Roots, Physiques & Fate',
    hanzi: '灵根命格',
    summary:
      'Creation takes ~3 minutes: Name & modular cosmetic portrait, Origin, Spirit Root (3 rolled, 1 free reroll), Special Physique (1 in 20), Fate Card, and 6-choice Mortal Years prologue.',
    tables: [
      {
        caption: 'Spirit Root Distribution & Multipliers',
        headers: ['Root Type', 'Roll Chance', 'Qi Gain', 'Full-Power Elements', 'Special Note'],
        rows: [
          ['Heavenly', '2%', '×1.5', '1', '+10 points breakthrough chance'],
          ['Dual', '13%', '×1.25', '2', 'Balanced specialization'],
          ['Triple', '35%', '×1.0', '3', 'Baseline'],
          ['Quad', '30%', '×0.85', '4', 'Broad element coverage'],
          ['Pseudo (5)', '15%', '×0.7', '5', '+20% Insight; never takes -25% elemental penalty'],
          ['Mutant', '5%', '×1.2', '1 + variant', 'Ice/Lightning/Wind; +10% Qi deviation risk'],
        ],
      },
    ],
  },
  {
    id: 'cultivation',
    title: 'Nine Realms & Dao Intent',
    hanzi: '九境修真',
    summary:
      'Five resources (Refined Qi, Insight, Years of Life, Dao Heart 0–100, Karma Merit/Sin). Uninterrupted seclusion grants +10% Stillness Qi bonus. Breakthrough odds clamp 5%–95%.',
    tables: [
      {
        caption: 'Nine Cultivation Realms',
        headers: ['#', 'Realm', 'Stages', 'Lifespan Cap', 'Test / Breakthrough', 'Unlocks'],
        rows: [
          ['1', 'Mortal Tempering', '9 layers', '80 yrs', 'Body Trial', 'Common foundation, martial arts, first sect'],
          ['2', 'Qi Gathering', '9 layers', '120 yrs', 'Qi Surge', 'Affinities, Heart Method, Major Dao'],
          ['3', 'Foundation', '4 stages', '200 yrs', 'Foundation Trial', 'Primary Path, found sect, 2nd Craft'],
          ['4', 'Golden Core', '4 stages', '500 yrs', 'First Lightning Tribulation', 'Secondary Path, Dao Art, spirit beast'],
          ['5', 'Nascent Soul', '4 stages', '1,000 yrs', 'Soul Tribulation', 'Hybrid Path synthesis, Mystic Arts'],
          ['6', 'Deity Transformation', '3 stages', '2,000 yrs', 'Heart-Demon Tribulation', 'Domain personal zone'],
          ['7', 'Void Refinement', '3 stages', '4,000 yrs', 'Void Tribulation (Seal <70%)', 'Secret Realm key; Holy Land'],
          ['8', 'Dao Unity', '3 stages', '8,000 yrs', 'Dao Tribulation (Seal <40%)', 'Dao Law world passive'],
          ['9', 'Tribulation Transcendence', '1 stage', '16,000 yrs', "Heaven's Judgment (Seal <15%)", 'Ascension trial'],
        ],
      },
    ],
  },
  {
    id: 'combat',
    title: 'Martial Arts, Stances & Scripted Duels',
    hanzi: '三势论剑',
    summary:
      '9-slot loadout (1 Heart Method, 1 Weapon Art, 1 Movement Art, 3 Moves, 1 Dao Art, up to 2 Mystic Arts). Stance triangle: Edge beats Guard (+50% dmg), Guard beats Flow (refunds Qi), Flow beats Edge (counter).',
    bullets: [
      'Damage = P × (A / (A + D)) × E × S (E ∈ {0.8, 1.0, 1.25}, S ∈ {0.6, 1.0, 1.5}).',
      'Scripted duels use up to 5 if-then Battle Script rules across 12 deterministic rounds.',
      'Winner has 15% Glimpse chance to partially copy an opposing Move.',
      'Normal PvP causes 1–6h lane injury; only Realm 4+ opt-in Death Duels trigger rebirth.',
    ],
  },
  {
    id: 'sects-world',
    title: 'Sects, Vein Wars, Xuanhuang Continent & Cosmology',
    hanzi: '宗门天痕',
    summary:
      'Six joinable NPC sects at launch, 9 Xuanhuang regions (~100 nodes), weekly 3-Vein Wars, and a 6-Epoch mystery culminating in a server-wide Choice over the Heaven Seal.',
    bullets: [
      'Master-Disciple (5% tribute), Dao Companions (+15% secluded Qi), Sworn Siblings, and Oaths/Grudges.',
      '300 living NPCs simulated hourly by the World Director and reported via the Rumor Board.',
      '3-Act Lore Arc: The Seal (Epochs 1–2) → The Fragments (Epochs 3–4) → The Hollow (Epochs 5–6).',
    ],
  },
  {
    id: 'economy-ops',
    title: 'Economy, Epochs, Monetization & Tech Stack',
    hanzi: '法度运营',
    summary:
      'Spirit Stones (4 grades, 100:1) act as the single tradable currency with Court Levy sinks; Heaven Jade is cosmetic/convenience-only.',
    tables: [
      {
        caption: 'Technical Stack & Live Ops Targets',
        headers: ['Layer', 'Specification', 'Target / Rule'],
        rows: [
          ['Client', 'TypeScript + React Installable PWA', 'Desktop + Mobile responsive nav, Web Push'],
          ['API & Jobs', 'NestJS REST/WebSocket + BullMQ on Redis', 'p95 < 200ms · Lazy timestamp resolution'],
          ['Database', 'PostgreSQL (ledger) + Redis (queues/duels)', '5,000 active / 500 concurrent per world'],
          ['Roadmap Gates', 'Loop Test (Jan 29, 2027) → Retention (Apr 23) → Launch (Jul 23)', 'Realms 1–3 Alpha → 1–6 Launch'],
        ],
      },
    ],
  },
];
