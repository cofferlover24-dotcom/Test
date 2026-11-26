import React, { useState } from 'react';
import {
  Activity,
  Compass,
  Droplets,
  Flame,
  Info,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  NINE_REALMS,
  calculateBreakthroughOdds,
  calculateQiGenerationRate,
  getFocusDef,
  getMethodDef,
  getRealmDef,
  getVesselNatureDef,
  type ElementType,
  type LaneTimerState,
  type PlayerCharacter,
} from '../../../game/cultivationEngine';
import type { SolarTermInfo } from '../../../data/gameContentData';
import type { MeridianGroupId } from '../../../utils/meridianGraph';
import { DaoButton, DaoHoverTip } from '../../DaoPrimitives';
import { VesselVisualCore } from '../VesselVisualCore';

interface CultivationChamberTabProps {
  character: PlayerCharacter;
  cultivateLane: LaneTimerState;
  activeSolarTerm: SolarTermInfo;
  surgeNonce: number;
  surgeMode: 'gather' | 'breakthrough' | 'idle';
  onCondenseQi: () => { qiGained: number; cappedByVessel: boolean };
  onUnlockMeridian: (groupId: MeridianGroupId) => void;
  onAttemptBreakthrough: () => {
    success: boolean;
    summary: string;
    chanceUsed: number;
  };
  onRecoverInstability: () => void;
}

