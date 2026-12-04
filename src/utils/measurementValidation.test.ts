import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ERGONOMIC_RANGES,
  validateMeasurementField,
  validateAllMeasurements,
} from './measurementValidation';

test('validateMeasurementField returns no warning for null or standard ergonomic values', () => {
  assert.deepEqual(validateMeasurementField('lengthCm', null), {
    isUnusual: false,
    direction: null,
    message: null,
  });

  // Boundary values inside standard range
  assert.equal(validateMeasurementField('lengthCm', 20).isUnusual, false);
  assert.equal(validateMeasurementField('lengthCm', 24.5).isUnusual, false);
  assert.equal(validateMeasurementField('lengthCm', 30).isUnusual, false);

  assert.equal(validateMeasurementField('widthCm', 7).isUnusual, false);
  assert.equal(validateMeasurementField('widthCm', 9.3).isUnusual, false);
  assert.equal(validateMeasurementField('widthCm', 12).isUnusual, false);

  assert.equal(validateMeasurementField('instepCm', 17).isUnusual, false);
  assert.equal(validateMeasurementField('instepCm', 22.5).isUnusual, false);
  assert.equal(validateMeasurementField('instepCm', 28).isUnusual, false);
});

test('validateMeasurementField flags out-of-range lengthCm (<20 or >30) with friendly unusual message', () => {
  const tooShort = validateMeasurementField('lengthCm', 19.5);
  assert.equal(tooShort.isUnusual, true);
  assert.equal(tooShort.direction, 'low');
  assert.match(tooShort.message || '', /medida inusual/i);
  assert.match(tooShort.message || '', new RegExp(`${ERGONOMIC_RANGES.lengthCm.min} cm`));

  const tooLong = validateMeasurementField('lengthCm', 30.5);
  assert.equal(tooLong.isUnusual, true);
  assert.equal(tooLong.direction, 'high');
  assert.match(tooLong.message || '', /medida inusual/i);
  assert.match(tooLong.message || '', new RegExp(`${ERGONOMIC_RANGES.lengthCm.max} cm`));
});

test('validateAllMeasurements evaluates all three dimensions independently', () => {
  const standard = validateAllMeasurements({
    lengthCm: 24.5,
    widthCm: 9.3,
    instepCm: 22.0,
  });
  assert.equal(standard.hasAnyUnusual, false);

  const mixed = validateAllMeasurements({
    lengthCm: 24.5,
    widthCm: 6.5,
    instepCm: 29.5,
  });
  assert.equal(mixed.lengthCm.isUnusual, false);
  assert.equal(mixed.widthCm.isUnusual, true);
  assert.equal(mixed.widthCm.direction, 'low');
  assert.equal(mixed.instepCm.isUnusual, true);
  assert.equal(mixed.instepCm.direction, 'high');
  assert.equal(mixed.hasAnyUnusual, true);
});
