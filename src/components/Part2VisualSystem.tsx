import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PALETTE_THEMES } from '../data/designSystemData';
import type { DaoThemeId } from '../game/cultivationEngine';
import { DaoButton, OrnamentalFrame, SectionHeader, SealLabel } from './DaoPrimitives';

export function Part2VisualSystem({
  activeTheme,
  onSelectTheme,
}: {
  activeTheme: DaoThemeId;
  onSelectTheme: (theme: DaoThemeId) => void;
}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const currentPalette = PALETTE_THEMES.find((t) => t.id === activeTheme) ?? PALETTE_THEMES[0];

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="space-y-8">
      {/* Live Theme Explorer */}
      <OrnamentalFrame variant="highlighted">
        <SectionHeader
          indexLabel="Part 2 · Visual Design System"
          title="Color Palette Exploration & Semantic Tokens"
          hanzi="五色相济"
          subtitle="Switch themes below to preview how DAO's semantic tokens adapt across four Eastern fantasy atmospheres while maintaining 60-30-10 contrast discipline."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
          {PALETTE_THEMES.map((theme) => {
            const isSelected = theme.id === activeTheme;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme.id)}
                className={`text-left p-4 rounded-[6px] border transition-all duration-150 ${
                  isSelected
                    ? 'border-[var(--dao-accent-secondary)] bg-[var(--dao-surface)]'
                    : 'border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] hover:border-[var(--dao-border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-display text-sm font-semibold text-[var(--dao-text-primary)]">
                    {theme.name}
                  </span>
                  <span className="font-hanzi text-xs text-[var(--dao-text-muted)]">
                    {theme.hanzi}
                  </span>
                </div>
                <p className="text-xs text-[var(--dao-text-secondary)] mb-3 line-clamp-2">
                  {theme.atmosphere}
                </p>
                <div className="flex items-center gap-1.5">
                  {theme.swatches.slice(0, 5).map((sw) => (
                    <span
                      key={sw.token}
                      className="h-4 flex-1 rounded-[2px] border border-white/10"
                      style={{ backgroundColor: sw.hex }}
                      title={`${sw.label}: ${sw.hex}`}
                    />
                  ))}
                  <span className="ml-2 text-[11px] font-medium text-[var(--dao-accent-secondary)]">
                    {isSelected ? 'Active' : 'Preview'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Palette Swatch Grid */}
        <div className="pt-4 border-t border-[var(--dao-border)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)]">
                {currentPalette.name} — Semantic Token Map
              </h3>
              <p className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                {currentPalette.description}
              </p>
            </div>
            <SealLabel tone="bronze">{currentPalette.hanzi}</SealLabel>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {currentPalette.swatches.map((sw) => (
              <button
                key={sw.token}
                type="button"
                onClick={() => handleCopy(sw.hex)}
                className="flex items-center gap-3 p-3 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] hover:border-[var(--dao-border-strong)] text-left transition-colors"
              >
                <span
                  className="w-10 h-10 rounded-[4px] border border-white/15 shrink-0"
                  style={{ backgroundColor: sw.hex }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--dao-text-primary)] truncate">
                      {sw.label}
                    </span>
                    {copiedHex === sw.hex ? (
                      <Check className="w-3.5 h-3.5 text-[var(--dao-success)] shrink-0" />
                    ) : (
                      <Copy className="w-3 h-3 text-[var(--dao-text-muted)] shrink-0" />
                    )}
                  </div>
                  <div className="font-data text-[11px] text-[var(--dao-accent-secondary)] mt-0.5">
                    {sw.hex}
                  </div>
                  <div className="text-[11px] text-[var(--dao-text-muted)] truncate">
                    {sw.role}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </OrnamentalFrame>

      {/* Typography Hierarchy */}
      <OrnamentalFrame>
        <SectionHeader
          indexLabel="2.2 Typography System"
          title="Four-Role Cultivation Typographic Scale"
          hanzi="字法章度"
          subtitle="Pairing an authoritative serif display face with high-legibility UI sans, tabular monospace figures, and restrained Classical Chinese seal script."
        />
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-4 border-b border-[var(--dao-border)]">
            <div className="md:col-span-3">
              <div className="text-xs font-medium text-[var(--dao-accent-secondary)]">Display Role</div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                Cinzel · 24–36px · 600
              </div>
            </div>
            <div className="md:col-span-9">
              <div className="font-display text-2xl text-[var(--dao-text-primary)]">
                Foundation Establishment · Third Gate
              </div>
              <p className="text-xs text-[var(--dao-text-muted)] mt-1">
                Used for page titles, cultivation realms, modal headings, and major pillar banners.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-4 border-b border-[var(--dao-border)]">
            <div className="md:col-span-3">
              <div className="text-xs font-medium text-[var(--dao-accent-primary)]">Chinese Seal Accent</div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                Noto Serif SC · 14–22px · 500
              </div>
            </div>
            <div className="md:col-span-9">
              <div className="font-hanzi text-xl text-[var(--dao-text-primary)]">
                聚气凝元 · 十二正经 · 青云阁
              </div>
              <p className="text-xs text-[var(--dao-text-muted)] mt-1">
                Selective complementary anchors beside English headings—never forced onto dense functional tables.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-4 border-b border-[var(--dao-border)]">
            <div className="md:col-span-3">
              <div className="text-xs font-medium text-[var(--dao-text-primary)]">Body & Interface Prose</div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                Plus Jakarta Sans · 14–15px · 400/500
              </div>
            </div>
            <div className="md:col-span-9">
              <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed max-w-2xl">
                Refining Raw Qi through the Clear Jade Furnace increases core purity while venting thermal excess safely across opened meridian gates.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-3">
              <div className="text-xs font-medium text-[var(--dao-info)]">Numerical & Tabular Data</div>
              <div className="font-data text-[11px] text-[var(--dao-text-muted)] mt-0.5">
                JetBrains Mono · tabular-nums · 12–14px
              </div>
            </div>
            <div className="md:col-span-9 flex flex-wrap items-center gap-6 font-data text-sm text-[var(--dao-text-primary)]">
              <span>Core Qi: 420 / 600</span>
              <span>Purity: 82.4%</span>
              <span>Rate: +142.0 / min</span>
              <span>Timer: 00:14:52</span>
            </div>
          </div>
        </div>
      </OrnamentalFrame>

      {/* Spacing, Borders & Surface Treatments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrnamentalFrame>
          <SectionHeader
            title="Borders, Separators & Corner Joinery"
            hanzi="格栅线度"
            subtitle="Replacing tactical dashed frames with fine hairline geometry."
          />
          <div className="space-y-5 text-sm">
            <div>
              <div className="text-xs text-[var(--dao-text-muted)] mb-2">
                1. Ornamental Gradient Rule (Section Major Break)
              </div>
              <div className="dao-hairline-divider my-2" />
            </div>
            <div>
              <div className="text-xs text-[var(--dao-text-muted)] mb-2">
                2. Subtle Dotted Ledger Divider (Attribute & Table Row Separation)
              </div>
              <div className="dao-dotted-divider my-2" />
            </div>
            <div>
              <div className="text-xs text-[var(--dao-text-muted)] mb-2">
                3. Surface Elevation Steps (Max 1 Level Above Base Canvas)
              </div>
              <div className="grid grid-cols-3 gap-3 mt-2">
                <div className="p-3 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] text-xs">
                  Canvas (`bg-primary`)
                </div>
                <div className="p-3 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-surface)] text-xs">
                  Panel (`surface`)
                </div>
                <div className="p-3 rounded-[6px] border border-[var(--dao-border-ornament)] bg-[var(--dao-surface-elevated)] text-xs">
                  Modal (`elevated`)
                </div>
              </div>
            </div>
          </div>
        </OrnamentalFrame>

        <OrnamentalFrame>
          <SectionHeader
            title="4px Spatial Rhythm & Density Tokens"
            hanzi="疏密有致"
            subtitle="Consistent padding and radius math across modular panels."
          />
          <div className="space-y-3 text-xs">
            {[
              { token: 'space-1 (4px)', usage: 'Inline icon gaps & hairline offsets', px: 4 },
              { token: 'space-2 (8px)', usage: 'Tight control clusters & cell padding', px: 8 },
              { token: 'space-4 (16px)', usage: 'Compact panel padding & form gaps', px: 16 },
              { token: 'space-6 (24px)', usage: 'Standard card padding & grid gutters', px: 24 },
              { token: 'space-8 (32px)', usage: 'Major workspace section rhythm', px: 32 },
            ].map((row) => (
              <div
                key={row.token}
                className="flex items-center justify-between gap-4 py-2 border-b border-[var(--dao-border)] last:border-b-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-3 rounded-[2px] bg-[var(--dao-accent-primary)] shrink-0"
                    style={{ width: `${row.px * 2}px` }}
                  />
                  <span className="font-data text-[var(--dao-text-primary)]">{row.token}</span>
                </div>
                <span className="text-[var(--dao-text-muted)] text-right">{row.usage}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--dao-border)] flex items-center justify-between">
            <span className="text-xs text-[var(--dao-text-secondary)]">
              Button rule: horizontal padding = 2× vertical (`py-2 px-4`)
            </span>
            <DaoButton size="sm" variant="primary" onClick={() => handleCopy('24px')}>
              Copy Gutter
            </DaoButton>
          </div>
        </OrnamentalFrame>
      </div>
    </div>
  );
}
