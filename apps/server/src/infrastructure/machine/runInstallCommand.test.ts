import { describe, expect, it } from 'vitest';
import { runInstallCommand } from './runInstallCommand.js';

const env = Object.fromEntries(
  Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined),
);
const node = (code: string, timeoutMs = 20_000) =>
  runInstallCommand(process.execPath, ['-e', code], env, timeoutMs);

describe('an install command', () => {
  it('returns what it printed', async () => {
    await expect(node("process.stdout.write('done')")).resolves.toBe('done');
  });

  it('fails with the end of the error output, which names the cause', async () => {
    const code = "process.stderr.write('x'.repeat(5000) + 'THE CAUSE'); process.exit(1)";
    const error = (await node(code).catch((e: unknown) => e)) as Error;
    expect(error.message.endsWith('THE CAUSE')).toBe(true);
    expect(error.message.length).toBeLessThan(700);
  });

  it('says when it ran out of time', async () => {
    await expect(node('setTimeout(() => {}, 60000)', 1000)).rejects.toThrow('timed out after 1s');
  });
});
