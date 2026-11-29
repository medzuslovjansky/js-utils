import assert from 'node:assert';
import { describe, test } from 'node:test';

import { stemmerFor } from './table.ts';

const same = (word: string) => word;

describe('stemmerFor', () => {
  test('the longest context decides the cut', () => {
    const stem = stemmerFor('0 а1 ами3', same);

    assert.strictEqual(stem('палка'), 'палк');
    assert.strictEqual(stem('палками'), 'палк');
    assert.strictEqual(stem('палок'), 'палок');
  });

  test('a rule can give the stem back the letter a fleeting vowel displaced', () => {
    const stem = stemmerFor('0 а1 ек2к', same);

    assert.strictEqual(stem('палочек'), stem('палочка'));
  });

  test('a whole word overrides every ending, and the floor on stem length', () => {
    const stem = stemmerFor('0 ^шел3ид', same);

    assert.strictEqual(stem('шел'), 'ид');
    assert.strictEqual(stem('нашел'), 'нашел');
  });

  test('a cut that would leave less than a stem is clamped', () => {
    const stem = stemmerFor('0 ами3', same);

    assert.strictEqual(stem('ами'), 'ами');
    assert.strictEqual(stem('нами'), 'нам');
    assert.strictEqual(stem('я'), 'я');
  });

  test('the fold runs before the table sees the word', () => {
    const stem = stemmerFor('0 а1', (word) => word.toLowerCase());

    assert.strictEqual(stem('ПАЛКА'), 'палк');
  });
});
