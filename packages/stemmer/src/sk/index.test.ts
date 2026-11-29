import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['rok', 'roka', 'roku', 'rokom', 'roky', 'rokov'],
  ['nový', 'nová', 'nové', 'nového', 'novým', 'nových', 'noví', 'novou'],
  ['dobrý', 'dobrá', 'dobrého', 'dobrému', 'dobrým', 'dobrí'],
  ['robiť', 'robím', 'robíš', 'robí', 'robia', 'robil', 'robila', 'robili'],
  ['cestovať', 'cestujem', 'cestuje', 'cestoval', 'cestovala', 'cestovali'],
  ['matka', 'matky', 'matke', 'matku', 'matkou', 'matiek'],
  ['žena', 'ženy', 'žene', 'ženu', 'ženou', 'žien', 'ženám', 'ženách'],
  ['deň', 'dni', 'dňom', 'dní', 'dňoch'],
];

describe('sk', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('ŽENÁCH'), stem('zenach'));
    assert.strictEqual(fold('Ľúbiť'), 'lubit');
    assert.strictEqual(fold('päťdesiatôsmy'), 'patdesiatosmy');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['hrad', 'hora', 'hrdina', 'hradba'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('a query typed without diacritics finds the title', () => {
    const query = ['novy', 'rok'].map(stem);
    const title = ['Šťastný', 'Nový', 'rok'].map(stem);
    const greeting = ['S', 'novým', 'rokom'].map(stem);

    for (const key of query) {
      assert.ok(title.includes(key), key);
      assert.ok(greeting.includes(key), key);
    }
  });
});
