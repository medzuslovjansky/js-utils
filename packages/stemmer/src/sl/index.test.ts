import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['hiša', 'hiše', 'hiši', 'hišo', 'hišah', 'hišami', 'hišama'],
  ['knjiga', 'knjige', 'knjigi', 'knjigo', 'knjigah', 'knjigami'],
  ['nov', 'nova', 'novo', 'novega', 'novemu', 'novih', 'novimi'],
  ['dober', 'dobra', 'dobrega', 'dobremu', 'dobrih', 'dobrima'],
  ['delati', 'delam', 'delamo', 'delajo', 'delal', 'delala', 'delava'],
  ['videti', 'vidim', 'vidi', 'vidimo', 'videl', 'videla'],
  ['pes', 'psa', 'psu', 'psi', 'psom'],
  ['dan', 'dneva', 'dnevu', 'dnevi', 'dni'],
  ['človek', 'človeka', 'človeku', 'ljudje', 'ljudi'],
];

describe('sl', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('tonal marks, the tonal schwa and case do not change the key', () => {
    assert.strictEqual(fold('Dẹ̑lam'), 'delam');
    assert.strictEqual(fold('bȋł'), 'bil');
    assert.strictEqual(fold('səm'), 'sem');
    assert.strictEqual(stem('HIŠAMA'), stem('hisama'));
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['miza', 'mesec', 'most', 'hiša', 'pes', 'knjiga'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });
});
