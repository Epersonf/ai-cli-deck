/** `Name: value` lines as headers; lines without a name or a value are left out. */
export function headerLines(text: string): Record<string, string> {
  const pairs = text.split('\n').map((line) => /^\s*([A-Za-z0-9-]+)\s*:\s*(.+?)\s*$/.exec(line));
  return Object.fromEntries(pairs.flatMap((match) => (match ? [[match[1] ?? '', match[2] ?? '']] : [])));
}
