import assert from 'node:assert/strict';
import test from 'node:test';
import { CODEX_PILLARS, CODEX_THREADS } from '../data/codexData.ts';
import { buildFullCodexMarkdown } from './codexMarkdownExport.ts';

test('buildFullCodexMarkdown includes every Codex pillar, feature, connection, and forum thread in one file', () => {
  const md = buildFullCodexMarkdown('2026-11-25');

  assert.match(md, /^# DAO — Complete Cultivator's Codex/m);
  assert.match(md, /Exported 2026-11-25/);

  for (const pillar of CODEX_PILLARS) {
    assert.ok(
      md.includes(`### Pillar ${pillar.roman}: ${pillar.name}`),
      `Missing pillar heading for ${pillar.name}`,
    );
    for (const feature of pillar.features) {
      assert.ok(md.includes(feature), `Missing pillar feature: ${feature}`);
    }
    for (const conn of pillar.connections) {
      assert.ok(md.includes(conn.relationship), `Missing connection: ${conn.relationship}`);
    }
  }

  for (const thread of CODEX_THREADS) {
    assert.ok(md.includes(`### ${thread.title}`), `Missing thread heading: ${thread.title}`);
    assert.ok(md.includes(thread.summary), `Missing thread summary: ${thread.title}`);
    for (const para of thread.bodyParagraphs) {
      assert.ok(md.includes(para), `Missing body paragraph in ${thread.title}`);
    }
    if (thread.keyTable) {
      for (const header of thread.keyTable.headers) {
        assert.ok(md.includes(header), `Missing table header ${header} in ${thread.title}`);
      }
    }
  }

  assert.ok(!/[\u4e00-\u9fff]/.test(md), 'Codex markdown export must remain free of Chinese characters');
});
