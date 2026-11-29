import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['woda', 'wodźe', 'wody', 'wodow', 'wodomaj', 'wodam', 'wodu', 'wodach'],
  ['žona', 'žonje', 'žony', 'žonow', 'žonomaj', 'žonam', 'žonu', 'žonami'],
  ['město', 'města', 'městow', 'městu', 'městomaj', 'městam', 'městami'],
  ['dobry', 'dobre', 'dobra', 'dobraj', 'dobreho', 'dobrych', 'dobremu'],
  ['nowy', 'nowe', 'nowa', 'noweho', 'nowych', 'nowemu', 'nowym', 'nowymaj'],
  ['pisać', 'pisam', 'pisaš', 'pisa', 'pisaju', 'pisach', 'pisał', 'pisany'],
  ['čitać', 'čitam', 'čitaš', 'čita', 'čitaju', 'čitach', 'čitał', 'čitany'],
  ['być', 'sym', 'smy', 'sy', 'su', 'běch', 'budu', 'budźe', 'był', 'była'],
];

describe('hsb', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('Městow'), stem('mestow'));
    assert.strictEqual(fold('Dźěłać'), 'dzelac');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['woda', 'wódka', 'ryba', 'ruka', 'pisać', 'pismo'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });
});
