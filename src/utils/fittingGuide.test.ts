import test from 'node:test';
import assert from 'node:assert/strict';
import { FITTING_STEPS } from '../components/InteractiveFittingGuide.js';

test('FITTING_STEPS contains the 3 essential Cinderella fitness dimensions', () => {
  assert.equal(FITTING_STEPS.length, 3);

  const [step1, step2, step3] = FITTING_STEPS;

  // Step 1: Largo
  assert.equal(step1.id, 1);
  assert.match(step1.title, /Largo/i);
  assert.match(step1.cinderellaStory, /Cenicient@|Cenicienta|zapato de cristal/i);
  assert.ok(step1.practicalSteps.length >= 3);
  assert.ok(step1.goldenRule.length > 10);

  // Step 2: Ancho en Metatarsos
  assert.equal(step2.id, 2);
  assert.match(step2.title, /Ancho/i);
  assert.match(step2.cinderellaStory, /hermanastras|horma/i);
  assert.ok(step2.practicalSteps.length >= 3);

  // Step 3: Empeine
  assert.equal(step3.id, 3);
  assert.match(step3.title, /Empeine/i);
  assert.match(step3.cinderellaStory, /arco|bailarina/i);
  assert.ok(step3.practicalSteps.length >= 3);
});
