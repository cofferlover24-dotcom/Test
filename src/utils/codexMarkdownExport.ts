import { CODEX_PILLARS, CODEX_THREADS, type CodexThread } from '../data/codexData.ts';

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
}

function formatMarkdownTable(headers: string[], rows: string[][]): string {
  const headerLine = `| ${headers.map(escapeTableCell).join(' | ')} |`;
  const dividerLine = `| ${headers.map(() => '---').join(' | ')} |`;
  const bodyLines = rows.map(
    (row) => `| ${row.map(escapeTableCell).join(' | ')} |`,
  );
  return [headerLine, dividerLine, ...bodyLines].join('\n');
}

export function buildFullCodexMarkdown(exportedDate?: string): string {
  const pillarById = Object.fromEntries(CODEX_PILLARS.map((p) => [p.id, p]));
  const threadById = Object.fromEntries(CODEX_THREADS.map((t) => [t.id, t]));

  const lines: string[] = [];

  lines.push("# DAO — Complete Cultivator's Codex");
  lines.push('');
  lines.push(
    `> Admin Export · ${CODEX_PILLARS.length} Core Pillars · ${CODEX_THREADS.length} Codex Forum Entries${exportedDate ? ` · Exported ${exportedDate}` : ''}`,
  );
  lines.push('');

  lines.push('## Table of Contents');
  lines.push('');
  lines.push('- [Part I · Pillars & Cross-Pillar Connections](#part-i--pillars--cross-pillar-connections)');
  for (const pillar of CODEX_PILLARS) {
    const heading = `Pillar ${pillar.roman}: ${pillar.name}`;
    lines.push(`  - [${heading}](#${slugifyHeading(heading)})`);
  }
  lines.push('- [Part II · Codex Forum Archive](#part-ii--codex-forum-archive)');
  for (const thread of CODEX_THREADS) {
    lines.push(`  - [${thread.title}](#${slugifyHeading(thread.title)})`);
  }
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push('## Part I · Pillars & Cross-Pillar Connections');
  lines.push('');

  for (const pillar of CODEX_PILLARS) {
    lines.push(`### Pillar ${pillar.roman}: ${pillar.name}`);
    lines.push('');
    lines.push(`> ${pillar.tagline}`);
    lines.push('');
    lines.push('#### Features');
    lines.push('');
    for (const feature of pillar.features) {
      lines.push(`- ${feature}`);
    }
    lines.push('');
    lines.push('#### Cross-Pillar Connections');
    lines.push('');
    for (const conn of pillar.connections) {
      lines.push(`- **→ ${conn.targetName}:** ${conn.relationship}`);
    }
    lines.push('');

    const pillarThreads = CODEX_THREADS.filter((t) => t.pillarId === pillar.id);
    if (pillarThreads.length > 0) {
      lines.push('#### Codex Entries Under This Pillar');
      lines.push('');
      for (const t of pillarThreads) {
        lines.push(`- [${t.title}](#${slugifyHeading(t.title)}) — ${t.summary}`);
      }
      lines.push('');
    }
  }

  lines.push('---');
  lines.push('');
  lines.push('## Part II · Codex Forum Archive');
  lines.push('');

  for (const thread of CODEX_THREADS) {
    const pillar = pillarById[thread.pillarId];
    lines.push(`### ${thread.title}`);
    lines.push('');
    lines.push(
      `- **Pillar:** ${pillar ? `Pillar ${pillar.roman} — ${pillar.name}` : thread.pillarId}`,
    );
    lines.push(`- **Author:** ${thread.author}`);
    lines.push(`- **Topic:** ${thread.updated}`);
    lines.push(`- **Summary:** ${thread.summary}`);
    lines.push(`- **Features Covered:** ${thread.featuresCovered.join(', ')}`);
    lines.push('');

    for (const paragraph of thread.bodyParagraphs) {
      lines.push(paragraph);
      lines.push('');
    }

    if (thread.keyTable) {
      lines.push(formatMarkdownTable(thread.keyTable.headers, thread.keyTable.rows));
      lines.push('');
    }

    const connectedThreads: CodexThread[] = thread.connectedThreadIds
      .map((id) => threadById[id])
      .filter((t): t is CodexThread => Boolean(t));

    if (connectedThreads.length > 0) {
      lines.push('#### Connected Topics');
      lines.push('');
      for (const related of connectedThreads) {
        const relPillar = pillarById[related.pillarId];
        lines.push(
          `- [${related.title}](#${slugifyHeading(related.title)})${relPillar ? ` *(Pillar ${relPillar.roman} · ${relPillar.name})*` : ''}`,
        );
      }
      lines.push('');
    }
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

export function downloadFullCodexMarkdown(filename = 'dao-complete-codex.md'): void {
  const today = new Date().toISOString().slice(0, 10);
  const markdown = buildFullCodexMarkdown(today);
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
