import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Circle,
  Flame,
} from 'lucide-react';
import {
  NINE_REALMS,
  calculateBreakthroughOdds,
  calculateQiGenerationRate,
  getEffectiveCombatStats,
  getMethodDef,
  getRealmDef,
  getRealmInsightCap,
  getRealmStatCap,
  type EquipmentItemBonuses,
  type PlayerCharacter,
} from '../../../game/cultivationEngine';
import type { SolarTermInfo } from '../../../data/gameContentData';
import { DaoButton } from '../../DaoPrimitives';

interface CultivationAdvancementTabProps {
  character: PlayerCharacter;
  activeSolarTerm: SolarTermInfo;
  equippedCatalogItems: EquipmentItemBonuses[];
  onAttemptBreakthrough: () => {
    success: boolean;
    summary: string;
    chanceUsed: number;
  };
  onRecoverInstability: () => void;
}

export function CultivationAdvancementTab({
  character,
  activeSolarTerm,
  equippedCatalogItems,
  onAttemptBreakthrough,
  onRecoverInstability,
}: CultivationAdvancementTabProps) {
  const [lastOutcome, setLastOutcome] = useState<{
    success: boolean;
    summary: string;
    chanceUsed: number;
  } | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showChronicle, setShowChronicle] = useState(false);

  const realmDef = getRealmDef(character.realmIndex);
  const isFinalSubStage = character.subStage >= realmDef.stages;
  const nextRealmIndex =
    isFinalSubStage && character.realmIndex < NINE_REALMS.length
      ? character.realmIndex + 1
      : character.realmIndex;
  const nextSubStage = isFinalSubStage ? 1 : character.subStage + 1;
  const nextRealmDef = getRealmDef(nextRealmIndex);
  const realmAscending = nextRealmIndex > character.realmIndex;

  const odds = calculateBreakthroughOdds(character);
  const qiRate = calculateQiGenerationRate(character, activeSolarTerm.woodBonus);
  const activeMethod = getMethodDef(character.activeMethodId);
  const combatStats = getEffectiveCombatStats(character, equippedCatalogItems);
  const statCap = getRealmStatCap(character.realmIndex);
  const insightCap = getRealmInsightCap(character.realmIndex);

  const requirements = [
    {
      label: 'Qi Reserve',
      met: odds.readyByQi,
      detail: `${character.qi} / ${realmDef.qiRequired}`,
    },
    {
      label: 'Stability',
      met: !odds.blockedByInstability && character.vessel.stability >= 40,
      detail: odds.blockedByInstability
        ? `${character.instabilityTicks} recovery left`
        : `${character.vessel.stability} / 100`,
    },
    {
      label: 'Qi Purity',
      met: character.qiPurity >= 75,
      detail: `${character.qiPurity}% (75%+)`,
    },
    {
      label: 'Insight',
      met: character.insight >= 80,
      detail: `${character.insight} (+${odds.insightBonus}%)`,
    },
  ];

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (odds.finalChance / 100) * circumference;

  const modifiers = [
    { label: 'Base', val: `${odds.baseChance}%` },
    ...(odds.insightBonus > 0 ? [{ label: 'Insight', val: `+${odds.insightBonus}%` }] : []),
    ...(odds.rootBonus > 0 ? [{ label: 'Root', val: `+${odds.rootBonus}%` }] : []),
    ...(odds.daoHeartModifier !== 0
      ? [
          {
            label: 'Heart',
            val: `${odds.daoHeartModifier > 0 ? `+${odds.daoHeartModifier}` : odds.daoHeartModifier}%`,
          },
        ]
      : []),
    ...(odds.sectVeinBonus > 0 ? [{ label: 'Vein', val: `+${odds.sectVeinBonus}%` }] : []),
    ...(odds.foundationBonus !== 0
      ? [
          {
            label: 'Quality',
            val: `${odds.foundationBonus > 0 ? `+${odds.foundationBonus}` : odds.foundationBonus}%`,
          },
        ]
      : []),
    ...(odds.bodyAndPerkBonus > 0
      ? [{ label: 'Body/Perks', val: `+${odds.bodyAndPerkBonus}%` }]
      : []),
    ...(odds.toxicityPenalty > 0 ? [{ label: 'Toxicity', val: `-${odds.toxicityPenalty}%` }] : []),
    ...(odds.alignmentFrictionPenalty > 0
      ? [{ label: 'Forbidden', val: `-${odds.alignmentFrictionPenalty}%` }]
      : []),
  ];

  return (
    <div className="space-y-6 [contain:layout]">
      {/* Realm Transition Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3.5 px-4 rounded-[8px] bg-[var(--dao-surface)]/40 text-xs">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)]">
            Current Realm
          </div>
          <div className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
            {realmDef.name} · Stage {character.subStage}/{realmDef.stages}
          </div>
          <div className="text-[var(--dao-text-secondary)]">
            Qi Cap {character.vessel.capacity} · Stat Cap {statCap} · Insight Cap {insightCap}
          </div>
        </div>

        <ArrowRight
          className="w-4 h-4 text-[var(--dao-accent-secondary)] hidden sm:block shrink-0"
          aria-hidden="true"
        />

        <div className="sm:text-right">
          <div className="text-[11px] uppercase tracking-wider text-[var(--dao-accent-secondary)]">
            Next Advancement
          </div>
          <div className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
            {nextRealmDef.name} · Stage {nextSubStage}
          </div>
          <div className="text-[var(--dao-text-secondary)]">
            {realmAscending ? `${nextRealmDef.name} Ascension` : realmDef.testName}
          </div>
        </div>
      </div>

      {/* Visual Probability Gauge + Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 flex items-center gap-4">
          <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="var(--dao-surface)"
                strokeWidth="6"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="var(--dao-accent-secondary)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-data text-lg font-semibold text-[var(--dao-accent-secondary)]">
                {odds.finalChance}%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--dao-text-muted)]">
                Odds
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
            {modifiers.map((m) => (
              <span key={m.label}>
                <span className="text-[var(--dao-text-muted)]">{m.label} </span>
                <span className="font-data text-[var(--dao-text-primary)]">{m.val}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {requirements.map((req) => (
            <div
              key={req.label}
              className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/35 text-xs space-y-1"
            >
              <div className="flex items-center gap-1.5 font-medium text-[var(--dao-text-primary)]">
                {req.met ? (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[var(--dao-accent-primary)] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{req.label}</span>
              </div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)]">{req.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {odds.alignmentFrictionPenalty > 0 && (
        <div className="py-2.5 px-3.5 rounded-[6px] bg-[#E78B84]/10 text-xs text-[#E78B84] flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Forbidden scripture or combat art equipped (-{odds.alignmentFrictionPenalty}% breakthrough alignment friction).
          </span>
        </div>
      )}

      {/* Breakthrough Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-2 text-xs text-[var(--dao-text-secondary)]">
          <AlertTriangle className="w-3.5 h-3.5 text-[#E78B84] shrink-0" aria-hidden="true" />
          <span>Risk: -30% Qi · -8–15 yrs · -10 Heart</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <DaoButton
            variant="primary"
            disabled={!odds.readyByQi || odds.blockedByInstability}
            onClick={() => {
              const res = onAttemptBreakthrough();
              setLastOutcome(res);
            }}
          >
            <Flame className="w-4 h-4" aria-hidden="true" />
            {odds.blockedByInstability
              ? 'Clear Instability First'
              : odds.readyByQi
                ? `Attempt Breakthrough (${odds.finalChance}%)`
                : `Need ${Math.max(0, realmDef.qiRequired - character.qi)} Qi`}
          </DaoButton>

          {odds.blockedByInstability && (
            <DaoButton size="sm" variant="secondary" onClick={onRecoverInstability}>
              Stabilize Heart
            </DaoButton>
          )}
        </div>
      </div>

      <div className="h-11 w-full flex items-center [contain:layout_size]">
        {lastOutcome ? (
          <div
            title={lastOutcome.summary}
            className={`w-full py-2.5 px-3.5 rounded-[6px] text-xs truncate ${
              lastOutcome.success
                ? 'bg-[var(--dao-accent-primary-soft)]/55 text-[var(--dao-text-primary)]'
                : 'bg-[#E78B84]/12 text-[#E78B84]'
            }`}
          >
            {lastOutcome.summary}
          </div>
        ) : (
          <span className="text-[11px] text-[var(--dao-text-muted)]/60 select-none truncate">
            {odds.readyByQi
              ? `Ready to attempt ${realmAscending ? `${nextRealmDef.name} Ascension` : `Stage ${nextSubStage}`}`
              : `Condense ${Math.max(0, realmDef.qiRequired - character.qi)} more Qi to attempt breakthrough`}
          </span>
        )}
      </div>

      <div className="dao-hairline-divider" />

      {/* Qi Generation Breakdown & Realm Caps */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-2.5">
          <button
            type="button"
            aria-expanded={showBreakdown}
            onClick={() => setShowBreakdown((v) => !v)}
            className="w-full flex items-center justify-between text-xs py-2 px-3 rounded-[6px] bg-[var(--dao-surface)]/45 hover:bg-[var(--dao-surface)]/75 transition-colors"
          >
            <span className="font-medium text-[var(--dao-text-primary)]">
              Qi Generation Sources (+{qiRate.qiPerCycle} Qi / cycle)
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[var(--dao-text-muted)] transition-transform ${
                showBreakdown ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showBreakdown && (
            <div className="p-3.5 rounded-[6px] bg-[var(--dao-surface)]/30 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--dao-text-muted)]">Realm Base Rate</span>
                <span className="font-data text-[var(--dao-text-primary)]">{qiRate.baseBq} Qi</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--dao-text-muted)]">
                  Cultivation Scripture ({activeMethod.name})
                </span>
                <span className="font-data text-[var(--dao-accent-primary)]">
                  ×{qiRate.methodMult.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--dao-text-muted)]">
                  Spirit Root ({character.rootType})
                </span>
                <span className="font-data text-[var(--dao-accent-secondary)]">
                  ×{qiRate.rootMult.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--dao-text-muted)]">
                  Sect Vein, Term &amp; Insight
                </span>
                <span className="font-data text-[var(--dao-accent-primary)]">
                  ×{qiRate.situationalMult.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--dao-border)]/45 pt-2 font-medium">
                <span className="text-[var(--dao-text-primary)]">Total Yield per Cycle</span>
                <span className="font-data text-[var(--dao-accent-secondary)]">
                  +{qiRate.qiPerCycle} Qi
                </span>
              </div>
            </div>
          )}

          {/* Realm Caps & Combat Floor */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/35">
              <div className="text-[10px] text-[var(--dao-text-muted)]">Qi Cap</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)] mt-0.5">
                {character.vessel.capacity}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/35">
              <div className="text-[10px] text-[var(--dao-text-muted)]">Stat Cap</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-primary)] mt-0.5">
                {statCap}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/35">
              <div className="text-[10px] text-[var(--dao-text-muted)]">Insight Cap</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-secondary)] mt-0.5">
                {insightCap}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/35">
              <div className="text-[10px] text-[var(--dao-text-muted)]">ATK / DEF</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)] mt-0.5">
                {combatStats.attackStat}/{combatStats.defenseStat}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Nine Realms Ladder */}
        <div className="lg:col-span-6 space-y-2">
          <div className="text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)]">
            Nine Realms Progression
          </div>
          <div className="space-y-1">
            {NINE_REALMS.map((realm) => {
              const isCurrent = realm.index === character.realmIndex;
              const isNext = realm.index === character.realmIndex + 1;
              const isPassed = realm.index < character.realmIndex;
              return (
                <div
                  key={realm.index}
                  title={realm.newPowers}
                  className={`px-3 py-1.5 rounded-[6px] text-xs flex items-center justify-between gap-3 ${
                    isCurrent
                      ? 'bg-[var(--dao-accent-primary-soft)]/55 ring-1 ring-[var(--dao-accent-secondary)]/45'
                      : isPassed
                        ? 'bg-[var(--dao-surface)]/25 text-[var(--dao-text-muted)]'
                        : 'bg-[var(--dao-surface)]/40 text-[var(--dao-text-secondary)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium ${
                          isCurrent ? 'text-[var(--dao-text-primary)]' : ''
                        }`}
                      >
                        {realm.index}. {realm.name}
                      </span>
                      {isCurrent && (
                        <span className="font-data text-[10px] text-[var(--dao-accent-secondary)]">
                          Current
                        </span>
                      )}
                      {isNext && (
                        <span className="font-data text-[10px] text-[var(--dao-accent-primary)]">
                          Next
                        </span>
                      )}
                      {isPassed && (
                        <span className="font-data text-[10px] text-[var(--dao-accent-primary)]">
                          Cleared
                        </span>
                      )}
                    </div>
                    {(isCurrent || isNext) && (
                      <div className="text-[11px] text-[var(--dao-text-muted)] truncate">
                        {realm.newPowers}
                      </div>
                    )}
                  </div>
                  <div className="text-right font-data text-[11px] shrink-0">
                    <span className="text-[var(--dao-text-primary)]">{realm.qiRequired} Qi</span>
                    <span className="text-[var(--dao-text-muted)]"> · {realm.lifespanCap}y</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {(character.breakthroughHistory ?? []).length > 0 && (
        <div className="pt-1">
          <button
            type="button"
            aria-expanded={showChronicle}
            onClick={() => setShowChronicle((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)]"
          >
            <span>Breakthrough Chronicle ({(character.breakthroughHistory ?? []).length})</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform ${showChronicle ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {showChronicle && (
            <div className="mt-2 space-y-1.5">
              {(character.breakthroughHistory ?? []).slice(0, 4).map((entry) => (
                <div key={entry.id} className="text-xs leading-relaxed flex items-baseline gap-2">
                  <span
                    className={`font-medium shrink-0 ${
                      entry.outcome === 'success'
                        ? 'text-[var(--dao-accent-primary)]'
                        : 'text-[#E78B84]'
                    }`}
                  >
                    {entry.title} ({entry.chanceUsed}%):
                  </span>
                  <span className="text-[var(--dao-text-secondary)]">{entry.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
