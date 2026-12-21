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
});
