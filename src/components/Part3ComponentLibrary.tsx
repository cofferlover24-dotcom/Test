import React, { useState } from 'react';
import { Bell, CheckCircle2, Info, Search, SlidersHorizontal, X } from 'lucide-react';
import { TECHNIQUE_MANUALS, type TechniqueManualRow } from '../data/designSystemData';
import {
  AccordionItem,
  DaoButton,
  DaoDialog,
  OrnamentalFrame,
  QiProgressBar,
  SealLabel,
  SectionHeader,
} from './DaoPrimitives';

export function Part3ComponentLibrary() {
  const [selectedCard, setSelectedCard] = useState<'gathering' | 'refinement' | 'meridian'>('gathering');
  const [activeTab, setActiveTab] = useState<'all' | 'Gathering' | 'Refinement' | 'Meridian'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRowId, setSelectedRowId] = useState<string>(TECHNIQUE_MANUALS[0].id);
  const [openAccordion, setOpenAccordion] = useState<string | null>('acc-1');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalManual, setModalManual] = useState<TechniqueManualRow>(TECHNIQUE_MANUALS[0]);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(true);
  const [autoThrottle, setAutoThrottle] = useState(true);
  const [pressureTarget, setPressureTarget] = useState(65);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const filteredManuals = TECHNIQUE_MANUALS.filter((row) => {
    const matchesTab = activeTab === 'all' || row.book === activeTab;
    const matchesSearch =
      searchQuery.trim() === '' ||
      row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.hanzi.includes(searchQuery) ||
      row.book.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleInspectManual = (manual: TechniqueManualRow) => {
    setModalManual(manual);
    setModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <OrnamentalFrame variant="highlighted">
        <SectionHeader
          indexLabel="Part 3 · Reusable UI Component Library"
          title="Eastern Fantasy Component System"
          hanzi="器用规范"
          subtitle="Interactive library of frames, buttons, states, progress meters, accordions, structured tables, popovers, and modal dialogs designed for DAO."
          rightSlot={
            <div className="flex items-center gap-2">
              <div className="relative">
                <DaoButton
                  size="sm"
                  variant="secondary"
                  selected={popoverOpen}
                  onClick={() => setPopoverOpen((v) => !v)}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  Inspector Popover
                </DaoButton>
                {popoverOpen && (
                  <div
                    role="region"
                    aria-label="Component Density Inspector"
                    className="absolute right-0 mt-2 w-72 z-30 p-4 rounded-[6px] border border-[var(--dao-border-ornament)] bg-[var(--dao-surface-elevated)] shadow-xl space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--dao-text-primary)]">
                        Contextual Popover
                      </span>
                      <button
                        type="button"
                        aria-label="Close popover"
                        onClick={() => setPopoverOpen(false)}
                        className="text-[var(--dao-text-muted)] hover:text-[var(--dao-text-primary)]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
                      Popovers surface secondary modifiers or cultivation ratios without navigating away from the active workspace.
                    </p>
                    <div className="pt-2 border-t border-[var(--dao-border)] flex justify-between text-xs font-data">
                      <span className="text-[var(--dao-text-muted)]">Pressure Target</span>
                      <span className="text-[var(--dao-accent-secondary)]">{pressureTarget}%</span>
                    </div>
                  </div>
                )}
              </div>
              <DaoButton
                size="sm"
                variant="primary"
                onClick={() => handleInspectManual(TECHNIQUE_MANUALS[0])}
              >
                Open Modal Dialog
              </DaoButton>
            </div>
          }
        />

        {/* Notification Banner Example */}
        {notificationVisible ? (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-[6px] border border-[var(--dao-accent-primary)]/45 bg-[var(--dao-accent-primary-soft)] text-sm"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Bell className="w-4 h-4 text-[var(--dao-success)] shrink-0" aria-hidden="true" />
              <span className="text-[var(--dao-text-primary)] font-medium">
                Notification Pattern:
              </span>
              <span className="text-[var(--dao-text-secondary)]">
                Clear Jade Furnace refinement cycle completed with 84% Core Qi purity.
              </span>
            </div>
            <DaoButton
              size="sm"
              variant="subtle"
              onClick={() => setNotificationVisible(false)}
            >
              Dismiss
            </DaoButton>
          </div>
        ) : (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-muted)]">
            <span>Notification dismissed.</span>
            <DaoButton size="sm" variant="subtle" onClick={() => setNotificationVisible(true)}>
              Restore Notification
            </DaoButton>
          </div>
        )}
      </OrnamentalFrame>

      {/* Buttons & 10 Interactive States */}
      <OrnamentalFrame>
        <SectionHeader
          indexLabel="3.1 Controls & Interactive States"
          title="Buttons, States & Tooltip Behavior"
          hanzi="交互诸态"
          subtitle="Every required state—Default, Hover, Selected, Active, Focused, Disabled, Locked, Completed, Warning, Error—with explicit text pairing."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[var(--dao-text-muted)]">
              Action Variants (Single-Line `whitespace-nowrap`)
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <DaoButton variant="primary">Primary Action</DaoButton>
              <DaoButton variant="secondary">Secondary Action</DaoButton>
              <DaoButton variant="secondary" selected>
                Selected State
              </DaoButton>
              <DaoButton variant="subtle">Subtle Action</DaoButton>
              <DaoButton variant="danger">Danger / Break</DaoButton>
              <DaoButton variant="secondary" disabled>
                Disabled
              </DaoButton>
              <DaoButton variant="locked">Locked Gate</DaoButton>
            </div>

            <div className="pt-3 border-t border-[var(--dao-border)] flex flex-wrap items-center gap-3">
              <div
                className="relative inline-block"
                onMouseEnter={() => setTooltipVisible(true)}
                onMouseLeave={() => setTooltipVisible(false)}
              >
                <button
                  type="button"
                  onFocus={() => setTooltipVisible(true)}
                  onBlur={() => setTooltipVisible(false)}
                  onClick={() => setTooltipVisible((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[var(--dao-border-strong)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]"
                >
                  <Info className="w-3.5 h-3.5 text-[var(--dao-info)]" aria-hidden="true" />
                  Hover / Focus Tooltip
                </button>
                {tooltipVisible && (
                  <div
                    role="tooltip"
                    className="absolute left-0 bottom-full mb-2 w-64 z-20 p-3 rounded-[6px] border border-[var(--dao-border-ornament)] bg-[var(--dao-surface-elevated)] shadow-lg text-xs text-[var(--dao-text-secondary)]"
                  >
                    <div className="font-medium text-[var(--dao-text-primary)] mb-0.5">
                      Soft Pressure Threshold
                    </div>
                    Raw Qi above 60% reduces ambient absorption efficiency to encourage regular refinement.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium text-[var(--dao-text-muted)]">
              Semantic State Matrix (Icon / Label + Color)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-secondary)]">Default</span>
                <SealLabel>Ready</SealLabel>
              </div>
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)] flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-primary)]">Focused</span>
                <SealLabel tone="bronze">Active</SealLabel>
              </div>
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-success)]/45 bg-[var(--dao-accent-primary-soft)] flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-primary)]">Completed</span>
                <SealLabel tone="jade">Opened</SealLabel>
              </div>
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-warning)]/45 bg-[var(--dao-warning)]/10 flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-primary)]">Warning</span>
                <SealLabel tone="warning">68% Cap</SealLabel>
              </div>
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-danger)]/50 bg-[var(--dao-danger)]/15 flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-primary)]">Error</span>
                <SealLabel tone="danger">Unstable</SealLabel>
              </div>
              <div className="p-2.5 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-disabled-bg)] flex items-center justify-between text-xs">
                <span className="text-[var(--dao-disabled-text)]">Locked</span>
                <SealLabel>Tier III</SealLabel>
              </div>
            </div>
          </div>
        </div>
      </OrnamentalFrame>

      {/* Cards, Progress Indicators & Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <OrnamentalFrame className="lg:col-span-7">
          <SectionHeader
            indexLabel="3.2 Progress & Spiritual Meters"
            title="Layered Qi & Meridian Progress Indicators"
            hanzi="灵脉进度"
            subtitle="Clear threshold markers and tabular readouts without distracting animation."
          />
          <div className="space-y-5">
            <QiProgressBar
              label="Core Qi vs Foundation Capacity"
              value={420}
              max={600}
              unit="Qi"
              tone="jade"
              statusText="Steady"
            />
            <QiProgressBar
              label="Raw Qi Soft Pressure"
              value={276}
              max={400}
              unit="Qi"
              tone="warning"
              thresholdMarkers={[60, 80]}
              statusText="Elevated (60% / 80% marks)"
            />
            <QiProgressBar
              label="Meridian Gate Integrity"
              value={5}
              max={12}
              unit="Gates"
              tone="bronze"
              statusText="5 Opened"
            />

            {/* Circular Progress & Input Controls */}
            <div className="pt-4 border-t border-[var(--dao-border)] grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="flex items-center gap-4">
                <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-label="Circular purity meter 84%">
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="var(--dao-border)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="var(--dao-accent-primary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 32}`}
                    strokeDashoffset={`${2 * Math.PI * 32 * (1 - 0.84)}`}
                    transform="rotate(-90 40 40)"
                  />
                  <text
                    x="40"
                    y="44"
                    textAnchor="middle"
                    className="font-data text-[13px] fill-[var(--dao-text-primary)] font-semibold"
                  >
                    84%
                  </text>
                </svg>
                <div>
                  <div className="text-xs font-medium text-[var(--dao-text-primary)]">
                    Circular Qi Purity Meter
                  </div>
                  <div className="text-xs text-[var(--dao-text-muted)] mt-0.5">
                    Used for Dantian purity & refinement completion rings.
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-[var(--dao-text-secondary)]">
                    Auto-Throttle at {pressureTarget}%
                  </span>
                  <input
                    type="checkbox"
                    checked={autoThrottle}
                    onChange={(e) => setAutoThrottle(e.target.checked)}
                    className="h-4 w-4 accent-[var(--dao-accent-primary)]"
                  />
                </label>
                <input
                  type="range"
                  min={40}
                  max={90}
                  value={pressureTarget}
                  aria-label="Soft pressure threshold percentage"
                  onChange={(e) => setPressureTarget(Number(e.target.value))}
                  className="w-full accent-[var(--dao-accent-secondary)]"
                />
              </div>
            </div>
          </div>
        </OrnamentalFrame>

        <OrnamentalFrame className="lg:col-span-5">
          <SectionHeader
            indexLabel="3.3 Selectable Cards & Accordions"
            title="Card Variants & Disclosure"
            hanzi="卷宗折页"
            subtitle="Distinct card states without excessive nesting."
          />
          <div className="space-y-3 mb-5">
            {(
              [
                { id: 'gathering', title: 'Gathering Book', desc: 'Environmental Qi absorption & detection' },
                { id: 'refinement', title: 'Refinement Book', desc: 'Raw-to-Core conversion purity & dross control' },
                { id: 'meridian', title: 'Meridian Book', desc: 'Twelve-channel conductivity & gate opening' },
              ] as const
            ).map((card) => {
              const isSelected = selectedCard === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedCard(card.id)}
                  className={`w-full text-left p-3.5 rounded-[6px] border transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)]'
                      : 'border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] hover:border-[var(--dao-border-strong)]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium text-[var(--dao-text-primary)]">
                      {card.title}
                    </div>
                    <div className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                      {card.desc}
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-[var(--dao-accent-secondary)] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <AccordionItem
              title="Meridian Gate Specifications"
              meta="12 Channels"
              open={openAccordion === 'acc-1'}
              onToggle={() => setOpenAccordion(openAccordion === 'acc-1' ? null : 'acc-1')}
            >
              Opening gates increases conductivity across paired Yin/Yang channels and unlocks higher-grade cultivation books.
            </AccordionItem>
            <AccordionItem
              title="Offline Circulation Safety"
              meta="Threshold Rules"
              open={openAccordion === 'acc-2'}
              onToggle={() => setOpenAccordion(openAccordion === 'acc-2' ? null : 'acc-2')}
            >
              Passive gathering slows automatically near 80% Raw Qi pressure so refinement catches up without Qi Deviation.
            </AccordionItem>
          </div>
        </OrnamentalFrame>
      </div>

      {/* Structured Data Table & Tabs */}
      <OrnamentalFrame>
        <SectionHeader
          indexLabel="3.4 Tables, Tabs & Search"
          title="Cultivation Manual Registry"
          hanzi="典籍名录"
          subtitle="Structured row alignment, tabular numeric requirements, segmented book tabs, and contextual row inspection."
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)]">
            {(['all', 'Gathering', 'Refinement', 'Meridian'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab
                    ? 'bg-[var(--dao-surface-elevated)] text-[var(--dao-text-primary)] border border-[var(--dao-border-strong)]'
                    : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] border border-transparent'
                }`}
              >
                {tab === 'all' ? 'All Manuals' : tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-3.5 h-3.5 text-[var(--dao-text-muted)] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter technique name..."
              aria-label="Filter technique name"
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] text-[var(--dao-text-primary)] placeholder:text-[var(--dao-text-muted)]"
            />
          </div>
        </div>

        <div className="overflow-x-auto border border-[var(--dao-border)] rounded-[6px]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-muted)]">
                <th className="py-2.5 px-4 font-medium">Technique</th>
                <th className="py-2.5 px-3 font-medium">Book</th>
                <th className="py-2.5 px-3 font-medium">Grade</th>
                <th className="py-2.5 px-3 font-medium">Primary Effect</th>
                <th className="py-2.5 px-3 font-medium text-right">Gates</th>
                <th className="py-2.5 px-3 font-medium">State</th>
                <th className="py-2.5 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--dao-border)]">
              {filteredManuals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 px-4 text-center text-xs text-[var(--dao-text-muted)]">
                    No manuals match your current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredManuals.map((row) => {
                  const isRowSelected = row.id === selectedRowId;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedRowId(row.id)}
                      className={`cursor-pointer transition-colors ${
                        isRowSelected
                          ? 'bg-[var(--dao-accent-secondary-soft)]'
                          : 'hover:bg-[var(--dao-surface-hover)]/50'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium text-[var(--dao-text-primary)]">{row.name}</div>
                        <div className="font-hanzi text-xs text-[var(--dao-text-muted)]">{row.hanzi}</div>
                      </td>
                      <td className="py-3 px-3 text-xs text-[var(--dao-text-secondary)]">{row.book}</td>
                      <td className="py-3 px-3 text-xs text-[var(--dao-accent-secondary)]">{row.grade}</td>
                      <td className="py-3 px-3 text-xs text-[var(--dao-text-secondary)]">
                        {row.modifierLabel}
                      </td>
                      <td className="py-3 px-3 text-xs font-data text-right text-[var(--dao-text-primary)]">
                        {row.gateRequirement}
                      </td>
                      <td className="py-3 px-3">
                        <SealLabel
                          tone={
                            row.status === 'Active'
                              ? 'jade'
                              : row.status === 'Learned'
                                ? 'bronze'
                                : 'neutral'
                          }
                        >
                          {row.status}
                        </SealLabel>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <DaoButton
                          size="sm"
                          variant="subtle"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInspectManual(row);
                          }}
                        >
                          Inspect
                        </DaoButton>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </OrnamentalFrame>

      {/* Modal Dialog */}
      <DaoDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalManual.name}
        subtitle={`${modalManual.hanzi} · ${modalManual.book} Book · ${modalManual.grade} Grade`}
        footer={
          <>
            <DaoButton variant="subtle" onClick={() => setModalOpen(false)}>
              Close
            </DaoButton>
            <DaoButton
              variant={modalManual.status === 'Locked' ? 'locked' : 'primary'}
              onClick={() => setModalOpen(false)}
            >
              {modalManual.status === 'Locked' ? 'Requires More Gates' : 'Confirm Selection'}
            </DaoButton>
          </>
        }
      >
        <p className="leading-relaxed">
          {modalManual.book} manuals shape how your cultivator manages spiritual energy rather than acting as simple flat multipliers.
        </p>
        <div className="grid grid-cols-2 gap-3 p-3.5 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)]">
          <div>
            <div className="text-xs text-[var(--dao-text-muted)]">Primary Modifier</div>
            <div className="font-data text-sm text-[var(--dao-accent-primary)] mt-0.5">
              {modalManual.modifierLabel}
            </div>
          </div>
          <div>
            <div className="text-xs text-[var(--dao-text-muted)]">Gate Prerequisite</div>
            <div className="font-data text-sm text-[var(--dao-text-primary)] mt-0.5">
              {modalManual.gateRequirement} Open Gates
            </div>
          </div>
        </div>
        <div className="p-3 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] text-xs">
          <span className="font-medium text-[var(--dao-accent-secondary)]">Strategic Trade-off: </span>
          {modalManual.tradeoff}
        </div>
      </DaoDialog>
    </div>
  );
}
