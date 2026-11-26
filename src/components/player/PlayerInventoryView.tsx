import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Backpack,
  Compass,
  Droplets,
  Feather,
  Flame,
  Hammer,
  Mountain,
  ScrollText,
  Shield,
  Sparkles,
  Swords,
  Wind,
} from 'lucide-react';
import {
  COMBAT_TECHNIQUES,
  CULTIVATION_METHODS,
  MOVEMENT_TECHNIQUES,
  getCombatTechniqueDef,
  getEffectiveCombatStats,
  getEquippedTrainingGainBonusPct,
  getMethodDef,
  getMovementTechniqueDef,
  getTechniqueEfficiency,
  hasForbiddenEquipped,
  isFullAssemblyRank,
  isTechniqueUsable,
  type CombatTechniqueId,
  type CultivationMethodId,
  type ElementType,
  type EquipmentItemBonuses,
  type EquipmentSlots,
  type MovementTechniqueId,
  type PlayerCharacter,
  type TechniqueRank,
} from '../../game/cultivationEngine';
import {
  ITEM_CATALOG,
  type InventoryItemDef,
} from '../../data/gameContentData';
import { DaoButton, SealLabel } from '../DaoPrimitives';

export type InventorySubTabId = 'items' | 'techniques';

interface PlayerInventoryViewProps {
  character: PlayerCharacter;
  initialSubTab?: InventorySubTabId;
  equippedCatalogItems: EquipmentItemBonuses[];
  onUseConsumable: (item: InventoryItemDef) => { used: boolean; summary: string };
  onEquipItem: (item: InventoryItemDef) => { equipped: boolean; summary: string };
  onSelectMethod: (id: CultivationMethodId) => void;
  onSelectSecondaryMethod: (id: CultivationMethodId | null) => { equipped: boolean; summary: string };
  onToggleCombatTechnique: (id: CombatTechniqueId) => void;
  onEquipMovementTechnique: (id: MovementTechniqueId) => void;
  onCombinePieces: (techniqueId: string) => { combined: boolean; summary: string };
  onCombineAllPieces: () => { count: number; summary: string };
  onImprintTechnique: (techniqueId: string) => { imprinted: boolean; summary: string };
}

