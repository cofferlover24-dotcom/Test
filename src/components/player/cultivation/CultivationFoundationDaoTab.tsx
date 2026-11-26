import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  HeartHandshake,
  Shield,
  Sparkles,
  Swords,
  Wind,
} from 'lucide-react';
import {
  CULTIVATION_PATHS,
  getActiveDaoFragments,
  getInsightCultivationBonusPct,
  getInsightTrainingBonusPct,
  getPathDef,
  getRealmDef,
  getRealmInsightCap,
  type CultivationPathId,
  type PlayerCharacter,
} from '../../../game/cultivationEngine';
import {
  ACADEMY_DISCIPLINES,
  type AcademyLessonDef,
} from '../../../data/gameContentData';
import { DaoButton, DaoHoverTip } from '../../DaoPrimitives';

interface CultivationFoundationDaoTabProps {
  character: PlayerCharacter;
  onCompleteLesson: (lesson: AcademyLessonDef) => { completed: boolean; summary: string };
  onContemplateInsight: () => { applied: boolean; summary: string };
  onSelectCultivationPath: (slot: 'primary' | 'secondary', pathId: CultivationPathId) => void;
  onRecoverInstability: () => void;
}

function renderPathIcon(pathId: CultivationPathId) {
  switch (pathId) {
    case 'qi':
      return <Wind className="w-3.5 h-3.5" aria-hidden="true" />;
    case 'body':
      return <Shield className="w-3.5 h-3.5" aria-hidden="true" />;
    case 'soul':
      return <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />;
    case 'martial':
      return <Swords className="w-3.5 h-3.5" aria-hidden="true" />;
    case 'dao':
      return <Compass className="w-3.5 h-3.5" aria-hidden="true" />;
  }
}

function pathShortTag(pathId: CultivationPathId): string {
  switch (pathId) {
    case 'qi':
      return 'Qi · Elements';
    case 'body':
      return 'Vitality · Might';
    case 'soul':
      return 'Soul · Poise';
    case 'martial':
      return 'Stance · Weapon';
    case 'dao':
      return 'Insight · Dao';
  }
}

const PERK_LABELS: Record<string, string> = {
  'perk-meridian-efficiency': 'Meridian Efficiency (+5% Qi)',
  'perk-iron-sinew': 'Iron Sinew (+8% Training)',
  'perk-pill-quality': 'Pill Quality (-6 Toxicity)',
  'perk-dao-transcendence': 'Dao Transcendence (+6% Breakthrough)',
};

