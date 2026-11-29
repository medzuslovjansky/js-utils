import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['rok', 'roku', 'roce', 'rokem', 'roky'],
  ['nový', 'nová', 'nové', 'nového', 'novým', 'nových', 'noví', 'novou'],
  ['žena', 'ženy', 'ženě', 'ženu', 'ženou', 'žen', 'ženám', 'ženách'],
  ['dělat', 'dělám', 'děláš', 'dělají', 'dělal', 'dělala', 'dělali', 'dělání'],
  ['dobrý', 'dobrá', 'dobrého', 'dobrému', 'dobrým', 'dobří'],
  ['matka', 'matky', 'matce', 'matku', 'matkou', 'matek'],
  ['být', 'jsem', 'jsi', 'jsme', 'jste', 'jsou', 'byl', 'byla', 'budu'],
  ['jít', 'jdu', 'jdeš', 'jde', 'jdou', 'šla'],
  ['člověk', 'člověka', 'člověku', 'člověkem', 'lidí'],
];

describe('cs', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('NOVÝM'), stem('novym'));
    assert.strictEqual(stem('ženách'), stem('zenach'));
    assert.strictEqual(fold('Žluťoučký'), 'zlutoucky');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['hrad', 'hora', 'hrdina', 'hradba'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('a query typed without diacritics finds the title', () => {
    const query = ['novy', 'rok'].map(stem);
    const title = ['Šťastný', 'Nový', 'rok'].map(stem);
    const greeting = ['S', 'novým', 'rokem'].map(stem);

    for (const key of query) {
      assert.ok(title.includes(key), key);
      assert.ok(greeting.includes(key), key);
    }
  });
});
