import React from 'react';
import { type SolarTermInfo, CHRONICLES_CHAPTERS } from '../../data/gameContentData';
import { QiProgressBar } from '../DaoPrimitives';

export interface RumorEntry {
  id: string;
  time: string;
  source: string;
  text: string;
}

interface PlayerWorldViewProps {
  heavenSealPct: number;
  activeSolarTerm: SolarTermInfo;
  rumors: RumorEntry[];
  playerName: string;
}

export function PlayerWorldView({
  heavenSealPct,
  activeSolarTerm,
  rumors,
  playerName,
}: PlayerWorldViewProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-xs text-[var(--dao-accent-secondary)]">
          Active Season · {activeSolarTerm.name}
        </div>
        <h1 className="font-display text-3xl font-semibold text-[var(--dao-text-primary)]">
          World Chronicle
        </h1>
        <p className="text-sm text-[var(--dao-text-secondary)] max-w-2xl">
          {activeSolarTerm.modifier}. {playerName}’s deeds are etched into the Dayan Ledger as the Heaven Seal slowly weakens.
        </p>

        <div className="max-w-xl pt-1">
          <QiProgressBar
            label="Heaven Seal Integrity"
            value={heavenSealPct}
            max={100}
            unit="%"
            tone={heavenSealPct < 40 ? 'danger' : heavenSealPct < 70 ? 'warning' : 'bronze'}
            thresholdMarkers={[15, 40, 70]}
            statusText="Lower seal unlocks Void, Dao Unity, and Ascension"
          />
        </div>
      </header>

      <div className="dao-hairline-divider" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
            Rumors Across the Realm
          </h2>
          <div className="divide-y divide-[var(--dao-border)]">
            {rumors.map((rumor) => (
              <div key={rumor.id} className="py-3 space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[var(--dao-accent-secondary)]">{rumor.source}</span>
                  <span className="font-data text-[var(--dao-text-muted)]">{rumor.time}</span>
                </div>
                <p className="text-sm text-[var(--dao-text-primary)]/90 leading-relaxed">
                  {rumor.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 space-y-4 lg:border-l lg:border-[var(--dao-border)] lg:pl-7">
          <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
            Chronicles of the Seal
          </h2>
          <div className="space-y-5">
            {CHRONICLES_CHAPTERS.map((chap) => (
              <article key={chap.title} className="space-y-1.5">
                <div className="text-xs text-[var(--dao-accent-secondary)]">{chap.week}</div>
                <h3 className="font-display text-lg font-semibold text-[var(--dao-text-primary)]">
                  {chap.title}
                </h3>
                <p className="text-sm text-[var(--dao-text-secondary)] leading-relaxed">
                  {chap.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
