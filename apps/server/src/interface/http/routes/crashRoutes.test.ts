import Fastify from 'fastify';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CrashJournal } from '../../../application/crash/CrashJournal.js';
import { registerSecurity } from '../security.js';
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

  it('answers only a caller holding the deck token, with every documented field and never the token', async () => {
    const root = await mkdtemp(join(tmpdir(), 'crash-route-'));
    const sample = () => ({ memory: { rssMiB: 120, freeMiB: 900, totalMiB: 7565 }, temperatureC: null, workingChats: ['c1'], recentEvents: ['2026-12-22T18:12:40.000Z helper-warning accept4-enosys'] });
    const first = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await first.begin(60_000);
    first.stop();
    const journal = new CrashJournal({ dir: root, sample, supervisorEvents: async () => [] });
    await journal.begin(60_000);
    journal.stop();
    const app = Fastify();
    registerSecurity(app, { bindHost: '127.0.0.1', allowedOrigins: [], allowedHosts: ['phone.example-tailnet.ts.net'], isValidToken: () => false, isValidIntegrationToken: (t) => t === 'secret-token' });
    crashRoutes(app, { crashJournal: journal });
    await app.ready();
    const host = 'phone.example-tailnet.ts.net';
    expect((await app.inject({ url: '/api/external/crashes', headers: { host } })).statusCode).toBe(401);
    const ok = await app.inject({ url: '/api/external/crashes', headers: { host, 'x-deck-token': 'secret-token' } });
    expect(ok.statusCode).toBe(200);
    expect(ok.body).not.toContain('secret-token');
    const [entry] = (ok.json() as { entries: Record<string, unknown>[] }).entries;
    expect(Object.keys(entry ?? {}).sort()).toEqual(['at', 'cause', 'exitCode', 'kind', 'memory', 'processes', 'recentEvents', 'signal', 'temperatureC', 'uptimeSeconds', 'workingChats']);
    expect(entry).toMatchObject({ exitCode: null, signal: null, temperatureC: null });
    await app.close();
    await rm(root, { recursive: true, force: true });
  });
});
