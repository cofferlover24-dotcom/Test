import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RADIAL_INFLOW_ANGLES,
  buildMeridianChannelPoints,
  buildRadialInflowPathPoints,
  computeQiStreamConfig,
  interpolateQiParticleColor,
  sampleRadialInflowPosition,
  sampleStreamPosition,
} from './qiStreamMath';

test('computeQiStreamConfig scales particle count and speed with rawQi and active surges', () => {
  const idle = computeQiStreamConfig({
    rawQi: 0,
    storedQi: 200,
    capacity: 1000,
    refinementEfficiency: 0.85,
    nature: 'primal',
    isStrained: false,
  });

  const active = computeQiStreamConfig({
    rawQi: 200,
    storedQi: 200,
    capacity: 1000,
    refinementEfficiency: 0.85,
    nature: 'furnace',
    isStrained: false,
    isRefining: true,
  });

  assert.ok(active.particleCount > idle.particleCount);
  assert.ok(active.flowSpeed > idle.flowSpeed);
  assert.equal(active.palette.refined, '#F0BD70');
});

test('computeQiStreamConfig raises turbulence and applies warning palette when strained', () => {
  const normal = computeQiStreamConfig({
    rawQi: 60,
    storedQi: 500,
    capacity: 1000,
    refinementEfficiency: 0.8,
    nature: 'crystal',
    isStrained: false,
  });

  const strained = computeQiStreamConfig({
    rawQi: 60,
    storedQi: 500,
    capacity: 1000,
    refinementEfficiency: 0.8,
    nature: 'crystal',
    isStrained: true,
  });

  assert.equal(strained.turbulence, 6.5);
  assert.ok(strained.turbulence > normal.turbulence);
  assert.equal(strained.palette.raw, '#D46860');
});

test('sampleStreamPosition converges lanes cleanly toward the center vortex at t=0.5', () => {
  const edgePos = sampleStreamPosition(0, 40, 0, 0, 440, 180);
  const vortexPos = sampleStreamPosition(0.5, 40, 0, 0, 440, 180);
  const midY = 90;

  assert.ok(Math.abs(vortexPos.y - midY) < Math.abs(edgePos.y - midY));
  assert.equal(vortexPos.x, 220);

  const channel = buildMeridianChannelPoints(30, 440, 180, 10);
  assert.equal(channel.length, 11);
});

test('interpolateQiParticleColor transitions from raw hue to refined hue past vortex', () => {
  const start = interpolateQiParticleColor(0.1, '#6EA896', '#B99552');
  const end = interpolateQiParticleColor(0.9, '#6EA896', '#B99552');
  assert.notEqual(start, end);
});

test('sampleRadialInflowPosition pulls from all directions inward toward target Vessel center', () => {
  const targetX = 210;
  const targetY = 206;
  const outerR = 175;
  const innerR = 34;

  assert.equal(RADIAL_INFLOW_ANGLES.length, 8);
  for (const lane of RADIAL_INFLOW_ANGLES) {
    const start = sampleRadialInflowPosition(0, lane.angleRad, lane.curveSign, 0, 0, targetX, targetY, outerR, innerR);
    const end = sampleRadialInflowPosition(1, lane.angleRad, lane.curveSign, 0, 0, targetX, targetY, outerR, innerR);

    const startDist = Math.hypot(start.x - targetX, start.y - targetY);
    const endDist = Math.hypot(end.x - targetX, end.y - targetY);

    assert.ok(Math.abs(startDist - outerR) < 0.5);
    assert.ok(Math.abs(endDist - innerR) < 0.5);
    assert.ok(endDist < startDist);

    const path = buildRadialInflowPathPoints(lane.angleRad, lane.curveSign, targetX, targetY, outerR, innerR, 10);
    assert.equal(path.length, 11);
  }
});
