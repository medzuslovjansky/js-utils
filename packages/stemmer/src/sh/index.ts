import { stemmerFor } from '../table.ts';

import { ENDINGS } from './endings.ts';
import { fold } from './fold.ts';

export { fold };

/** Serbo-Croatian. */
export const stem: (word: string) => string = stemmerFor(ENDINGS, fold);
