/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Backpack,
  BookOpen,
  Compass,
  Globe2,
  Hammer,
  Settings,
  ShieldCheck,
  Sparkles,
  Swords,
  User,
} from 'lucide-react';
import { PALETTE_THEMES } from './data/designSystemData';
import {
  DEFAULT_BATTLE_SCRIPT,
  FATE_EVENTS,
  INITIAL_RUMORS,
  ITEM_CATALOG,
  SOLAR_TERMS,
  type AcademyLessonDef,
  type CraftRecipe,
  type DailyPracticeCard,
  type FateChoice,
  type InventoryItemDef,
  type LaunchSect,
  type MarketListing,
  type RegionEncounter,
  type XuanhuangNode,
} from './data/gameContentData';
import {
  addItemToInventory,
  addUnifiedQiRespectingVesselCapacity,
  calculateBreakthroughOdds,
  calculateOfflineCultivation,
  calculateQiGenerationRate,
  calculateSeclusionPayout,
  combineAllReadyTechniques,
  combineTechniquePieces,
  completeAcademyLesson,
  computeRefinementEfficiency,
  condenseQiAction,
  contemplateInsight,
  equipInventoryItem,
  equipMovementTechnique,
  equipSecondaryMethod,
  getEffectiveTravelSeconds,
  getMethodDef,
  getPathDef,
  getRealmDef,
  grantTechniquePiece,
  imprintTechnique,
  normalizeCharacter,
  recordMasteryXp,
  recordTechniqueMasteryXp,
  recoverCultivationInstability,
  resolveBreakthrough,
  toggleCombatTechnique,
  trainPhysicalStat,
  unlockMeridianChannel,
  useInventoryConsumable,
  type BattleScriptRule,
  type CombatTechniqueId,
  type CultivationMethodId,
  type CultivationPathId,
  type DaoThemeId,
  type EquipmentItemBonuses,
  type LaneId,
  type LaneTimerState,
  type MovementTechniqueId,
  type PhysicalStatId,
  type PlayerCharacter,
  type ScriptedDuelResult,
} from './game/cultivationEngine';
import type { MeridianGroupId } from './utils/meridianGraph';
import { DaoButton, DaoDialog, SealLabel } from './components/DaoPrimitives';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallPrompt';
import { PlayerHomeScroll } from './components/player/PlayerHomeScroll';
import { PlayerJourneyView } from './components/player/PlayerJourneyView';
import { PlayerCraftView } from './components/player/PlayerCraftView';
import {
  PlayerInventoryView,
  type InventorySubTabId,
} from './components/player/PlayerInventoryView';
import { PlayerSectDuelView } from './components/player/PlayerSectDuelView';
import { PlayerWorldView, type RumorEntry } from './components/player/PlayerWorldView';
import { PlayerCodexView } from './components/player/PlayerCodexView';
import { CharacterSheetDrawer } from './components/player/CharacterSheetDrawer';
import { AdminPortal } from './components/admin/AdminPortal';

type PlayerScreenId = 'home' | 'journey' | 'craft' | 'inventory' | 'sect' | 'world' | 'codex';

interface ActivityEntry {
  id: string;
  time: string;
  source: string;
  detail: string;
}

const ADMIN_PASSCODE = 'DAO-ADMIN';
const STORAGE_CHAR_KEY = 'dao_player_character_v2';
const STORAGE_LANES_KEY = 'dao_player_lanes_v2';

const INITIAL_CHARACTER: PlayerCharacter = normalizeCharacter({
  name: 'Lin Xuan',
  origin: 'Fallen Clan Heir',
  rootType: 'Dual',
  rootElements: ['Wood', 'Water'],
  physique: 'Clear Spirit Meridian',
  physiqueBoon: '+10% Seclusion Qi flow',
  physiqueBurden: 'Slower recovery from Poison',
  fateCard: 'Unbroken Lantern',
  majorDao: 'Dao of Sword & Stillness',
  minorDao: null,
  realmIndex: 2,
  subStage: 7,
  qi: 480,
  rawQi: 0,
  insight: 120,
  yearsLeft: 98,
  daoHeart: 74,
  merit: 18,
  sin: 4,
  pillToxicity: 8,
  spiritStones: 165,
  contribution: 340,
  heavenJade: 0,
  sectName: 'Azure Cloud Sword Pavilion',
  sectRank: 'Inner Disciple',
  sectQiVeinBonus: 0.12,
  currentNodeId: 'node-azure-gate',
  daoIntent: {
    mercy: 18,
    order: 24,
    bond: -22,
  },
  dailyPracticeDone: false,
  herbPlotsReady: 2,
  craftMastery: {
    alchemy: 2,
    forging: 2,
    formation: 1,
    talisman: 1,
    herbGarden: 2,
  },
  attackStat: 42,
  defenseStat: 34,
  maxHp: 285,
});

function createInitialLanes(now: number): Record<LaneId, LaneTimerState> {
  return {
    cultivate: {
      lane: 'cultivate',
      active: false,
      actionId: '',
      actionTitle: '',
      subtitle: '',
      startedAt: now,
      endsAt: now,
      yearsCost: 0,
      expectedQi: 0,
      expectedInsight: 0,
      expectedStones: 0,
    },
    journey: {
      lane: 'journey',
      active: false,
      actionId: '',
      actionTitle: '',
      subtitle: '',
      startedAt: now,
      endsAt: now,
      yearsCost: 0,
      expectedQi: 0,
      expectedInsight: 0,
      expectedStones: 0,
    },
    craft: {
      lane: 'craft',
      active: false,
      actionId: '',
      actionTitle: '',
      subtitle: '',
      startedAt: now,
      endsAt: now,
      yearsCost: 0,
      expectedQi: 0,
      expectedInsight: 0,
      expectedStones: 0,
    },
  };
}

