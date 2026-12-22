import Fastify from 'fastify';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CrashJournal } from '../../../application/crash/CrashJournal.js';
import { crashRoutes } from './crashRoutes.js';

describe('GET /api/external/crashes', () => {
  it('returns the reason for the last restart and the crash log', async () => {
    const root = await mkdtemp(join(tmpdir(), 'crash-route-'));
    const sample = () => ({ memory: null, temperatureC: 40, workingChats: ['c1'], recentEvents: [] });
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [{ at: new Date(Date.now() + 500).toISOString(), component: 'server', cause: 'server exited rc=143 uptime=9s' }] });
    await journal.begin(60_000);
    journal.stop();
    const app = Fastify();
    crashRoutes(app, { crashJournal: journal });
    const body = (await app.inject('/api/external/crashes')).json() as { lastRestart: { signal: string; workingChats: string[] }; entries: unknown[] };
    expect(body.lastRestart).toMatchObject({ signal: 'SIGTERM', workingChats: ['c1'] });
    expect(body.entries).toHaveLength(1);
    await app.close();
    await rm(root, { recursive: true, force: true });
  });
});
