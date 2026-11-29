import assert from 'node:assert';
import { describe, test } from 'node:test';

import { cyrillic, latin } from './folds.ts';

describe('cyrillic', () => {
  test('stress marks go, the letters they sat on stay', () => {
    assert.strictEqual(cyrillic('Де́лать'), 'делать');
    assert.strictEqual(cyrillic('зна̀ть'), 'знать');
  });

  test('a diacritic that makes the letter is not a stress mark', () => {
    assert.strictEqual(cyrillic('Їжак'), 'їжак');
    assert.strictEqual(cyrillic('край'), 'край');
    assert.strictEqual(cyrillic('ёж'), 'ёж');
    assert.strictEqual(cyrillic('Куќа'), 'куќа');
    assert.strictEqual(cyrillic('луѓе'), 'луѓе');
  });

  test('every apostrophe is dropped, whichever one was typed', () => {
    assert.strictEqual(cyrillic("п'ять"), 'пять');
    assert.strictEqual(cyrillic('п’ять'), 'пять');
    assert.strictEqual(cyrillic('пʼять'), 'пять');
  });
});

describe('latin', () => {
  test('a word typed without diacritics meets the one typed with them', () => {
    assert.strictEqual(latin('Żółty'), 'zolty');
    assert.strictEqual(latin('příliš'), 'prilis');
    assert.strictEqual(latin('đak'), 'dak');
  });
});
