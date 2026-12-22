import { EventEmitter } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CrashJournal } from './CrashJournal.js';
import { exitCause } from './exitCause.js';
import { installCrashHandlers } from './installCrashHandlers.js';

const dirs: string[] = [];
const dir = async (): Promise<string> => { const d = await mkdtemp(join(tmpdir(), 'crash-')); dirs.push(d); return d; };
afterEach(async () => { await Promise.all(dirs.splice(0).map((d) => rm(d, { recursive: true, force: true }))); });

const sample = () => ({ memory: { rssMiB: 210, freeMiB: 640, totalMiB: 3800 }, temperatureC: 43.5, workingChats: ['chat-a', 'chat-b'], recentEvents: ['chat chat-a', 'busy chat-b'] });

describe('exitCause', () => {
  it('reads the exit code and the signal behind 128 + n', () => {
    expect(exitCause('server exited rc=137 uptime=52s')).toEqual({ exitCode: 137, signal: 'SIGKILL' });
    expect(exitCause('server exited rc=1 uptime=3s')).toEqual({ exitCode: 1, signal: null });
    expect(exitCause('nothing here')).toEqual({ exitCode: null, signal: null });
  });
});

describe('CrashJournal', () => {
  it('a server killed without warning is recorded at the next start with cause, signal, memory, temperature and chats', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop(); // the process is gone: no clean end was written

    const second = new CrashJournal({ dir: root, sample: () => ({ ...sample(), workingChats: [] }), supervisorEvents: async () => [
      { at: new Date(Date.now() + 1000).toISOString(), component: 'server', cause: 'server exited rc=137 uptime=52s' },
    ] });
    await second.begin(60_000);
    second.stop();
    const [entry] = await second.list();
    expect(entry).toMatchObject({ kind: 'crash', exitCode: 137, signal: 'SIGKILL', temperatureC: 43.5, workingChats: ['chat-a', 'chat-b'], memory: { rssMiB: 210, freeMiB: 640, totalMiB: 3800 } });
    expect(entry?.cause).toContain('rc=137');
    expect(entry?.recentEvents).toEqual(['chat chat-a', 'busy chat-b']);
    expect((await second.lastRestart())?.signal).toBe('SIGKILL');
    expect(await readFile(join(root, 'crash-log.jsonl'), 'utf8')).toContain('SIGKILL');
  });

  it('a clean shutdown does not look like a crash at the next start', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.recordEnd('shutdown', 'Received SIGTERM', null, 'SIGTERM');
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await second.begin(60_000);
    second.stop();
    const entries = await second.list();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ kind: 'shutdown', signal: 'SIGTERM' });
  });

  it('records uncaught errors and stop signals before the process exits', async () => {
    const root = await dir();
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await journal.begin(60_000);
    const target = Object.assign(new EventEmitter(), { exit: vi.fn() }) as unknown as NodeJS.Process;
    installCrashHandlers(journal, target);
    target.emit('uncaughtException', new Error('boom'));
    expect(target.exit).toHaveBeenCalledWith(1);
    const [entry] = await journal.list();
    expect(entry).toMatchObject({ kind: 'crash', exitCode: 1 });
    expect(entry?.cause).toContain('boom');
  });
});
