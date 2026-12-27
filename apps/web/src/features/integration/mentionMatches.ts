/** The members that complete the `@name` being typed at the end of the text (none when there is no `@`). */
export function mentionMatches(text: string, members: readonly string[]): string[] {
  const typed = /(?:^|\s)@([^@\n]*)$/.exec(text)?.[1]?.toLowerCase();
  if (typed === undefined) return [];
  return members.filter((name) => name.toLowerCase().startsWith(typed) && name.toLowerCase() !== typed.trimEnd());
}
