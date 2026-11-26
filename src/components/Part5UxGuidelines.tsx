import React from 'react';
import { OrnamentalFrame, SectionHeader } from './DaoPrimitives';

const UX_PILLARS = [
  {
    code: '01',
    title: 'Navigation Principles',
    hanzi: '径路明晰',
    summary:
      'Keep the four core game pillars (Meditate, Sect, Wilds, Duels) persistently reachable within one click. Secondary utilities like Inventory or Settings open inside contextual side panels or sub-tabs without replacing the primary shell.',
  },
  {
    code: '02',
    title: 'Information Hierarchy',
    hanzi: '主次分明',
    summary:
      'Every screen establishes one unmistakable focal point—such as the interactive Dantian core in Meditate or the hex map in Wilds—while pairing tabular figures with concise prose labels.',
  },
  {
    code: '03',
    title: 'Interaction Behavior',
    hanzi: '应手而动',
    summary:
      'Mode selectors (Gather vs Refine) strictly set cultivation posture; clicking the Dantian executes the action. Routine UI feedback settles within 150ms using compositor-safe transforms.',
  },
  {
    code: '04',
    title: 'Feedback Mechanisms',
    hanzi: '澄明回响',
    summary:
      'Every meaningful cycle returns clear state feedback: Raw Qi added, pressure throttling band, Core Qi refined, thermal/dross dissipation, or asynchronous duel exchange logs.',
  },
  {
    code: '05',
    title: 'Accessibility & Contrast',
    hanzi: '朗然可读',
    summary:
      'Maintain >= 4.5:1 contrast for body copy, visible bronze focus rings, 40px+ touch targets, and explicit text/icon pairings alongside color so state is never hue-only.',
  },
  {
    code: '06',
    title: 'Information Density',
    hanzi: '繁而不乱',
    summary:
      'Support deep PBBG progression layers (12 meridians, 3 technique books, 7 combat attributes) through progressive disclosure—accordions, detail drawers, and compact tabular rows.',
  },
];

export function Part5UxGuidelines() {
  return (
    <div className="space-y-8">
      <OrnamentalFrame variant="highlighted">
        <SectionHeader
          indexLabel="Part 5 · User Experience Guidelines"
          title="Functional Elegance Across Extended Play"
          hanzi="道器合一"
          subtitle="Operational standards ensuring DAO remains calm, legible, and responsive whether the player is performing rapid Dantian clicks or auditing twelve meridians."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {UX_PILLARS.map((item) => (
            <div
              key={item.code}
              className="p-4 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-data text-xs text-[var(--dao-accent-secondary)]">
                    Principle {item.code}
                  </span>
                  <span className="font-hanzi text-xs text-[var(--dao-text-muted)]">
                    {item.hanzi}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-[var(--dao-text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </OrnamentalFrame>

      <OrnamentalFrame>
        <SectionHeader
          indexLabel="5.2 Consistency Standards"
          title="Cross-Screen Behavioral Contract"
          hanzi="常法守则"
        />
        <div className="overflow-x-auto border border-[var(--dao-border)] rounded-[6px]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-xs text-[var(--dao-text-muted)]">
                <th className="py-2.5 px-4 font-medium">Dimension</th>
                <th className="py-2.5 px-4 font-medium">Standard Rule</th>
                <th className="py-2.5 px-4 font-medium">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--dao-border)] text-xs">
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Tabular Numbers</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">
                  Use JetBrains Mono + `tabular-nums` for all Qi, timers, and combat stats
                </td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">
                  Prevents horizontal jitter during real-time passive cultivation ticks
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Ornamental Restraint</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">
                  Corner brackets and bronze highlights reserved for focal anchors
                </td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">
                  Preserves visual hierarchy and avoids fatigue in multi-hour sessions
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Non-Destructive Failure</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">
                  Show clear prerequisite blockers & non-punitive feedback banners
                </td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">
                  Builds trust in server-authoritative timers and breakthrough gates
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Progressive Disclosure</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">
                  Collapse secondary formulas and 12-meridian sub-details by default
                </td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">
                  Keeps primary gameplay loops immediate without hiding depth
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </OrnamentalFrame>
    </div>
  );
}
