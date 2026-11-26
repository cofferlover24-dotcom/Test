import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_UNLOCKED_MERIDIAN_GROUPS,
  MERIDIAN_NODES,
  MERIDIAN_PATHWAYS,
  isMeridianPathwayUnlocked,
  sampleMeridianPathPosition,
} from './meridianGraph';

test('meridianGraph includes all 3 Dantians, Baihui Crown, and symmetrical arm and leg channels', () => {
  const groupIds = new Set(MERIDIAN_NODES.map((n) => n.groupId));
  for (const required of [
    'lower_dantian',
    'middle_dantian',
    'upper_dantian',
    'baihui',
    'jianjing',
    'quchi',
    'laogong',
    'zusanli',
    'yongquan',
  ] as const) {
    assert.ok(groupIds.has(required), `Missing meridian group: ${required}`);
  }

  // Symmetrical left/right pairs for Jianjing, Quchi, Laogong, Zusanli, Yongquan
  for (const limb of ['jianjing', 'quchi', 'laogong', 'zusanli', 'yongquan'] as const) {
    const nodes = MERIDIAN_NODES.filter((n) => n.groupId === limb);
    assert.equal(nodes.length, 2);
    assert.ok(nodes.some((n) => n.side === 'left'));
    assert.ok(nodes.some((n) => n.side === 'right'));
  }
});

test('isMeridianPathwayUnlocked gates pathways by unlocked meridian groups and sampleMeridianPathPosition interpolates endpoints', () => {
  const crownPath = MERIDIAN_PATHWAYS.find((p) => p.id === 'central-crown-niwan');
  const corePath = MERIDIAN_PATHWAYS.find((p) => p.id === 'central-scarlet-sea');
  assert.ok(crownPath && corePath);

  assert.equal(isMeridianPathwayUnlocked(corePath, DEFAULT_UNLOCKED_MERIDIAN_GROUPS), true);
  assert.equal(isMeridianPathwayUnlocked(crownPath, DEFAULT_UNLOCKED_MERIDIAN_GROUPS), false);
  assert.equal(
    isMeridianPathwayUnlocked(crownPath, [...DEFAULT_UNLOCKED_MERIDIAN_GROUPS, 'baihui']),
    true,
  );

  const start = sampleMeridianPathPosition(corePath.points, 0);
  const end = sampleMeridianPathPosition(corePath.points, 1);
  assert.deepEqual(start, { x: 210, y: 132 });
  assert.deepEqual(end, { x: 210, y: 204 });

  const reversedEnd = sampleMeridianPathPosition(corePath.points, 1, true);
  assert.deepEqual(reversedEnd, { x: 210, y: 132 });
});
