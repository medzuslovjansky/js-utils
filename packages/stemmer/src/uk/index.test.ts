import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['місто', 'міста', 'місті', 'міст', 'містами'],
  ['новий', 'нова', 'нове', 'нового', 'новим', 'новими', 'нових', 'нову'],
  ['книга', 'книги', 'книгу', 'книгою', 'книгам', 'книгами'],
  ['читати', 'читаю', 'читаєш', 'читав', 'читала', 'читатиме', 'читаючи'],
  ['зробити', 'зробив', 'зроблю', 'зробиш', 'зроблений', 'зробленого'],
  ['сестра', 'сестри', 'сестер', 'сестрою'],
  ['ґанок', 'ґанку', 'ганок', 'ганку'],
  ['їсти', 'їм', 'їси', 'їсть', 'їдять', 'їв', 'їла'],
];

describe('uk', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither stress marks, nor the apostrophe, nor ґ change the key', () => {
    assert.strictEqual(stem('Ру́ка'), stem('рука'));
    assert.strictEqual(stem('сім’ї'), stem("сім'я"));
    assert.strictEqual(fold('Ґа́нок'), 'ганок');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['місто', 'мета', 'миска', 'мати', 'мито', 'мітка'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['щасливий', 'різдво'].map(stem);
    const title = ['Щасливого', 'Різдва'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
