const fold = (text: string): string => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** True when every word of the query appears in the chat's name, folder or profile (case and accents ignored). */
export function matchesQuery(query: string, fields: readonly (string | null | undefined)[]): boolean {
  const terms = fold(query).trim().split(/\s+/).filter(Boolean);
  const haystack = fold(fields.filter(Boolean).join(' '));
  return terms.every((term) => haystack.includes(term));
}
