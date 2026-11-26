import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addRawQiRespectingVesselCapacity,
  addUnifiedQiRespectingVesselCapacity,
  calculateBreakthroughOdds,
  calculateOfflineCultivation,
  calculateQiGenerationRate,
  calculateSeclusionPayout,
  combineAllReadyTechniques,
  combineTechniquePieces,
  completeAcademyLesson,
  computeHitDamage,
  condenseQiAction,
  contemplateInsight,
  equipInventoryItem,
  equipMovementTechnique,
  equipSecondaryMethod,
  getActiveDaoFragments,
  getEffectiveCombatStats,
  getEffectiveTravelSeconds,
  getEquippedCombatMoves,
  getRealmInsightCap,
  getRealmStatCap,
  getTrainingStoneCost,
  grantTechniquePiece,
  imprintTechnique,
  isTechniqueUsable,
  normalizeCharacter,
  recordMasteryXp,
  recordTechniqueMasteryXp,
  recoverCultivationInstability,
  refineRawQi,
  resolveBreakthrough,
  resolveStanceWinner,
  simulateScriptedDuel,
  toggleCombatTechnique,
  trainPhysicalStat,
  unlockMeridianChannel,
  useInventoryConsumable,
  type CombatMove,
  type PlayerCharacter,
} from './cultivationEngine';

const sampleCharacter: PlayerCharacter = normalizeCharacter({
  name: 'Lin Xuan',
  origin: 'Fallen Scholar Clan',
  rootType: 'Dual',
  rootElements: ['Wood', 'Water'],
  physique: 'Nine-Yin Body',
  physiqueBoon: 'Water Qi surges (+15%)',
  physiqueBurden: 'Cold backlash at every breakthrough',
  fateCard: 'Jade of the Lone Wanderer',
  majorDao: 'Sword',
  minorDao: null,
  realmIndex: 2,
  subStage: 9,
  qi: 500,
  rawQi: 100,
  insight: 125,
  yearsLeft: 108,
  daoHeart: 78,
  merit: 24,
  sin: 6,
  pillToxicity: 10,
  spiritStones: 240,
  contribution: 380,
  heavenJade: 40,
  sectName: 'Azure Cloud Sword Pavilion',
  sectRank: 'Outer Disciple',
  sectQiVeinBonus: 0.12,
  currentNodeId: 'node-azure-gate',
  daoIntent: { mercy: 35, order: 25, bond: 30 },
  dailyPracticeDone: false,
  herbPlotsReady: 2,
  craftMastery: { alchemy: 2, forging: 2, formation: 1, talisman: 1, herbGarden: 3 },
  attackStat: 44,
  defenseStat: 32,
  maxHp: 320,
});

test('seclusion payout applies Root multiplier, Deep x2, Stillness +10% (or +20% with Dao of Stillness)', () => {
  const shallow = calculateSeclusionPayout(sampleCharacter, 100, false, true);
  const deep = calculateSeclusionPayout(sampleCharacter, 100, true, true);
  assert.ok(deep.qiGained > shallow.qiGained * 1.8);
  assert.equal(shallow.deviationRiskPct, 0);
  assert.ok(deep.deviationRiskPct > 0);

  const stillnessChar = {
    ...sampleCharacter,
    daoIntent: { mercy: 0, order: 40, bond: -35 },
  };
  const fragments = getActiveDaoFragments(stillnessChar.daoIntent);
  assert.ok(fragments.some((f) => f.name === 'Dao of Stillness'));
  const stillnessPayout = calculateSeclusionPayout(stillnessChar, 100, false, true);
  assert.ok(stillnessPayout.qiGained > shallow.qiGained);
});

