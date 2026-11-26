import React, { useState } from 'react';
import { Swords, Users } from 'lucide-react';
import {
  ARENA_RIVALS,
  ITEM_CATALOG,
  LAUNCH_SECTS,
  type LaunchSect,
} from '../../data/gameContentData';
import {
  getEffectiveCombatStats,
  getEquippedCombatMoves,
  simulateScriptedDuel,
  type BattleScriptRule,
  type EquipmentItemBonuses,
  type PlayerCharacter,
  type ScriptedDuelResult,
} from '../../game/cultivationEngine';
import { DaoButton, DaoDialog } from '../DaoPrimitives';

interface PlayerSectDuelViewProps {
  character: PlayerCharacter;
  battleScript: BattleScriptRule[];
  onChangeScript: (rules: BattleScriptRule[]) => void;
  onJoinSect: (sect: LaunchSect) => void;
  onRecordDuelOutcome: (result: ScriptedDuelResult, rivalName: string) => void;
}

export function PlayerSectDuelView({
  character,
  battleScript,
  onChangeScript,
  onJoinSect,
  onRecordDuelOutcome,
}: PlayerSectDuelViewProps) {
  const [activeTab, setActiveTab] = useState<'arena' | 'sects'>('arena');
  const [duelResult, setDuelResult] = useState<{
    rivalName: string;
    result: ScriptedDuelResult;
  } | null>(null);
  const [duelSeed, setDuelSeed] = useState(17);

  const currentSect =
    LAUNCH_SECTS.find((s) => s.name === character.sectName) ?? LAUNCH_SECTS[0];
  const equippedMoves = getEquippedCombatMoves(character);

  const equippedCatalogItems: EquipmentItemBonuses[] = [
    character.equipment.weapon,
    character.equipment.armor,
    character.equipment.accessory,
    character.equipment.mount,
  ]
    .filter((id): id is string => Boolean(id))
    .map((id) => ITEM_CATALOG.find((item) => item.id === id))
    .filter((item): item is (typeof ITEM_CATALOG)[number] => Boolean(item))
    .filter(
      (item): item is typeof item & { category: EquipmentItemBonuses['category'] } =>
        item.category === 'Weapon' ||
        item.category === 'Armor' ||
        item.category === 'Accessory' ||
        item.category === 'Mount',
    );

  const effectiveStats = getEffectiveCombatStats(character, equippedCatalogItems);

  const handleRuleMoveChange = (index: number, moveId: string) => {
    const move = equippedMoves.find((m) => m.id === moveId) ?? equippedMoves[0];
    onChangeScript(
      battleScript.map((rule, idx) =>
        idx === index
          ? {
              ...rule,
              moveId,
              label:
                rule.condition === 'low_qi'
                  ? `If Qi < 30%, use ${move.name}`
                  : rule.condition === 'enemy_edge_repeat'
                    ? `If opponent uses Edge twice, use ${move.name}`
                    : rule.condition === 'enemy_guard_repeat'
                      ? `If opponent uses Guard twice, use ${move.name}`
                      : `Otherwise execute ${move.name}`,
            }
          : rule,
      ),
    );
  };

  const handleChallengeRival = (rival: (typeof ARENA_RIVALS)[number]) => {
    const nextSeed = duelSeed + 3;
    setDuelSeed(nextSeed);
    const res = simulateScriptedDuel(
      character,
      equippedMoves,
      battleScript,
      rival.name,
      {
        attack: rival.attack,
        defense: rival.defense,
        hp: rival.hp,
        element: rival.element,
      },
      rival.moves,
      nextSeed,
      equippedCatalogItems,
    );
    setDuelResult({ rivalName: rival.name, result: res });
    onRecordDuelOutcome(res, rival.name);
  };

  return (
    <div className="space-y-8">
      {/* Clean Sect Header + Direct 2-Tab Navigation (<= 2 clicks total) */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs text-[var(--dao-accent-secondary)]">
              {currentSect.alignment} Sect · +{Math.round(currentSect.veinBonus * 100)}% Spirit Vein Qi
            </div>
            <h1 className="font-display text-3xl font-semibold text-[var(--dao-text-primary)]">
              {currentSect.name}
            </h1>
            <p className="text-sm text-[var(--dao-text-secondary)]">
              “{currentSect.creed}” · Rank: {character.sectRank} ({character.contribution} Contribution)
            </p>
          </div>
        </div>

        <nav
          role="tablist"
          aria-label="Sect sections"
          className="flex items-center gap-1.5 text-xs"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'arena'}
            onClick={() => setActiveTab('arena')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[5px] transition-colors ${
              activeTab === 'arena'
                ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
            }`}
          >
            <Swords className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sparring & Script</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'sects'}
            onClick={() => setActiveTab('sects')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[5px] transition-colors ${
              activeTab === 'sects'
                ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Six Sects</span>
          </button>
        </nav>
      </header>

      <div className="dao-hairline-divider" />

      {activeTab === 'arena' ? (
        /* Sparring Arena & Battle Script */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-6 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
                Sparring Arena
              </h2>
              <p className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                ATK {effectiveStats.attackStat} · DEF {effectiveStats.defenseStat} · Eva +{effectiveStats.evasionBonusPct}% · Vitality {character.maxHp + effectiveStats.maxHpBonus}.
              </p>
            </div>

            <div className="divide-y divide-[var(--dao-border)]">
              {ARENA_RIVALS.map((rival) => (
                <div
                  key={rival.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[var(--dao-text-primary)]">
                      {rival.name}{' '}
                      <span className="text-xs font-normal text-[var(--dao-text-muted)]">
                        · {rival.realmLabel}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--dao-text-secondary)]">
                      {rival.sect} · {rival.favoriteStance}
                    </div>
                  </div>
                  <DaoButton variant="primary" size="sm" onClick={() => handleChallengeRival(rival)}>
                    <Swords className="w-3.5 h-3.5" aria-hidden="true" />
                    Spar Now
                  </DaoButton>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-6 space-y-4 lg:pl-7">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
                Sword Stance Script
              </h2>
              <p className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                Edge beats Guard · Guard beats Flow · Flow beats Edge.
              </p>
            </div>

            <div className="space-y-2.5">
              {battleScript.map((rule, idx) => (
                <div
                  key={`${rule.condition}-${idx}`}
                  className="py-2.5 px-3.5 rounded-[8px] bg-[var(--dao-surface)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-xs text-[var(--dao-text-primary)]">
                    {idx + 1}. {rule.label}
                  </span>
                  <select
                    aria-label={`Select move for rule ${idx + 1}`}
                    value={equippedMoves.some((m) => m.id === rule.moveId) ? rule.moveId : equippedMoves[0].id}
                    onChange={(e) => handleRuleMoveChange(idx, e.target.value)}
                    className="px-2 py-1 text-xs rounded-[5px] border border-[var(--dao-border-strong)] bg-[var(--dao-bg-secondary)] text-[var(--dao-text-primary)] shrink-0"
                  >
                    {equippedMoves.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.stance})
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* Inline Six Sects List (Direct 2-Click Join) */
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
              Sects of Xuanhuang
            </h2>
            <p className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
              Pledge directly to any sect to inherit its Spirit Vein multiplier and martial library.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LAUNCH_SECTS.map((sect) => {
              const isMember = sect.name === character.sectName;
              return (
                <div
                  key={sect.id}
                  className={`p-4 rounded-[8px] space-y-3 transition-colors ${
                    isMember
                      ? 'bg-[var(--dao-accent-primary-soft)]/50 ring-1 ring-[var(--dao-accent-primary)]/40'
                      : 'bg-[var(--dao-surface)]/35'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-[var(--dao-text-primary)]">
                        {sect.name}
                      </div>
                      <div className="text-xs text-[var(--dao-accent-secondary)]">
                        {sect.alignment} · +{Math.round(sect.veinBonus * 100)}% Vein Qi
                      </div>
                    </div>
                    <DaoButton
                      size="sm"
                      variant={isMember ? 'secondary' : 'primary'}
                      disabled={isMember}
                      onClick={() => onJoinSect(sect)}
                    >
                      {isMember ? 'Joined' : 'Pledge'}
                    </DaoButton>
                  </div>
                  <div className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
                    {sect.daoFocus} — “{sect.creed}”
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Duel Replay Dialog */}
      <DaoDialog
        open={Boolean(duelResult)}
        onClose={() => setDuelResult(null)}
        title={`Spar vs ${duelResult?.rivalName ?? ''}`}
        subtitle={duelResult?.result.summary}
        footer={
          <DaoButton variant="primary" onClick={() => setDuelResult(null)}>
            Close
          </DaoButton>
        }
      >
        {duelResult && (
          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {duelResult.result.rounds.map((r) => (
              <div
                key={r.round}
                className="py-2 px-3 rounded-[5px] bg-[var(--dao-bg-secondary)] text-xs space-y-1"
              >
                <div className="flex justify-between">
                  <span className="font-data text-[var(--dao-accent-secondary)]">Round {r.round}</span>
                  <span className="text-[var(--dao-text-primary)]">{r.outcome}</span>
                </div>
                <div className="flex justify-between text-[var(--dao-text-secondary)]">
                  <span>{r.playerMove} ({r.playerStance}) → {r.playerDamageDealt} dmg</span>
                  <span>{r.opponentMove} ({r.opponentStance}) → {r.opponentDamageDealt} dmg</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </DaoDialog>
    </div>
  );
}