function renderElementIcon(element: ElementType | 'Balanced', className = 'w-3.5 h-3.5') {
  switch (element) {
    case 'Fire':
      return <Flame className={className} aria-hidden="true" />;
    case 'Water':
      return <Droplets className={className} aria-hidden="true" />;
    case 'Metal':
    case 'Lightning':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function CultivationChamberTab({
  character,
  cultivateLane,
  activeSolarTerm,
  surgeNonce,
  surgeMode,
  onCondenseQi,
  onUnlockMeridian,
  onAttemptBreakthrough,
  onRecoverInstability,
}: CultivationChamberTabProps) {
  const [condenseFeedback, setCondenseFeedback] = useState<string | null>(null);
  const [breakthroughFeedback, setBreakthroughFeedback] = useState<{
    success: boolean;
    summary: string;
    chanceUsed: number;
  } | null>(null);

  const realmDef = getRealmDef(character.realmIndex);
  const isFinalSubStage = character.subStage >= realmDef.stages;
  const nextRealmIndex =
    isFinalSubStage && character.realmIndex < NINE_REALMS.length
      ? character.realmIndex + 1
      : character.realmIndex;
  const nextRealmDef = getRealmDef(nextRealmIndex);
  const nextSubStage = isFinalSubStage ? 1 : character.subStage + 1;

  const odds = calculateBreakthroughOdds(character);
  const qiRate = calculateQiGenerationRate(character, activeSolarTerm.woodBonus);
  const activeMethod = getMethodDef(character.activeMethodId);
  const focusDef = getFocusDef(character.activeFocus);
  const natureDef = getVesselNatureDef(character.vessel.nature);
  const reserveFull = character.qi >= character.vessel.capacity;

  const qiPct = Math.min(
    100,
    Math.max(0, Math.round((character.qi / Math.max(1, realmDef.qiRequired)) * 100)),
  );
  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference - (qiPct / 100) * ringCircumference;
  const ringColor =
    odds.readyByQi && !odds.blockedByInstability
      ? 'var(--dao-accent-secondary)'
      : 'var(--dao-accent-primary)';

  const flowPct = Math.round(character.vessel.circulationEfficiency * 100);

  const handleCondenseClick = () => {
    const res = onCondenseQi();
    setBreakthroughFeedback(null);
    if (res.qiGained > 0) {
      setCondenseFeedback(`+${res.qiGained} Qi condensed.`);
    } else if (res.cappedByVessel) {
      setCondenseFeedback('Qi reserve full — attempt Breakthrough.');
    }
  };

  const handleBreakthroughClick = () => {
    const res = onAttemptBreakthrough();
    setCondenseFeedback(null);
    setBreakthroughFeedback(res);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left/Centerpiece: Polished Lotus Meridian Canvas (preserved intact) */}
      <div className="lg:col-span-7">
        <VesselVisualCore
          vessel={character.vessel}
          storedQi={character.qi}
          realmIndex={character.realmIndex}
          subStage={character.subStage}
          refinementEfficiency={character.refinementEfficiency}
          qiPurity={character.qiPurity}
          daoHeart={character.daoHeart}
          soulStrength={character.soulStrength}
          insight={character.insight}
          spiritStones={character.spiritStones}
          instabilityTicks={character.instabilityTicks}
          pillToxicity={character.pillToxicity}
          bodyLevel={character.bodyLevel}
          dantianLevel={character.dantianLevel}
          meridianLevel={character.meridianLevel}
          unlockedMeridians={character.unlockedMeridians}
          attackStat={character.attackStat}
          defenseStat={character.defenseStat}
          maxHp={character.maxHp}
          foundationQuality={character.foundationQuality}
          majorDao={character.majorDao}
          primaryPath={character.primaryPath}
          secondaryPath={character.secondaryPath}
          activeFocus={character.activeFocus}
          isSeclusionActive={cultivateLane.active}
          surgeNonce={surgeNonce}
          surgeMode={surgeMode}
          onUnlockMeridian={onUnlockMeridian}
          layout="centered"
        />
      </div>

      {/* Right: Streamlined Icon-Centric Overview (Condense Qi + Breakthrough + Vital Icons) */}
      <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-[var(--dao-border)]/40 lg:pl-8 [contain:layout]">
        <div className="relative z-30 h-7 w-full flex items-center justify-between gap-2 text-xs text-[var(--dao-text-secondary)] [contain:layout_size]">
          <div className="flex items-center gap-2 min-w-0">
            {renderElementIcon(
              activeMethod.favoredElement,
              'w-3.5 h-3.5 text-[var(--dao-accent-primary)] shrink-0',
            )}
            <span className="font-medium text-[var(--dao-text-primary)] truncate">
              {activeMethod.name}
            </span>
          </div>

          <DaoHoverTip
            align="right"
            placement="bottom"
            title="Meditation & Focus"
            subtitle={`+${qiRate.qiPerCycle} Qi / cycle`}
            description={`${focusDef.name}: ${focusDef.summary}`}
            rows={[
              { label: 'Realm Base', value: `${qiRate.baseBq} Qi` },
              { label: 'Method', value: `×${qiRate.methodMult.toFixed(2)}`, tone: 'primary' },
              { label: 'Spirit Root', value: `×${qiRate.rootMult.toFixed(2)}`, tone: 'secondary' },
              { label: 'Term · Vein · Insight', value: `×${qiRate.situationalMult.toFixed(2)}` },
              { label: 'Temperament', value: `${natureDef.name} · ${character.vessel.capacity} cap` },
            ]}
          >
            <button
              type="button"
              aria-label="Meditation and focus details"
              className="inline-flex items-center gap-1 font-data text-[var(--dao-accent-primary)] hover:brightness-110 focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50 rounded-[4px] px-1.5 py-0.5 shrink-0"
            >
              <span>+{qiRate.qiPerCycle}/cyc</span>
              <Info className="w-3 h-3 text-[var(--dao-text-muted)]" aria-hidden="true" />
            </button>
          </DaoHoverTip>
        </div>

        {/* Radial Qi Reserve Ring + Next Advancement */}
        <div className="relative z-10 flex items-center gap-4 h-[88px] w-full [contain:layout_size]">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center [contain:layout_size]">
            <svg viewBox="0 0 84 84" className="w-20 h-20 -rotate-90 [contain:layout_size]" aria-hidden="true">
              <circle
                cx="42"
                cy="42"
                r={ringRadius}
                fill="none"
                stroke="var(--dao-surface)"
                strokeWidth="5"
              />
              <circle
                cx="42"
                cy="42"
                r={ringRadius}
                fill="none"
                stroke={ringColor}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringDashOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="font-data text-sm font-semibold text-[var(--dao-text-primary)]">
                {qiPct}%
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[var(--dao-text-muted)]">
                Qi
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-1.5 text-xs">
            <div className="h-5 leading-5 w-full font-data text-sm font-semibold text-[var(--dao-text-primary)] truncate [contain:layout_size]">
              {character.qi}{' '}
              <span className="text-xs font-normal text-[var(--dao-text-muted)]">
                / {realmDef.qiRequired} Qi
              </span>
            </div>
            <div className="h-4 leading-4 text-[var(--dao-text-secondary)] truncate">
              Next:{' '}
              <strong className="text-[var(--dao-text-primary)]">
                {nextRealmDef.name} {nextSubStage}
              </strong>
            </div>
            <div className="h-4 leading-4 font-data text-[var(--dao-accent-secondary)] truncate">
              Odds {odds.finalChance}%
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-2.5 w-full h-[38px] [contain:layout_size]">
          <DaoButton
            variant={odds.readyByQi ? 'secondary' : 'primary'}
            disabled={reserveFull}
            onClick={handleCondenseClick}
            className="w-full h-[38px] px-2.5 text-xs whitespace-nowrap [contain:layout_size]"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{reserveFull ? 'Qi Full' : 'Condense Qi'}</span>
          </DaoButton>

          <DaoButton
            variant={
              odds.blockedByInstability
                ? 'secondary'
                : odds.readyByQi
                  ? 'primary'
                  : 'secondary'
            }
            disabled={!odds.blockedByInstability && !odds.readyByQi}
            onClick={odds.blockedByInstability ? onRecoverInstability : handleBreakthroughClick}
            className="w-full h-[38px] px-2.5 text-xs whitespace-nowrap [contain:layout_size]"
          >
            <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {odds.blockedByInstability
                ? 'Stabilize Heart'
                : odds.readyByQi
                  ? `Breakthrough (${odds.finalChance}%)`
                  : `Need ${Math.max(0, realmDef.qiRequired - character.qi)} Qi`}
            </span>
          </DaoButton>
        </div>

        {/* Fixed-Height Reserved Status Slot (Prevents UI Shifting) */}
        <div className="relative z-10 h-10 w-full flex items-center [contain:layout_size]">
          {breakthroughFeedback ? (
            <div
              title={breakthroughFeedback.summary}
              className={`w-full py-2 px-3 rounded-[6px] text-xs truncate transition-opacity duration-150 ${
                breakthroughFeedback.success
                  ? 'bg-[var(--dao-accent-primary-soft)]/55 text-[var(--dao-text-primary)]'
                  : 'bg-[#E78B84]/12 text-[#E78B84]'
              }`}
            >
              {breakthroughFeedback.summary}
            </div>
          ) : condenseFeedback ? (
            <div className="w-full py-2 px-3 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/40 text-xs text-[var(--dao-text-primary)] truncate transition-opacity duration-150">
              {condenseFeedback}
            </div>
          ) : (
            <span className="text-[11px] text-[var(--dao-text-muted)]/60 select-none truncate">
              {activeSolarTerm.name.split(' (')[0]}
            </span>
          )}
        </div>

        <div className="dao-dotted-divider" />

        {/* Consolidated Vital Summary Bar with Unified Hover Popover */}
        <div className="relative z-20">
        <DaoHoverTip
          block
          align="center"
          title="Cultivation Vitals"
          subtitle={`${character.unlockedMeridians.length}/9 Channels`}
          description="Stability guards circulation, Purity sharpens odds, and Flow boosts Qi yield."
          rows={[
            {
              label: 'Stability · Strain',
              value: `${character.vessel.stability}/100 · ${character.vessel.strain}`,
              tone: character.vessel.strain >= 35 ? 'warning' : 'default',
            },
            {
              label: 'Purity · Refinement',
              value: `${character.qiPurity}% · ${Math.round(character.refinementEfficiency * 100)}%`,
              tone: 'secondary',
            },
            {
              label: 'Meridian Flow',
              value: `${flowPct}%`,
              tone: 'primary',
            },
          ]}
        >
          <div
            tabIndex={0}
            aria-label={`Vitals: Stability ${character.vessel.stability}, Purity ${character.qiPurity}%, Flow ${flowPct}%`}
            className="grid grid-cols-3 gap-3 w-full h-[68px] text-center text-xs cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50 rounded-[6px] [contain:layout_size]"
          >
            <div className="h-[68px] py-2.5 px-2 rounded-[6px] bg-[var(--dao-surface)]/35 hover:bg-[var(--dao-surface)]/55 transition-colors flex flex-col items-center justify-center gap-1">
              <Shield className="w-4 h-4 text-[var(--dao-text-muted)]" aria-hidden="true" />
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)]">
                {character.vessel.stability}
              </div>
            </div>
            <div className="h-[68px] py-2.5 px-2 rounded-[6px] bg-[var(--dao-surface)]/35 hover:bg-[var(--dao-surface)]/55 transition-colors flex flex-col items-center justify-center gap-1">
              <Droplets className="w-4 h-4 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-secondary)]">
                {character.qiPurity}%
              </div>
            </div>
            <div className="h-[68px] py-2.5 px-2 rounded-[6px] bg-[var(--dao-surface)]/35 hover:bg-[var(--dao-surface)]/55 transition-colors flex flex-col items-center justify-center gap-1">
              <Activity className="w-4 h-4 text-[var(--dao-accent-primary)]" aria-hidden="true" />
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-primary)]">
                {flowPct}%
              </div>
            </div>
          </div>
        </DaoHoverTip>
        </div>
      </div>
    </div>
  );
}