test('breakthrough odds clamp strictly between 5% and 95% and failure applies 30% Qi + Years + Dao Heart + Instability', () => {
  const odds = calculateBreakthroughOdds(sampleCharacter);
  assert.ok(odds.finalChance >= 5 && odds.finalChance <= 95);
  assert.equal(odds.readyByQi, true);

  const pass = resolveBreakthrough(sampleCharacter, 10);
  assert.equal(pass.success, true);
  assert.equal(pass.nextRealmIndex, 3);
  assert.ok(pass.nextYearsLeft > sampleCharacter.yearsLeft);
  assert.equal(pass.nextInstabilityTicks, 0);

  const fail = resolveBreakthrough(sampleCharacter, 99);
  assert.equal(fail.success, false);
  assert.equal(fail.nextRealmIndex, 2);
  assert.equal(fail.nextQi, Math.round(sampleCharacter.qi * 0.7));
  assert.equal(fail.nextDaoHeart, sampleCharacter.daoHeart - 10);
  assert.equal(fail.nextInstabilityTicks, 2);

  // Blocked while unstable, then recoverable
  const unstableChar = {
    ...sampleCharacter,
    instabilityTicks: fail.nextInstabilityTicks,
    qi: fail.nextQi + 300,
    daoHeart: fail.nextDaoHeart,
  };
  const blocked = resolveBreakthrough(unstableChar, 1);
  assert.equal(blocked.success, false);
  assert.match(blocked.summary, /Cultivation Instability/);

  const recovered1 = recoverCultivationInstability(unstableChar);
  const recovered2 = recoverCultivationInstability(recovered1);
  assert.equal(recovered2.instabilityTicks, 0);
  assert.ok(recovered2.daoHeart > unstableChar.daoHeart);
});

test('Qi generation, Physical Training with Realm Stat Caps, Basic Breathing Stone discount, and offline cultivation', () => {
  const rate = calculateQiGenerationRate(sampleCharacter, 0.2);
  assert.ok(rate.qiPerCycle > rate.baseBq);

  const refined = refineRawQi(sampleCharacter);
  assert.ok(refined.refinedGained > 0 && refined.refinedGained <= sampleCharacter.rawQi);
  assert.equal(refined.nextCharacter.rawQi, 0);
  assert.equal(refined.nextCharacter.qi, sampleCharacter.qi + refined.refinedGained);

  // Basic breathing halves training Stone cost
  const basicCost = getTrainingStoneCost(refined.nextCharacter);
  const nonBasicChar = { ...refined.nextCharacter, activeMethodId: 'crimson-flame' as const, secondaryMethodId: null };
  assert.ok(basicCost < getTrainingStoneCost(nonBasicChar));

  // Training physical attribute advances stats, mastery XP, and respects Realm stat cap
  const trained = trainPhysicalStat(refined.nextCharacter, 'str');
  assert.equal(trained.applied, true);
  assert.ok(trained.nextCharacter.physicalStats.str > refined.nextCharacter.physicalStats.str);
  assert.ok(trained.nextCharacter.attackStat > refined.nextCharacter.attackStat);
  assert.ok(trained.nextCharacter.mastery.body.xp > refined.nextCharacter.mastery.body.xp);

  const statCap = getRealmStatCap(sampleCharacter.realmIndex);
  const cappedChar: PlayerCharacter = {
    ...trained.nextCharacter,
    physicalStats: { ...trained.nextCharacter.physicalStats, str: statCap },
  };
  const cappedTry = trainPhysicalStat(cappedChar, 'str');
  assert.equal(cappedTry.applied, false);
  assert.match(cappedTry.summary, /cap/);

  const offline = calculateOfflineCultivation(sampleCharacter, 3600, 0);
  assert.ok(offline.rawQiGained > 0);
  const cappedOffline = calculateOfflineCultivation(sampleCharacter, 24 * 3600, 0, 8 * 3600);
  assert.equal(cappedOffline.effectiveSeconds, 8 * 3600);
});

test('stance triangle Edge > Guard > Flow > Edge and Damage = P * A/(A+D) * E * S', () => {
  assert.equal(resolveStanceWinner('Edge', 'Guard'), 'a');
  assert.equal(resolveStanceWinner('Guard', 'Flow'), 'a');
  assert.equal(resolveStanceWinner('Flow', 'Edge'), 'a');
  assert.equal(resolveStanceWinner('Edge', 'Edge'), 'clash');

  const winDmg = computeHitDamage(60, 40, 40, 1.0, 1.5);
  const loseDmg = computeHitDamage(60, 40, 40, 1.0, 0.6);
  assert.equal(winDmg, 45);
  assert.equal(loseDmg, 18);
});