export function CultivationFoundationDaoTab({
  character,
  onCompleteLesson,
  onContemplateInsight,
  onSelectCultivationPath,
  onRecoverInstability,
}: CultivationFoundationDaoTabProps) {
  const [selectedDisciplineId, setSelectedDisciplineId] = useState(
    ACADEMY_DISCIPLINES[0].id,
  );
  const [lessonFeedback, setLessonFeedback] = useState<string | null>(null);

  const realmDef = getRealmDef(character.realmIndex);
  const insightCap = getRealmInsightCap(character.realmIndex);
  const insightBreakthroughPct = Math.min(18, Math.round(character.insight / 25));
  const fragments = getActiveDaoFragments(character.daoIntent);
  const activeDiscipline =
    ACADEMY_DISCIPLINES.find((d) => d.id === selectedDisciplineId) ?? ACADEMY_DISCIPLINES[0];

  const totalLessons = ACADEMY_DISCIPLINES.reduce((acc, d) => acc + d.lessons.length, 0);
  const masteredCount = character.completedLessons.length;

  const intentAxes = [
    {
      key: 'mercy',
      left: 'Ruthless',
      right: 'Mercy',
      value: character.daoIntent.mercy,
    },
    {
      key: 'order',
      left: 'Freedom',
      right: 'Order',
      value: character.daoIntent.order,
    },
    {
      key: 'bond',
      left: 'Detached',
      right: 'Bond',
      value: character.daoIntent.bond,
    },
  ];

  const handleStudyLesson = (lesson: AcademyLessonDef) => {
    const res = onCompleteLesson(lesson);
    setLessonFeedback(res.summary);
  };

  const handleContemplateClick = () => {
    const res = onContemplateInsight();
    setLessonFeedback(res.summary);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start [contain:layout]">
      {/* Left Column: Sect Academy, Insight Contemplation & Perks */}
      <div className="lg:col-span-6 space-y-6 [contain:layout]">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--dao-accent-primary)] font-medium">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Academy &amp; Insight</span>
            </span>
            <span className="font-data text-[var(--dao-text-secondary)]">
              {masteredCount}/{totalLessons} Lessons · {character.spiritStones} Stones
            </span>
          </div>

          {/* Insight Cap + Contemplate Bar (No Focus Bar) */}
          <div className="p-3 rounded-[8px] bg-[var(--dao-surface)]/40 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="font-data text-xs font-medium text-[var(--dao-text-primary)]">
                Insight {character.insight}/{insightCap}
              </div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)]">
                +{getInsightTrainingBonusPct(character.insight)}% Train · +
                {getInsightCultivationBonusPct(character.insight)}% Qi · +{insightBreakthroughPct}%
                Breakthrough
              </div>
            </div>
            <DaoButton
              size="sm"
              variant="primary"
              disabled={character.insight >= insightCap || character.spiritStones < 6}
              onClick={handleContemplateClick}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {character.insight >= insightCap ? 'Realm Cap' : 'Contemplate (6)'}
            </DaoButton>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {ACADEMY_DISCIPLINES.map((disc) => {
              const selected = disc.id === activeDiscipline.id;
              const discDone = disc.lessons.filter((l) =>
                character.completedLessons.includes(l.id),
              ).length;
              return (
                <button
                  key={disc.id}
                  type="button"
                  onClick={() => {
                    setSelectedDisciplineId(disc.id);
                    setLessonFeedback(null);
                  }}
                  className={`text-left px-3 py-2 rounded-[6px] text-xs transition-colors ${
                    selected
                      ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] ring-1 ring-[var(--dao-accent-primary)]/40'
                      : 'bg-[var(--dao-surface)]/40 text-[var(--dao-text-secondary)] hover:bg-[var(--dao-surface)]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 font-medium">
                    <span className="truncate">{disc.name}</span>
                    <span className="font-data text-[10px] text-[var(--dao-accent-secondary)] shrink-0">
                      {discDone}/{disc.lessons.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {activeDiscipline.lessons.map((lesson) => {
              const done = character.completedLessons.includes(lesson.id);
              const prereqMissing =
                Boolean(lesson.prereqLessonId) &&
                !character.completedLessons.includes(lesson.prereqLessonId!);
              const realmLocked = character.realmIndex < lesson.minRealmIndex;
              const affordable = character.spiritStones >= lesson.stoneCost;
              return (
                <div
                  key={lesson.id}
                  className={`p-3 rounded-[6px] flex items-center justify-between gap-3 ${
                    done ? 'bg-[var(--dao-accent-primary-soft)]/30' : 'bg-[var(--dao-surface)]/40'
                  }`}
                >
                  <DaoHoverTip
                    align="left"
                    title={lesson.title}
                    subtitle={`+${lesson.insightGain} Insight`}
                    description={lesson.summary}
                    rows={[
                      ...(lesson.bonusLabel
                        ? [{ label: 'Unlocks', value: lesson.bonusLabel, tone: 'primary' as const }]
                        : []),
                      { label: 'Stone Cost', value: `${lesson.stoneCost}`, tone: 'secondary' },
                    ]}
                  >
                    <div
                      tabIndex={0}
                      className="space-y-0.5 min-w-0 cursor-default focus:outline-none focus:ring-1 focus:ring-[var(--dao-accent-primary)]/50 rounded-[4px]"
                    >
                      <div className="text-xs font-medium text-[var(--dao-text-primary)] flex items-center gap-1.5">
                        {done && (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[var(--dao-accent-primary)] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{lesson.title}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-data text-[11px] text-[var(--dao-accent-secondary)]">
                        <span>+{lesson.insightGain} Insight</span>
                        {lesson.bonusLabel && <span>· {lesson.bonusLabel}</span>}
                      </div>
                    </div>
                  </DaoHoverTip>
                  <DaoButton
                    size="sm"
                    variant={done ? 'subtle' : 'secondary'}
                    disabled={done || prereqMissing || realmLocked || !affordable}
                    onClick={() => handleStudyLesson(lesson)}
                  >
                    {done
                      ? 'Mastered'
                      : prereqMissing
                        ? 'Need L1'
                        : realmLocked
                          ? `Realm ${lesson.minRealmIndex}`
                          : `Study (${lesson.stoneCost})`}
                  </DaoButton>
                </div>
              );
            })}
          </div>

          {(character.unlockedPerks ?? []).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {(character.unlockedPerks ?? []).map((perkId) => (
                <span
                  key={perkId}
                  className="px-2.5 py-1 rounded-[4px] bg-[var(--dao-accent-secondary-soft)]/60 text-[11px] text-[var(--dao-accent-secondary)] font-medium"
                >
                  {PERK_LABELS[perkId] ?? perkId}
                </span>
              ))}
            </div>
          )}

          <div className="h-9 w-full flex items-center [contain:layout_size]">
            {lessonFeedback ? (
              <div
                title={lessonFeedback}
                className="w-full py-2 px-3 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/45 text-xs text-[var(--dao-text-primary)] truncate"
              >
                {lessonFeedback}
              </div>
            ) : (
              <span className="text-[11px] text-[var(--dao-text-muted)]/60 select-none truncate">
                {activeDiscipline.name} · Hover lessons for details
              </span>
            )}
          </div>
        </div>

        <div className="dao-dotted-divider" />

        {/* Heart & Soul Visual Meters */}
        <div className="space-y-3">
          <div className="text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)]">
            Heart, Soul &amp; Strain
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/40">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Dao Heart</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-text-primary)] mt-0.5">
                {character.daoHeart}/100
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/40">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Soul</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-secondary)] mt-0.5">
                {character.soulStrength}
              </div>
            </div>
            <div className="py-2.5 px-3 rounded-[6px] bg-[var(--dao-surface)]/40">
              <div className="text-[11px] text-[var(--dao-text-muted)]">Strain</div>
              <div className="font-data text-sm font-semibold text-[var(--dao-accent-primary)] mt-0.5">
                {character.vessel.strain}/100
              </div>
            </div>
          </div>

          {(character.instabilityTicks > 0 || character.vessel.strain > 0) && (
            <DaoButton size="sm" variant="primary" onClick={onRecoverInstability}>
              <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
              Stabilize ({character.instabilityTicks} steps · {character.vessel.strain} strain)
            </DaoButton>
          )}
        </div>
      </div>

      {/* Right Column: Visual Dao Intent Balance Axes & Five Cultivation Paths */}
      <div className="lg:col-span-6 space-y-5 lg:border-l lg:border-[var(--dao-border)]/45 lg:pl-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[11px] uppercase tracking-wider text-[var(--dao-accent-secondary)] font-medium">
              Dao Intent
            </span>
            <span className="font-data text-[var(--dao-accent-secondary)]">
              {character.majorDao}
            </span>
          </div>

          {/* Centered Visual Balance Bars */}
          <div className="space-y-2.5">
            {intentAxes.map((axis) => {
              const clamped = Math.max(-100, Math.min(100, axis.value));
              const pct = (clamped + 100) / 2;
              return (
                <div key={axis.key} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={
                        clamped < 0
                          ? 'text-[var(--dao-text-primary)] font-medium'
                          : 'text-[var(--dao-text-muted)]'
                      }
                    >
                      {axis.left}
                    </span>
                    <span className="font-data text-[var(--dao-accent-secondary)]">
                      {clamped >= 0 ? `+${clamped}` : clamped}
                    </span>
                    <span
                      className={
                        clamped > 0
                          ? 'text-[var(--dao-text-primary)] font-medium'
                          : 'text-[var(--dao-text-muted)]'
                      }
                    >
                      {axis.right}
                    </span>
                  </div>
                  <div className="relative h-1.5 rounded-full bg-[var(--dao-surface)]/80">
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--dao-border-strong)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[var(--dao-accent-secondary)]"
                      style={{ left: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {fragments.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {fragments.map((frag) => (
                <div
                  key={frag.name}
                  className="px-3 py-1.5 rounded-[5px] bg-[var(--dao-accent-primary-soft)]/50 text-xs"
                >
                  <span className="font-medium text-[var(--dao-text-primary)]">{frag.name}:</span>{' '}
                  <span className="text-[var(--dao-text-secondary)]">{frag.effect}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dao-dotted-divider" />

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="uppercase tracking-wider text-[var(--dao-text-muted)]">
              Five Cultivation Paths
            </span>
            <span className="text-[var(--dao-text-muted)]">
              {character.realmIndex >= 3 ? 'Primary Ready' : `${realmDef.name} · Realm 3 Unlock`}
            </span>
          </div>

          <div data-testid="paths-connection-graph" className="relative pl-9 sm:pl-10">
            <svg
              aria-hidden="true"
              viewBox="0 0 40 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-9 sm:w-10 h-full"
            >
              <line
                x1="22"
                y1="10"
                x2="22"
                y2="90"
                stroke="var(--dao-border-strong)"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 22 10 C 6 20, 6 40, 22 50"
                fill="none"
                stroke="var(--dao-accent-primary)"
                strokeWidth="1"
                strokeOpacity="0.42"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 22 30 C 8 40, 8 60, 22 70"
                fill="none"
                stroke="var(--dao-accent-secondary)"
                strokeWidth="1"
                strokeOpacity="0.35"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 22 50 C 6 60, 6 80, 22 90"
                fill="none"
                stroke="var(--dao-accent-primary)"
                strokeWidth="1"
                strokeOpacity="0.42"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 22 10 C 2 30, 2 70, 22 90"
                fill="none"
                stroke="var(--dao-border-strong)"
                strokeWidth="0.9"
                strokeDasharray="3 3"
                strokeOpacity="0.45"
                vectorEffect="non-scaling-stroke"
              />

              {(() => {
                const pIdx = CULTIVATION_PATHS.findIndex((p) => p.id === character.primaryPath);
                const sIdx = CULTIVATION_PATHS.findIndex((p) => p.id === character.secondaryPath);
                if (pIdx < 0 || sIdx < 0 || pIdx === sIdx) return null;
                const y1 = 10 + pIdx * 20;
                const y2 = 10 + sIdx * 20;
                const midY = (y1 + y2) / 2;
                return (
                  <path
                    d={`M 22 ${y1} Q 4 ${midY}, 22 ${y2}`}
                    fill="none"
                    stroke="var(--dao-accent-secondary)"
                    strokeWidth="1.8"
                    strokeOpacity="0.9"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })()}
            </svg>

            <div className="space-y-1.5">
              {CULTIVATION_PATHS.map((path, idx) => {
                const isPrimary = character.primaryPath === path.id;
                const isSecondary = character.secondaryPath === path.id;
                const isActivePath = isPrimary || isSecondary;
                const canPickPrimary = character.realmIndex >= 3;
                const canPickSecondary = character.realmIndex >= 4 && !isPrimary;

                return (
                  <div key={path.id} className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute -left-9 sm:-left-10 top-1/2 -translate-y-1/2 flex items-center w-9 sm:w-10 pointer-events-none"
                    >
                      <span
                        className={`ml-[17px] w-2.5 h-2.5 rounded-full border transition-colors shrink-0 ${
                          isActivePath
                            ? 'bg-[var(--dao-accent-secondary)] border-[var(--dao-text-primary)] shadow-[0_0_8px_rgba(185,149,82,0.55)]'
                            : 'bg-[var(--dao-bg-secondary)] border-[var(--dao-accent-primary)]/70'
                        }`}
                      />
                      <span
                        className={`flex-1 h-px transition-colors ${
                          isActivePath
                            ? 'bg-[var(--dao-accent-secondary)]/85'
                            : 'bg-[var(--dao-border-strong)]/70'
                        }`}
                      />
                    </span>

                    <div
                      title={path.focus}
                      data-path-index={idx}
                      className={`w-full px-3 py-2 rounded-[6px] flex items-center justify-between gap-3 transition-colors ${
                        isActivePath
                          ? 'bg-[var(--dao-accent-primary-soft)]/70 ring-1 ring-[var(--dao-accent-secondary)]/35'
                          : 'bg-[var(--dao-surface)]/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[var(--dao-accent-secondary)] shrink-0">
                          {renderPathIcon(path.id)}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[var(--dao-text-primary)]">
                            {path.name}
                          </div>
                          <div className="text-[11px] text-[var(--dao-text-muted)]">
                            {pathShortTag(path.id)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={!canPickPrimary || isPrimary}
                          onClick={() => onSelectCultivationPath('primary', path.id)}
                          className="px-2 py-1 rounded-[4px] text-[11px] whitespace-nowrap bg-[var(--dao-surface)] hover:bg-[var(--dao-surface-hover)] text-[var(--dao-text-primary)] disabled:opacity-45"
                        >
                          {isPrimary ? 'Primary' : canPickPrimary ? 'Primary' : 'Realm 3'}
                        </button>
                        {character.realmIndex >= 4 && (
                          <button
                            type="button"
                            disabled={!canPickSecondary || isSecondary}
                            onClick={() => onSelectCultivationPath('secondary', path.id)}
                            className="px-2 py-1 rounded-[4px] text-[11px] whitespace-nowrap bg-[var(--dao-surface)] hover:bg-[var(--dao-surface-hover)] text-[var(--dao-text-secondary)] disabled:opacity-45"
                          >
                            {isSecondary ? '2nd' : 'Set 2nd'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {(character.primaryPath || character.secondaryPath) && (
            <div className="text-[11px] text-[var(--dao-text-muted)] flex items-center gap-1.5">
              <Flame className="w-3 h-3 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
              <span>
                {character.primaryPath ? getPathDef(character.primaryPath).name : 'None'}
                {character.secondaryPath ? ` + ${getPathDef(character.secondaryPath).name}` : ''}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
