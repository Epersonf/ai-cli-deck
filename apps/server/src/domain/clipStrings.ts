/** `value` with every string inside it cut to `limit` characters, saying how much was left out. */
export function clipStrings(value: unknown, limit: number): unknown {
  if (typeof value === 'string')
    return value.length > limit ? `${value.slice(0, limit)}… [${value.length - limit} more characters]` : value;
  if (Array.isArray(value)) return value.map((item) => clipStrings(item, limit));
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clipStrings(item, limit)]));
}
