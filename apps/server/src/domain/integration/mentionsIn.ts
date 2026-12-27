/** The members a text tags with `@name`; longer names are matched first, so one is never read as another. */
export function mentionsIn(text: string, members: readonly string[]): string[] {
  let rest = text.toLowerCase();
  const found: string[] = [];
  for (const name of [...members].sort((a, b) => b.length - a.length)) {
    const tag = `@${name.toLowerCase()}`;
    const at = rest.indexOf(tag);
    if (at < 0 || /[\p{L}\p{N}_-]/u.test(rest.charAt(at + tag.length))) continue;
    found.push(name);
    rest = rest.split(tag).join(' ');
  }
  return found;
}
