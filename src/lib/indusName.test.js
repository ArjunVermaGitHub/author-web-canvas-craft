import { expect, test } from 'bun:test';
import { INDUS_SIGNS } from '../data/indusSigns';
import { hasUnsupportedCharacters, layoutSigns, toSignWords } from './indusName';

test('every letter A to Z has exactly one distinct sign', () => {
  expect(INDUS_SIGNS.map(sign => sign.letter).join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  expect(new Set(INDUS_SIGNS.map(sign => sign.path)).size).toBe(26);
  expect(new Set(INDUS_SIGNS.map(sign => sign.parpola)).size).toBe(26);
});
test('names become words of A to Z letters', () => {
  expect(toSignWords('  raghav  Kartikeya ')).toEqual(['RAGHAV', 'KARTIKEYA']);
  expect(toSignWords('Zoë O’Brien-Łuß')).toEqual(['ZOE', 'OBRIEN', 'LUSS']);
  expect(toSignWords('राघव 123 !')).toEqual([]);
});
test('only characters without a sign trigger the notice', () => {
  expect(hasUnsupportedCharacters("Zoë O'Brien-Łuß")).toBe(false);
  expect(hasUnsupportedCharacters('')).toBe(false);
  expect(hasUnsupportedCharacters('राघव')).toBe(true);
  expect(hasUnsupportedCharacters('Maya 2')).toBe(true);
});
test('the picture layout keeps every letter inside the box', () => {
  for (const words of [['A'], ['RAGHAV'], ['RAGHAV', 'KARTIKEYA'], ['W'.repeat(24)], 'ABCDEFGHIJKL'.split('')]) {
    const { rows, cell } = layoutSigns(words, 900, 560, 240);
    expect(rows.join('').replaceAll(' ', '')).toBe(words.join(''));
    expect(cell).toBeGreaterThan(50);
    expect(Math.max(...rows.map(row => row.length)) * cell).toBeLessThanOrEqual(900.001);
    expect(rows.length * cell).toBeLessThanOrEqual(560.001);
  }
});
