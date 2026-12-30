import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { SqlFile } from './SqlFile.js';
import { SqliteRoutineStore } from './SqliteRoutineStore.js';

let directory = '';
afterEach(async () => {
  if (directory) await rm(directory, { recursive: true, force: true });
  directory = '';
});

describe('SQLite routine store', () => {
  it('restores routines and owner time zone, and rejects invalid stored rows', async () => {
    directory = await mkdtemp(join(tmpdir(), 'deck-routines-'));
    const path = join(directory, 'routines.sqlite');
    const store = await SqliteRoutineStore.open(path);
    const routine = { id: 'r1', chatId: 'c1', cron: '0 9 * * *', timeZone: 'UTC', message: 'check', title: '', createdAt: '2026-12-29T00:00:00.000Z', lastRun: null };
    await store.save(routine);
    await store.saveOwnerTimeZone('Europe/Lisbon');
    const restored = await SqliteRoutineStore.open(path);
    expect(restored.list()).toEqual([routine]);
    expect(restored.ownerTimeZone()).toBe('Europe/Lisbon');

    const file = await SqlFile.open(path, '');
    file.run('UPDATE routines SET value = ? WHERE id = ?', ['{}', 'r1']);
    await file.save();
    await expect(SqliteRoutineStore.open(path)).rejects.toThrow();
  });
});