test('simulateScriptedDuel executes up to 12 rounds and evaluates Battle Script rules', () => {
  const playerMoves: CombatMove[] = [
    {
      id: 'm1',
      name: 'Azure Edge Cleave',
      stance: 'Edge',
      power: 68,
      element: 'Wood',
      qiCost: 14,
      description: 'Sharp forward sword cut.',
    },
    {
      id: 'm2',
      name: 'Flowing Mist Step',
      stance: 'Flow',
      power: 56,
      element: 'Water',
      qiCost: 10,
      description: 'Evades and counters Edge.',
    },
    {
      id: 'm3',
      name: 'Iron Bell Guard',
      stance: 'Guard',
      power: 44,
      element: 'Earth',
      qiCost: 0,
      description: 'Defensive stance restoring Qi.',
    },
  ];
  const oppMoves: CombatMove[] = [
    {
      id: 'o1',
      name: 'Blood Sabre',
      stance: 'Edge',
      power: 54,
      element: 'Fire',
      qiCost: 10,
      description: 'Heavy strike.',
    },
  ];
  const result = simulateScriptedDuel(
    sampleCharacter,
    playerMoves,
    [
      { condition: 'enemy_edge_repeat', moveId: 'm2', label: 'Counter Edge streak with Flow' },
      { condition: 'always', moveId: 'm1', label: 'Default Azure Edge Cleave' },
    ],
    'Demonic Scout',
    { attack: 34, defense: 26, hp: 220, element: 'Fire' },
    oppMoves,
    17,
  );

  assert.equal(result.winner, 'player');
  assert.ok(result.rounds.length >= 2 && result.rounds.length <= 12);
  assert.ok(result.rounds.some((r) => r.playerStance === 'Flow'));
});

test('Vessel capacity capping, realm evolution on breakthrough, and strain recovery work cleanly', () => {
  const nearFull: PlayerCharacter = {
    ...sampleCharacter,
    qi: sampleCharacter.vessel.capacity - 20,
    rawQi: 0,
  };
  const capped = addRawQiRespectingVesselCapacity(nearFull, 100);
  assert.equal(capped.rawAdded, 20);
  assert.equal(capped.cappedByVessel, true);
  assert.equal(capped.nextCharacter.rawQi, 20);

  const evolved = resolveBreakthrough(sampleCharacter, 5);
  assert.equal(evolved.success, true);
  assert.equal(evolved.nextVessel.realmEvolution, 'Stabilized Vessel');
  assert.equal(evolved.nextVessel.state, 'evolving');
  assert.ok(evolved.nextVessel.capacity > sampleCharacter.vessel.capacity);

  const failed = resolveBreakthrough(sampleCharacter, 99);
  assert.equal(failed.success, false);
  assert.equal(failed.nextVessel.state, 'strained');
  assert.equal(failed.nextVessel.quality, sampleCharacter.vessel.quality);
  assert.deepEqual(failed.nextVessel.traits, sampleCharacter.vessel.traits);

  const strainedChar: PlayerCharacter = {
    ...sampleCharacter,
    instabilityTicks: failed.nextInstabilityTicks,
    vessel: failed.nextVessel,
  };
  const stabilized = recoverCultivationInstability(strainedChar);
  assert.ok(stabilized.vessel.strain < strainedChar.vessel.strain);
  assert.ok(stabilized.vessel.stability > strainedChar.vessel.stability);
});

