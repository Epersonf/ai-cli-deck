/**
 * At most `max` characters, with an ellipsis where something was cut: from the end of the text by
 * default, or from its start (`keep: 'end'`) to keep the last words. Never splits a surrogate pair.
 */
export function cutText(text: string, max: number, keep: 'start' | 'end' = 'start'): string {
  if (text.length <= max) return text;
  if (keep === 'end') {
    let from = text.length - (max - 1);
    if (/[\uDC00-\uDFFF]/.test(text[from] ?? '')) from += 1;
    return `…${text.slice(from)}`;
  }
  let end = max - 1;
  if (/[\uD800-\uDBFF]/.test(text[end - 1] ?? '')) end -= 1;
  return `${text.slice(0, end)}…`;
}
