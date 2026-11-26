import React, { useState } from 'react';
import {
  Check,
  Flame,
  Layers,
  Moon,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  calculateBreakthroughOdds,
  getRealmDef,
  type CultivationPathId,
  type EquipmentItemBonuses,
  type LaneId,
  type LaneTimerState,
  type PhysicalStatId,
  type PlayerCharacter,
} from '../../game/cultivationEngine';
import {
  DAILY_PRACTICE_CARDS,
  type AcademyLessonDef,
  type DailyPracticeCard,
  type SolarTermInfo,
} from '../../data/gameContentData';
import type { MeridianGroupId } from '../../utils/meridianGraph';
import { DaoButton } from '../DaoPrimitives';
import { CultivationChamberTab } from './cultivation/CultivationChamberTab';
import { CultivationPracticeTab } from './cultivation/CultivationPracticeTab';
import { CultivationFoundationDaoTab } from './cultivation/CultivationFoundationDaoTab';
import { CultivationAdvancementTab } from './cultivation/CultivationAdvancementTab';

export type CultivationMainTabId = 'overview' | 'cultivation' | 'realm' | 'dao';

interface PlayerHomeScrollProps {
  character: PlayerCharacter;
  lanes: Record<LaneId, LaneTimerState>;
  nowMs: number;
  activeSolarTerm: SolarTermInfo;
  offlineSummary: string | null;
  equippedCatalogItems: EquipmentItemBonuses[];
  onDismissOfflineSummary: () => void;
  onCondenseQi: () => { qiGained: number; cappedByVessel: boolean };
  onStartSeclusion: (isDeep: boolean, durationSeconds: number, yearsCost: number) => void;
  onTrainPhysicalStat: (statId: PhysicalStatId) => { applied: boolean; summary: string };
  onRecoverInstability: () => void;
  onSelectCultivationPath: (slot: 'primary' | 'secondary', pathId: CultivationPathId) => void;
  onUnlockMeridian: (groupId: MeridianGroupId) => void;
  onCompleteLesson: (lesson: AcademyLessonDef) => { completed: boolean; summary: string };
  onContemplateInsight: () => { applied: boolean; summary: string };
  onCollectLane: (lane: LaneId) => void;
  onAttemptBreakthrough: () => {
    success: boolean;
    summary: string;
    chanceUsed: number;
  };
  onDailyPractice: (card: DailyPracticeCard) => void;
  onOpenTechniques: () => void;
}

