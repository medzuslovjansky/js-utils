import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['год', 'года', 'году', 'годом', 'годе', 'годы', 'годов', 'годами'],
  ['новый', 'новая', 'новое', 'нового', 'новым', 'новыми', 'новых', 'новую'],
  ['книга', 'книги', 'книге', 'книгу', 'книгой', 'книгам', 'книгами'],
  ['читать', 'читаю', 'читаешь', 'читал', 'читала', 'читали', 'читается'],
  ['сделать', 'сделал', 'сделанный', 'сделанного', 'сделавший', 'сделаю'],
  ['палочка', 'палочки', 'палочек', 'палочкой'],
  ['идти', 'иду', 'идёт', 'шёл', 'шла', 'шло'],
  ['день', 'дня', 'дню', 'днём', 'дни', 'дней'],
];

describe('ru', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither stress marks, nor ё, nor case change the key', () => {
    assert.strictEqual(stem('Но́вым'), stem('новым'));
    assert.strictEqual(stem('ёлка'), stem('елки'));
    assert.strictEqual(fold('Ёлка'), 'елка');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['год', 'город', 'голод', 'гора'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['новый', 'год'].map(stem);
    const title = ['С', 'Новым', 'годом'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
