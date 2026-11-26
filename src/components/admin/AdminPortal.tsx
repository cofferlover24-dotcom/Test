import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Download,
  FileText,
  FastForward,
  Layers,
  LayoutGrid,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { UPDATED_GDD_META, UPDATED_GDD_SECTIONS } from '../../data/updatedGddData';
import { SOLAR_TERMS } from '../../data/gameContentData';
import type { DaoThemeId, PlayerCharacter } from '../../game/cultivationEngine';
import { downloadFullCodexMarkdown } from '../../utils/codexMarkdownExport';
import { Part1Identity } from '../Part1Identity';
import { Part2VisualSystem } from '../Part2VisualSystem';
import { Part3ComponentLibrary } from '../Part3ComponentLibrary';
import { Part4LayoutSystem } from '../Part4LayoutSystem';
import { Part5UxGuidelines } from '../Part5UxGuidelines';
import { Part7TokensSpec } from '../Part7TokensSpec';
import { DaoButton, OrnamentalFrame, SectionHeader, SealLabel } from '../DaoPrimitives';

type AdminTab = 'gdd' | 'design-spec' | 'director';
type DesignPartId = 'part1' | 'part2' | 'part3' | 'part4' | 'part5' | 'part7';

interface AdminPortalProps {
  theme: DaoThemeId;
  onSelectTheme: (theme: DaoThemeId) => void;
  character: PlayerCharacter;
  heavenSealPct: number;
  solarTermIndex: number;
  onSetHeavenSeal: (pct: number) => void;
  onSetSolarTermIndex: (idx: number) => void;
  onCompleteAllTimersNow: () => void;
  onGrantResources: (qi: number, insight: number, stones: number) => void;
  onResetDailyPractice: () => void;
  onResetCharacter: () => void;
  onExitToPlayer: () => void;
}

