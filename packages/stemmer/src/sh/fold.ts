import { latin } from '../folds.ts';

const LATIN: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  ђ: 'dj',
  đ: 'dj',
  ð: 'dj',
  е: 'e',
  ж: 'ž',
  з: 'z',
  и: 'i',
  ј: 'j',
  к: 'k',
  л: 'l',
  љ: 'lj',
  м: 'm',
  н: 'n',
  њ: 'nj',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  ћ: 'ć',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'c',
  ч: 'č',
  џ: 'dž',
  ш: 'š',
};

const SUPERLATIVE = /^naj(?=.+(j|s|c)(i|a|e|u|eg|ega|em|emu|im|ih|ima|oj|om)$)/;

/** Both alphabets to one Latin key, without diacritics and the `naj-` of superlatives. */
export function fold(word: string): string {
  let out = '';
  for (const ch of word.toLowerCase().normalize('NFD')) out += LATIN[ch] ?? ch;
  return latin(out).replace(SUPERLATIVE, '');
}
