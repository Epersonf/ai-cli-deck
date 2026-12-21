import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { SqliteExternalExecAudit } from './SqliteExternalExecAudit.js';

let directory = '';
afterEach(async () => { if (directory) await rm(directory, { recursive: true, force: true }); directory = ''; });

describe('SQLite external execution audit', () => {
  it('keeps entries after reopening the database', async () => {
    directory = await mkdtemp(join(tmpdir(), 'deck-audit-'));
    const path = join(directory, 'audit.sqlite');
    const audit = await SqliteExternalExecAudit.open(path);
    const entry = { id: 'one', command: 'pwd', cwd: directory, startedAt: '2026-12-21T00:00:00.000Z', durationMs: 12, exitCode: 0, timedOut: false };
    await audit.append(entry);
    expect(await (await SqliteExternalExecAudit.open(path)).list()).toEqual([entry]);
  });
});
