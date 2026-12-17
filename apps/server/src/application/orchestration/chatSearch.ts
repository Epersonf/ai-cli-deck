const marks = /\p{M}/gu;

/** Lower case without accents, so "Reuniao" finds "reunião". */
export const fold = (text: string): string =>
  text.normalize('NFD').replace(marks, '').toLowerCase();

export const wordsOf = (query: string): string[] => fold(query).split(/\s+/).filter(Boolean);

/** True when every word of the query appears somewhere in the fields (any order, any field). */
export function matchesQuery(fields: readonly string[], query: string): boolean {
  const text = fold(fields.join('\n'));
  return wordsOf(query).every((word) => text.includes(word));
}

/** Folded text and, for each folded character, where it came from in the original (to cut an excerpt of the original). */
export function foldMapped(text: string): { folded: string; origin: number[] } {
  let folded = '';
  const origin: number[] = [];
  let at = 0;
  for (const char of text) {
    const part = fold(char);
    for (let i = 0; i < part.length; i += 1) origin.push(at);
    folded += part;
    at += char.length;
  }
  return { folded, origin };
}