function nowTimeLabel(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<PlayerScreenId>('home');
  const [theme, setTheme] = useState<DaoThemeId>(() => {
    const saved = window.localStorage.getItem('dao_theme');
    if (
      saved &&
      ['jade-dynasty', 'celestial-night', 'ancient-imperial', 'mystic-violet'].includes(saved)
    ) {
      return saved as DaoThemeId;
    }
    return 'jade-dynasty';
  });

  const [character, setCharacter] = useState<PlayerCharacter>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_CHAR_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PlayerCharacter>;
        const folded = normalizeCharacter({
          ...parsed,
          qi: (parsed.qi ?? 480) + (parsed.rawQi ?? 0),
          rawQi: 0,
        });
        return folded;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CHARACTER;
  });

  const [lanes, setLanes] = useState<Record<LaneId, LaneTimerState>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANES_KEY);
      if (saved) return JSON.parse(saved) as Record<LaneId, LaneTimerState>;
    } catch {
      // ignore storage errors
    }
    return createInitialLanes(Date.now());
  });

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [battleScript, setBattleScript] = useState<BattleScriptRule[]>(DEFAULT_BATTLE_SCRIPT);
  const [heavenSealPct, setHeavenSealPct] = useState<number>(84);
  const [solarTermIndex, setSolarTermIndex] = useState<number>(0);
  const [fateIndex, setFateIndex] = useState<number>(0);
  const [lastFateOutcome, setLastFateOutcome] = useState<string | null>(null);
  const [offlineSummary, setOfflineSummary] = useState<string | null>(null);
  const [rumors, setRumors] = useState<RumorEntry[]>(INITIAL_RUMORS);
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>([
    {
      id: 'init-1',
      time: '03:15',
      source: 'Cave',
      detail: 'Settled into Azure Cloud Foothills along a quiet spirit vein.',
    },
    {
      id: 'init-2',
      time: '03:02',
      source: 'Sect',
      detail: 'Recorded 340 Sect Contribution with Azure Cloud Sword Pavilion.',
    },
  ]);

  const [characterSheetOpen, setCharacterSheetOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [inventoryInitialTab, setInventoryInitialTab] = useState<InventorySubTabId>('items');
  const [adminUnlocked, setAdminUnlocked] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1';
  });
  const [adminActiveView, setAdminActiveView] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState<string | null>(null);

  const activeSolarTerm = SOLAR_TERMS[solarTermIndex] ?? SOLAR_TERMS[0];
  const activeFateEvent = FATE_EVENTS[fateIndex % FATE_EVENTS.length];

  const equippedCatalogItems: EquipmentItemBonuses[] = [
    character.equipment.weapon,
    character.equipment.armor,
    character.equipment.accessory,
    character.equipment.mount,
  ]
    .filter((id): id is string => Boolean(id))
    .map((id) => ITEM_CATALOG.find((item) => item.id === id))
    .filter((item): item is InventoryItemDef => Boolean(item))
    .filter(
      (item): item is InventoryItemDef & { category: EquipmentItemBonuses['category'] } =>
        item.category === 'Weapon' ||
        item.category === 'Armor' ||
        item.category === 'Accessory' ||
        item.category === 'Mount',
    );

  const mountSpeedBonusPct = equippedCatalogItems.reduce(
    (sum, item) => sum + (item.travelSpeedBonusPct ?? 0),
    0,
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('dao_theme', theme);
  }, [theme]);

  useEffect(() => {
    const elapsedSec = Math.floor((Date.now() - (character.lastActiveAt ?? Date.now())) / 1000);
    if (elapsedSec >= 30) {
      const offline = calculateOfflineCultivation(character, elapsedSec, activeSolarTerm.woodBonus);
      const totalOfflineQi = offline.rawQiGained + offline.refinedQiGained;
      if (totalOfflineQi > 0) {
        setCharacter((prev) => ({
          ...prev,
          qi: Math.min(prev.vessel.capacity, prev.qi + totalOfflineQi),
          rawQi: 0,
          insight: prev.insight + offline.insightGained,
          daoHeart: Math.min(100, prev.daoHeart + offline.daoHeartGain),
          lastActiveAt: Date.now(),
        }));
        const mins = Math.max(1, Math.round(offline.effectiveSeconds / 60));
        setOfflineSummary(
          `While away (${mins}m offline via ${getMethodDef(character.activeMethodId).name}): +${totalOfflineQi} Qi${offline.insightGained > 0 ? `, +${offline.insightGained} Insight` : ''}.`,
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gentle ambient Qi condensation loop driven by Method, Meridians & Focus
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCharacter((prev) => {
        if (prev.qi >= prev.vessel.capacity) return prev;
        const rate = calculateQiGenerationRate(prev, activeSolarTerm.woodBonus);
        const pulseAmount = Math.max(2, Math.round(rate.qiPerCycle * 0.14));
        const res = addUnifiedQiRespectingVesselCapacity(prev, pulseAmount);
        return res.nextCharacter;
      });
    }, 4500);
    return () => window.clearInterval(interval);
  }, [activeSolarTerm.woodBonus]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CHAR_KEY,
        JSON.stringify({ ...character, lastActiveAt: Date.now() }),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [character]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANES_KEY, JSON.stringify(lanes));
    } catch {
      // ignore storage quota errors
    }
  }, [lanes]);

  const appendLog = (source: string, detail: string) => {
    setActivityLog((prev) => [
      { id: `${Date.now()}-${Math.random()}`, time: nowTimeLabel(), source, detail },
      ...prev.slice(0, 14),
    ]);
  };

  const handleUnlockMeridian = (groupId: MeridianGroupId) => {
    const res = unlockMeridianChannel(character, groupId);
    appendLog('Meridians', res.summary);
    if (!res.unlocked) return;
    setCharacter(res.nextCharacter);
  };

  const handleSelectMethod = (methodId: CultivationMethodId) => {
    const def = getMethodDef(methodId);
    setCharacter((prev) => {
      const next = {
        ...prev,
        activeMethodId: methodId,
        secondaryMethodId: prev.secondaryMethodId === methodId ? null : prev.secondaryMethodId,
      };
      return { ...next, refinementEfficiency: computeRefinementEfficiency(next) };
    });
    appendLog('Method', `Equipped main cultivation scripture: ${def.name}.`);
  };

  const handleSelectSecondaryMethod = (methodId: CultivationMethodId | null) => {
    const res = equipSecondaryMethod(character, methodId);
    setCharacter(res.nextCharacter);
    appendLog('Method', res.summary);
    return { equipped: res.equipped, summary: res.summary };
  };

  const handleToggleCombatTechnique = (techniqueId: CombatTechniqueId) => {
    const res = toggleCombatTechnique(character, techniqueId);
    setCharacter(res.nextCharacter);
    appendLog('Combat', res.summary);
  };

  const handleEquipMovementTechnique = (techniqueId: MovementTechniqueId) => {
    const res = equipMovementTechnique(character, techniqueId);
    setCharacter(res.nextCharacter);
    appendLog('Movement', res.summary);
  };

  const handleCombinePieces = (techniqueId: string) => {
    const res = combineTechniquePieces(character, techniqueId);
    if (res.combined) {
      setCharacter(res.nextCharacter);
    }
    appendLog('Techniques', res.summary);
    return { combined: res.combined, summary: res.summary };
  };

  const handleCombineAllPieces = () => {
    const res = combineAllReadyTechniques(character);
    if (res.count > 0) {
      setCharacter(res.nextCharacter);
    }
    appendLog('Techniques', res.summary);
    return { count: res.count, summary: res.summary };
  };

  const handleImprintTechnique = (techniqueId: string) => {
    const res = imprintTechnique(character, techniqueId);
    if (res.imprinted) {
      setCharacter(res.nextCharacter);
    }
    appendLog('Techniques', res.summary);
    return { imprinted: res.imprinted, summary: res.summary };
  };

  const handleCondenseQi = () => {
    const res = condenseQiAction(character, activeSolarTerm.woodBonus);
    let finalChar = res.nextCharacter;
    if (res.qiGained > 0) {
      finalChar = recordTechniqueMasteryXp(finalChar, finalChar.activeMethodId, 8).nextCharacter;
      appendLog('Meditation', `Condensed +${res.qiGained} Qi into your Vessel.`);
    }
    setCharacter(finalChar);
    return { qiGained: res.qiGained, cappedByVessel: res.cappedByVessel };
  };

  const handleUseInventoryItem = (item: InventoryItemDef) => {
    const res = useInventoryConsumable(character, {
      id: item.id,
      name: item.name,
      qiRestore: item.qiRestore,
      toxicityDelta: item.toxicityDelta,
      daoHeartDelta: item.daoHeartDelta,
    });
    if (res.used) {
      setCharacter(res.nextCharacter);
      appendLog('Inventory', res.summary);
    }
    return { used: res.used, summary: res.summary };
  };

  const handleEquipInventoryItem = (item: InventoryItemDef) => {
    if (
      item.category !== 'Weapon' &&
      item.category !== 'Armor' &&
      item.category !== 'Accessory' &&
      item.category !== 'Mount'
    ) {
      return { equipped: false, summary: `${item.name} cannot be equipped.` };
    }
    const res = equipInventoryItem(character, {
      id: item.id,
      name: item.name,
      category: item.category,
      attackBonus: item.attackBonus,
      defenseBonus: item.defenseBonus,
      maxHpBonus: item.maxHpBonus,
      travelSpeedBonusPct: item.travelSpeedBonusPct,
    });
    setCharacter(res.nextCharacter);
    appendLog('Equipment', res.summary);
    return { equipped: res.equipped, summary: res.summary };
  };

  const handleCompleteAcademyLesson = (lesson: AcademyLessonDef) => {
    const res = completeAcademyLesson(character, lesson);
    if (res.completed) {
      setCharacter(res.nextCharacter);
      appendLog('Academy', res.summary);
    }
    return { completed: res.completed, summary: res.summary };
  };

  const handleContemplateInsight = () => {
    const res = contemplateInsight(character);
    if (res.applied) {
      setCharacter(res.nextCharacter);
      appendLog('Academy', res.summary);
    }
    return { applied: res.applied, summary: res.summary };
  };

  const handleTrainPhysicalStat = (statId: PhysicalStatId) => {
    const res = trainPhysicalStat(character, statId);
    if (res.applied) {
      setCharacter(res.nextCharacter);
    }
    appendLog('Body Tempering', res.summary);
    return { applied: res.applied, summary: res.summary };
  };

  const handleRecoverInstability = () => {
    const next = recoverCultivationInstability(character);
    setCharacter(next);
    appendLog(
      'Heart & Soul',
      next.instabilityTicks === 0
        ? 'Meridians stabilized and Cultivation Instability cleared (+6 Dao Heart).'
        : `Eased Cultivation Instability (${next.instabilityTicks} step remaining, +6 Dao Heart).`,
    );
  };

  const handleSelectCultivationPath = (slot: 'primary' | 'secondary', pathId: CultivationPathId) => {
    const def = getPathDef(pathId);
    setCharacter((prev) => {
      const next =
        slot === 'primary'
          ? {
              ...prev,
              primaryPath: pathId,
              secondaryPath: prev.secondaryPath === pathId ? null : prev.secondaryPath,
            }
          : { ...prev, secondaryPath: pathId };
      return { ...next, refinementEfficiency: computeRefinementEfficiency(next) };
    });
    appendLog('Path', `Adopted ${def.name} as ${slot} cultivation path.`);
  };

  const handleStartSeclusion = (
    isDeep: boolean,
    durationSeconds: number,
    yearsCost: number,
  ) => {
    const baseQi = durationSeconds === 10 ? 45 : 95;
    const preview = calculateSeclusionPayout(
      character,
      baseQi,
      isDeep,
      true,
      activeSolarTerm.woodBonus,
    );
    const now = Date.now();
    setLanes((prev) => ({
      ...prev,
      cultivate: {
        lane: 'cultivate',
        active: true,
        actionId: isDeep ? 'seclusion-deep' : 'seclusion-shallow',
        actionTitle: isDeep ? 'Deep Cave Seclusion' : 'Shallow Cave Seclusion',
        subtitle: 'Meditating quietly in your cave',
        startedAt: now,
        endsAt: now + durationSeconds * 1000,
        yearsCost,
        expectedQi: preview.qiGained,
        expectedInsight: isDeep ? 18 : 10,
        expectedStones: 0,
        isDeepSeclusion: isDeep,
        interrupted: false,
      },
    }));
    appendLog(
      'Meditation',
      `Entered ${isDeep ? 'Deep' : 'Shallow'} Seclusion (${durationSeconds}s · +${preview.qiGained} Qi).`,
    );
  };

  const handleDispatchJourney = (node: XuanhuangNode, activity: 'travel' | 'patrol') => {
    const now = Date.now();
    const travelSec = getEffectiveTravelSeconds(node.travelSeconds, character, mountSpeedBonusPct);
    const stonesReward = 18 + node.qiDensity * 4;
    const insightReward = 12 + node.qiDensity * 2;
    setLanes((prev) => ({
      ...prev,
      journey: {
        lane: 'journey',
        active: true,
        actionId: node.id,
        actionTitle: activity === 'travel' ? `Traveling to ${node.name}` : `Patrolling ${node.name}`,
        subtitle: node.region,
        startedAt: now,
        endsAt: now + travelSec * 1000,
        yearsCost: 1,
        expectedQi: 0,
        expectedInsight: insightReward,
        expectedStones: stonesReward,
      },
    }));
    appendLog('Explore', `Set out for ${node.name} (${travelSec}s).`);
  };

  const handleResolveExploreEncounter = (
    encounter: RegionEncounter,
    duelResult?: ScriptedDuelResult,
  ) => {
    if (duelResult && duelResult.winner !== 'player') {
      setCharacter((prev) => ({
        ...prev,
        currentNodeId: encounter.nodeId,
        insight: prev.insight + 6,
      }));
      appendLog('Explore', `Clashed with ${encounter.enemyName} and retreated (+6 Insight).`);
      return;
    }

    setCharacter((prev) => {
      const updated = {
        ...prev,
        currentNodeId: encounter.nodeId,
        qi: Math.min(prev.vessel.capacity, prev.qi + encounter.rewardQi),
        insight: prev.insight + encounter.rewardInsight,
        spiritStones: prev.spiritStones + encounter.rewardStones,
      };
      const withMastery = recordMasteryXp(
        updated,
        encounter.kind === 'skirmish' ? 'combat' : 'movement',
        10,
      ).nextCharacter;
      return encounter.kind === 'discovery'
        ? addItemToInventory(withMastery, 'item-common-herbs', 1)
        : grantTechniquePiece(withMastery, 'silent-moon', 1);
    });
    appendLog(
      'Explore',
      `${encounter.title}: +${encounter.rewardStones} Stones, +${encounter.rewardQi} Qi, +${encounter.rewardInsight} Insight.`,
    );
  };

  const handleQueueCraft = (recipe: CraftRecipe) => {
    if (character.spiritStones < recipe.stoneCost || lanes.craft.active) return;
    const now = Date.now();
    setCharacter((prev) => ({
      ...prev,
      spiritStones: prev.spiritStones - recipe.stoneCost,
    }));
    setLanes((prev) => ({
      ...prev,
      craft: {
        lane: 'craft',
        active: true,
        actionId: recipe.id,
        actionTitle: `Crafting ${recipe.name}`,
        subtitle: recipe.profession,
        startedAt: now,
        endsAt: now + recipe.durationSeconds * 1000,
        yearsCost: 0,
        expectedQi: recipe.id === 'rec-qi-pill' ? 85 : 0,
        expectedInsight: 8,
        expectedStones: 0,
      },
    }));
    appendLog('Craft', `Began crafting ${recipe.name} (${recipe.durationSeconds}s).`);
  };

  const handleCollectLane = (laneId: LaneId) => {
    const lane = lanes[laneId];
    if (!lane.active || Date.now() < lane.endsAt) return;

    if (laneId === 'cultivate') {
      setCharacter((prev) => {
        const updated = {
          ...prev,
          qi: Math.min(prev.vessel.capacity, prev.qi + lane.expectedQi),
          qiPurity: Math.min(100, prev.qiPurity + 1),
          insight: prev.insight + lane.expectedInsight,
          yearsLeft: Math.max(1, prev.yearsLeft - lane.yearsCost),
        };
        const withCult = recordMasteryXp(updated, 'cultivation', 14).nextCharacter;
        return recordTechniqueMasteryXp(withCult, prev.activeMethodId, 20).nextCharacter;
      });
      appendLog(
        'Meditation',
        `Completed seclusion: +${lane.expectedQi} Qi, +${lane.expectedInsight} Insight.`,
      );
    } else if (laneId === 'journey') {
      setCharacter((prev) => {
        const updated = {
          ...prev,
          currentNodeId: lane.actionId || prev.currentNodeId,
          insight: prev.insight + lane.expectedInsight,
          spiritStones: prev.spiritStones + lane.expectedStones,
          yearsLeft: Math.max(1, prev.yearsLeft - lane.yearsCost),
        };
        const withMove = recordMasteryXp(updated, 'movement', 12).nextCharacter;
        return grantTechniquePiece(withMove, 'lotus-ripple', 1);
      });
      setFateIndex((idx) => (idx + 1) % FATE_EVENTS.length);
      setLastFateOutcome(null);
      appendLog(
        'Explore',
        `Returned from ${lane.actionTitle}: +${lane.expectedStones} Stones, +${lane.expectedInsight} Insight.`,
      );
    } else if (laneId === 'craft') {
      setCharacter((prev) => {
        let nextQi = prev.qi + lane.expectedQi;
        let nextTox = prev.pillToxicity;
        let nextHeart = prev.daoHeart;
        let nextAtk = prev.attackStat;
        let nextChar: PlayerCharacter = { ...prev };
        if (lane.actionId === 'rec-qi-pill') {
          nextTox = Math.min(100, prev.pillToxicity + 8);
          nextChar = addItemToInventory(nextChar, 'item-healing-pill', 1);
        } else if (lane.actionId === 'rec-purify-pill') {
          nextTox = Math.max(0, prev.pillToxicity - 18);
          nextHeart = Math.min(100, prev.daoHeart + 4);
          nextChar = addItemToInventory(nextChar, 'item-purify-decoction', 1);
        } else if (lane.actionId === 'rec-cloud-blade') {
          nextAtk = prev.attackStat + 8;
          nextChar = addItemToInventory(nextChar, 'item-azure-blade', 1);
        } else if (lane.actionId === 'rec-breakthrough-pill') {
          nextTox = Math.min(100, prev.pillToxicity + 12);
          nextQi += 40;
        }
        return {
          ...nextChar,
          qi: Math.min(nextChar.vessel.capacity, nextQi),
          pillToxicity: nextTox,
          daoHeart: nextHeart,
          attackStat: nextAtk,
          insight: prev.insight + lane.expectedInsight,
        };
      });
      appendLog('Craft', `Finished ${lane.actionTitle}.`);
    }

    setLanes((prev) => ({
      ...prev,
      [laneId]: {
        ...prev[laneId],
        active: false,
        actionId: '',
        actionTitle: '',
        subtitle: '',
      },
    }));
  };

  const handleAttemptBreakthrough = () => {
    const odds = calculateBreakthroughOdds(character);
    const deterministicRoll = ((character.qi + character.insight * 3 + character.daoHeart) % 97) + 1;
    const outcome = resolveBreakthrough(character, deterministicRoll);
    const targetRealm = getRealmDef(outcome.nextRealmIndex);

    setCharacter((prev) => ({
      ...prev,
      realmIndex: outcome.nextRealmIndex,
      subStage: outcome.nextSubStage,
      qi: outcome.nextQi,
      yearsLeft: outcome.nextYearsLeft,
      daoHeart: outcome.nextDaoHeart,
      instabilityTicks: outcome.nextInstabilityTicks,
      vessel: outcome.nextVessel,
      attackStat: outcome.success ? prev.attackStat + 6 : prev.attackStat,
      defenseStat: outcome.success ? prev.defenseStat + 4 : prev.defenseStat,
      maxHp: outcome.success ? prev.maxHp + 45 : prev.maxHp,
      breakthroughHistory: [
        {
          id: `bh-${Date.now()}`,
          title: outcome.success
            ? `${targetRealm.name} Stage ${outcome.nextSubStage}`
            : `Backlash at ${getRealmDef(prev.realmIndex).name} Stage ${prev.subStage}`,
          outcome: outcome.success ? 'success' : 'failure',
          chanceUsed: outcome.chanceUsed,
          detail: outcome.summary,
        },
        ...(prev.breakthroughHistory ?? []).slice(0, 9),
      ],
    }));

    appendLog('Breakthrough', outcome.summary);
    if (outcome.success) {
      setRumors((prev) => [
        {
          id: `rum-${Date.now()}`,
          time: 'Just now',
          source: 'Rumor Board',
          text: `${character.name} broke through to ${targetRealm.name} Stage ${outcome.nextSubStage} (${odds.finalChance}% odds).`,
        },
        ...prev.slice(0, 10),
      ]);
    }

    return {
      success: outcome.success,
      summary: outcome.summary,
      chanceUsed: outcome.chanceUsed,
    };
  };

  const handleChooseFate = (choice: FateChoice) => {
    setCharacter((prev) => ({
      ...prev,
      daoIntent: {
        mercy: Math.max(-100, Math.min(100, prev.daoIntent.mercy + (choice.intentDelta.mercy ?? 0))),
        order: Math.max(-100, Math.min(100, prev.daoIntent.order + (choice.intentDelta.order ?? 0))),
        bond: Math.max(-100, Math.min(100, prev.daoIntent.bond + (choice.intentDelta.bond ?? 0))),
      },
      merit: prev.merit + (choice.karmaDelta.merit ?? 0),
      sin: prev.sin + (choice.karmaDelta.sin ?? 0),
      daoHeart: Math.max(0, Math.min(100, prev.daoHeart + (choice.daoHeartDelta ?? 0))),
      insight: prev.insight + (choice.insightDelta ?? 0),
      spiritStones: Math.max(0, prev.spiritStones + (choice.stonesDelta ?? 0)),
    }));
    setLastFateOutcome(choice.outcomeText);
    appendLog('Story', `${activeFateEvent.title}: ${choice.intentTag}`);
  };

  const handleDailyPractice = (card: DailyPracticeCard) => {
    if (character.dailyPracticeDone) return;
    setCharacter((prev) => ({
      ...prev,
      dailyPracticeDone: true,
      insight: prev.insight + card.insightGain,
      daoHeart: Math.min(100, prev.daoHeart + card.daoHeartGain),
    }));
    appendLog('Practice', `${card.title}: +${card.insightGain} Insight.`);
  };

  const handleHarvestGarden = () => {
    if (character.herbPlotsReady <= 0) return;
    const reward = character.herbPlotsReady * 18;
    setCharacter((prev) => ({
      ...prev,
      herbPlotsReady: 0,
      spiritStones: prev.spiritStones + reward,
    }));
    appendLog('Garden', `Harvested Spirit Herbs (+${reward} Stones).`);
  };

  const handleBuyMarketItem = (listing: MarketListing) => {
    if (character.spiritStones < listing.priceStones) return;
    setCharacter((prev) => ({
      ...prev,
      spiritStones: prev.spiritStones - listing.priceStones,
      insight: prev.insight + (listing.category === 'Manual' ? 20 : 6),
      attackStat: prev.attackStat + (listing.category === 'Forging' ? 4 : 0),
    }));
    appendLog('Market', `Acquired ${listing.itemName} for ${listing.priceStones} Stones.`);
  };

  const handleJoinSect = (sect: LaunchSect) => {
    setCharacter((prev) => ({
      ...prev,
      sectName: sect.name,
      sectQiVeinBonus: sect.veinBonus,
      sectRank: 'Outer Disciple',
    }));
    appendLog('Sect', `Joined ${sect.name} (+${Math.round(sect.veinBonus * 100)}% Vein Qi).`);
  };

  const handleRecordDuelOutcome = (result: ScriptedDuelResult, rivalName: string) => {
    setCharacter((prev) => {
      const xpGain = result.winner === 'player' ? 14 : 6;
      const base =
        result.winner === 'player'
          ? {
              ...prev,
              contribution: prev.contribution + 25,
              insight: prev.insight + 14,
            }
          : prev;
      let withMastery = recordMasteryXp(base, 'combat', xpGain).nextCharacter;
      for (const techId of withMastery.equippedCombatTechniques) {
        withMastery = recordTechniqueMasteryXp(withMastery, techId, xpGain).nextCharacter;
      }
      return result.winner === 'player'
        ? grantTechniquePiece(withMastery, 'move-vermilion-palm', 1)
        : withMastery;
    });
    appendLog('Spar', `${result.summary}`);
    if (result.winner === 'player') {
      setRumors((prev) => [
        {
          id: `rum-${Date.now()}`,
          time: 'Just now',
          source: 'Sect Herald',
          text: `${character.name} defeated ${rivalName} in the sparring arena.`,
        },
        ...prev.slice(0, 10),
      ]);
    }
  };

  const handleCompleteAllTimersNow = () => {
    const past = Date.now() - 1000;
    setLanes((prev) => ({
      cultivate: prev.cultivate.active ? { ...prev.cultivate, endsAt: past } : prev.cultivate,
      journey: prev.journey.active ? { ...prev.journey, endsAt: past } : prev.journey,
      craft: prev.craft.active ? { ...prev.craft, endsAt: past } : prev.craft,
    }));
    setNowMs(Date.now());
  };

  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim().toUpperCase() === ADMIN_PASSCODE) {
      setAdminUnlocked(true);
      setAdminActiveView(true);
      setSettingsModalOpen(false);
      setPasscodeInput('');
      setPasscodeError(null);
    } else {
      setPasscodeError('Passcode not recognized.');
    }
  };

  const playerNavItems: {
    id: PlayerScreenId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Cultivation', icon: Sparkles },
    { id: 'journey', label: 'Explore', icon: Compass },
    { id: 'craft', label: 'Craft', icon: Hammer },
    { id: 'inventory', label: 'Bag', icon: Backpack },
    { id: 'sect', label: 'Sect', icon: Swords },
    { id: 'world', label: 'World', icon: Globe2 },
    { id: 'codex', label: 'Codex', icon: BookOpen },
  ];

  const currentRealm = getRealmDef(character.realmIndex);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--dao-bg-primary)] text-[var(--dao-text-primary)]">
      {/* Icon-Only Floating Side Panel (PC View: lg+) */}
      {!adminActiveView && (
        <aside
          aria-label="Quick navigation icons"
          className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1.5 p-1.5 rounded-[12px] bg-[var(--dao-bg-secondary)]/55 backdrop-blur-md ring-1 ring-[var(--dao-border)]/45"
        >
          {playerNavItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveScreen(item.id)}
                className={`p-2.5 rounded-[8px] transition-colors ${
                  active
                    ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-accent-secondary)]'
                    : 'text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </button>
            );
          })}
        </aside>
      )}

      {/* Fluid Borderless Top Bar — DAO wordmark without icon in Cinzel font */}
      <header className="sticky top-0 z-30 h-14 px-5 lg:px-10 bg-[var(--dao-bg-primary)]/80 backdrop-blur-md flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-4 min-w-0">
          <span className="font-brand text-base font-bold text-[var(--dao-accent-secondary)] shrink-0">
            DAO
          </span>
          <span className="text-xs text-[var(--dao-text-secondary)] truncate">
            {adminActiveView
              ? 'Internal Vault'
              : `${character.name} · ${currentRealm.name} ${character.subStage}`}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!adminActiveView && (
            <div className="hidden md:flex items-center gap-3 text-xs text-[var(--dao-text-secondary)] mr-1">
              <span className="font-data text-[var(--dao-accent-primary)] whitespace-nowrap">
                {character.qi}/{currentRealm.qiRequired} Qi
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-data text-[var(--dao-accent-secondary)] whitespace-nowrap">
                {character.yearsLeft} yrs
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-data text-[var(--dao-text-primary)] whitespace-nowrap">
                {character.spiritStones} Stones
              </span>
            </div>
          )}

          {!adminActiveView && <PWAInstallButton variant="header" />}

          {!adminActiveView && (
            <DaoButton
              size="sm"
              variant="subtle"
              onClick={() => setCharacterSheetOpen(true)}
              aria-label="Open character sheet"
            >
              <User className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Character</span>
            </DaoButton>
          )}

          {adminUnlocked && (
            <DaoButton
              size="sm"
              variant={adminActiveView ? 'primary' : 'secondary'}
              onClick={() => setAdminActiveView((v) => !v)}
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{adminActiveView ? 'Player View' : 'Admin Vault'}</span>
            </DaoButton>
          )}

          <button
            type="button"
            onClick={() => setSettingsModalOpen(true)}
            aria-label="Settings and access options"
            className="p-2 rounded-[6px] text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/60"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Open Centered Painting-Style Workspace */}
      <main className="flex-1 min-w-0 px-4 sm:px-8 lg:pl-20 lg:pr-10 pt-4 pb-28 max-w-[1040px] w-full mx-auto">
        {adminActiveView ? (
          <AdminPortal
            theme={theme}
            onSelectTheme={setTheme}
            character={character}
            heavenSealPct={heavenSealPct}
            solarTermIndex={solarTermIndex}
            onSetHeavenSeal={setHeavenSealPct}
            onSetSolarTermIndex={setSolarTermIndex}
            onCompleteAllTimersNow={handleCompleteAllTimersNow}
            onGrantResources={(qi, insight, stones) =>
              setCharacter((prev) => ({
                ...prev,
                qi: prev.qi + qi,
                insight: prev.insight + insight,
                spiritStones: prev.spiritStones + stones,
              }))
            }
            onResetDailyPractice={() =>
              setCharacter((prev) => ({ ...prev, dailyPracticeDone: false }))
            }
            onResetCharacter={() => {
              setCharacter(INITIAL_CHARACTER);
              setLanes(createInitialLanes(Date.now()));
            }}
            onExitToPlayer={() => setAdminActiveView(false)}
          />
        ) : (
          <>
            {activeScreen === 'home' && (
              <PlayerHomeScroll
                character={character}
                lanes={lanes}
                nowMs={nowMs}
                activeSolarTerm={activeSolarTerm}
                offlineSummary={offlineSummary}
                equippedCatalogItems={equippedCatalogItems}
                onDismissOfflineSummary={() => setOfflineSummary(null)}
                onCondenseQi={handleCondenseQi}
                onStartSeclusion={handleStartSeclusion}
                onTrainPhysicalStat={handleTrainPhysicalStat}
                onRecoverInstability={handleRecoverInstability}
                onSelectCultivationPath={handleSelectCultivationPath}
                onUnlockMeridian={handleUnlockMeridian}
                onCompleteLesson={handleCompleteAcademyLesson}
                onContemplateInsight={handleContemplateInsight}
                onCollectLane={handleCollectLane}
                onAttemptBreakthrough={handleAttemptBreakthrough}
                onDailyPractice={handleDailyPractice}
                onOpenTechniques={() => {
                  setInventoryInitialTab('techniques');
                  setActiveScreen('inventory');
                }}
              />
            )}
            {activeScreen === 'journey' && (
              <PlayerJourneyView
                character={character}
                journeyLane={lanes.journey}
                battleScript={battleScript}
                onDispatchJourney={handleDispatchJourney}
                onResolveExploreEncounter={handleResolveExploreEncounter}
              />
            )}
            {activeScreen === 'craft' && (
              <PlayerCraftView
                character={character}
                craftLane={lanes.craft}
                onQueueCraft={handleQueueCraft}
                onHarvestGarden={handleHarvestGarden}
                onBuyMarketItem={handleBuyMarketItem}
              />
            )}
            {activeScreen === 'inventory' && (
              <PlayerInventoryView
                character={character}
                initialSubTab={inventoryInitialTab}
                equippedCatalogItems={equippedCatalogItems}
                onUseConsumable={handleUseInventoryItem}
                onEquipItem={handleEquipInventoryItem}
                onSelectMethod={handleSelectMethod}
                onSelectSecondaryMethod={handleSelectSecondaryMethod}
                onToggleCombatTechnique={handleToggleCombatTechnique}
                onEquipMovementTechnique={handleEquipMovementTechnique}
                onCombinePieces={handleCombinePieces}
                onCombineAllPieces={handleCombineAllPieces}
                onImprintTechnique={handleImprintTechnique}
              />
            )}
            {activeScreen === 'sect' && (
              <PlayerSectDuelView
                character={character}
                battleScript={battleScript}
                onChangeScript={setBattleScript}
                onJoinSect={handleJoinSect}
                onRecordDuelOutcome={handleRecordDuelOutcome}
              />
            )}
            {activeScreen === 'world' && (
              <PlayerWorldView
                heavenSealPct={heavenSealPct}
                activeSolarTerm={activeSolarTerm}
                rumors={rumors}
                playerName={character.name}
              />
            )}
            {activeScreen === 'codex' && <PlayerCodexView />}
          </>
        )}
      </main>

      {/* Floating, Semi-Transparent Centered Core Navigation Bar (Mobile / Tablet View: <lg) */}
      {!adminActiveView && (
        <nav
          aria-label="Core Cultivation Navigation"
          className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 rounded-[12px] bg-[var(--dao-bg-secondary)]/85 backdrop-blur-md ring-1 ring-[var(--dao-border)]/45 px-1 sm:px-2 py-1.5 shadow-2xl grid grid-cols-7 sm:flex sm:items-center lg:hidden gap-0.5 sm:gap-1 w-[calc(100vw-0.75rem)] sm:w-auto max-w-[388px] sm:max-w-none"
        >
          {playerNavItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  if (item.id === 'inventory') setInventoryInitialTab('items');
                  setActiveScreen(item.id);
                }}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-0.5 sm:px-3 py-1 sm:py-1.5 rounded-[8px] text-[9.5px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-accent-secondary)]'
                    : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {item.id === 'home' ? (
                  <>
                    <span className="sm:hidden">Cultivate</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  <span>{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* Character Sheet Drawer */}
      <CharacterSheetDrawer
        open={characterSheetOpen}
        onClose={() => setCharacterSheetOpen(false)}
        character={character}
      />

      {/* Settings & Restricted Admin Access Dialog */}
      <DaoDialog
        open={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        title="Preferences & Access"
        subtitle="Adjust visual palette or unlock administrative tools."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="player-atmosphere-select"
              className="block text-xs font-medium text-[var(--dao-text-primary)]"
            >
              Palette
            </label>
            <select
              id="player-atmosphere-select"
              value={theme}
              onChange={(e) => setTheme(e.target.value as DaoThemeId)}
              className="w-full px-3 py-2 text-xs rounded-[6px] border border-[var(--dao-border-strong)] bg-[var(--dao-bg-secondary)] text-[var(--dao-text-primary)]"
            >
              {PALETTE_THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-3 border-t border-[var(--dao-border)]/50 space-y-2.5">
            <div className="text-xs font-medium text-[var(--dao-text-primary)]">
              Staff / Admin Access
            </div>
            {adminUnlocked ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <SealLabel tone="jade">Admin Session Active</SealLabel>
                <div className="flex gap-2">
                  <DaoButton
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      setAdminActiveView(true);
                      setSettingsModalOpen(false);
                    }}
                  >
                    Open Admin Vault
                  </DaoButton>
                  <DaoButton
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setAdminUnlocked(false);
                      setAdminActiveView(false);
                      setSettingsModalOpen(false);
                    }}
                  >
                    Lock Admin
                  </DaoButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUnlockAdmin} className="flex items-center gap-2">
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter staff passcode"
                  aria-label="Enter admin passcode"
                  className="flex-1 px-3 py-1.5 text-xs rounded-[6px] border border-[var(--dao-border-strong)] bg-[var(--dao-bg-primary)] text-[var(--dao-text-primary)]"
                />
                <DaoButton type="submit" size="sm" variant="secondary">
                  Unlock
                </DaoButton>
              </form>
            )}
            <div className="pt-3 border-t border-[var(--dao-border)]/50 space-y-2">
              <div className="text-xs font-medium text-[var(--dao-text-primary)]">
                App Installation &amp; Offline Mode
              </div>
              <PWAInstallButton variant="settings" />
            </div>

            {passcodeError && (
              <p className="text-xs text-[#E78B84]">{passcodeError}</p>
            )}
          </div>
        </div>
      </DaoDialog>

      <OfflineIndicator />
    </div>
  );
}
