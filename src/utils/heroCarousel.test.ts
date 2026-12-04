import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_SLIDES,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
} from './heroCarousel';

test('HERO_SLIDES defines both Pilates (fities) and Viajes (buties) hero experiences', () => {
  assert.equal(HERO_SLIDES.length, 2);
  assert.equal(HERO_SLIDES[0].id, 'pilates');
  assert.equal(HERO_SLIDES[0].targetModel, 'fities');
  assert.equal(HERO_SLIDES[1].id, 'viajes');
  assert.equal(HERO_SLIDES[1].targetModel, 'buties');
});

test('carousel navigation wraps cleanly in both directions', () => {
  assert.equal(getNextSlideIndex(0, 2), 1);
  assert.equal(getNextSlideIndex(1, 2), 0);
  assert.equal(getPrevSlideIndex(0, 2), 1);
  assert.equal(getPrevSlideIndex(1, 2), 0);
  assert.equal(clampSlideIndex(-3, 2), 1);
  assert.equal(clampSlideIndex(4, 2), 0);
});
