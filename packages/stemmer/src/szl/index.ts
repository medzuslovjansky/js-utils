import { stemmerFor } from '../table.ts';

import { ENDINGS } from './endings.ts';
import { fold } from './fold.ts';

export { fold };

/** Silesian. */
export const stem: (word: string) => string = stemmerFor(ENDINGS, fold);
