import React from 'react';
import { OrnamentalFrame, SectionHeader } from './DaoPrimitives';

export function Part1Identity({
  onExplorePrototype,
}: {
  onExplorePrototype: () => void;
}) {
  return (
    <div className="space-y-8">
      {/* Hero Identity Banner using generated shan-shui ink mountain backdrop */}
      <div className="relative overflow-hidden rounded-[6px] border border-[var(--dao-border-ornament)] bg-[var(--dao-bg-secondary)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-[var(--dao-accent-secondary)] font-medium tracking-wider">
                <span>Part 1 · Design Identity</span>
                <span aria-hidden="true">·</span>
                <span className="font-hanzi">道法自然 · 雅致灵境</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-[var(--dao-text-primary)] leading-tight [text-wrap:balance]">
                Ancient Eastern Identity. Modern Interface Architecture.
              </h1>
              <p className="text-sm md:text-base text-[var(--dao-text-secondary)] leading-relaxed max-w-2xl">
                DAO is a persistent cultivation world spanning meditation, sects, wilderness exploration, and martial duels. Its interface inherits structural discipline, compact navigation, and modular density while replacing industrial command-terminal aesthetics with refined ink, dark jade, and antique bronze craftsmanship.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExplorePrototype}
                className="px-4 py-2 text-sm font-medium rounded-[6px] bg-[var(--dao-accent-primary)] text-[#F6F4EC] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                Open Interactive Game Shell
              </button>
              <span className="text-xs text-[var(--dao-text-muted)]">
                Hybrid Eastern Fantasy · 60-30-10 Contrast Discipline · Zero Ornament Bloat
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[300px] border-t lg:border-t-0 lg:border-l border-[var(--dao-border)] bg-[var(--dao-bg-primary)] overflow-hidden">
            <img
              src="/src/assets/images/dao_ink_mountain_backdrop_1795602900456.jpg"
              alt="Misty emerald-jade Chinese mountain peaks emerging from dark ink fog"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-right scale-[1.42] origin-right opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[var(--dao-bg-secondary)] via-[var(--dao-bg-secondary)]/20 to-transparent lg:w-28"
            />
          </div>
        </div>
      </div>

      {/* Three Hybrid Influences */}
      <div>
        <SectionHeader
          indexLabel="1.1 Visual Philosophy"
          title="Three Hybrid Visual Influences"
          hanzi="三源合流"
          subtitle="Every surface balances atmospheric immersion with immediate legibility for long-form browser play."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <OrnamentalFrame variant="jade">
            <div className="text-xs font-medium text-[var(--dao-accent-primary)] mb-1.5">
              Pillar I · Atmosphere
            </div>
            <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
              Dark Eastern Fantasy
            </h3>
            <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
              Deep ink-obsidian and shadowed jade canvases prevent eye strain across extended cultivation sessions while elevating subtle bronze and celadon spiritual accents.
            </p>
          </OrnamentalFrame>

          <OrnamentalFrame variant="highlighted">
            <div className="text-xs font-medium text-[var(--dao-accent-secondary)] mb-1.5">
              Pillar II · Craftsmanship
            </div>
            <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
              Classical Chinese Art
            </h3>
            <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
              Selective references to shan-shui ink mist, bronze astrolabe joinery, seal typography, and carved jade rings—used sparingly as anchors rather than noisy wallpaper.
            </p>
          </OrnamentalFrame>

          <OrnamentalFrame>
            <div className="text-xs font-medium text-[var(--dao-info)] mb-1.5">
              Pillar III · Ergonomics
            </div>
            <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
              Modern Game Interface
            </h3>
            <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
              Predictable navigation rails, tabular numerals for Qi rates and timers, flat single-elevation panels, and progressive disclosure through accordions and side drawers.
            </p>
          </OrnamentalFrame>
        </div>
      </div>

      {/* Structural Evolution vs Rejections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrnamentalFrame>
          <SectionHeader
            title="Architectural Inheritance"
            hanzi="法度传承"
            subtitle="Structural strengths carried forward and elevated for DAO."
          />
          <ul className="space-y-3 text-sm text-[var(--dao-text-secondary)]">
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">Compact Persistent Rail</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Left icon+label rail with collapsible desktop mode</span>
            </li>
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">Structured Header Bands</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Clean title, Chinese seal, and contextual actions</span>
            </li>
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">Modular Panel Grids</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">1-col, 2-col, 3-col, and master-detail workspaces</span>
            </li>
            <li className="flex items-start justify-between gap-3">
              <span className="font-medium text-[var(--dao-text-primary)]">Expandable Disclosure</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Accordions and collapsible side/bottom drawers</span>
            </li>
          </ul>
        </OrnamentalFrame>

        <OrnamentalFrame>
          <SectionHeader
            title="Explicit Aesthetic Guardrails"
            hanzi="去芜存菁"
            subtitle="Visual clichés deliberately excluded from DAO's identity."
          />
          <ul className="space-y-3 text-sm text-[var(--dao-text-secondary)]">
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">No Military Terminal Tropes</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Zero dashed industrial brackets, radar telemetry, or code prefixes</span>
            </li>
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">No Scroll-Overload Skeuomorphism</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Never force tables or controls onto curled paper scrolls</span>
            </li>
            <li className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--dao-border)]">
              <span className="font-medium text-[var(--dao-text-primary)]">No Excessive Gold or Neon</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Antique bronze reserved for borders and focal seals (&lt;10%)</span>
            </li>
            <li className="flex items-start justify-between gap-3">
              <span className="font-medium text-[var(--dao-text-primary)]">No Pill-Badge Clutter</span>
              <span className="text-right text-xs text-[var(--dao-text-muted)]">Quiet typographic metadata separated by · or /</span>
            </li>
          </ul>
        </OrnamentalFrame>
      </div>
    </div>
  );
}
