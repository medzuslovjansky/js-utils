import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['wòda', 'wòdë', 'wòdów', 'wòdze', 'wòdóm', 'wòdã', 'wòdą', 'wòdach'],
  ['rëba', 'rëbë', 'rëbów', 'rëbie', 'rëbóm', 'rëbã', 'rëbą', 'rëbama'],
  ['kòt', 'kòta', 'kòtów', 'kòtowi', 'kòtu', 'kòtã', 'kòtem', 'kòtach'],
  ['chłodny', 'chłodnô', 'chłodné', 'chłodnégò', 'chłodnëch', 'chłodnym'],
  ['nowi', 'nowô', 'nowé', 'nowégò', 'nowëch', 'nowémù', 'nowim', 'nową'],
  ['robic', 'robiã', 'robisz', 'robi', 'robią', 'robił', 'robiła', 'robilë'],
  ['bëc', 'jem', 'je', 'są', 'bãdã', 'béł', 'bëła'],
  ['syn', 'sënowie', 'sëna', 'sënów', 'sënowi'],
];

describe('csb', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('Wòdë'), stem('wode'));
    assert.strictEqual(fold('Chłodnô'), 'chlodno');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['wòda', 'wòdka', 'rëba', 'rok', 'robic', 'robòta'].map(stem);
    assert.strictEqual(new Set(keys).size, keys.length);
  });
});
