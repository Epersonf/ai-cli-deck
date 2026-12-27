/** A sent message apart again: the line it quotes (if it opens with one) and what was written. */
export function splitQuote(text: string): { quote: string | null; body: string } {
  const match = /^> ([^\n]*)(?:\n\n|$)/.exec(text);
  return match ? { quote: match[1] ?? '', body: text.slice(match[0].length) } : { quote: null, body: text };
}
