import { cyrillic } from '../folds.ts';

/** `ё` as `е`. */
export function fold(word: string): string {
  return cyrillic(word).replace(/ё/g, 'е');
}
