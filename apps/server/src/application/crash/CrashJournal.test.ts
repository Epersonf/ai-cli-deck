import { EventEmitter } from 'node:events';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CrashJournal } from './CrashJournal.js';
import { exitCause } from './exitCause.js';
import { installCrashHandlers } from './installCrashHandlers.js';

const dirs: string[] = [];
const dir = async (): Promise<string> => { const d = await mkdtemp(join(tmpdir(), 'crash-')); dirs.push(d); return d; };
afterEach(async () => { await Promise.all(dirs.splice(0).map((d) => rm(d, { recursive: true, force: true }))); });

const sample = () => ({ memory: { rssMiB: 210, freeMiB: 640, totalMiB: 3800 }, temperatureC: 43.5, processes: 31, workingChats: ['chat-a', 'chat-b'], recentEvents: ['chat chat-a', 'busy chat-b'] });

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
    expect(entry).toMatchObject({ kind: 'crash', exitCode: 137, signal: 'SIGKILL', temperatureC: 43.5, processes: 31, workingChats: ['chat-a', 'chat-b'], memory: { rssMiB: 210, freeMiB: 640, totalMiB: 3800 } });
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

  it('matches supervisor lines whose timestamp carries a local UTC offset', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const later = new Date(Date.now() + 1000);
    const offsetStamp = new Date(later.getTime() - 3 * 3600_000).toISOString().replace('Z', '-03:00').replace(/\.\d+/, '');
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [
      { at: offsetStamp, component: 'server', cause: 'server exited rc=137 uptime=9s' },
    ] });
    await second.begin(60_000);
    second.stop();
    expect((await second.list())[0]).toMatchObject({ exitCode: 137, signal: 'SIGKILL' });
  });

  it('keeps at least three days of entries and drops those older than the retention window', async () => {
    const root = await dir();
    const now = new Date('2026-12-22T12:00:00Z');
    const entry = (days: number) => JSON.stringify({ at: new Date(now.getTime() - days * 86_400_000).toISOString(), kind: 'crash', cause: `${days}d` });
    await writeFile(join(root, 'crash-log.jsonl'), [entry(10), entry(3.5), entry(1)].join('\n') + '\n');
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], now: () => now });
    await journal.begin(60_000);
    journal.stop();
    expect((await journal.list()).map((e) => e.cause)).toEqual(['1d', '3.5d']);
    expect(await readFile(join(root, 'crash-log.jsonl'), 'utf8')).not.toContain('10d');
  });

  it('keeps noted events (such as slow listings) in the recent events of the next crash entry', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(20);
    first.note('2026-12-22T16:59:03.000Z listing-slow /api/sessions/:id/tree pending>3000ms');
    await new Promise((resolve) => setTimeout(resolve, 60));
    first.stop();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await second.begin(60_000);
    second.stop();
    expect((await second.list())[0]?.recentEvents).toContain('2026-12-22T16:59:03.000Z listing-slow /api/sessions/:id/tree pending>3000ms');
  });

  it('prunes old entries while the server keeps running, without waiting for a restart', async () => {
    const root = await dir();
    let now = new Date('2026-12-22T12:00:00Z');
    const old = JSON.stringify({ at: '2026-12-10T00:00:00Z', kind: 'crash', cause: 'old' });
    await writeFile(join(root, 'crash-log.jsonl'), `${old}\n`);
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], now: () => now });
    await journal.begin(20);
    await writeFile(join(root, 'crash-log.jsonl'), `${old}\n`); // an old line appears again later
    now = new Date(now.getTime() + 2 * 3600_000);
    await new Promise((resolve) => setTimeout(resolve, 80));
    journal.stop();
    expect(await readFile(join(root, 'crash-log.jsonl'), 'utf8')).toBe('');
  });

  it('uses the exit reason the Android app recorded when the whole app process was killed', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [
      { at: new Date(Date.now() + 1000).toISOString(), component: 'app', cause: 'app process exited reason=LOW_MEMORY signal=9 rc=137 rss=2400000kB description=empty #17' },
    ] });
    await second.begin(60_000);
    second.stop();
    const [entry] = await second.list();
    expect(entry).toMatchObject({ exitCode: 137, signal: 'SIGKILL' });
    expect(entry?.cause).toContain('reason=LOW_MEMORY');
  });

  it('still records a crash when the kill cut the heartbeat file in half', async () => {
    const root = await dir();
    await writeFile(join(root, 'run-state.json'), '{"memory":{"rssMiB":139,"free');
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await journal.begin(60_000);
    journal.stop();
    const [entry] = await journal.list();
    expect(entry).toMatchObject({ kind: 'crash', uptimeSeconds: null, workingChats: [] });
    expect(entry?.cause).toContain('heartbeat file was unreadable');
  });

  it('writes the heartbeat through a temporary file so a kill never leaves it half written', async () => {
    const root = await dir();
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await journal.begin(60_000);
    journal.stop();
    expect(JSON.parse(await readFile(join(root, 'run-state.json'), 'utf8')).ended).toBe(false);
    expect((await readdir(root)).filter((name) => name.endsWith('.tmp'))).toEqual([]);
  });

  it('adds the helper warnings around the crash (accept4 ENOSYS, fetch failed) to the entry, before and after the last heartbeat', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const around = (ms: number) => new Date(Date.now() + ms).toISOString();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], helperWarnings: async () => [
      { at: around(2000), kind: 'accept4-enosys' }, { at: around(3000), kind: 'fetch-failed' },
    ] });
    await second.begin(60_000);
    second.stop();
    const events = (await second.list())[0]?.recentEvents ?? [];
    expect(events.some((line) => line.endsWith('helper-warning accept4-enosys'))).toBe(true);
    expect(events.some((line) => line.endsWith('helper-warning fetch-failed'))).toBe(true);
  });

  it('notes helper warnings seen while running, once each', async () => {
    const root = await dir();
    const seen = { at: new Date().toISOString(), kind: 'accept4-enosys' };
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], helperWarnings: async () => [seen] });
    await first.begin(15);
    await new Promise((resolve) => setTimeout(resolve, 80));
    first.stop();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await second.begin(60_000);
    second.stop();
    const events = (await second.list())[0]?.recentEvents ?? [];
    expect(events.filter((line) => line.includes('helper-warning accept4-enosys'))).toHaveLength(1);
  });

  it('records an installation as an update, not a crash, when the installed release changed', async () => {
    const root = await dir();
    let release = '0fcf665-1';
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], release: async () => release });
    await first.begin(60_000);
    first.stop(); // the install killed the old deck without a clean shutdown
    release = '297af8d-2';
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], release: async () => release });
    await second.begin(60_000);
    second.stop();
    const [entry] = await second.list();
    expect(entry).toMatchObject({ kind: 'update', exitCode: null, signal: null, workingChats: ['chat-a', 'chat-b'] });
    expect(entry?.cause).toContain('0fcf665-1 to 297af8d-2');
  });

  it('keeps a restart on the same release a crash', async () => {
    const root = await dir();
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], release: async () => 'same-1' });
    await first.begin(60_000);
    first.stop();
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [], release: async () => 'same-1' });
    await second.begin(60_000);
    second.stop();
    expect((await second.list())[0]?.kind).toBe('crash');
  });
});
