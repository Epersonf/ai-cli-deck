import { mkdtemp, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { SecretEnvWriter } from './SecretEnvWriter.js';

let folder = '';
afterEach(async () => {
  if (folder) await rm(folder, { recursive: true, force: true });
});

describe('secret env writer', () => {
  it('writes a secret to the requested env key and reports metadata only', async () => {
    folder = await mkdtemp(join(tmpdir(), 'deck-secret-'));
    const result = await new SecretEnvWriter().write(folder, '.env', 'API_KEY', 'private-value');

    expect(result).toEqual({ path: '.env', key: 'API_KEY', saved: true });
    expect(await readFile(join(folder, '.env'), 'utf8')).toContain('API_KEY="private-value"');
    expect((await stat(join(folder, '.env'))).mode & 0o777).toBe(0o600);
    expect(JSON.stringify(result)).not.toContain('private-value');
  });

  it('rejects paths outside the chat folder and files that are not env files', async () => {
    folder = await mkdtemp(join(tmpdir(), 'deck-secret-'));
    const writer = new SecretEnvWriter();

    await expect(writer.write(folder, '../outside.env', 'API_KEY', 'private')).rejects.toThrow(
      'inside the chat folder',
    );
    await expect(writer.write(folder, 'README.md', 'API_KEY', 'private')).rejects.toThrow(
      'env file',
    );
  });

  it('rejects a symbolic link as the destination', async () => {
    folder = await mkdtemp(join(tmpdir(), 'deck-secret-'));
    const target = join(folder, 'target.env');
    await writeFile(target, 'KEEP=true\n');
    await symlink(target, join(folder, '.env'));

    await expect(new SecretEnvWriter().write(folder, '.env', 'API_KEY', 'private')).rejects.toThrow(
      'regular file',
    );
  });
});
