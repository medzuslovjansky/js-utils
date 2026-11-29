import { cyrillic } from '../folds.ts';

/** `ў` as `у`. */
export function fold(word: string): string {
  return cyrillic(word).replace(/ў/g, 'у');
}
