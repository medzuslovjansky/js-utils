/** Minimal stem length. */
const MIN_STEM = 3;

/**
 * A stemmer from a table of whitespace-separated rules: a word-final context,
 * one digit (letters to cut) and optional letters to append, e.g. `ами3`,
 * `ек2к`. The longest matching context wins; `^` marks a whole word.
 */
export function stemmerFor(
  endings: string,
  toKey: (word: string) => string,
): (word: string) => string {
  const table = new Map<string, [cut: number, append: string]>();
  let longest = 0;

  for (const entry of endings.trim().split(/\s+/)) {
    const at = entry.search(/\d/);
    const context = entry.slice(0, at);
    table.set(context, [Number(entry[at]), entry.slice(at + 1)]);
    if (context.length > longest) longest = context.length;
  }

  return (word) => {
    const w = toKey(word);

    const whole = table.get('^' + w);
    if (whole) return w.slice(0, w.length - whole[0]) + whole[1];

    let cut = 0;
    let append = '';
    for (let d = Math.min(longest, w.length); d >= 0; d--) {
      const hit = table.get(w.slice(w.length - d));
      if (hit !== undefined) {
        [cut, append] = hit;
        break;
      }
    }

    if (w.length - cut < MIN_STEM) return w.slice(0, MIN_STEM);
    return w.slice(0, w.length - cut) + append;
  };
}
