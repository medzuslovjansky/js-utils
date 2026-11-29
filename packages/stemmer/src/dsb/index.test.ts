import assert from 'node:assert';
import { describe, test } from 'node:test';

import { fold, stem } from './index.ts';

/** Every form here has to reach the same key as the others on its row. */
const PARADIGMS: string[][] = [
  ['ryba', 'rybje', 'ryby', 'rybowu', 'rybow', 'ryboma', 'rybam', 'rybami'],
  ['słownik', 'słownika', 'słowniki', 'słownikowu', 'słownikoju', 'słowniku'],
  ['město', 'města', 'městowu', 'městow', 'městoju', 'městu', 'městoma'],
  ['dobry', 'dobra', 'dobre', 'dobrego', 'dobreje', 'dobrych', 'dobryma'],
  ['serbski', 'serbska', 'serbske', 'serbskego', 'serbskich', 'serbskemu'],
  ['źěłaś', 'źěłam', 'źěłamy', 'źěłaš', 'źěła', 'źěłaju', 'źěłach', 'źěłachu'],
  ['pjas', 'psa', 'psy', 'psowu', 'psow', 'psoju', 'psam', 'psom', 'psami'],
  ['byś', 'smy', 'sy', 'jo', 'su', 'buźo', 'běch', 'buch'],
];

describe('dsb', () => {
  for (const forms of PARADIGMS) {
    test(`one key for ${forms[0]}`, () => {
      const keys = new Set(forms.map(stem));
      assert.strictEqual(keys.size, 1, [...keys].join(', '));
    });
  }

  test('neither diacritics nor case change the key', () => {
    assert.strictEqual(stem('Źěłaju'), stem('zelaju'));
    assert.strictEqual(fold('Słownik'), 'slownik');
  });

  test('unrelated words keep their own keys', () => {
    const keys = ['woda', 'wódka', 'ryba', 'ruka', 'słownik', 'słowo'].map(
      stem,
    );
    assert.strictEqual(new Set(keys).size, keys.length);
  });
});
