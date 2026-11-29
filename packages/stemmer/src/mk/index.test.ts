import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['град', 'градот', 'градови', 'градовите'],
  ['книга', 'книги', 'книгата', 'книгите'],
  ['нов', 'нова', 'ново', 'нови', 'новиот', 'новата', 'новите'],
  ['чита', 'читам', 'читаш', 'читаме', 'читав', 'читал', 'читала', 'читан'],
  ['пишува', 'пишувам', 'пишувал', 'пишуван', 'пишување', 'пишувањето'],
  ['добар', 'добра', 'добро', 'добри', 'добриот', 'доброто'],
  ['ден', 'дена', 'денот', 'дни', 'денови'],
  ['рака', 'раце', 'раката', 'рацете'],
  ['дете', 'деца', 'децата', 'детето'],
  ['око', 'очи', 'окото', 'очите'],
];

describe('mk', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither stress marks, nor the grave of ѝ, nor case change the key', () => {
    assert.strictEqual(stem('Но́вата'), stem('новата'));
    assert.strictEqual(fold('Ѝ'), 'и');
  });

  test('ѓ and ќ survive the fold that strips the acute', () => {
    assert.strictEqual(fold('ПОВЀЌЕ'), 'повеќе');
    assert.strictEqual(fold('Ѓе́врек'), 'ѓеврек');
    assert.notStrictEqual(stem('куќа'), stem('кука'));
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['град', 'гора', 'година', 'горе', 'куќа', 'кука'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['новата', 'годината'].map(stem);
    const title = ['Среќна', 'Нова', 'Година'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
