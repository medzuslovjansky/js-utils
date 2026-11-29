import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['горад', 'горада', 'гораду', 'горадзе', 'гарады', 'гарадоў', 'гарадамі'],
  ['новы', 'новая', 'новае', 'новага', 'новым', 'новымі', 'новых', 'новую'],
  ['кніга', 'кнігі', 'кнігу', 'кнігай', 'кнігамі', 'кнігах'],
  ['чытаць', 'чытаю', 'чытаеш', 'чытае', 'чытаў', 'чытала', 'чытаючы'],
  ['вучыць', 'вучыцца', 'вучуся', 'вучыўся', 'вучыла'],
  ['вецер', 'ветру', 'ветры', 'вятры', 'вятрамі'],
  ['сястра', 'сястры', 'сястру', 'сёстры', 'сёстраў'],
  ['хацець', 'хачу', 'хочаш', 'хоча', 'хочуць', 'хацеў'],
];

describe('be', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither stress marks, nor the apostrophe, nor ў change the key', () => {
    assert.strictEqual(stem('Но́вы'), stem('новы'));
    assert.strictEqual(stem('з’явіцца'), stem("з'явіцца"));
    assert.strictEqual(stem('ўзяць'), stem('узяць'));
    assert.strictEqual(fold('Ўзяў'), 'узяу');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['горад', 'гара', 'голад', 'гук', 'гусь', 'год'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });

  test('matches inside a phrase', () => {
    const query = ['новы', 'год'].map(stem);
    const title = ['З', 'Новым', 'годам'].map(stem);

    for (const key of query) assert.ok(title.includes(key), key);
  });
});
