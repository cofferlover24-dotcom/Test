import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PALETTE_THEMES, TOKEN_SPEC_JSON } from '../data/designSystemData';
import type { DaoThemeId } from '../game/cultivationEngine';
import { DaoButton, OrnamentalFrame, SectionHeader } from './DaoPrimitives';

export function Part7TokensSpec({ activeTheme }: { activeTheme: DaoThemeId }) {
  const [copiedBlock, setCopiedBlock] = useState<'css' | 'json' | null>(null);
  const currentPalette = PALETTE_THEMES.find((t) => t.id === activeTheme) ?? PALETTE_THEMES[0];

  const cssTokenSnippet = `:root[data-theme="${currentPalette.id}"] {\n${currentPalette.swatches
    .map((s) => `  ${s.token}: ${s.hex}; /* ${s.role} */`)
    .join('\n')}\n  --dao-font-display: "Cinzel", "Noto Serif SC", Georgia, serif;\n  --dao-font-body: "Plus Jakarta Sans", sans-serif;\n  --dao-font-data: "JetBrains Mono", monospace;\n  --dao-radius-panel: 6px;\n  --dao-radius-modal: 8px;\n  --dao-nav-rail: 248px;\n  --dao-topbar-height: 56px;\n}`;

  const jsonTokenSnippet = JSON.stringify(
    {
      ...TOKEN_SPEC_JSON,
      activePalette: currentPalette.id,
      colors: Object.fromEntries(currentPalette.swatches.map((s) => [s.token, s.hex])),
    },
    null,
    2,
  );

  const handleCopy = (kind: 'css' | 'json', content: string) => {
    navigator.clipboard?.writeText(content);
    setCopiedBlock(kind);
    setTimeout(() => setCopiedBlock(null), 1600);
  };

  return (
    <div className="space-y-8">
      <OrnamentalFrame variant="highlighted">
        <SectionHeader
          indexLabel="Part 7 · Design Tokens & Implementation Reference"
          title="Developer Specification & Variables"
          hanzi="尺度规制"
          subtitle="Production-ready CSS variables, layout measurements, radius values, and component dimensions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--dao-text-primary)]">
                CSS Custom Properties ({currentPalette.name})
              </span>
              <DaoButton
                size="sm"
                variant="secondary"
                onClick={() => handleCopy('css', cssTokenSnippet)}
              >
                {copiedBlock === 'css' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--dao-success)]" aria-hidden="true" />
                    Copied CSS
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy CSS
                  </>
                )}
              </DaoButton>
            </div>
            <pre className="p-4 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] text-xs font-data text-[var(--dao-text-secondary)] overflow-x-auto leading-relaxed">
              {cssTokenSnippet}
            </pre>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--dao-text-primary)]">
                JSON Design Token Manifest
              </span>
              <DaoButton
                size="sm"
                variant="secondary"
                onClick={() => handleCopy('json', jsonTokenSnippet)}
              >
                {copiedBlock === 'json' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--dao-success)]" aria-hidden="true" />
                    Copied JSON
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy JSON
                  </>
                )}
              </DaoButton>
            </div>
            <pre className="p-4 rounded-[6px] border border-[var(--dao-border)] bg-[var(--dao-bg-primary)] text-xs font-data text-[var(--dao-text-secondary)] overflow-x-auto leading-relaxed max-h-[340px]">
              {jsonTokenSnippet}
            </pre>
          </div>
        </div>
      </OrnamentalFrame>

      {/* Component Dimensions & Measurements Table */}
      <OrnamentalFrame>
        <SectionHeader
          indexLabel="7.2 Component Dimensions & Layout Specs"
          title="Reference Measurements"
          hanzi="器物尺寸"
        />
        <div className="overflow-x-auto border border-[var(--dao-border)] rounded-[6px]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--dao-border)] bg-[var(--dao-bg-secondary)] text-[var(--dao-text-muted)]">
                <th className="py-2.5 px-4 font-medium">Element</th>
                <th className="py-2.5 px-4 font-medium">Dimensions / Token</th>
                <th className="py-2.5 px-4 font-medium">Border & Radius</th>
                <th className="py-2.5 px-4 font-medium">Implementation Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--dao-border)]">
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Primary Nav Rail</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">248px / 68px</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px right border · 0px radius</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">Collapses to drawer below 1024px</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Top Info Bar</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">56px height</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px bottom border</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">Single-line items; max 3 utility groups</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Information Panel</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">20–24px padding</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px hairline · 6px radius</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">Optional subtle corner brackets on focal cards</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Interactive Button</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">36–40px height</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px border · 6px radius</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">`px-4 py-2` horizontal = 2× vertical padding</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Data Table Row</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">42–48px height</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px bottom divider</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">Right-align numeric columns with tabular-nums</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[var(--dao-text-primary)]">Modal Dialog</td>
                <td className="py-3 px-4 font-data text-[var(--dao-accent-secondary)]">max-w-xl (576px)</td>
                <td className="py-3 px-4 text-[var(--dao-text-secondary)]">1px ornament · 8px radius</td>
                <td className="py-3 px-4 text-[var(--dao-text-muted)]">Escape key dismiss + explicit header close</td>
              </tr>
            </tbody>
          </table>
        </div>
      </OrnamentalFrame>
    </div>
  );
}
