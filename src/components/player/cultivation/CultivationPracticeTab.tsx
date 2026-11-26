import React, { useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  Feather,
  Gem,
  Info,
  Moon,
  Shield,
  Sparkles,
  Swords,
  Wind,
} from 'lucide-react';
import {
  calculateSeclusionPayout,
  getEffectiveCombatStats,
  getEquippedTrainingGainBonusPct,
  getInsightTrainingBonusPct,
  getMethodDef,
  getRealmDef,
  getRealmStatCap,
  getTrainingStoneCost,
  getVesselEvolutionStage,
  previewPhysicalTrainingGain,
  type EquipmentItemBonuses,
  type LaneTimerState,
  type PhysicalStatId,
  type PlayerCharacter,
} from '../../../game/cultivationEngine';
import type { SolarTermInfo } from '../../../data/gameContentData';
import { DaoButton, DaoDialog, DaoHoverTip } from '../../DaoPrimitives';

interface CultivationPracticeTabProps {
  character: PlayerCharacter;
  cultivateLane: LaneTimerState;
  activeSolarTerm: SolarTermInfo;
  equippedCatalogItems: EquipmentItemBonuses[];
  onStartSeclusion: (isDeep: boolean, durationSeconds: number, yearsCost: number) => void;
  onTrainPhysicalStat: (statId: PhysicalStatId) => { applied: boolean; summary: string };
  onRecoverInstability: () => void;
  onOpenTechniques: () => void;
}

