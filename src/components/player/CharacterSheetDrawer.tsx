import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  NINE_REALMS,
  getActiveDaoFragments,
  getCombatTechniqueDef,
  getMethodDef,
  getMovementTechniqueDef,
  getPathDef,
  getRealmDef,
  getRealmStatCap,
  getRootQiMultiplier,
  type PlayerCharacter,
} from '../../game/cultivationEngine';
import { ITEM_CATALOG } from '../../data/gameContentData';
import { QiProgressBar } from '../DaoPrimitives';

interface CharacterSheetDrawerProps {
  open: boolean;
  onClose: () => void;
  character: PlayerCharacter;
}

function IntentAxisRow({
  leftLabel,
  rightLabel,
  value,
}: {
  leftLabel: string;
  rightLabel: string;
  value: number;
}) {
  const pct = Math.min(100, Math.max(0, ((value + 100) / 200) * 100));
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px]">
        <span className="text-[var(--dao-text-secondary)]">{leftLabel}</span>
        <span className="font-data text-[var(--dao-accent-secondary)]">
          {value > 0 ? `+${value}` : value}
        </span>
        <span className="text-[var(--dao-text-secondary)]">{rightLabel}</span>
      </div>
      <div className="relative h-1.5 rounded-[3px] bg-[var(--dao-bg-primary)] border border-[var(--dao-border)]">
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 w-px bg-[var(--dao-border-strong)]"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-2 rounded-[2px] bg-[var(--dao-accent-secondary)] -translate-x-1/2"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function CharacterSheetDrawer({
  open,
  onClose,
  character,
}: CharacterSheetDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const realmDef = getRealmDef(character.realmIndex);
  const fragments = getActiveDaoFragments(character.daoIntent);
  const activeMethod = getMethodDef(character.activeMethodId);
  const secondaryMethod = character.secondaryMethodId
    ? getMethodDef(character.secondaryMethodId)
    : null;
  const statCap = getRealmStatCap(character.realmIndex);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex justify-end"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cultivator Character Sheet"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] h-full border-l border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--dao-border)] bg-[var(--dao-bg-primary)]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
              {character.name}
            </h2>
            <p className="text-xs text-[var(--dao-text-secondary)]">
              {character.origin} · {realmDef.name} Stage {character.subStage}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close character sheet"
            className="p-1.5 rounded-[4px] text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface-hover)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="space-y-2 text-xs">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
              Constitution &amp; Vessel
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Spirit Root</span>
              <span className="text-[var(--dao-text-primary)]">
                {character.rootType} ({character.rootElements.join(' & ')}, {getRootQiMultiplier(character.rootType)}× Qi)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Vessel Evolution</span>
              <span className="text-[var(--dao-accent-secondary)]">
                {character.vessel.realmEvolution} · {character.vessel.quality}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Body Attributes</span>
              <span className="font-data text-[var(--dao-text-primary)]">
                STR {character.physicalStats.str} · DEF {character.physicalStats.def} · SPD {character.physicalStats.spd} · DEX {character.physicalStats.dex} (/{statCap})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Physique</span>
              <span className="text-[var(--dao-accent-primary)]">{character.physique}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Fate Card</span>
              <span className="text-[var(--dao-accent-secondary)]">{character.fateCard}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[var(--dao-text-muted)] shrink-0">Main Cultivation</span>
              <span className="text-[var(--dao-text-primary)] text-right">{activeMethod.name}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[var(--dao-text-muted)] shrink-0">2nd Cultivation</span>
              <span className="text-[var(--dao-text-primary)] text-right">
                {secondaryMethod ? `${secondaryMethod.name} (50%)` : 'Empty'}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[var(--dao-text-muted)] shrink-0">Combat Arts ({character.equippedCombatTechniques.length}/2)</span>
              <span className="text-[var(--dao-text-primary)] text-right">
                {character.equippedCombatTechniques
                  .map((id) => getCombatTechniqueDef(id).name)
                  .join(' · ')}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[var(--dao-text-muted)] shrink-0">Movement (1/1)</span>
              <span className="text-[var(--dao-text-primary)] text-right">
                {getMovementTechniqueDef(character.equippedMovementTechnique).name}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[var(--dao-text-muted)] shrink-0">Equipped Gear</span>
              <span className="text-[var(--dao-text-primary)] text-right">
                {[
                  character.equipment.weapon,
                  character.equipment.armor,
                  character.equipment.accessory,
                  character.equipment.mount,
                ]
                  .filter((id): id is string => Boolean(id))
                  .map((id) => ITEM_CATALOG.find((item) => item.id === id)?.name)
                  .filter(Boolean)
                  .join(' · ') || 'None'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--dao-text-muted)]">Specialization</span>
              <span className="text-[var(--dao-text-primary)]">
                {character.primaryPath
                  ? `${getPathDef(character.primaryPath).name}${
                      character.secondaryPath
                        ? ` + ${getPathDef(character.secondaryPath).name}`
                        : ''
                    }`
                  : 'Shared Foundation (Unlocks Realm 3)'}
              </span>
            </div>
          </div>

          <div className="dao-dotted-divider pt-4 space-y-3">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
              Vessel & Resources
            </div>
            <QiProgressBar label="Qi" value={character.qi} max={realmDef.qiRequired} tone="jade" />
            <QiProgressBar label="Dao Heart" value={character.daoHeart} max={100} tone="bronze" />
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Vessel Cap</span>
                <span className="font-data text-[var(--dao-text-primary)]">
                  {character.qi}/{character.vessel.capacity}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Stability</span>
                <span className="font-data text-[var(--dao-accent-secondary)]">
                  {character.vessel.stability}/100
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Qi Purity</span>
                <span className="font-data text-[var(--dao-accent-secondary)]">
                  {character.qiPurity}% ({Math.round(character.refinementEfficiency * 100)}%)
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Circulation</span>
                <span className="font-data text-[var(--dao-text-primary)]">
                  {Math.round(character.vessel.circulationEfficiency * 100)}%
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Soul Strength</span>
                <span className="font-data text-[var(--dao-text-primary)]">{character.soulStrength}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Insight</span>
                <span className="font-data text-[var(--dao-text-primary)]">{character.insight}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Lifespan</span>
                <span className="font-data text-[var(--dao-accent-secondary)]">
                  {character.yearsLeft} / {realmDef.lifespanCap} yrs
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Merit</span>
                <span className="font-data text-[var(--dao-success)]">{character.merit}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--dao-text-muted)]">Sin</span>
                <span className="font-data text-[#E78B84]">{character.sin}</span>
              </div>
            </div>
          </div>

          <div className="dao-dotted-divider pt-4 space-y-3">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
              Dao Intent
            </div>
            <IntentAxisRow leftLabel="Ruthlessness" rightLabel="Mercy" value={character.daoIntent.mercy} />
            <IntentAxisRow leftLabel="Freedom" rightLabel="Order" value={character.daoIntent.order} />
            <IntentAxisRow leftLabel="Detachment" rightLabel="Bond" value={character.daoIntent.bond} />
            {fragments.length > 0 && (
              <div className="pt-2 space-y-1.5">
                {fragments.map((frag) => (
                  <div
                    key={frag.name}
                    className="rounded-[4px] bg-[var(--dao-accent-secondary-soft)]/50 px-2.5 py-1.5 text-xs"
                  >
                    <div className="font-medium text-[var(--dao-text-primary)]">{frag.name}</div>
                    <div className="text-[11px] text-[var(--dao-text-secondary)]">{frag.effect}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dao-dotted-divider pt-4 space-y-2">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
              Nine Realms
            </div>
            <div className="space-y-1">
              {NINE_REALMS.map((realm) => {
                const isCurrent = realm.index === character.realmIndex;
                return (
                  <div
                    key={realm.index}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-[4px] text-xs ${
                      isCurrent
                        ? 'bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-text-primary)] font-medium'
                        : 'text-[var(--dao-text-muted)]'
                    }`}
                  >
                    <span>
                      {realm.index}. {realm.name}
                    </span>
                    <span className="font-data text-[11px]">{realm.lifespanCap} yrs</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
