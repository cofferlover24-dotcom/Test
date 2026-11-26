import React, { useState } from 'react';
import { ArrowRight, BookOpen, GitBranch, MessageSquare, Search } from 'lucide-react';
import {
  CODEX_PILLARS,
  CODEX_THREADS,
  type CodexPillar,
  type CodexThread,
} from '../../data/codexData';

export function PlayerCodexView() {
  const [selectedPillarId, setSelectedPillarId] = useState<'all' | CodexPillar['id']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeThreadId, setActiveThreadId] = useState<string>(CODEX_THREADS[0].id);
  const [viewMode, setViewMode] = useState<'forum' | 'pillars'>('pillars');

  const query = searchQuery.trim().toLowerCase();
  const filteredThreads = CODEX_THREADS.filter((thread) => {
    const matchesPillar = selectedPillarId === 'all' || thread.pillarId === selectedPillarId;
    if (!matchesPillar) return false;
    if (!query) return true;
    return (
      thread.title.toLowerCase().includes(query) ||
      thread.summary.toLowerCase().includes(query) ||
      thread.featuresCovered.some((f) => f.toLowerCase().includes(query))
    );
  });

  const activeThread: CodexThread =
    filteredThreads.find((t) => t.id === activeThreadId) ??
    CODEX_THREADS.find((t) => t.id === activeThreadId) ??
    CODEX_THREADS[0];

  const pillarLookup = Object.fromEntries(CODEX_PILLARS.map((p) => [p.id, p]));

  return (
    <div className="space-y-8">
      {/* Header & Mode Switch */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-[var(--dao-accent-secondary)]">
              Living Compendium & System Forum
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--dao-text-primary)]">
              The Cultivator’s Codex
            </h1>
            <p className="text-sm text-[var(--dao-text-secondary)] max-w-2xl">
              Explore the five pillars of the realm, how every system connects, and browse detailed field notes on every mechanic.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('pillars')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'pillars'
                  ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)]'
                  : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              Pillars & Connections
            </button>
            <button
              type="button"
              onClick={() => setViewMode('forum')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'forum'
                  ? 'bg-[var(--dao-accent-primary-soft)] text-[var(--dao-text-primary)]'
                  : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]/50'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              Codex Forum
            </button>
          </div>
        </div>
      </header>

      <div className="dao-hairline-divider" />

      {/* PILLARS & CONNECTIONS MAP */}
      {viewMode === 'pillars' && (
        <section className="space-y-8">
          <div className="space-y-8">
            {CODEX_PILLARS.map((pillar, idx) => {
              const relatedThread = CODEX_THREADS.find((t) => t.pillarId === pillar.id);
              return (
                <React.Fragment key={pillar.id}>
                  {idx > 0 && <div className="dao-hairline-divider" />}
                  <article className="py-2 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-xs text-[var(--dao-accent-secondary)]">
                        Pillar {pillar.roman}
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-[var(--dao-text-primary)]">
                        {pillar.name}
                      </h2>
                      <p className="text-sm text-[var(--dao-text-secondary)] max-w-2xl">
                        {pillar.tagline}
                      </p>
                    </div>
                    {relatedThread && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPillarId(pillar.id);
                          setActiveThreadId(relatedThread.id);
                          setViewMode('forum');
                        }}
                        className="inline-flex items-center gap-1.5 text-xs text-[var(--dao-accent-secondary)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        Read Pillar Threads
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                    {/* Features Under Pillar */}
                    <div className="md:col-span-5 space-y-2">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
                        Features Under This Pillar
                      </div>
                      <ul className="space-y-1.5 text-xs text-[var(--dao-text-primary)]/90">
                        {pillar.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span className="text-[var(--dao-accent-primary)] mt-0.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cross-Pillar Connections */}
                    <div className="md:col-span-7 space-y-2 md:border-l md:border-[var(--dao-border)]/50 md:pl-6">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
                        Connections to Other Pillars
                      </div>
                      <div className="space-y-2">
                        {pillar.connections.map((conn) => (
                          <button
                            key={conn.targetPillarId}
                            type="button"
                            onClick={() => {
                              setSelectedPillarId(conn.targetPillarId);
                              const targetThread = CODEX_THREADS.find(
                                (t) => t.pillarId === conn.targetPillarId,
                              );
                              if (targetThread) setActiveThreadId(targetThread.id);
                              setViewMode('forum');
                            }}
                            className="w-full text-left py-2 px-3 rounded-[6px] bg-[var(--dao-bg-secondary)]/45 hover:bg-[var(--dao-surface)]/75 transition-colors space-y-0.5 group"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--dao-accent-secondary)]">
                              <span>Connects to {conn.targetName}</span>
                              <ArrowRight
                                className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="text-xs text-[var(--dao-text-secondary)]">
                              {conn.relationship}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
                </React.Fragment>
              );
            })}
          </div>
        </section>
      )}

      {/* FORUM VIEW */}
      {viewMode === 'forum' && (
        <section className="space-y-6">
          {/* Search & Pillar Filter Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="w-3.5 h-3.5 text-[var(--dao-text-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search realms, stances, crafts..."
                aria-label="Search codex threads"
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-[6px] bg-[var(--dao-surface)]/50 ring-1 ring-[var(--dao-border)]/50 text-[var(--dao-text-primary)] placeholder:text-[var(--dao-text-muted)] focus:outline-none focus:ring-[var(--dao-accent-secondary)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedPillarId('all')}
                className={`px-2.5 py-1 rounded-[5px] text-xs transition-colors whitespace-nowrap shrink-0 ${
                  selectedPillarId === 'all'
                    ? 'bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-accent-secondary)]'
                    : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
                }`}
              >
                All Pillars
              </button>
              {CODEX_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillarId(p.id)}
                  className={`px-2.5 py-1 rounded-[5px] text-xs transition-colors whitespace-nowrap shrink-0 ${
                    selectedPillarId === p.id
                      ? 'bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-accent-secondary)]'
                      : 'text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)]'
                  }`}
                >
                  {p.roman}. {p.name.split(' & ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Forum Topic List */}
            <div className="lg:col-span-5 divide-y divide-[var(--dao-border)]/45">
              {filteredThreads.length === 0 ? (
                <div className="py-6 text-xs text-[var(--dao-text-muted)]">
                  No Codex topics matched your filter.
                </div>
              ) : (
                filteredThreads.map((thread) => {
                  const isSelected = thread.id === activeThread.id;
                  const pillar = pillarLookup[thread.pillarId];
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => setActiveThreadId(thread.id)}
                      className={`w-full text-left py-3.5 px-3 transition-colors rounded-[6px] space-y-1 ${
                        isSelected
                          ? 'bg-[var(--dao-surface)]/70'
                          : 'hover:bg-[var(--dao-surface)]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-[var(--dao-accent-secondary)]">
                          Pillar {pillar?.roman} · {pillar?.name}
                        </span>
                        <span className="text-[var(--dao-text-muted)]">{thread.updated}</span>
                      </div>
                      <div className="text-sm font-medium text-[var(--dao-text-primary)]">
                        {thread.title}
                      </div>
                      <p className="text-xs text-[var(--dao-text-secondary)] line-clamp-2">
                        {thread.summary}
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            {/* Active Forum Thread Reader */}
            <article className="lg:col-span-7 space-y-5 lg:border-l lg:border-[var(--dao-border)]/50 lg:pl-8">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[var(--dao-accent-secondary)]">
                  <span>
                    Pillar {pillarLookup[activeThread.pillarId]?.roman} ·{' '}
                    {pillarLookup[activeThread.pillarId]?.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--dao-text-muted)]">By {activeThread.author}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--dao-text-primary)]">
                  {activeThread.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeThread.featuresCovered.map((feat) => (
                  <span
                    key={feat}
                    className="px-2.5 py-0.5 rounded-[4px] bg-[var(--dao-surface)]/65 text-[11px] text-[var(--dao-text-secondary)]"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <div className="space-y-3 text-sm text-[var(--dao-text-primary)]/90 leading-relaxed">
                {activeThread.bodyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {activeThread.keyTable && (
                <div className="overflow-x-auto rounded-[6px] bg-[var(--dao-surface)]/35 ring-1 ring-[var(--dao-border)]/45">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--dao-border)]/50 text-[var(--dao-text-primary)]">
                        {activeThread.keyTable.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-medium whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--dao-border)]/35">
                      {activeThread.keyTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="text-[var(--dao-text-secondary)]">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeThread.connectedThreadIds.length > 0 && (
                <div className="pt-3 border-t border-[var(--dao-border)]/45 space-y-2">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--dao-text-muted)]">
                    Connected Topics
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeThread.connectedThreadIds.map((connId) => {
                      const target = CODEX_THREADS.find((t) => t.id === connId);
                      if (!target) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => {
                            setSelectedPillarId('all');
                            setActiveThreadId(connId);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] bg-[var(--dao-surface)]/55 hover:bg-[var(--dao-surface-hover)] text-xs text-[var(--dao-accent-secondary)] transition-colors"
                        >
                          <span>{target.title}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          </div>
        </section>
      )}
    </div>
  );
}