test('unified Qi condensation and meridian channel unlocking strengthen Qi rate and circulation', () => {
  const baseChar = normalizeCharacter({
    ...sampleCharacter,
    qi: 400,
    rawQi: 0,
  });

  const condensed = addUnifiedQiRespectingVesselCapacity(baseChar, 60);
  assert.equal(condensed.qiAdded, 60);
  assert.equal(condensed.nextCharacter.qi, 460);
  assert.equal(condensed.nextCharacter.rawQi, 0);

  const beforeRate = calculateQiGenerationRate(condensed.nextCharacter).qiPerCycle;
  const opened = unlockMeridianChannel(condensed.nextCharacter, 'baihui');
  assert.equal(opened.unlocked, true);
  assert.ok(opened.nextCharacter.unlockedMeridians.includes('baihui'));
  assert.ok(
    opened.nextCharacter.vessel.circulationEfficiency >
      condensed.nextCharacter.vessel.circulationEfficiency,
  );
  const afterRate = calculateQiGenerationRate(opened.nextCharacter).qiPerCycle;
  assert.ok(afterRate > beforeRate);
});

test('Main + Secondary Cultivation, 2 Combat Arts, 1 Movement Art, Piece Combine, Imprinting, and Forbidden Friction', () => {
  assert.equal(sampleCharacter.equippedCombatTechniques.length, 2);
  assert.equal(sampleCharacter.equippedMovementTechnique, 'cloud-step');

  // Cannot equip same method in Main and Secondary
  const dupTry = equipSecondaryMethod(sampleCharacter, sampleCharacter.activeMethodId);
  assert.equal(dupTry.equipped, false);

  // Secondary method boosts Qi generation at 50% effect
  const noSecRate = calculateQiGenerationRate({ ...sampleCharacter, secondaryMethodId: null }).qiPerCycle;
  const withSec = equipSecondaryMethod(sampleCharacter, 'crimson-flame');
  assert.equal(withSec.equipped, true);
  assert.ok(calculateQiGenerationRate(withSec.nextCharacter).qiPerCycle >= noSecRate);

  // Forbidden rank cannot be used at 1/4 pieces until combined at 4/4
  assert.equal(isTechniqueUsable(sampleCharacter, 'blood-eclipse', 'Forbidden'), false);
  let forbPieces = grantTechniquePiece(sampleCharacter, 'blood-eclipse', 3);
  assert.equal(forbPieces.techniquePieces['blood-eclipse'], 4);
  const combinedForb = combineTechniquePieces(forbPieces, 'blood-eclipse');
  assert.equal(combinedForb.combined, true);
  assert.ok(combinedForb.nextCharacter.ownedTechniques.includes('blood-eclipse'));

  // Equipping a Forbidden technique applies -15% alignment friction to Breakthrough odds
  const cleanOdds = calculateBreakthroughOdds(combinedForb.nextCharacter).finalChance;
  const forbiddenChar = { ...combinedForb.nextCharacter, activeMethodId: 'blood-eclipse' as const };
  const forbiddenOdds = calculateBreakthroughOdds(forbiddenChar);
  assert.equal(forbiddenOdds.alignmentFrictionPenalty, 15);
  assert.ok(forbiddenOdds.finalChance < cleanOdds);

  // Combine All assembles ready 4/4 sets (move-gale-slash starts 4/4)
  const combinedAll = combineAllReadyTechniques(sampleCharacter);
  assert.ok(combinedAll.count >= 1);
  assert.ok(combinedAll.nextCharacter.ownedTechniques.includes('move-gale-slash'));

  // Technique Mastery & Imprinting at Lv.3+
  const tooLow = imprintTechnique(sampleCharacter, 'move-azure-edge');
  assert.equal(tooLow.imprinted, false);
  const leveled = recordTechniqueMasteryXp(sampleCharacter, 'move-azure-edge', 100);
  assert.equal(leveled.leveledUp, true);
  assert.equal(leveled.newLevel, 3);
  const imprinted = imprintTechnique(leveled.nextCharacter, 'move-azure-edge');
  assert.equal(imprinted.imprinted, true);
  assert.ok(imprinted.nextCharacter.imprintedTechniques.includes('move-azure-edge'));

  // Combat slots max 2, min 1
  const swapped = toggleCombatTechnique(sampleCharacter, 'move-vermilion-palm');
  assert.equal(swapped.equipped, true);
  assert.equal(swapped.nextCharacter.equippedCombatTechniques.length, 2);
  const unequipped = toggleCombatTechnique(swapped.nextCharacter, 'move-iron-guard');
  assert.equal(unequipped.nextCharacter.equippedCombatTechniques.length, 1);
  const guardMin = toggleCombatTechnique(unequipped.nextCharacter, 'move-vermilion-palm');
  assert.equal(guardMin.nextCharacter.equippedCombatTechniques.length, 1);

  const moves = getEquippedCombatMoves(swapped.nextCharacter);
  assert.equal(moves.length, 3);
  assert.ok(moves.some((m) => m.id === 'move-vermilion-palm'));

  const moved = equipMovementTechnique(swapped.nextCharacter, 'shadow-thread');
  assert.equal(moved.equipped, true);
  assert.ok(getEffectiveTravelSeconds(20, moved.nextCharacter) < 20);

  const effectiveStats = getEffectiveCombatStats(moved.nextCharacter);
  assert.ok(effectiveStats.attackStat > sampleCharacter.attackStat);
  assert.ok(effectiveStats.defenseStat > sampleCharacter.defenseStat);
  assert.ok(effectiveStats.evasionBonusPct >= 8);
});

