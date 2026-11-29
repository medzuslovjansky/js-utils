/** Stress marks, but not the acute of `ѓ` and `ќ`. */
const STRESS = /(?<![гк])[\u0300\u0301]/g;
const MARKS = /\p{M}+/gu;
const APOSTROPHE = /['’ʼ]/g;

/** Lowercase Cyrillic without stress marks and apostrophes. */
export function cyrillic(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(STRESS, '')
    .normalize('NFC')
    .replace(APOSTROPHE, '');
}

/** Lowercase Latin without diacritics and apostrophes. */
export function latin(word: string): string {
  return word
    .toLowerCase()
    .replace(/ł/g, 'l')
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(MARKS, '')
    .replace(APOSTROPHE, '');
}
