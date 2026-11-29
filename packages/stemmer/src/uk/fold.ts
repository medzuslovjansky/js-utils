import { cyrillic } from '../folds.ts';

/** `ґ` as `г`. */
export function fold(word: string): string {
  return cyrillic(word).replace(/ґ/g, 'г');
}