test('Contemplate Insight cap, Sequential Academy Lessons, Perks, and Inventory consumables work cohesively', () => {
  const condensed = condenseQiAction(sampleCharacter, 0.2);
  assert.ok(condensed.qiGained > 0);

  const contemplated = contemplateInsight(condensed.nextCharacter);
  assert.equal(contemplated.applied, true);
  assert.ok(contemplated.insightGained > 0);
  assert.ok(contemplated.nextCharacter.insight <= getRealmInsightCap(sampleCharacter.realmIndex));

  const equipRes = equipInventoryItem(contemplated.nextCharacter, {
    id: 'item-iron-sword',
    name: 'Cold-Iron Jian',
    category: 'Weapon',
    attackBonus: 6,
  });
  assert.equal(equipRes.equipped, true);

  const consumed = useInventoryConsumable(equipRes.nextCharacter, {
    id: 'item-purify-decoction',
    name: 'Lotus Purifying Dew',
    toxicityDelta: -12,
    daoHeartDelta: 4,
  });
  assert.equal(consumed.used, true);
  assert.equal(consumed.nextCharacter.pillToxicity, 0);

  const xpRes = recordMasteryXp(consumed.nextCharacter, 'combat', 140);
  assert.equal(xpRes.leveledUp, true);

  // Lesson 2 requires Lesson 1 prereq
  const blockedL2 = completeAcademyLesson(xpRes.nextCharacter, {
    id: 'acad-combat-2',
    title: 'Lesson 2: Footwork & Sinew Poise',
    stoneCost: 34,
    insightGain: 24,
    minRealmIndex: 2,
    prereqLessonId: 'acad-combat-1',
    perkId: 'perk-iron-sinew',
    perkLabel: 'Iron Sinew (+8% Training)',
  });
  assert.equal(blockedL2.completed, false);

  const l1 = completeAcademyLesson(xpRes.nextCharacter, {
    id: 'acad-combat-1',
    title: 'Lesson 1: Reading Stance Shifts',
    stoneCost: 18,
    insightGain: 16,
    minRealmIndex: 1,
    bonusLabel: '+2 STR',
  });
  assert.equal(l1.completed, true);

  const l2 = completeAcademyLesson(l1.nextCharacter, {
    id: 'acad-combat-2',
    title: 'Lesson 2: Footwork & Sinew Poise',
    stoneCost: 34,
    insightGain: 24,
    minRealmIndex: 2,
    prereqLessonId: 'acad-combat-1',
    perkId: 'perk-iron-sinew',
    perkLabel: 'Iron Sinew (+8% Training)',
  });
  assert.equal(l2.completed, true);
  assert.ok(l2.nextCharacter.unlockedPerks.includes('perk-iron-sinew'));

  const withPiece = grantTechniquePiece(l2.nextCharacter, 'silent-moon', 1);
  assert.equal(withPiece.techniquePieces['silent-moon'], 3);
});





