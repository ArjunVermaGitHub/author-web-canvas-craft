import { expect, test } from 'bun:test';
import { heroCoverMode } from './AnimatedHeroCover';

test('the cover loops only after reduced motion has been checked and is off', () => {
  expect(heroCoverMode(false, false)).toBe('video');
});

test('reduced motion shows only the poster', () => {
  expect(heroCoverMode(true, false)).toBe('poster');
});

test('the initial server render does not autoplay before checking motion preferences', () => {
  expect(heroCoverMode(null, false)).toBe('poster');
});

test('failed media falls back to the original static cover regardless of motion preferences', () => {
  for (const preference of [true, false, null]) expect(heroCoverMode(preference, true)).toBe('static');
});