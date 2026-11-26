import test from 'node:test';
import assert from 'node:assert/strict';
import { computeVesselVisualPalette, getPurityGrade } from './vesselColorPalette';

test('getPurityGrade maps Qi Purity thresholds accurately', () => {
  assert.equal(getPurityGrade(42), 'Turbid');
  assert.equal(getPurityGrade(68), 'Settling');
  assert.equal(getPurityGrade(82), 'Clear');
  assert.equal(getPurityGrade(96), 'Luminous');
});

test('computeVesselVisualPalette shifts Vessel liquid colors across Realms and Stages', () => {
  const realm1 = computeVesselVisualPalette({
    realmIndex: 1,
    subStage: 1,
    qiPurity: 80,
    nature: 'primal',
  });
  const realm2Early = computeVesselVisualPalette({
    realmIndex: 2,
    subStage: 1,
    qiPurity: 80,
    nature: 'primal',
  });
  const realm2Peak = computeVesselVisualPalette({
    realmIndex: 2,
    subStage: 9,
    qiPurity: 80,
    nature: 'primal',
  });
  const realm4Core = computeVesselVisualPalette({
    realmIndex: 4,
    subStage: 2,
    qiPurity: 80,
    nature: 'primal',
  });

  assert.notEqual(realm1.glow, realm2Early.glow);
  assert.notEqual(realm2Early.glow, realm4Core.glow);
  assert.notEqual(realm2Early.glow, realm2Peak.glow);
  assert.equal(realm4Core.realmTintName, 'Golden Core');
});

test('computeVesselVisualPalette reflects low Purity murkiness vs high Purity clarity', () => {
  const turbid = computeVesselVisualPalette({
    realmIndex: 2,
    subStage: 7,
    qiPurity: 35,
    nature: 'primal',
  });
  const luminous = computeVesselVisualPalette({
    realmIndex: 2,
    subStage: 7,
    qiPurity: 98,
    nature: 'primal',
  });

  assert.equal(turbid.purityGrade, 'Turbid');
  assert.equal(luminous.purityGrade, 'Luminous');
  assert.notEqual(turbid.glow, luminous.glow);
  assert.notEqual(turbid.surface, luminous.surface);
  assert.ok(luminous.clarityOpacity > turbid.clarityOpacity);
});
