import test from 'node:test';
import assert from 'node:assert/strict';
import { computeDaoHeartMetrics, computeRadialArcGeometry } from './daoHeartMetrics';

test('computeDaoHeartMetrics clamps 0-100 scale and maps internal states accurately', () => {
  const unshaken = computeDaoHeartMetrics({ daoHeart: 112 });
  assert.equal(unshaken.score, 100);
  assert.equal(unshaken.stateLabel, 'Unshaken');
  assert.equal(unshaken.breakthroughModPct, 10);

  const serene = computeDaoHeartMetrics({ daoHeart: 74 });
  assert.equal(serene.score, 74);
  assert.equal(serene.stateLabel, 'Serene');
  assert.equal(serene.breakthroughModPct, 5);
  assert.equal(serene.needsStabilizing, false);

  const steady = computeDaoHeartMetrics({ daoHeart: 50 });
  assert.equal(steady.stateLabel, 'Steady');
  assert.equal(steady.breakthroughModPct, 0);

  const turbulent = computeDaoHeartMetrics({ daoHeart: -5, instabilityTicks: 2 });
  assert.equal(turbulent.score, 0);
  assert.equal(turbulent.stateLabel, 'Turbulent');
  assert.equal(turbulent.needsStabilizing, true);
  assert.equal(turbulent.internalSummary, 'Instability (2)');
});

test('computeRadialArcGeometry computes circumference, dashOffset, and clockwise tip coordinates', () => {
  const top = computeRadialArcGeometry(0, 44, 60);
  assert.equal(top.tipX, 60);
  assert.equal(top.tipY, 16);
  assert.equal(top.dashOffset, top.circumference);

  const quarter = computeRadialArcGeometry(25, 44, 60);
  assert.equal(quarter.tipX, 104);
  assert.equal(quarter.tipY, 60);

  const half = computeRadialArcGeometry(50, 44, 60);
  assert.equal(half.tipX, 60);
  assert.equal(half.tipY, 104);
});
