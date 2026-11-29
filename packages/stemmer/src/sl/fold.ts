import { latin } from '../folds.ts';

/** Latin without diacritics, tonal marks included; `ə` as `e`. */
export function fold(word: string): string {
  return latin(word).replace(/ə/g, 'e');
}
