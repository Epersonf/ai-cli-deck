import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ExternalRuntimeEvents } from '../ExternalRuntimeEvents.js';
import { CrashJournal } from './CrashJournal.js';

const sample = () => ({ memory: null, temperatureC: 35, workingChats: ['e764b5c8'], recentEvents: [] });

describe('supervisor exit events as the Android app writes them', () => {
  it('orders mixed timestamp formats by time and gives the journal the real exit code', async () => {
    const root = await mkdtemp(join(tmpdir(), 'supervisor-'));
    const file = join(root, 'runtime-events.jsonl');
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const soon = new Date(Date.now() + 2000);
    const shell = soon.toISOString().replace(/\.\d+Z$/, '+00:00'); // server-supervisor.sh: date -Is
    const early = new Date(soon.getTime() - 4000).toISOString(); // DeckService.kt: Instant.now()
    await writeFile(file, [
      `{"at":"${shell}","component":"server","cause":"server exited rc=137 uptime=831s restart=2s"}`,
      `{"at":"${early}","component":"tsnet-helper","cause":"helper exit rc=1 uptime=3s restart=2s"}`,
    ].join('\n') + '\n');
    const events = new ExternalRuntimeEvents([file]);
    expect((await events.list()).map((e) => e.component)).toEqual(['tsnet-helper', 'server']);
    const second = new CrashJournal({ dir: root, sample, supervisorEvents: () => events.list() });
    await second.begin(60_000);
    second.stop();
    expect((await second.list())[0]).toMatchObject({ exitCode: 137, signal: 'SIGKILL' });
    await rm(root, { recursive: true, force: true });
  });
});
