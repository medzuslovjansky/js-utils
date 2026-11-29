import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['град', 'града', 'градът', 'градове', 'градовете'],
  ['книга', 'книги', 'книгата', 'книгите'],
  ['нов', 'нова', 'ново', 'нови', 'новият', 'новия', 'новата', 'новите'],
  ['чета', 'четеш', 'чете', 'четем', 'четат', 'четох', 'четен'],
  ['чета', 'четене', 'четенето'],
  ['добър', 'добра', 'добро', 'добри', 'добрият'],
  ['ден', 'деня', 'денят', 'дена'],
  ['съм', 'си', 'сме'],
];

describe('bg', () => {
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

  test('unrelated words keep their own keys', () => {
    const keys = ['град', 'гора', 'година', 'книга', 'ден', 'дете'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['новата', 'годината'].map(stem);
    const title = ['Честита', 'Нова', 'Година'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
