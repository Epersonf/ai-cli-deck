import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { HelperOutput } from './HelperOutput.js';

async function logWith(text: string): Promise<string> {
  const path = join(await mkdtemp(join(tmpdir(), 'helper-')), 'helper.log');
  await writeFile(path, text);
  return path;
}

describe('HelperOutput', () => {
  it('returns the last lines of the helper terminal output', async () => {
    const output = new HelperOutput(await logWith('a\nb\nc\n'), 2);
    expect((await output.read()).lines).toEqual(['b', 'c']);
  });

  it('names the command the supervisor runs', async () => {
    const output = new HelperOutput(await logWith(''), 5);
    expect((await output.read()).command).toBe('/opt/deck-tsnet');
  });

  it('returns no lines when the helper never wrote a log', async () => {
    const output = new HelperOutput('/nonexistent/helper.log', 5);
    expect((await output.read()).lines).toEqual([]);
  });
});
