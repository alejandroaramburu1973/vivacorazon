import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TUTORIAL_CHAPTERS,
  TOTAL_TUTORIAL_DURATION_SEC,
  getChapterAtTime,
  getChapterProgress,
  formatVideoTime,
} from './tutorialTimeline';

test('TUTORIAL_CHAPTERS covers Largo, Ancho, and Empeine sequentially across 24s', () => {
  assert.equal(TUTORIAL_CHAPTERS.length, 3);
  assert.equal(TUTORIAL_CHAPTERS[0].startSec, 0);
  assert.equal(TUTORIAL_CHAPTERS[2].endSec, TOTAL_TUTORIAL_DURATION_SEC);
});

test('getChapterAtTime maps timestamps to the active measurement chapter', () => {
  assert.equal(getChapterAtTime(0).id, 1);
  assert.equal(getChapterAtTime(5.5).id, 1);
  assert.equal(getChapterAtTime(8).id, 2);
  assert.equal(getChapterAtTime(14).id, 2);
  assert.equal(getChapterAtTime(16).id, 3);
  assert.equal(getChapterAtTime(24).id, 3);
});

test('getChapterProgress and formatVideoTime return accurate normalized values', () => {
  const chapter2 = TUTORIAL_CHAPTERS[1]; // 8 -> 16
  assert.equal(getChapterProgress(8, chapter2), 0);
  assert.equal(getChapterProgress(12, chapter2), 0.5);
  assert.equal(getChapterProgress(16, chapter2), 1);

  assert.equal(formatVideoTime(0), '0:00');
  assert.equal(formatVideoTime(9), '0:09');
  assert.equal(formatVideoTime(24), '0:24');
});
