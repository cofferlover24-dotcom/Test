import React, { useState } from 'react';
import { Compass, Lock, MapPin, Swords } from 'lucide-react';
import {
  ITEM_CATALOG,
  REGION_ENCOUNTERS,
  XUANHUANG_NODES,
  type RegionEncounter,
  type XuanhuangNode,
} from '../../data/gameContentData';
import {
  getEffectiveTravelSeconds,
  getEquippedCombatMoves,
  simulateScriptedDuel,
  type BattleScriptRule,
  type EquipmentItemBonuses,
  type LaneTimerState,
  type PlayerCharacter,
  type ScriptedDuelResult,
} from '../../game/cultivationEngine';
import { DaoButton } from '../DaoPrimitives';

interface PlayerJourneyViewProps {
  character: PlayerCharacter;
  journeyLane: LaneTimerState;
  battleScript: BattleScriptRule[];
  onDispatchJourney: (node: XuanhuangNode, activity: 'travel' | 'patrol') => void;
  onResolveExploreEncounter: (
    encounter: RegionEncounter,
    duelResult?: ScriptedDuelResult,
  ) => void;
}

export function PlayerJourneyView({
  character,
  journeyLane,
  battleScript,
  onDispatchJourney,
  onResolveExploreEncounter,
}: PlayerJourneyViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(character.currentNodeId);
  const [encounterOutcome, setEncounterOutcome] = useState<{
    title: string;
    detail: string;
    won: boolean;
  } | null>(null);
  const [seedCounter, setSeedCounter] = useState(11);

  const selectedNode =
    XUANHUANG_NODES.find((n) => n.id === selectedNodeId) ?? XUANHUANG_NODES[0];
  const currentLocation =
    XUANHUANG_NODES.find((n) => n.id === character.currentNodeId) ?? XUANHUANG_NODES[0];

  const equippedIds = [
    character.equipment.weapon,
    character.equipment.armor,
    character.equipment.accessory,
    character.equipment.mount,
  ].filter((id): id is string => Boolean(id));

  const equippedCatalogItems: EquipmentItemBonuses[] = equippedIds
    .map((id) => ITEM_CATALOG.find((item) => item.id === id))
    .filter((item): item is (typeof ITEM_CATALOG)[number] => Boolean(item))
    .filter(
      (item): item is typeof item & { category: EquipmentItemBonuses['category'] } =>
        item.category === 'Weapon' ||
        item.category === 'Armor' ||
        item.category === 'Accessory' ||
        item.category === 'Mount',
    );

  const mountSpeedBonusPct = equippedCatalogItems.reduce(
    (sum, item) => sum + (item.travelSpeedBonusPct ?? 0),
    0,
  );

  const handleExploreNow = () => {
    const pool = REGION_ENCOUNTERS.filter((e) => e.nodeId === selectedNode.id);
    const enc = pool[seedCounter % Math.max(1, pool.length)] ?? REGION_ENCOUNTERS[0];
    setSeedCounter((s) => s + 5);

    if (enc.kind === 'skirmish' && enc.enemyStats && enc.enemyMoves && enc.enemyName) {
      const duel = simulateScriptedDuel(
        character,
        getEquippedCombatMoves(character),
        battleScript,
        enc.enemyName,
        enc.enemyStats,
        enc.enemyMoves,
        seedCounter,
        equippedCatalogItems,
      );
      onResolveExploreEncounter(enc, duel);
      setEncounterOutcome({
        title: `${enc.title} · ${duel.winner === 'player' ? 'Victory' : 'Retreated'}`,
        detail:
          duel.winner === 'player'
            ? `${enc.prose} You prevailed in ${duel.rounds.length} exchanges (+${enc.rewardStones} Stones, +${enc.rewardInsight} Insight, +${enc.rewardQi} Qi).`
            : `${enc.prose} ${enc.enemyName} forced you to fall back after ${duel.rounds.length} rounds (+6 Insight from the clash).`,
        won: duel.winner === 'player',
      });
    } else {
      onResolveExploreEncounter(enc);
      setEncounterOutcome({
        title: enc.title,
        detail: `${enc.prose} Gained +${enc.rewardQi} Qi, +${enc.rewardInsight} Insight, and +${enc.rewardStones} Spirit Stones.`,
        won: true,
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Scenic Bamboo Valley Painting Banner */}
      <section className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-4 sm:-mt-6 lg:-mt-8 px-4 sm:px-6 lg:px-8 pt-8 pb-6 overflow-hidden">
        <img
          src="/src/assets/images/dao_wilds_bamboo_valley_1795602901420.jpg"
          alt="Misty bamboo valley"
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover scale-[1.18] opacity-30 dao-painting-mask"
        />

        <div className="relative max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-xs text-[var(--dao-accent-secondary)]">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Currently at {currentLocation.name} ({currentLocation.region})</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--dao-text-primary)]">
            Explore the Wilds
          </h1>
          <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
            Roam the Xuanhuang regions to battle stray foes, discover spirit springs, or dispatch a longer expedition for steady spoils.
          </p>
        </div>
      </section>

      <div className="dao-hairline-divider" />

      {/* Two-Column Ink List + Active Region Detail */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-1.5">
          <div className="text-xs font-medium text-[var(--dao-text-muted)] uppercase tracking-wider pb-2">
            Regions
          </div>
          {XUANHUANG_NODES.map((node) => {
            const isSelected = node.id === selectedNode.id;
            const isHere = node.id === character.currentNodeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  setSelectedNodeId(node.id);
                  setEncounterOutcome(null);
                }}
                className={`w-full text-left px-3.5 py-3 rounded-[8px] transition-colors flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[var(--dao-surface)]/75 ring-1 ring-[var(--dao-accent-secondary)]/40'
                    : 'hover:bg-[var(--dao-surface)]/40'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--dao-text-primary)] truncate">
                    {node.name}
                  </div>
                  <div className="text-xs text-[var(--dao-text-muted)]">
                    {node.region} · {node.realms}
                    {node.riftActive ? ` · ${node.riftActive}` : ''}
                  </div>
                </div>
                {!node.unlocked ? (
                  <Lock className="w-3.5 h-3.5 text-[var(--dao-text-muted)] shrink-0" aria-hidden="true" />
                ) : isHere ? (
                  <span className="text-[11px] text-[var(--dao-success)] shrink-0">Here</span>
                ) : (
                  <span className="text-[11px] text-[var(--dao-text-muted)] shrink-0">
                    {node.danger}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 space-y-5 lg:pl-8">
          <div className="space-y-2">
            <div className="text-xs text-[var(--dao-accent-secondary)]">
              {selectedNode.region} · {selectedNode.controllingFaction}
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
              {selectedNode.name}
            </h2>
            <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
              {selectedNode.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--dao-text-secondary)]">
            <span>
              Qi Density: <strong className="font-data text-[var(--dao-text-primary)]">{selectedNode.qiDensity}/9</strong>
            </span>
            <span>
              Danger: <strong className="text-[var(--dao-text-primary)]">{selectedNode.danger}</strong>
            </span>
            <span>
              Finds: <strong className="text-[var(--dao-text-primary)]">{selectedNode.resources.join(', ')}</strong>
            </span>
          </div>

          {!selectedNode.unlocked ? (
            <DaoButton variant="locked">Unlocks in Later Epoch</DaoButton>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <DaoButton variant="primary" onClick={handleExploreNow}>
                <Swords className="w-4 h-4" aria-hidden="true" />
                Explore & Encounter Now
              </DaoButton>
              <DaoButton
                variant="secondary"
                disabled={journeyLane.active}
                onClick={() =>
                  onDispatchJourney(
                    selectedNode,
                    selectedNode.id === character.currentNodeId ? 'patrol' : 'travel',
                  )
                }
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                {journeyLane.active
                  ? 'Expedition Active'
                  : selectedNode.id === character.currentNodeId
                    ? `Quiet Patrol (${getEffectiveTravelSeconds(selectedNode.travelSeconds, character, mountSpeedBonusPct)}s)`
                    : `Travel Here (${getEffectiveTravelSeconds(selectedNode.travelSeconds, character, mountSpeedBonusPct)}s)`}
              </DaoButton>
            </div>
          )}

          {encounterOutcome && (
            <div
              className={`p-4 rounded-[8px] space-y-1.5 ${
                encounterOutcome.won
                  ? 'bg-[var(--dao-accent-primary-soft)]/35'
                  : 'bg-[var(--dao-danger)]/10'
              }`}
            >
              <div className="text-sm font-semibold text-[var(--dao-text-primary)]">
                {encounterOutcome.title}
              </div>
              <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
                {encounterOutcome.detail}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