function formatRemaining(msLeft: number): string {
  if (msLeft <= 0) return 'Ready';
  const totalSec = Math.ceil(msLeft / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function PlayerHomeScroll({
  character,
  lanes,
  nowMs,
  activeSolarTerm,
  offlineSummary,
  equippedCatalogItems,
  onDismissOfflineSummary,
  onCondenseQi,
  onStartSeclusion,
  onTrainPhysicalStat,
  onRecoverInstability,
  onSelectCultivationPath,
  onUnlockMeridian,
  onCompleteLesson,
  onContemplateInsight,
  onCollectLane,
  onAttemptBreakthrough,
  onDailyPractice,
  onOpenTechniques,
}: PlayerHomeScrollProps) {
  const [mainTab, setMainTab] = useState<CultivationMainTabId>('overview');
  const [surgeNonce, setSurgeNonce] = useState(0);
  const [surgeMode, setSurgeMode] = useState<'gather' | 'breakthrough' | 'idle'>('idle');

  const realmDef = getRealmDef(character.realmIndex);
  const odds = calculateBreakthroughOdds(character);
  const vesselFull = character.qi >= character.vessel.capacity;
  const lowStability =
    character.instabilityTicks > 0 || character.vessel.stability < 45 || character.vessel.strain >= 35;

  const activityIndicator = lanes.cultivate.active
    ? 'Meditating'
    : lowStability
      ? 'Recovering'
      : odds.readyByQi
        ? 'Breakthrough Ready'
        : 'Cultivating';

  const activeTasks = (['cultivate', 'journey', 'craft'] as LaneId[])
    .map((id) => lanes[id])
    .filter((t) => t.active);

  const tabs: {
    id: CultivationMainTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Overview', icon: Layers },
    { id: 'cultivation', label: 'Cultivation', icon: Moon },
    { id: 'realm', label: 'Realm', icon: Flame },
    { id: 'dao', label: 'Dao & Study', icon: Sparkles },
  ];

  const handleCondenseWithGather = () => {
    setSurgeMode('gather');
    setSurgeNonce((n) => n + 1);
    return onCondenseQi();
  };

  const handleBreakthroughWithDispersion = () => {
    setSurgeMode('breakthrough');
    setSurgeNonce((n) => n + 1);
    return onAttemptBreakthrough();
  };

  const handleStartSeclusionWithFlow = (
    isDeep: boolean,
    durationSeconds: number,
    yearsCost: number,
  ) => {
    setSurgeMode('gather');
    setSurgeNonce((n) => n + 1);
    onStartSeclusion(isDeep, durationSeconds, yearsCost);
  };

  return (
    <div className="space-y-8 [contain:layout]">
      {/* Compact Ink-Wash Cultivation Header */}
      <section className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-4 sm:-mt-6 lg:-mt-8 px-4 sm:px-6 lg:px-8 pt-7 pb-5 overflow-hidden [contain:layout]">
        <img
          src="/src/assets/images/dao_ink_mountain_backdrop_1795602900456.jpg"
          alt="Ink-wash mountain valley"
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right scale-[1.4] origin-right opacity-25 dao-painting-mask"
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="min-w-0 flex-1 space-y-3">
            <div
              title={`${activeSolarTerm.name} — ${activeSolarTerm.modifier}`}
              className="flex flex-wrap items-center gap-2 text-xs text-[var(--dao-accent-secondary)]"
            >
              <span>{activeSolarTerm.name.split(' (')[0]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--dao-text-muted)]">{activityIndicator}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--dao-text-primary)] tracking-normal">
              {realmDef.name} · Stage {character.subStage}
            </h1>

            {/* 4-Tab Cultivation Navigation */}
            <nav
              role="tablist"
              aria-label="Cultivation navigation"
              className="flex flex-wrap items-center gap-1 sm:gap-1.5 pt-1 pb-0.5 text-[11px] sm:text-xs"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = mainTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setMainTab(tab.id)}
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors shrink-0 ${
                      active
                        ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                        : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </section>

      {/* Floating Alerts & Active Tasks HUD (Fixed Position so Main UI Never Shifts) */}
      {(lowStability || vesselFull || offlineSummary || activeTasks.length > 0) && (
        <aside
          aria-label="Cultivation notifications and ongoing activities"
          className="fixed bottom-5 right-5 z-40 w-[340px] max-w-[calc(100vw-2rem)] space-y-2 pointer-events-none [contain:layout]"
        >
          {lowStability && (
            <div className="pointer-events-auto py-2.5 px-3.5 rounded-[8px] bg-[#0B1210]/95 backdrop-blur-md ring-1 ring-[#E78B84]/45 shadow-2xl flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-[#E78B84] min-w-0">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {character.instabilityTicks > 0
                    ? `Instability (${character.instabilityTicks} recovery left)`
                    : `Stability ${character.vessel.stability}/100 · Strain ${character.vessel.strain}`}
                </span>
              </div>
              <DaoButton size="sm" variant="secondary" onClick={onRecoverInstability}>
                Stabilize Heart
              </DaoButton>
            </div>
          )}

          {vesselFull && (
            <div className="pointer-events-auto py-2.5 px-3.5 rounded-[8px] bg-[#0B1210]/95 backdrop-blur-md ring-1 ring-[var(--dao-accent-secondary)]/45 shadow-2xl flex items-center justify-between gap-2 text-xs">
              <span className="text-[var(--dao-accent-secondary)]">
                Qi Reserve full ({character.qi}/{character.vessel.capacity}) — attempt Breakthrough.
              </span>
            </div>
          )}

          {offlineSummary && (
            <div
              aria-label="Offline cultivation settled"
              className="pointer-events-auto flex items-center justify-between gap-3 py-2.5 px-3.5 rounded-[8px] bg-[#0B1210]/95 backdrop-blur-md ring-1 ring-[var(--dao-accent-primary)]/45 shadow-2xl text-xs"
            >
              <span className="text-[var(--dao-text-primary)] leading-relaxed">{offlineSummary}</span>
              <button
                type="button"
                onClick={onDismissOfflineSummary}
                className="text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] underline underline-offset-4 shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTasks.map((task) => {
            const msLeft = Math.max(0, task.endsAt - nowMs);
            const isReady = msLeft === 0;
            const totalMs = Math.max(1000, task.endsAt - task.startedAt);
            const pct = Math.min(100, Math.max(0, ((nowMs - task.startedAt) / totalMs) * 100));

            const r = 10;
            const c = 2 * Math.PI * r;
            const offset = c - (pct / 100) * c;

            return (
              <div
                key={task.lane}
                className="pointer-events-auto flex items-center justify-between gap-3 py-2.5 px-3.5 rounded-[8px] bg-[#0B1210]/95 backdrop-blur-md ring-1 ring-[var(--dao-border)]/70 shadow-2xl"
              >
                <div className="min-w-0 flex-1 flex items-center gap-2.5">
                  <svg viewBox="0 0 26 26" className="w-7 h-7 -rotate-90 shrink-0" aria-hidden="true">
                    <circle cx="13" cy="13" r={r} fill="none" stroke="var(--dao-bg-primary)" strokeWidth="2.5" />
                    <circle
                      cx="13"
                      cy="13"
                      r={r}
                      fill="none"
                      stroke={isReady ? 'var(--dao-accent-secondary)' : 'var(--dao-accent-primary)'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={c}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <div className="min-w-0 flex-1 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[var(--dao-text-primary)] truncate">
                      {task.actionTitle}
                    </span>
                    <span className="font-data text-[11px] text-[var(--dao-accent-secondary)] shrink-0">
                      {isReady ? 'Complete' : formatRemaining(msLeft)}
                    </span>
                  </div>
                </div>
                <DaoButton
                  size="sm"
                  variant={isReady ? 'primary' : 'secondary'}
                  disabled={!isReady}
                  onClick={() => onCollectLane(task.lane)}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  {isReady ? 'Claim' : 'Active'}
                </DaoButton>
              </div>
            );
          })}
        </aside>
      )}

      {/* Active Cultivation Workspace */}
      <section aria-label="Cultivation workspace" className="[contain:layout]">
        {mainTab === 'overview' && (
          <CultivationChamberTab
            character={character}
            cultivateLane={lanes.cultivate}
            activeSolarTerm={activeSolarTerm}
            surgeNonce={surgeNonce}
            surgeMode={surgeMode}
            onCondenseQi={handleCondenseWithGather}
            onUnlockMeridian={onUnlockMeridian}
            onAttemptBreakthrough={handleBreakthroughWithDispersion}
            onRecoverInstability={onRecoverInstability}
          />
        )}

        {mainTab === 'cultivation' && (
          <CultivationPracticeTab
            character={character}
            cultivateLane={lanes.cultivate}
            activeSolarTerm={activeSolarTerm}
            equippedCatalogItems={equippedCatalogItems}
            onStartSeclusion={handleStartSeclusionWithFlow}
            onTrainPhysicalStat={onTrainPhysicalStat}
            onRecoverInstability={onRecoverInstability}
            onOpenTechniques={onOpenTechniques}
          />
        )}

        {mainTab === 'realm' && (
          <CultivationAdvancementTab
            character={character}
            activeSolarTerm={activeSolarTerm}
            equippedCatalogItems={equippedCatalogItems}
            onAttemptBreakthrough={handleBreakthroughWithDispersion}
            onRecoverInstability={onRecoverInstability}
          />
        )}

        {mainTab === 'dao' && (
          <CultivationFoundationDaoTab
            character={character}
            onCompleteLesson={onCompleteLesson}
            onContemplateInsight={onContemplateInsight}
            onSelectCultivationPath={onSelectCultivationPath}
            onRecoverInstability={onRecoverInstability}
          />
        )}
      </section>

      {/* Daily Practice in Overview Only */}
      {mainTab === 'overview' && (
        <>
          <div className="dao-hairline-divider" />

          <section aria-label="Daily Practice" className="space-y-3 [contain:layout]">
            <div className="flex items-center justify-between text-xs h-5 [contain:layout_size]">
              <span className="font-medium text-[var(--dao-text-muted)] uppercase tracking-wider">
                Daily Practice
              </span>
              <span className="text-[var(--dao-accent-primary)]">
                {character.dailyPracticeDone ? 'Completed Today' : 'Pick 1'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 [contain:layout]">
              {DAILY_PRACTICE_CARDS.map((card, idx) => {
                const PracticeIcon = idx === 0 ? Moon : idx === 1 ? Flame : Sparkles;
                return (
                  <button
                    key={card.id}
                    type="button"
                    title={`${card.description}${card.daoHeartGain > 0 ? ` (+${card.daoHeartGain} Dao Heart)` : ''}`}
                    disabled={character.dailyPracticeDone}
                    onClick={() => onDailyPractice(card)}
                    className="w-full h-[42px] text-left px-3 rounded-[6px] bg-[var(--dao-surface)]/40 hover:bg-[var(--dao-surface)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-between gap-2.5 [contain:layout_size]"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <PracticeIcon
                        className="w-3.5 h-3.5 text-[var(--dao-accent-primary)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[var(--dao-text-primary)] truncate">
                        {card.title}
                      </span>
                    </span>
                    <span className="font-data text-xs text-[var(--dao-accent-secondary)] shrink-0">
                      +{card.insightGain}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
