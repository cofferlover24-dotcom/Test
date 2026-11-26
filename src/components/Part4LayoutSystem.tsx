import React, { useState } from 'react';
import { OrnamentalFrame, SealLabel, SectionHeader } from './DaoPrimitives';

type PatternId =
  | 'two-column'
  | 'three-column'
  | 'sidebar-table'
  | 'modular-grid'
  | 'master-detail'
  | 'expandable-info';

const PATTERNS: {
  id: PatternId;
  title: string;
  hanzi: string;
  useCase: string;
  guidance: string;
}[] = [
  {
    id: 'two-column',
    title: 'Two-Column Layout',
    hanzi: '双栏并置',
    useCase: 'Meditate (Dantian focal core + supporting progression & refinement ledger)',
    guidance: 'Assign 60–65% width to the primary interactive anchor and 35–40% to contextual readouts.',
  },
  {
    id: 'three-column',
    title: 'Three-Column Layout',
    hanzi: '三仪分列',
    useCase: 'Wilds exploration & Sect archives (Categories · Active Canvas · Contextual Detail)',
    guidance: 'Keep left categories <= 220px and right detail drawer collapsible on smaller viewports.',
  },
  {
    id: 'sidebar-table',
    title: 'Sidebar + Data Table',
    hanzi: '典籍名录',
    useCase: 'Technique libraries, inventory registries, market listings, and sect rosters',
    guidance: 'Anchor filters in a calm left column or top bar; keep row heights 40–44px with tabular numbers.',
  },
  {
    id: 'modular-grid',
    title: 'Modular Grid',
    hanzi: '十二方阵',
    useCase: 'Twelve Meridians matrix, equipment slots, and sect facility overviews',
    guidance: 'Enforce uniform cell proportions and clear state labels instead of nested borders.',
  },
  {
    id: 'master-detail',
    title: 'Master-Detail Layout',
    hanzi: '主从详览',
    useCase: 'Duel history logs, quest journals, and crafting recipe inspection',
    guidance: 'Clicking a list entry updates the detail pane in-place without full-page navigation.',
  },
  {
    id: 'expandable-info',
    title: 'Expandable Information',
    hanzi: '层序展开',
    useCase: 'Breakthrough prerequisites, refinement dissipation math, and secondary stats',
    guidance: 'Keep primary screens clean by collapsing secondary calculations until requested.',
  },
];

