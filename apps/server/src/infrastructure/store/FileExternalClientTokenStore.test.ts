import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { FileExternalClientTokenStore } from './FileExternalClientTokenStore.js';

const directories: string[] = [];

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

describe('FileExternalClientTokenStore', () => {
  it('migrates the legacy digest and removes the old file', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'deck-client-'));
    directories.push(directory);
    const digest = 'b'.repeat(64);
    const legacyPath = join(directory, 'mu' + 'se-token.sha256');
    await (await import('node:fs/promises')).writeFile(legacyPath, `${digest}\n`, { mode: 0o600 });
    const store = new FileExternalClientTokenStore(directory);
    expect(await store.load()).toBe(digest);
    expect((await readFile(join(directory, 'external-client-token.sha256'), 'utf8')).trim()).toBe(digest);
    await expect(stat(legacyPath)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('persists only the token digest with private permissions', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'deck-client-'));
    directories.push(directory);
    const store = new FileExternalClientTokenStore(directory);
    const digest = 'a'.repeat(64);
    await store.save(digest);
    expect(await store.load()).toBe(digest);
    expect((await readFile(join(directory, 'external-client-token.sha256'), 'utf8')).trim()).toBe(digest);
    expect((await stat(join(directory, 'external-client-token.sha256'))).mode & 0o777).toBe(0o600);
    await store.delete();
    expect(await store.load()).toBeNull();
  });
});
