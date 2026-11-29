import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['grad', 'grada', 'gradu', 'gradom', 'gradovi', 'gradova', 'град'],
  ['godina', 'godine', 'godini', 'godinu', 'godinom', 'godinama'],
  ['nov', 'nova', 'novog', 'novoga', 'novima', 'noviji', 'najnoviji'],
  ['pisati', 'pišem', 'pišu', 'pisao', 'pisala', 'pisan', 'pišući'],
  ['kuća', 'kuće', 'kući', 'kuću', 'kućama'],
  ['momak', 'momka', 'momku', 'momci'],
  ['ići', 'idem', 'ide', 'idu', 'išao', 'išla', 'išli'],
  ['vidjeti', 'vidim', 'vidio', 'vidjela', 'videti', 'video'],
];

describe('sh', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('both alphabets, tone marks and case make one key', () => {
    assert.strictEqual(fold('Ђа̑к'), fold('đȃk'));
    assert.strictEqual(fold('Đak'), 'djak');
    assert.strictEqual(fold('Љу̀ди'), 'ljudi');
    assert.strictEqual(fold('Џе̑п'), 'dzep');
    // precomposed in Unicode, so they have to be taken apart first
    assert.strictEqual(fold('о̀чијӯ'), 'ociju');
    assert.strictEqual(fold('Ѝра̄к'), 'irak');
    assert.strictEqual(stem('ГРАДОВИМА'), stem('gradovima'));
  });

  test('the superlative sheds its prefix, a short word does not', () => {
    assert.strictEqual(fold('najnoviji'), 'noviji');
    assert.strictEqual(fold('najam'), 'najam');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['grad', 'glad', 'gora', 'govor', 'god', 'godina'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['nova', 'godina'].map(stem);
    const title = ['Sretna', 'Nova', 'godina'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