export function AdminPortal({
  theme,
  onSelectTheme,
  character,
  heavenSealPct,
  solarTermIndex,
  onSetHeavenSeal,
  onSetSolarTermIndex,
  onCompleteAllTimersNow,
  onGrantResources,
  onResetDailyPractice,
  onResetCharacter,
  onExitToPlayer,
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('gdd');
  const [activeGddId, setActiveGddId] = useState<string>(UPDATED_GDD_SECTIONS[0].id);
  const [activeDesignPart, setActiveDesignPart] = useState<DesignPartId>('part1');
  const [codexExported, setCodexExported] = useState(false);

  const handleDownloadCodex = () => {
    downloadFullCodexMarkdown();
    setCodexExported(true);
    window.setTimeout(() => setCodexExported(false), 3000);
  };

  const selectedGddSection =
    UPDATED_GDD_SECTIONS.find((s) => s.id === activeGddId) ?? UPDATED_GDD_SECTIONS[0];

  const designParts: {
    id: DesignPartId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'part1', label: 'Part 1 · Identity', icon: Sparkles },
    { id: 'part2', label: 'Part 2 · Visual System', icon: Palette },
    { id: 'part3', label: 'Part 3 · Components', icon: Layers },
    { id: 'part4', label: 'Part 4 · Layout', icon: LayoutGrid },
    { id: 'part5', label: 'Part 5 · UX Guidelines', icon: BookOpen },
    { id: 'part7', label: 'Part 7 · Tokens & Specs', icon: Code2 },
  ];

  return (
    <div className="space-y-6">
      {/* Restricted Admin Banner */}
      <OrnamentalFrame variant="highlighted" className="border-[var(--dao-accent-secondary)]">
        <div className="flex flex-col gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[var(--dao-accent-secondary)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--dao-accent-secondary)]">
                Admin Access Only · Internal Specifications & Director Console
              </span>
            </div>
            <h1 className="font-display text-xl md:text-2xl font-semibold text-[var(--dao-text-primary)]">
              DAO Internal Vault
            </h1>
            <p className="text-xs text-[var(--dao-text-secondary)]">
              This workspace is hidden from normal players. Contains the updated GDD system, UI/UX design specification, and live World Director controls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <DaoButton
              size="sm"
              selected={activeTab === 'gdd'}
              onClick={() => setActiveTab('gdd')}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Updated GDD
            </DaoButton>
            <DaoButton
              size="sm"
              selected={activeTab === 'design-spec'}
              onClick={() => setActiveTab('design-spec')}
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              UI/UX Spec
            </DaoButton>
            <DaoButton
              size="sm"
              selected={activeTab === 'director'}
              onClick={() => setActiveTab('director')}
            >
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              World Director
            </DaoButton>
            <DaoButton size="sm" variant="secondary" onClick={handleDownloadCodex}>
              {codexExported ? (
                <Check className="w-3.5 h-3.5 text-[var(--dao-accent-primary)]" aria-hidden="true" />
              ) : (
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {codexExported ? 'Exported .md' : 'Download Codex (.md)'}
            </DaoButton>
            <DaoButton size="sm" variant="primary" onClick={onExitToPlayer}>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Exit to Player View
            </DaoButton>
          </div>
        </div>
      </OrnamentalFrame>

      {/* TAB 1: UPDATED GDD MASTER SYSTEM */}
      {activeTab === 'gdd' && (
        <div className="space-y-6">
          <OrnamentalFrame variant="compact">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-display text-base font-semibold text-[var(--dao-text-primary)]">
                  {UPDATED_GDD_META.title}
                </div>
                <div className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                  {UPDATED_GDD_META.author} · {UPDATED_GDD_META.date} · {UPDATED_GDD_META.genre}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <SealLabel tone="bronze">{UPDATED_GDD_META.serverModel}</SealLabel>
                <SealLabel tone="jade">Cosmetic-Only F2P</SealLabel>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-[var(--dao-border)] text-xs text-[var(--dao-text-muted)]">
              Rule: {UPDATED_GDD_META.monetizationRule}
            </div>
          </OrnamentalFrame>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-2">
              {UPDATED_GDD_SECTIONS.map((section) => {
                const active = section.id === selectedGddSection.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveGddId(section.id)}
                    className={`w-full text-left rounded-[6px] border px-4 py-3 transition-colors flex items-center justify-between gap-2 ${
                      active
                        ? 'border-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-text-primary)]'
                        : 'border-[var(--dao-border)] bg-[var(--dao-surface)] text-[var(--dao-text-secondary)] hover:bg-[var(--dao-surface-hover)]'
                    }`}
                  >
                    <span className="text-xs font-medium">{section.title}</span>
                    <span className="font-hanzi text-xs text-[var(--dao-text-muted)] shrink-0">
                      {section.hanzi}
                    </span>
                  </button>
                );
              })}
            </div>

            <OrnamentalFrame variant="highlighted" className="lg:col-span-8 space-y-5">
              <SectionHeader
                title={selectedGddSection.title}
                hanzi={selectedGddSection.hanzi}
                subtitle={selectedGddSection.summary}
              />

              {selectedGddSection.diagramImage && (
                <figure className="space-y-2 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] p-3">
                  <img
                    src={selectedGddSection.diagramImage.src}
                    alt={selectedGddSection.diagramImage.alt}
                    className="w-full max-h-[540px] object-contain mx-auto rounded-[4px]"
                  />
                  <figcaption className="text-[11px] text-[var(--dao-text-muted)] text-center">
                    {selectedGddSection.diagramImage.caption}
                  </figcaption>
                </figure>
              )}

              {selectedGddSection.bullets && (
                <ul className="space-y-2 text-sm text-[var(--dao-text-secondary)]">
                  {selectedGddSection.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-[5px] border border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] px-3.5 py-2.5 leading-relaxed"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {selectedGddSection.tables?.map((tbl) => (
                <div key={tbl.caption} className="space-y-2">
                  <div className="text-xs font-semibold text-[var(--dao-accent-secondary)]">
                    {tbl.caption}
                  </div>
                  <div className="overflow-x-auto rounded-[6px] border border-[var(--dao-border)]">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[var(--dao-bg-secondary)] border-b border-[var(--dao-border)]">
                          {tbl.headers.map((h) => (
                            <th
                              key={h}
                              className="px-3 py-2 font-semibold text-[var(--dao-text-primary)] whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b border-[var(--dao-border)]/60 last:border-b-0 bg-[var(--dao-surface)]"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-3 py-2 text-[var(--dao-text-secondary)] align-top"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </OrnamentalFrame>
          </div>
        </div>
      )}

      {/* TAB 2: UI/UX DESIGN SPECIFICATION (Parts 1-5 & 7) */}
      {activeTab === 'design-spec' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {designParts.map((part) => {
              const Icon = part.icon;
              return (
                <DaoButton
                  key={part.id}
                  size="sm"
                  selected={activeDesignPart === part.id}
                  onClick={() => setActiveDesignPart(part.id)}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {part.label}
                </DaoButton>
              );
            })}
          </div>

          {activeDesignPart === 'part1' && (
            <Part1Identity onExplorePrototype={onExitToPlayer} />
          )}
          {activeDesignPart === 'part2' && (
            <Part2VisualSystem activeTheme={theme} onSelectTheme={onSelectTheme} />
          )}
          {activeDesignPart === 'part3' && <Part3ComponentLibrary />}
          {activeDesignPart === 'part4' && <Part4LayoutSystem />}
          {activeDesignPart === 'part5' && <Part5UxGuidelines />}
          {activeDesignPart === 'part7' && <Part7TokensSpec activeTheme={theme} />}
        </div>
      )}

      {/* TAB 3: WORLD DIRECTOR TUNING CONSOLE */}
      {activeTab === 'director' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <OrnamentalFrame className="space-y-4">
            <SectionHeader
              title="World Clock & Solar Terms"
              hanzi="天时调度"
              subtitle="Simulate server-wide Epoch changes and Solar Term modifiers."
            />

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--dao-text-secondary)]">Heaven Seal Integrity</span>
                <span className="font-data text-[var(--dao-accent-secondary)] font-semibold">
                  {heavenSealPct}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={heavenSealPct}
                onChange={(e) => onSetHeavenSeal(Number(e.target.value))}
                aria-label="Adjust Heaven Seal integrity percentage"
                className="w-full accent-[var(--dao-accent-secondary)]"
              />

              <div className="pt-2 space-y-1.5">
                <label
                  htmlFor="admin-solar-term"
                  className="block text-xs font-medium text-[var(--dao-text-secondary)]"
                >
                  Active Solar Term
                </label>
                <select
                  id="admin-solar-term"
                  value={solarTermIndex}
                  onChange={(e) => onSetSolarTermIndex(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-[6px] border border-[var(--dao-border-strong)] bg-[var(--dao-bg-secondary)] text-[var(--dao-text-primary)]"
                >
                  {SOLAR_TERMS.map((term, idx) => (
                    <option key={term.id} value={idx}>
                      {term.name} — {term.modifier}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </OrnamentalFrame>

          <OrnamentalFrame className="space-y-4">
            <SectionHeader
              title="QA & Balance Overrides"
              hanzi="测试权柄"
              subtitle={`Active Cultivator: ${character.name} · Realm ${character.realmIndex} Stage ${character.subStage}`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <DaoButton variant="primary" onClick={onCompleteAllTimersNow}>
                <FastForward className="w-4 h-4" aria-hidden="true" />
                Finish Active Timers
              </DaoButton>
              <DaoButton variant="secondary" onClick={() => onGrantResources(250, 40, 120)}>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Grant +250 Qi / +120 Stones
              </DaoButton>
              <DaoButton variant="secondary" onClick={onResetDailyPractice}>
                Reset Daily Practice
              </DaoButton>
              <DaoButton variant="danger" onClick={onResetCharacter}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset Player Save
              </DaoButton>
            </div>
          </OrnamentalFrame>
        </div>
      )}
    </div>
  );
}