function renderElementIcon(element: ElementType | 'Balanced', className = 'w-3.5 h-3.5') {
  switch (element) {
    case 'Fire':
      return <Flame className={className} aria-hidden="true" />;
    case 'Earth':
      return <Mountain className={className} aria-hidden="true" />;
    case 'Water':
      return <Droplets className={className} aria-hidden="true" />;
    case 'Metal':
    case 'Lightning':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

function rankLabelTone(rank: TechniqueRank): 'jade' | 'bronze' | 'neutral' {
  if (rank === 'Forbidden' || rank === 'Ancient' || rank === 'Heaven') return 'bronze';
  if (rank === 'Earth') return 'jade';
  return 'neutral';
}

export function PlayerInventoryView({
  character,
  initialSubTab = 'items',
  equippedCatalogItems,
  onUseConsumable,
  onEquipItem,
  onSelectMethod,
  onSelectSecondaryMethod,
  onToggleCombatTechnique,
  onEquipMovementTechnique,
  onCombinePieces,
  onCombineAllPieces,
  onImprintTechnique,
}: PlayerInventoryViewProps) {
  const [subTab, setSubTab] = useState<InventorySubTabId>(initialSubTab);
  const [itemFilter, setItemFilter] = useState<
    'All' | 'Consumable' | 'Material' | 'Equipment' | 'Technique'
  >('All');
  const [techFilter, setTechFilter] = useState<'all' | 'cultivation' | 'combat' | 'movement'>(
    'all',
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const activeMethod = getMethodDef(character.activeMethodId);
  const secondaryMethod = character.secondaryMethodId
    ? getMethodDef(character.secondaryMethodId)
    : null;
  const activeMovement = getMovementTechniqueDef(character.equippedMovementTechnique);
  const effectiveStats = getEffectiveCombatStats(character, equippedCatalogItems);
  const combatTrainingBonusPct = getEquippedTrainingGainBonusPct(character);
  const forbiddenActive = hasForbiddenEquipped(character);

  const readyToCombineIds = Object.keys(character.techniquePieces).filter(
    (id) => (character.techniquePieces[id] ?? 0) >= 4 && !character.ownedTechniques.includes(id),
  );

  const equipmentSlotConfig: {
    slot: keyof EquipmentSlots;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { slot: 'weapon', label: 'Weapon', icon: Swords },
    { slot: 'armor', label: 'Armor', icon: Shield },
    { slot: 'accessory', label: 'Accessory', icon: Sparkles },
    { slot: 'mount', label: 'Spirit Mount', icon: Wind },
  ];

  const resolvedBagItems = character.inventory
    .map((entry) => {
      const def = ITEM_CATALOG.find((item) => item.id === entry.itemId);
      if (!def || entry.quantity <= 0) return null;
      return { entry, def };
    })
    .filter((x): x is { entry: { itemId: string; quantity: number }; def: InventoryItemDef } =>
      Boolean(x),
    );

  const filteredBagItems = resolvedBagItems.filter(({ def }) => {
    if (itemFilter === 'All') return true;
    if (itemFilter === 'Technique') return false;
    if (itemFilter === 'Equipment') {
      return (
        def.category === 'Weapon' ||
        def.category === 'Armor' ||
        def.category === 'Accessory' ||
        def.category === 'Mount'
      );
    }
    return def.category === itemFilter;
  });

  const learnedTechniques: {
    id: string;
    name: string;
    slotType: 'Cultivation Method' | 'Combat Art' | 'Movement Art';
    detail: string;
    equipped: boolean;
  }[] = [
    ...CULTIVATION_METHODS.filter((m) => character.ownedTechniques.includes(m.id)).map((m) => ({
      id: m.id,
      name: m.name,
      slotType: 'Cultivation Method' as const,
      detail: `${m.rank} · ${m.favoredElement} · ${m.qiMultiplier}× Qi`,
      equipped: character.activeMethodId === m.id || character.secondaryMethodId === m.id,
    })),
    ...COMBAT_TECHNIQUES.filter((t) => character.ownedTechniques.includes(t.id)).map((t) => ({
      id: t.id,
      name: t.name,
      slotType: 'Combat Art' as const,
      detail: `${t.rank} · ${t.stance} · Power ${t.power} · +${t.trainingGainBonusPct}% Train`,
      equipped: character.equippedCombatTechniques.includes(t.id),
    })),
    ...MOVEMENT_TECHNIQUES.filter((mv) => character.ownedTechniques.includes(mv.id)).map((mv) => ({
      id: mv.id,
      name: mv.name,
      slotType: 'Movement Art' as const,
      detail: `${mv.rank} · ${mv.summary}`,
      equipped: character.equippedMovementTechnique === mv.id,
    })),
  ];

  const showTechniquesInBag = itemFilter === 'All' || itemFilter === 'Technique';

  const handleUseClick = (item: InventoryItemDef) => {
    const res = onUseConsumable(item);
    setFeedback(res.summary);
  };

  const handleEquipClick = (item: InventoryItemDef) => {
    const res = onEquipItem(item);
    setFeedback(res.summary);
  };

  const masteryCards = [
    {
      id: 'cultivation',
      label: 'Cultivation Mastery',
      progress: character.mastery.cultivation,
      bonus: `+${Math.max(0, (character.mastery.cultivation.level - 1) * 6)}% Condense Yield`,
      tone: 'var(--dao-accent-primary)',
    },
    {
      id: 'combat',
      label: 'Combat Mastery',
      progress: character.mastery.combat,
      bonus: `+${Math.max(0, (character.mastery.combat.level - 1) * 2)} ATK · +${Math.max(0, character.mastery.combat.level - 1)} DEF`,
      tone: 'var(--dao-accent-secondary)',
    },
    {
      id: 'movement',
      label: 'Movement Mastery',
      progress: character.mastery.movement,
      bonus: `-${Math.min(20, Math.max(0, (character.mastery.movement.level - 1) * 3))}% Travel · +${Math.max(0, (character.mastery.movement.level - 1) * 2)}% Eva`,
      tone: 'var(--dao-accent-primary)',
    },
    {
      id: 'body',
      label: 'Body Tempering',
      progress: character.mastery.body,
      bonus: `+${Math.max(0, (character.mastery.body.level - 1) * 3)}% Gain · -${Math.min(40, Math.max(0, (character.mastery.body.level - 1) * 5))}% Cost`,
      tone: 'var(--dao-accent-secondary)',
    },
  ];

  const isEquipmentEquipped = (item: InventoryItemDef) => {
    return (
      character.equipment.weapon === item.id ||
      character.equipment.armor === item.id ||
      character.equipment.accessory === item.id ||
      character.equipment.mount === item.id
    );
  };

  return (
    <div className="space-y-8">
      {/* Header + Sub-Tab Navigation */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-semibold text-[var(--dao-text-primary)]">
              Inventory &amp; Techniques
            </h1>
            <div className="text-xs text-[var(--dao-text-muted)]">
              {resolvedBagItems.length} Stacks · {learnedTechniques.length} Assembled Arts
            </div>
          </div>
          <div className="font-data text-xs text-[var(--dao-accent-secondary)] shrink-0">
            ATK {effectiveStats.attackStat} · DEF {effectiveStats.defenseStat} · HP{' '}
            {character.maxHp + effectiveStats.maxHpBonus}
          </div>
        </div>

        <nav
          role="tablist"
          aria-label="Inventory sections"
          className="flex items-center gap-1.5 text-xs"
        >
          <button
            role="tab"
            type="button"
            aria-selected={subTab === 'items'}
            onClick={() => setSubTab('items')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors ${
              subTab === 'items'
                ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
            }`}
          >
            <Backpack className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Items &amp; Gear</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={subTab === 'techniques'}
            onClick={() => setSubTab('techniques')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[5px] whitespace-nowrap transition-colors ${
              subTab === 'techniques'
                ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)] font-medium ring-1 ring-[var(--dao-accent-primary)]/40'
                : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
            }`}
          >
            <ScrollText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Techniques</span>
          </button>
        </nav>
      </header>

      {feedback && (
        <div className="py-2.5 px-4 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/45 text-xs text-[var(--dao-text-primary)] flex items-center justify-between gap-3">
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)] underline underline-offset-4 shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="dao-hairline-divider" />

      {subTab === 'items' ? (
        <div className="space-y-8">
          {/* Equipment Slots */}
          <section className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)]">
              Equipped Gear
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {equipmentSlotConfig.map(({ slot, label, icon: Icon }) => {
                const equippedId = character.equipment[slot];
                const equippedItem = equippedId
                  ? ITEM_CATALOG.find((item) => item.id === equippedId)
                  : null;
                return (
                  <div
                    key={slot}
                    className={`p-3.5 rounded-[8px] space-y-2 ${
                      equippedItem
                        ? 'bg-[var(--dao-accent-primary-soft)]/35 ring-1 ring-[var(--dao-accent-primary)]/35'
                        : 'bg-[var(--dao-surface)]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--dao-text-muted)]">
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                        <Icon className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
                        {label}
                      </span>
                      {equippedItem && (
                        <button
                          type="button"
                          onClick={() => handleEquipClick(equippedItem)}
                          className="text-[11px] text-[var(--dao-accent-secondary)] hover:underline whitespace-nowrap"
                        >
                          Unequip
                        </button>
                      )}
                    </div>
                    {equippedItem ? (
                      <div>
                        <div className="text-xs font-semibold text-[var(--dao-text-primary)] truncate">
                          {equippedItem.name}
                        </div>
                        <div className="text-[11px] text-[var(--dao-accent-primary)] mt-0.5">
                          {[
                            equippedItem.attackBonus ? `+${equippedItem.attackBonus} ATK` : null,
                            equippedItem.defenseBonus ? `+${equippedItem.defenseBonus} DEF` : null,
                            equippedItem.maxHpBonus ? `+${equippedItem.maxHpBonus} HP` : null,
                            equippedItem.travelSpeedBonusPct
                              ? `-${equippedItem.travelSpeedBonusPct}% Travel`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-[var(--dao-text-muted)] italic">Empty Slot</div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Filterable Inventory List */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
                Storage Bag
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Consumable', 'Material', 'Equipment', 'Technique'] as const).map(
                  (cat) => (
                    <DaoButton
                      key={cat}
                      size="sm"
                      selected={itemFilter === cat}
                      onClick={() => setItemFilter(cat)}
                    >
                      {cat === 'All' ? 'All Items' : cat}
                    </DaoButton>
                  ),
                )}
              </div>
            </div>

            <div className="divide-y divide-[var(--dao-border)]/50">
              {filteredBagItems.map(({ entry, def }) => {
                const isGear =
                  def.category === 'Weapon' ||
                  def.category === 'Armor' ||
                  def.category === 'Accessory' ||
                  def.category === 'Mount';
                const equipped = isGear && isEquipmentEquipped(def);
                return (
                  <div
                    key={def.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[var(--dao-text-primary)]">
                          {def.name}
                        </span>
                        <span className="font-data text-xs text-[var(--dao-accent-secondary)]">
                          ×{entry.quantity}
                        </span>
                        <SealLabel tone={equipped ? 'jade' : 'neutral'}>
                          {def.category}
                        </SealLabel>
                        <span className="text-[11px] text-[var(--dao-text-muted)]">
                          {def.rank}
                        </span>
                      </div>
                      <p
                        title={def.description}
                        className="text-xs text-[var(--dao-text-secondary)] truncate"
                      >
                        {def.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {def.category === 'Consumable' && (
                        <DaoButton
                          size="sm"
                          variant="primary"
                          onClick={() => handleUseClick(def)}
                        >
                          Use
                        </DaoButton>
                      )}
                      {isGear && (
                        <DaoButton
                          size="sm"
                          variant={equipped ? 'secondary' : 'primary'}
                          onClick={() => handleEquipClick(def)}
                        >
                          <Hammer className="w-3 h-3" aria-hidden="true" />
                          {equipped ? 'Equipped' : 'Equip'}
                        </DaoButton>
                      )}
                      {def.category === 'Material' && (
                        <span className="text-[11px] text-[var(--dao-text-muted)] px-2">
                          Craft Reagent
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Learned Techniques in Bag */}
              {showTechniquesInBag &&
                learnedTechniques.map((tech) => (
                  <div
                    key={`bag-${tech.id}`}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[var(--dao-text-primary)]">
                          {tech.name}
                        </span>
                        <SealLabel tone={tech.equipped ? 'bronze' : 'neutral'}>
                          {tech.slotType}
                        </SealLabel>
                        {tech.equipped && (
                          <span className="font-data text-[11px] text-[var(--dao-accent-primary)]">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--dao-text-secondary)]">{tech.detail}</p>
                    </div>

                    <DaoButton
                      size="sm"
                      variant="secondary"
                      onClick={() => setSubTab('techniques')}
                    >
                      <ScrollText className="w-3 h-3" aria-hidden="true" />
                      Manage
                    </DaoButton>
                  </div>
                ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Scroll Piece Assembly Strip */}
          <div className="py-2.5 px-3.5 rounded-[8px] bg-[var(--dao-surface)]/35 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2 text-[var(--dao-text-secondary)]">
              <ScrollText className="w-3.5 h-3.5 text-[var(--dao-accent-secondary)] shrink-0" aria-hidden="true" />
              <span>
                Scroll Pieces (4/4 to assemble · Mastery Lv.3 unlocks +15% Imprint)
              </span>
            </span>
            {readyToCombineIds.length > 0 && (
              <DaoButton
                size="sm"
                variant="primary"
                onClick={() => {
                  const res = onCombineAllPieces();
                  setFeedback(res.summary);
                }}
              >
                Combine All ({readyToCombineIds.length})
              </DaoButton>
            )}
          </div>

          {forbiddenActive && (
            <div className="py-2.5 px-3.5 rounded-[6px] bg-[#E78B84]/10 text-xs text-[#E78B84] flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                Forbidden alignment friction active (-15% breakthrough odds while equipped).
              </span>
            </div>
          )}

          {/* Mastery Progress */}
          <section className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[var(--dao-text-muted)]">
              Mastery Progress
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {masteryCards.map((m) => {
                const pct = Math.min(100, Math.round((m.progress.xp / Math.max(1, m.progress.maxXp)) * 100));
                return (
                  <div key={m.id} className="p-3.5 rounded-[8px] bg-[var(--dao-surface)]/35 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--dao-text-primary)]">
                        {m.label} · Lv.{m.progress.level}
                      </span>
                      <span className="font-data text-[11px] text-[var(--dao-accent-secondary)]">
                        {m.progress.xp}/{m.progress.maxXp} XP
                      </span>
                    </div>
                    <div className="h-[4px] w-full rounded-full bg-[var(--dao-bg-primary)]/70 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-[width] duration-200"
                        style={{ width: `${pct}%`, backgroundColor: m.tone }}
                      />
                    </div>
                    <div className="font-data text-[11px] text-[var(--dao-text-muted)]">
                      {m.bonus}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Equipped Loadout Summary (Main+Secondary Cultivation · 2 Combat · 1 Movement) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="uppercase tracking-wider text-[var(--dao-text-muted)]">
                Equipped Loadout
              </span>
              <span className="font-data text-[var(--dao-text-secondary)]">
                Main + 2nd (50%) · 2 Combat (+{combatTrainingBonusPct}% Train) · 1 Movement
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/35 space-y-0.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--dao-text-muted)] flex items-center gap-1">
                  <Wind className="w-3 h-3 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                  Cultivation (Main + 2nd)
                </div>
                <div className="font-medium text-[var(--dao-text-primary)] truncate">
                  {activeMethod.name}
                  {secondaryMethod ? ` + ${secondaryMethod.name} (50%)` : ''}
                </div>
              </div>
              <div className="p-3 rounded-[6px] bg-[var(--dao-accent-secondary-soft)]/35 space-y-0.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--dao-text-muted)] flex items-center gap-1">
                  <Swords className="w-3 h-3 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
                  Combat Arts ({character.equippedCombatTechniques.length}/2)
                </div>
                <div className="font-medium text-[var(--dao-text-primary)] truncate">
                  {character.equippedCombatTechniques
                    .map((id) => getCombatTechniqueDef(id).name)
                    .join(' · ')}
                </div>
              </div>
              <div className="p-3 rounded-[6px] bg-[var(--dao-accent-primary-soft)]/35 space-y-0.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--dao-text-muted)] flex items-center gap-1">
                  <Feather className="w-3 h-3 text-[var(--dao-accent-primary)]" aria-hidden="true" />
                  Movement (1/1)
                </div>
                <div className="font-medium text-[var(--dao-text-primary)]">{activeMovement.name}</div>
              </div>
            </div>
          </section>

          {/* Techniques Directory */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
                Techniques Directory
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'cultivation', label: 'Cultivation' },
                    { id: 'combat', label: 'Combat' },
                    { id: 'movement', label: 'Movement' },
                  ] as const
                ).map((tab) => (
                  <DaoButton
                    key={tab.id}
                    size="sm"
                    selected={techFilter === tab.id}
                    onClick={() => setTechFilter(tab.id)}
                  >
                    {tab.label}
                  </DaoButton>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {(techFilter === 'all' || techFilter === 'cultivation') && (
                <div className="space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--dao-accent-primary)]">
                    Cultivation Scriptures (Main 100% + Secondary 50%)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CULTIVATION_METHODS.map((m) => {
                      const isMain = m.id === character.activeMethodId;
                      const isSecondary = m.id === character.secondaryMethodId;
                      const owned = character.ownedTechniques.includes(m.id);
                      const pieces = character.techniquePieces[m.id] ?? 0;
                      const usable = isTechniqueUsable(character, m.id, m.rank);
                      const realmLocked = character.realmIndex < m.minRealmIndex;
                      const readyCombine = !owned && pieces >= m.piecesRequired;
                      const tMastery = character.techniqueMastery[m.id] ?? { level: 1, xp: 0, maxXp: 100 };
                      const imprinted = character.imprintedTechniques.includes(m.id);
                      const effPct = Math.round(getTechniqueEfficiency(m.rank, character.realmIndex) * 100);

                      return (
                        <div
                          key={m.id}
                          title={m.characteristic}
                          className={`p-3 rounded-[6px] flex flex-col justify-between gap-2.5 ${
                            isMain || isSecondary
                              ? 'bg-[var(--dao-accent-primary-soft)]/50 ring-1 ring-[var(--dao-accent-primary)]/45'
                              : 'bg-[var(--dao-surface)]/35'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="mt-0.5 text-[var(--dao-accent-secondary)] shrink-0">
                              {renderElementIcon(m.favoredElement)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-medium text-[var(--dao-text-primary)]">
                                  {m.name}
                                </span>
                                <SealLabel tone={rankLabelTone(m.rank)}>{m.rank}</SealLabel>
                                {imprinted && (
                                  <span className="font-data text-[10px] text-[var(--dao-accent-secondary)]">
                                    Imprinted +15%
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                                {m.favoredElement} · {m.qiMultiplier}× Qi · {effPct}% Realm Eff
                                {owned ? ` · Lv.${tMastery.level}` : ''}
                              </div>
                              {!owned && (
                                <div className="font-data text-[10px] text-[var(--dao-accent-secondary)] mt-0.5">
                                  {pieces}/{m.piecesRequired} pieces
                                  {isFullAssemblyRank(m.rank) ? ' (Full Assembly)' : ''}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {readyCombine && (
                              <DaoButton
                                size="sm"
                                variant="primary"
                                onClick={() => {
                                  const res = onCombinePieces(m.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Combine (4/4)
                              </DaoButton>
                            )}
                            <DaoButton
                              size="sm"
                              variant={isMain ? 'secondary' : realmLocked || !usable ? 'locked' : 'primary'}
                              disabled={realmLocked || !usable || isMain}
                              onClick={() => onSelectMethod(m.id)}
                            >
                              {isMain ? 'Main' : realmLocked ? `Realm ${m.minRealmIndex}` : !usable ? 'Need 4/4' : 'Set Main'}
                            </DaoButton>
                            {owned && !realmLocked && !isMain && (
                              <DaoButton
                                size="sm"
                                variant={isSecondary ? 'secondary' : 'subtle'}
                                onClick={() => {
                                  const res = onSelectSecondaryMethod(isSecondary ? null : m.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                {isSecondary ? '2nd (50%)' : 'Set 2nd'}
                              </DaoButton>
                            )}
                            {owned && !imprinted && tMastery.level >= 3 && (
                              <DaoButton
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  const res = onImprintTechnique(m.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Imprint
                              </DaoButton>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {(techFilter === 'all' || techFilter === 'combat') && (
                <div className="space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--dao-accent-secondary)]">
                    Combat Arts (2 Active Slots · Boosts Body Training)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {COMBAT_TECHNIQUES.map((tech) => {
                      const active = character.equippedCombatTechniques.includes(tech.id);
                      const owned = character.ownedTechniques.includes(tech.id);
                      const pieces = character.techniquePieces[tech.id] ?? 0;
                      const usable = isTechniqueUsable(character, tech.id, tech.rank);
                      const realmLocked = character.realmIndex < tech.minRealmIndex;
                      const readyCombine = !owned && pieces >= tech.piecesRequired;
                      const tMastery = character.techniqueMastery[tech.id] ?? { level: 1, xp: 0, maxXp: 100 };
                      const imprinted = character.imprintedTechniques.includes(tech.id);

                      return (
                        <div
                          key={tech.id}
                          title={tech.summary}
                          className={`p-3 rounded-[6px] flex flex-col justify-between gap-2.5 ${
                            active
                              ? 'bg-[var(--dao-accent-secondary-soft)]/50 ring-1 ring-[var(--dao-accent-secondary)]/45'
                              : 'bg-[var(--dao-surface)]/35'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="mt-0.5 text-[var(--dao-accent-secondary)] shrink-0">
                              {renderElementIcon(tech.element)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-medium text-[var(--dao-text-primary)]">
                                  {tech.name}
                                </span>
                                <SealLabel tone={rankLabelTone(tech.rank)}>{tech.rank}</SealLabel>
                                {imprinted && (
                                  <span className="font-data text-[10px] text-[var(--dao-accent-secondary)]">
                                    Imprinted +15%
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                                {tech.stance} · Power {tech.power} · +{tech.trainingGainBonusPct}% Train
                                {owned ? ` · Lv.${tMastery.level}` : ''}
                              </div>
                              {!owned && (
                                <div className="font-data text-[10px] text-[var(--dao-accent-secondary)] mt-0.5">
                                  {pieces}/{tech.piecesRequired} pieces
                                  {isFullAssemblyRank(tech.rank) ? ' (Full Assembly)' : ''}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {readyCombine && (
                              <DaoButton
                                size="sm"
                                variant="primary"
                                onClick={() => {
                                  const res = onCombinePieces(tech.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Combine (4/4)
                              </DaoButton>
                            )}
                            <DaoButton
                              size="sm"
                              variant={active ? 'secondary' : realmLocked || !usable ? 'locked' : 'primary'}
                              disabled={realmLocked || !usable}
                              onClick={() => onToggleCombatTechnique(tech.id)}
                            >
                              {active ? 'Equipped' : realmLocked ? `Realm ${tech.minRealmIndex}` : !usable ? 'Need 4/4' : 'Equip'}
                            </DaoButton>
                            {owned && !imprinted && tMastery.level >= 3 && (
                              <DaoButton
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  const res = onImprintTechnique(tech.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Imprint
                              </DaoButton>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {(techFilter === 'all' || techFilter === 'movement') && (
                <div className="space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--dao-accent-primary)]">
                    Movement Arts (1 Active Slot)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {MOVEMENT_TECHNIQUES.map((move) => {
                      const active = character.equippedMovementTechnique === move.id;
                      const owned = character.ownedTechniques.includes(move.id);
                      const pieces = character.techniquePieces[move.id] ?? 0;
                      const usable = isTechniqueUsable(character, move.id, move.rank);
                      const realmLocked = character.realmIndex < move.minRealmIndex;
                      const readyCombine = !owned && pieces >= move.piecesRequired;
                      const tMastery = character.techniqueMastery[move.id] ?? { level: 1, xp: 0, maxXp: 100 };
                      const imprinted = character.imprintedTechniques.includes(move.id);

                      return (
                        <div
                          key={move.id}
                          className={`p-3 rounded-[6px] flex flex-col justify-between gap-2.5 ${
                            active
                              ? 'bg-[var(--dao-accent-primary-soft)]/50 ring-1 ring-[var(--dao-accent-primary)]/45'
                              : 'bg-[var(--dao-surface)]/35'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="mt-0.5 text-[var(--dao-accent-primary)] shrink-0">
                              {renderElementIcon(move.element)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-medium text-[var(--dao-text-primary)]">
                                  {move.name}
                                </span>
                                <SealLabel tone={rankLabelTone(move.rank)}>{move.rank}</SealLabel>
                                {imprinted && (
                                  <span className="font-data text-[10px] text-[var(--dao-accent-secondary)]">
                                    Imprinted +15%
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                                {move.summary}
                                {owned ? ` · Lv.${tMastery.level}` : ''}
                              </div>
                              {!owned && (
                                <div className="font-data text-[10px] text-[var(--dao-accent-secondary)] mt-0.5">
                                  {pieces}/{move.piecesRequired} pieces
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {readyCombine && (
                              <DaoButton
                                size="sm"
                                variant="primary"
                                onClick={() => {
                                  const res = onCombinePieces(move.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Combine (4/4)
                              </DaoButton>
                            )}
                            <DaoButton
                              size="sm"
                              variant={active ? 'secondary' : realmLocked || !usable ? 'locked' : 'primary'}
                              disabled={realmLocked || !usable || active}
                              onClick={() => onEquipMovementTechnique(move.id)}
                            >
                              {active ? 'Active' : realmLocked ? `Realm ${move.minRealmIndex}` : !usable ? 'Need 4/4' : 'Equip'}
                            </DaoButton>
                            {owned && !imprinted && tMastery.level >= 3 && (
                              <DaoButton
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  const res = onImprintTechnique(move.id);
                                  setFeedback(res.summary);
                                }}
                              >
                                Imprint
                              </DaoButton>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

