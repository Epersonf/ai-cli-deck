import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { registerErrorHandler } from '../errors.js';
import { registerSecurity } from '../security.js';
import { externalExecRoutes } from './externalExec.js';
import type { ExternalExecAuditEntry } from '../../../application/ExternalExecAudit.js';

const servers: ReturnType<typeof Fastify>[] = [];

function makeApp() {
  const server = Fastify();
  servers.push(server);
  const entries: ExternalExecAuditEntry[] = [];
  registerErrorHandler(server);
  registerSecurity(server, {
    bindHost: '127.0.0.1', allowedHosts: ['deck.example-tailnet.ts.net'], allowedOrigins: [],
    isValidToken: (token) => token === 'secret', isValidIntegrationToken: (token) => token === 'secret',
  });
  const externalExecAudit = { append: async (entry: ExternalExecAuditEntry) => { entries.push(entry); }, list: async () => entries };
  externalExecRoutes(server, {
    externalExec: { run: async (body) => { const result = { exitCode: 0, stdout: body.command, stderr: '', truncated: false, timedOut: false, durationMs: 12, cwd: body.cwd ?? '/work' }; await externalExecAudit.append({ id: 'test', command: body.command, cwd: result.cwd, startedAt: 'now', durationMs: 12, exitCode: 0, timedOut: false }); return result; } },
    externalExecAudit,
    agentTools: { browse: async (url, action) => ({ title: 'Example Domain', url, text: action === 'read' ? 'Example content' : '', truncated: false, durationMs: 8 }) },
    tailnet: { read: async () => ({ state: 'ready', cause: null, stage: 'connected', elapsedMs: 100 }) },
    externalRuntimeEvents: { list: async () => [{ at: '2026-12-21T18:25:00Z', component: 'server', cause: 'server exited rc=137' }] },
  });
  return { server, entries };
}

afterEach(async () => Promise.all(servers.splice(0).map((server) => server.close())));

describe('external terminal execution', () => {
  it('requires token and the exact MagicDNS host', async () => {
    const { server } = makeApp();
    expect((await server.inject({ method: 'POST', url: '/api/external/exec', headers: { host: 'deck.example-tailnet.ts.net' }, payload: { command: 'pwd' } })).statusCode).toBe(401);
    expect((await server.inject({ method: 'POST', url: '/api/external/exec', headers: { host: 'other.example-tailnet.ts.net', 'x-deck-token': 'secret' }, payload: { command: 'pwd' } })).statusCode).toBe(403);
  }, 15_000);

  it('executes bounded command, returns duration, and persists a readable audit entry', async () => {
    const { server, entries } = makeApp();
    const headers = { host: 'deck.example-tailnet.ts.net', 'x-deck-token': 'secret' };
    const result = await server.inject({ method: 'POST', url: '/api/external/exec', headers, payload: { command: 'pwd', cwd: '/work', timeoutSec: 5 } });
    expect(result.statusCode).toBe(200);
    expect(result.json()).toMatchObject({ stdout: 'pwd', stderr: '', durationMs: 12, truncated: false });
    expect(entries).toHaveLength(1);
    expect((await server.inject({ url: '/api/external/exec/audit', headers })).json().entries).toHaveLength(1);
  });

  it('rejects timeout above ceiling and unrelated MagicDNS routes', async () => {
    const { server } = makeApp();
    const headers = { host: 'deck.example-tailnet.ts.net', 'x-deck-token': 'secret' };
    expect((await server.inject({ method: 'POST', url: '/api/external/exec', headers, payload: { command: 'sleep 1', timeoutSec: 281 } })).statusCode).toBe(400);
    expect((await server.inject({ url: '/api/unrelated', headers })).statusCode).toBe(403);
  });

  it('requires token and audits direct headless browser requests', async () => {
    const { server, entries } = makeApp();
    const headers = { host: 'deck.example-tailnet.ts.net', 'x-deck-token': 'secret' };
    expect((await server.inject({ method: 'POST', url: '/api/external/browser', headers: { host: headers.host }, payload: { url: 'https://example.com' } })).statusCode).toBe(401);
    expect((await server.inject({ method: 'POST', url: '/api/external/browser', headers: { host: 'other.example-tailnet.ts.net', 'x-deck-token': 'secret' }, payload: { url: 'https://example.com' } })).statusCode).toBe(403);
    expect((await server.inject({ method: 'POST', url: '/api/external/browser', headers, payload: { url: 'https://example.com', timeoutSec: 121 } })).statusCode).toBe(400);
    const result = await server.inject({ method: 'POST', url: '/api/external/browser', headers, payload: { url: 'https://example.com', action: 'read', timeoutSec: 10 } });
    expect(result.statusCode).toBe(200);
    expect(result.json()).toMatchObject({ title: 'Example Domain', text: 'Example content', truncated: false });
    expect(entries[0]).toMatchObject({ command: 'browser read https://example.com', exitCode: 0, timedOut: false });
  });

  it('returns authenticated tailnet progress and restart causes to the external client', async () => {
    const { server } = makeApp();
    expect((await server.inject({ url: '/api/external/health', headers: { host: 'deck.example-tailnet.ts.net' } })).statusCode).toBe(401);
    expect((await server.inject({ url: '/api/external/health', headers: { host: 'localhost', 'x-deck-token': 'secret' } })).statusCode).toBe(403);
    expect((await server.inject({ url: '/api/external/health', headers: { host: 'deck.example-tailnet.ts.net', origin: 'https://evil.example', 'x-deck-token': 'secret' } })).statusCode).toBe(403);
    const result = await server.inject({ url: '/api/external/health', headers: { host: 'deck.example-tailnet.ts.net', 'x-deck-token': 'secret' } });
    expect(result.statusCode).toBe(200);
    expect(result.json()).toMatchObject({ tailnet: { stage: 'connected' }, events: [{ component: 'server', cause: 'server exited rc=137' }] });
  });
});
