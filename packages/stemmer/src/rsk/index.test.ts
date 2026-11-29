import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['кот', 'кота', 'котови', 'коти', 'котох', 'котом', 'котами'],
  ['хижа', 'хижи', 'хижу', 'хижох', 'хижами'],
  ['руски', 'руска', 'руске', 'руского', 'рускей', 'рускому', 'рускима'],
  ['нови', 'нова', 'нове', 'нового', 'новей', 'новим', 'нових'],
  ['писац', 'писала', 'писало', 'писал', 'писали'],
  ['дзень', 'дня', 'дню', 'днї'],
  ['мочи', 'могла', 'могло', 'могол', 'могли'],
];

describe('rsk', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither stress marks nor case change the key', () => {
    assert.strictEqual(stem('Хи́жа'), stem('хижа'));
    assert.strictEqual(fold('Хи́жа'), 'хижа');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['кот', 'кост', 'кошар', 'конь', 'кров'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['нови', 'рок'].map(stem);
    const title = ['Нового', 'року'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
