import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['woda', 'wody', 'wōd', 'wodzie', 'wodōm', 'wodã', 'wodami', 'wodach'],
  ['ryba', 'ryby', 'ryb', 'rybōw', 'rybie', 'rybōm', 'rybã', 'rybami'],
  ['brat', 'brata', 'bratōw', 'bratowi', 'bratōm', 'bratym', 'bratach'],
  ['dobry', 'dobre', 'dobrŏ', 'dobrego', 'dobrych', 'dobrymu', 'dobrõ'],
  ['nowy', 'nowe', 'nowŏ', 'nowi', 'nowego', 'nowych', 'nowymu', 'nowym'],
  ['czytać', 'czytōm', 'czytŏsz', 'czytŏ', 'czytajōm', 'czytoł', 'czytali'],
  ['być', 'je', 'sōm', 'była', 'było', 'bydã', 'bydzie', 'bydōm'],
];

describe('szl', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('Wodōm'), stem('wodom'));
    assert.strictEqual(fold('Ôgyń'), 'ogyn');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['woda', 'wodka', 'ryba', 'rok', 'nowy', 'noc'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });
});
