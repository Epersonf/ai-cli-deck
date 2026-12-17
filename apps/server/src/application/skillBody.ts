import { readFile } from 'node:fs/promises';

/** The instructions of a SKILL.md: without the credit comment and the frontmatter. */
export async function skillBody(path: string): Promise<string> {
  const source = await readFile(path, 'utf8');
  return source
    .replace(/^\s*<!--[\s\S]*?-->\s*/, '')
    .replace(/^---\r?\n[\s\S]*?---\r?\n/, '')
    .trim();
}