export function CultivationPracticeTab({
  character,
  cultivateLane,
  activeSolarTerm,
  equippedCatalogItems,
  onStartSeclusion,
  onTrainPhysicalStat,
  onRecoverInstability,
  onOpenTechniques,
}: CultivationPracticeTabProps) {
  const [seclusionDepth, setSeclusionDepth] = useState<'shallow' | 'deep'>('shallow');
  const [seclusionDuration, setSeclusionDuration] = useState<10 | 20>(10);
  const [trainingFeedback, setTrainingFeedback] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const baseQi = seclusionDuration === 10 ? 45 : 95;
  const yearsCost = seclusionDuration === 10 ? 1 : 2;
  const seclusionPreview = calculateSeclusionPayout(
    character,
    baseQi,
    seclusionDepth === 'deep',
    true,
    activeSolarTerm.woodBonus,
  );
  const deepPreview = calculateSeclusionPayout(
    character,
    baseQi,
    true,
    true,
    activeSolarTerm.woodBonus,
  );

  const mainMethod = getMethodDef(character.activeMethodId);
  const secondaryMethod = character.secondaryMethodId
    ? getMethodDef(character.secondaryMethodId)
    : null;
  const hasBasicBreathing = Boolean(mainMethod.isBasicBreathing || secondaryMethod?.isBasicBreathing);

  const effectiveStats = getEffectiveCombatStats(character, equippedCatalogItems);
  const bodyMastery = character.mastery.body;
  const bodyPct = Math.min(100, Math.round((bodyMastery.xp / Math.max(1, bodyMastery.maxXp)) * 100));

  const realmDef = getRealmDef(character.realmIndex);
  const statCap = getRealmStatCap(character.realmIndex);
  const nextEvolution =
    character.realmIndex < 9 ? getVesselEvolutionStage(character.realmIndex + 1) : 'Peak Ascension';
  const trainingCost = getTrainingStoneCost(character);
  const combatTrainingPct = getEquippedTrainingGainBonusPct(character);
  const insightTrainingPct = getInsightTrainingBonusPct(character.insight);
  const dexBonusPct = character.physicalStats.dex;
  const needsRecovery = character.instabilityTicks > 0 || character.vessel.strain > 0;

  const statConfigs: {
    id: PhysicalStatId;
    code: string;
    label: string;
    effect: string;
    icon: React.ComponentType<{ className?: string }>;
    align: 'left' | 'center' | 'right';
  }[] = [
    { id: 'str', code: 'STR', label: 'Strength', effect: '+ATK · +HP', icon: Swords, align: 'left' },
    { id: 'def', code: 'DEF', label: 'Defense', effect: '+DEF · +4 HP', icon: Shield, align: 'center' },
    { id: 'spd', code: 'SPD', label: 'Speed', effect: '+Evasion · +2 HP', icon: Wind, align: 'center' },
    { id: 'dex', code: 'DEX', label: 'Dexterity', effect: '+1%/pt Training · +ATK', icon: Feather, align: 'right' },
  ];

  return (
    <div className="space-y-6 [contain:layout]">
      {/* Band 1: Compact Timed Meditation */}
      <section className="relative z-20 p-4 rounded-[8px] bg-[var(--dao-surface)]/40 space-y-3 [contain:layout]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Moon className="w-4 h-4 text-[var(--dao-accent-primary)] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[var(--dao-text-primary)]">Timed Meditation</span>
            <DaoHoverTip
              align="left"
              placement="bottom"
              title="Meditation Modifiers"
              subtitle={`+${seclusionPreview.qiGained} Qi`}
              description={`Active method: ${mainMethod.name}${secondaryMethod ? ` + ${secondaryMethod.name}` : ''}`}
              rows={[
                { label: 'Duration', value: `${seclusionDuration}s (${yearsCost} yr)` },
                {
                  label: 'Stillness Bonus',
                  value: seclusionPreview.stillnessApplied ? 'Active' : 'Standard',
                  tone: 'primary',
                },
                {
                  label: 'Deviation Risk',
                  value: seclusionDepth === 'deep' ? `${deepPreview.deviationRiskPct}%` : '0% (Safe)',
                  tone: seclusionDepth === 'deep' ? 'warning' : 'default',
                },
              ]}
            >
              <button
                type="button"
                aria-label="Timed meditation details"
                className="p-0.5 rounded-[4px] text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50"
              >
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </DaoHoverTip>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-data text-[var(--dao-accent-secondary)]">
              +{seclusionPreview.qiGained} Qi · {yearsCost} yr
            </span>
            <button
              type="button"
              onClick={onOpenTechniques}
              className="inline-flex items-center gap-1 text-[11px] text-[var(--dao-accent-secondary)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Techniques</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSeclusionDepth('shallow')}
                className={`px-2.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors ${
                  seclusionDepth === 'shallow'
                    ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                    : 'bg-[var(--dao-surface)]/55 text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
                }`}
              >
                Shallow
              </button>
              <button
                type="button"
                onClick={() => setSeclusionDepth('deep')}
                className={`px-2.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors ${
                  seclusionDepth === 'deep'
                    ? 'bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-accent-secondary)] font-medium ring-1 ring-[var(--dao-accent-secondary)]/40'
                    : 'bg-[var(--dao-surface)]/55 text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
                }`}
              >
                Deep 2× ({deepPreview.deviationRiskPct}%)
              </button>
            </div>

            <div className="inline-flex items-center gap-1 font-data">
              {([10, 20] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSeclusionDuration(sec)}
                  className={`px-2.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors ${
                    seclusionDuration === sec
                      ? 'bg-[var(--dao-surface-elevated)] text-[var(--dao-text-primary)] font-medium'
                      : 'bg-[var(--dao-surface)]/55 text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          <DaoButton
            variant="primary"
            size="sm"
            disabled={cultivateLane.active}
            onClick={() =>
              onStartSeclusion(seclusionDepth === 'deep', seclusionDuration, yearsCost)
            }
          >
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            {cultivateLane.active
              ? 'Meditating...'
              : `Begin (+${seclusionPreview.qiGained} Qi)`}
          </DaoButton>
        </div>
      </section>

      {/* Band 2: Consolidated Body Mastery Card (Body Tempering + Evolution Ceiling) */}
      <section className="relative z-10 p-4 rounded-[8px] bg-[var(--dao-surface)]/40 space-y-4 [contain:layout]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <DaoHoverTip
              align="left"
              title="Body Mastery"
              subtitle={`Lv.${bodyMastery.level}`}
              description={
                hasBasicBreathing
                  ? 'Basic Breathing scripture halves Spirit Stone training cost.'
                  : 'Advances with training, lowering Stone cost and raising stat gains.'
              }
              rows={[
                { label: 'XP Progress', value: `${bodyMastery.xp}/${bodyMastery.maxXp}`, tone: 'secondary' },
                { label: 'Mastery Bonus', value: `+${(bodyMastery.level - 1) * 3}% gain`, tone: 'primary' },
                { label: 'Stone Cost', value: `${trainingCost} Stones`, tone: 'secondary' },
                { label: 'DEX · Arts · Insight', value: `+${dexBonusPct}% · +${combatTrainingPct}% · +${insightTrainingPct}%` },
              ]}
            >
              <div
                tabIndex={0}
                className="flex items-center gap-2 cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50 rounded-[4px] pr-1"
              >
                <Shield className="w-4 h-4 text-[var(--dao-accent-primary)] shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-[var(--dao-text-primary)]">
                  Body Mastery
                </span>
                <span className="font-data text-xs text-[var(--dao-accent-secondary)]">
                  Lv.{bodyMastery.level}
                </span>
              </div>
            </DaoHoverTip>

            {/* Compact Radial Mastery XP Indicator */}
            {(() => {
              const r = 7;
              const c = 2 * Math.PI * r;
              const offset = c - (bodyPct / 100) * c;
              return (
                <svg
                  viewBox="0 0 20 20"
                  className="hidden sm:block w-5 h-5 -rotate-90 shrink-0"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r={r} fill="none" stroke="var(--dao-bg-primary)" strokeWidth="2.5" />
                  <circle
                    cx="10"
                    cy="10"
                    r={r}
                    fill="none"
                    stroke="var(--dao-accent-secondary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={offset}
                  />
                </svg>
              );
            })()}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[5px] bg-[var(--dao-bg-primary)]/45 font-data text-xs text-[var(--dao-accent-secondary)]">
              <Gem className="w-3 h-3" aria-hidden="true" />
              <span>{trainingCost}</span>
            </span>

            <DaoButton
              size="sm"
              variant="subtle"
              onClick={() => setDetailsOpen(true)}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Mastery</span>
            </DaoButton>
          </div>
        </div>

        {/* 4 Icon-Centric Stat Indicators (No Resource Bars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {statConfigs.map(({ id, code, label, effect, icon: Icon, align }) => {
            const preview = previewPhysicalTrainingGain(character, id);
            const pct = Math.min(100, Math.round((preview.current / Math.max(1, preview.cap)) * 100));
            const atCap = preview.gain <= 0;
            const cantAfford = character.spiritStones < trainingCost;
            const ringR = 7;
            const ringC = 2 * Math.PI * ringR;
            const ringOffset = ringC - (pct / 100) * ringC;

            return (
              <div
                key={id}
                className="p-3 h-[92px] rounded-[8px] bg-[var(--dao-bg-primary)]/40 space-y-2.5 flex flex-col justify-between [contain:layout_size]"
              >
                <DaoHoverTip
                  block
                  align={align}
                  title={label}
                  subtitle={`${preview.current} / ${preview.cap}`}
                  description={effect}
                  rows={[
                    { label: 'Multiplier', value: `×${preview.multiplier}`, tone: 'primary' },
                    { label: 'Next Gain', value: atCap ? 'At Cap' : `+${preview.gain}`, tone: 'secondary' },
                  ]}
                >
                  <div
                    tabIndex={0}
                    className="flex items-center justify-between gap-2 text-xs cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50 rounded-[4px] py-0.5"
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--dao-text-primary)]">
                      <Icon className="w-3.5 h-3.5 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                      <span>{code}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-data text-[var(--dao-accent-secondary)]">
                      <span>
                        {preview.current}/{preview.cap}
                      </span>
                      <svg viewBox="0 0 20 20" className="w-4 h-4 -rotate-90 shrink-0" aria-hidden="true">
                        <circle
                          cx="10"
                          cy="10"
                          r={ringR}
                          fill="none"
                          stroke="var(--dao-surface)"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="10"
                          cy="10"
                          r={ringR}
                          fill="none"
                          stroke={atCap ? 'var(--dao-accent-secondary)' : 'var(--dao-accent-primary)'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray={ringC}
                          strokeDashoffset={ringOffset}
                        />
                      </svg>
                    </span>
                  </div>
                </DaoHoverTip>

                <DaoButton
                  size="sm"
                  variant={atCap ? 'subtle' : 'secondary'}
                  disabled={atCap || cantAfford}
                  onClick={() => {
                    const res = onTrainPhysicalStat(id);
                    setTrainingFeedback(res.summary);
                  }}
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  {atCap ? 'Cap' : `+${preview.gain}`}
                </DaoButton>
              </div>
            );
          })}
        </div>

        <div className="h-9 w-full flex items-center [contain:layout_size]">
          {trainingFeedback ? (
            <div
              title={trainingFeedback}
              className="w-full py-2 px-3 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/45 text-xs text-[var(--dao-text-primary)] truncate"
            >
              {trainingFeedback}
            </div>
          ) : (
            <span className="text-[11px] text-[var(--dao-text-muted)]/60 select-none truncate">
              Stat Cap {statCap} · Hover attributes for multipliers
            </span>
          )}
        </div>
      </section>

      {/* View Mastery Modal */}
      <DaoDialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title="Body & Vessel Mastery"
        subtitle={`${realmDef.name} · Body Lv.${character.bodyLevel}`}
        footer={
          <div className="flex items-center gap-2">
            {needsRecovery && (
              <DaoButton
                size="sm"
                variant="secondary"
                onClick={() => {
                  onRecoverInstability();
                }}
              >
                Stabilize ({character.vessel.strain} strain)
              </DaoButton>
            )}
            <DaoButton size="sm" variant="primary" onClick={() => setDetailsOpen(false)}>
              Close
            </DaoButton>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/50">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Attack</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)] mt-0.5">
                {effectiveStats.attackStat}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/50">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Defense</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)] mt-0.5">
                {effectiveStats.defenseStat}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/50">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Max HP</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-primary)] mt-0.5">
                {character.maxHp + effectiveStats.maxHpBonus}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/50">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Evasion</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-secondary)] mt-0.5">
                +{effectiveStats.evasionBonusPct}%
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-[6px] bg-[var(--dao-surface)]/40 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Evolution Stage</span>
              <span className="font-medium text-[var(--dao-text-primary)]">
                {character.vessel.realmEvolution} → {nextEvolution}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Qi Cap</span>
              <span className="font-data text-[var(--dao-text-primary)]">
                {character.vessel.capacity}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Stat Cap</span>
              <span className="font-data text-[var(--dao-accent-secondary)]">{statCap}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Body Mastery XP</span>
              <span className="font-data text-[var(--dao-text-primary)]">
                Lv.{bodyMastery.level} · {bodyMastery.xp}/{bodyMastery.maxXp} (+{(bodyMastery.level - 1) * 3}% gain)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Training Multipliers</span>
              <span className="font-data text-[var(--dao-accent-primary)]">
                DEX +{dexBonusPct}% · Arts +{combatTrainingPct}% · Insight +{insightTrainingPct}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Stone Cost / Train</span>
              <span className="font-data text-[var(--dao-accent-secondary)]">
                {trainingCost} Stones{hasBasicBreathing ? ' (50% Breathing)' : ''}
              </span>
            </div>
          </div>
        </div>
      </DaoDialog>
    </div>
  );
}
