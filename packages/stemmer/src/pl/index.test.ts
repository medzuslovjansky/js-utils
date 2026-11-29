import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['rok', 'roku', 'rokiem', 'roki'],
  ['nowy', 'nowa', 'nowe', 'nowego', 'nowej', 'nowym', 'nowymi', 'nową'],
  ['książka', 'książki', 'książce', 'książek', 'książką', 'książkami'],
  ['matka', 'matki', 'matce', 'matkę', 'matką', 'matek'],
  ['czytać', 'czytam', 'czytał', 'czytali', 'czytający', 'czytanie'],
  ['dziękować', 'dziękuję', 'dziękujemy', 'dziękował', 'dziękujący'],
  ['pisać', 'piszę', 'pisze', 'pisał', 'pisany'],
  ['brać', 'biorę', 'bierze', 'brał', 'brała', 'biorą'],
  ['wziąć', 'wezmę', 'weźmie', 'wziął'],
];

describe('pl', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(fold('ŻÓŁĆ'), 'zolc');
    assert.strictEqual(stem('żółty'), stem('zolty'));
    assert.strictEqual(stem('Żółtego'), stem('zoltej'));
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['dom', 'dym', 'dama', 'data', 'dać', 'dno'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['nowy', 'rok'].map(stem);
    const title = ['Szczęśliwego', 'Nowego', 'Roku'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