export function Part4LayoutSystem() {
  const [selectedPattern, setSelectedPattern] = useState<PatternId>('two-column');
  const active = PATTERNS.find((p) => p.id === selectedPattern) ?? PATTERNS[0];

  return (
    <div className="space-y-8">
      <OrnamentalFrame variant="highlighted">
        <SectionHeader
          indexLabel="Part 4 · Layout System & Architecture"
          title="Shell Topology & Reusable Layout Patterns"
          hanzi="宇室格局"
          subtitle="DAO borrows structural discipline—persistent navigation rail, uncluttered header bar, and modular workspace grids—adapted for cultivation complexity."
        />

        {/* Pattern Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PATTERNS.map((pattern) => (
            <button
              key={pattern.id}
              type="button"
              onClick={() => setSelectedPattern(pattern.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-[6px] border whitespace-nowrap shrink-0 transition-colors ${
                selectedPattern === pattern.id
                  ? 'border-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-text-primary)]'
                  : 'border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
              }`}
            >
              {pattern.title}
            </button>
          ))}
        </div>

        {/* Live Structural Wireframe Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 flex flex-col justify-between p-4 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)]">
                  {active.title}
                </h3>
                <SealLabel tone="bronze">{active.hanzi}</SealLabel>
              </div>
              <div>
                <div className="text-xs font-medium text-[var(--dao-text-muted)] mb-1">
                  Primary DAO Application
                </div>
                <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
                  {active.useCase}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-[var(--dao-text-muted)] mb-1">
                  Spacing & Density Rule
                </div>
                <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
                  {active.guidance}
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[var(--dao-border)] text-xs font-data text-[var(--dao-text-muted)]">
              Gutter: 24px desktop · 16px mobile
            </div>
          </div>

          <div className="lg:col-span-8 p-4 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] min-h-[250px] flex flex-col">
            <div className="text-[11px] font-data text-[var(--dao-text-muted)] mb-3 flex items-center justify-between">
              <span>Structural Blueprint · {active.title}</span>
              <span>1280px Max Workspace</span>
            </div>

            {selectedPattern === 'two-column' && (
              <div className="grid grid-cols-12 gap-3 flex-1">
                <div className="col-span-7 rounded-[4px] border border-[var(--dao-accent-primary)]/50 bg-[var(--dao-accent-primary-soft)] p-4 flex flex-col justify-between">
                  <span className="text-xs font-medium text-[var(--dao-text-primary)]">Primary Focal Zone (7/12)</span>
                  <span className="text-xs text-[var(--dao-text-secondary)]">Interactive Dantian Core / Hex Map</span>
                </div>
                <div className="col-span-5 rounded-[4px] border border-[var(--dao-border-strong)] bg-[var(--dao-surface)] p-4 flex flex-col justify-between">
                  <span className="text-xs font-medium text-[var(--dao-text-primary)]">Supporting Column (5/12)</span>
                  <span className="text-xs text-[var(--dao-text-secondary)]">Meters, Active Techniques, Breakthrough Gate</span>
                </div>
              </div>
            )}

            {selectedPattern === 'three-column' && (
              <div className="grid grid-cols-12 gap-3 flex-1">
                <div className="col-span-3 rounded-[4px] border border-[var(--dao-border-strong)] bg-[var(--dao-surface)] p-3 text-xs text-[var(--dao-text-secondary)]">
                  Categories (3/12)
                </div>
                <div className="col-span-6 rounded-[4px] border border-[var(--dao-accent-primary)]/50 bg-[var(--dao-accent-primary-soft)] p-3 text-xs text-[var(--dao-text-primary)]">
                  Main Content Canvas (6/12)
                </div>
                <div className="col-span-3 rounded-[4px] border border-[var(--dao-accent-secondary)]/50 bg-[var(--dao-accent-secondary-soft)] p-3 text-xs text-[var(--dao-text-secondary)]">
                  Context Drawer (3/12)
                </div>
              </div>
            )}

            {selectedPattern === 'sidebar-table' && (
              <div className="grid grid-cols-12 gap-3 flex-1">
                <div className="col-span-3 rounded-[4px] border border-[var(--dao-border-strong)] bg-[var(--dao-surface)] p-3 space-y-2 text-xs text-[var(--dao-text-secondary)]">
                  <div className="font-medium text-[var(--dao-text-primary)]">Filters</div>
                  <div className="h-5 rounded bg-[var(--dao-bg-secondary)]" />
                  <div className="h-5 rounded bg-[var(--dao-bg-secondary)]" />
                  <div className="h-5 rounded bg-[var(--dao-bg-secondary)]" />
                </div>
                <div className="col-span-9 rounded-[4px] border border-[var(--dao-border-strong)] bg-[var(--dao-surface)] p-3 space-y-2 text-xs">
                  <div className="h-6 rounded bg-[var(--dao-bg-secondary)] px-2 flex items-center text-[var(--dao-text-muted)]">
                    Table Header · Tabular Metrics
                  </div>
                  <div className="h-7 rounded border border-[var(--dao-border)]" />
                  <div className="h-7 rounded border border-[var(--dao-accent-secondary)]/50 bg-[var(--dao-accent-secondary-soft)]" />
                  <div className="h-7 rounded border border-[var(--dao-border)]" />
                </div>
              </div>
            )}

            {selectedPattern === 'modular-grid' && (
              <div className="grid grid-cols-4 gap-2.5 flex-1">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`rounded-[4px] border p-2.5 text-xs flex flex-col justify-between ${
                      idx < 3
                        ? 'border-[var(--dao-accent-primary)]/50 bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)]'
                        : 'border-[var(--dao-border-strong)] bg-[var(--dao-surface)] text-[var(--dao-text-muted)]'
                    }`}
                  >
                    <span>Node {idx + 1}</span>
                    <span className="font-data text-[10px]">{idx < 3 ? 'OPEN' : 'SEALED'}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedPattern === 'master-detail' && (
              <div className="grid grid-cols-12 gap-3 flex-1">
                <div className="col-span-5 space-y-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className={`p-3 rounded-[4px] border text-xs ${
                        item === 1
                          ? 'border-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-text-primary)]'
                          : 'border-[var(--dao-border)] bg-[var(--dao-surface)] text-[var(--dao-text-muted)]'
                      }`}
                    >
                      Record #{item} · Duel / Quest Entry
                    </div>
                  ))}
                </div>
                <div className="col-span-7 rounded-[4px] border border-[var(--dao-border-strong)] bg-[var(--dao-surface)] p-4 text-xs text-[var(--dao-text-secondary)]">
                  Selected Entry Full Breakdown & Action Controls
                </div>
              </div>
            )}

            {selectedPattern === 'expandable-info' && (
              <div className="space-y-2.5 flex-1">
                <div className="p-3 rounded-[4px] border border-[var(--dao-accent-primary)]/50 bg-[var(--dao-surface)] text-xs">
                  <div className="font-medium text-[var(--dao-text-primary)] mb-1">
                    Expanded Section · Refinement Breakdown
                  </div>
                  <div className="text-[var(--dao-text-secondary)]">
                    Secondary metrics stay hidden until the cultivator expands the ledger.
                  </div>
                </div>
                <div className="p-3 rounded-[4px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-muted)]">
                  Collapsed Section · Meridian Gate Prerequisites
                </div>
                <div className="p-3 rounded-[4px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-muted)]">
                  Collapsed Section · Historical Cycle Log
                </div>
              </div>
            )}
          </div>
        </div>
      </OrnamentalFrame>

      {/* Shell Architecture & Responsive Rules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <OrnamentalFrame variant="compact">
          <div className="text-xs font-medium text-[var(--dao-accent-secondary)] mb-1">
            Main Navigation Rail
          </div>
          <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
            248px / 68px Collapsible
          </h3>
          <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
            Houses the four primary game pillars (Meditate, Sect, Wilds, Duels) and compact secondary links without cluttering the header.
          </p>
        </OrnamentalFrame>

        <OrnamentalFrame variant="compact">
          <div className="text-xs font-medium text-[var(--dao-accent-primary)] mb-1">
            Top Information Bar
          </div>
          <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
            56px Global Context
          </h3>
          <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
            Displays cultivator realm/title, Spirit Stones, active theme/utility controls, and contextual side panel toggle on one clean line.
          </p>
        </OrnamentalFrame>

        <OrnamentalFrame variant="compact">
          <div className="text-xs font-medium text-[var(--dao-info)] mb-1">
            Responsive Reflow
          </div>
          <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
            1440px → 390px Mobile
          </h3>
          <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
            Desktop 2- and 3-column splits stack cleanly on mobile; the side rail becomes a slide-out drawer with zero horizontal overflow.
          </p>
        </OrnamentalFrame>
      </div>
    </div>
  );
}
