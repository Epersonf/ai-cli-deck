import type { FastifyInstance } from 'fastify';
import { ExecBodySchema, ExternalBrowserBodySchema, type ExecBody, type ExternalBrowserBody } from '@deck/shared';
import type { ExternalExecResult } from '../../../application/ExternalCommandRunner.js';
import type { ExternalExecAudit } from '../../../application/ExternalExecAudit.js';
import { parseWith } from '../errors.js';

interface ExternalExecRouteDeps {
  externalExec: { run(body: ExecBody): Promise<ExternalExecResult> };
  externalExecAudit: ExternalExecAudit;
  agentTools: { browse(url: string, action: 'read' | 'title', timeoutSec: number): Promise<{ title: string; url: string; text: string; truncated: boolean; durationMs: number }> };
  tailnet: { read(): Promise<unknown> };
  externalRuntimeEvents: { list(): Promise<unknown[]> };
}

export function externalExecRoutes(app: FastifyInstance, c: ExternalExecRouteDeps): void {
  app.post('/api/external/exec', async (request) => c.externalExec.run(parseWith(ExecBodySchema, request.body)));
  app.get('/api/external/exec/audit', async () => ({ entries: await c.externalExecAudit.list() }));
  app.get('/api/external/health', async () => ({ tailnet: await c.tailnet.read(), events: await c.externalRuntimeEvents.list() }));
  app.post('/api/external/browser', async (request) => {
    const body: ExternalBrowserBody = parseWith(ExternalBrowserBodySchema, request.body);
    const startedAt = new Date();
    try {
      const result = await c.agentTools.browse(body.url, body.action, body.timeoutSec);
      await c.externalExecAudit.append({ id: randomUUID(), command: `browser ${body.action} ${body.url}`, cwd: process.cwd(), startedAt: startedAt.toISOString(), durationMs: result.durationMs, exitCode: 0, timedOut: false });
      return result;
    } catch (error) {
      await c.externalExecAudit.append({ id: randomUUID(), command: `browser ${body.action} ${body.url}`, cwd: process.cwd(), startedAt: startedAt.toISOString(), durationMs: Date.now() - startedAt.getTime(), exitCode: 1, timedOut: error instanceof Error && /timed out/i.test(error.message) });
      throw error;
    }
  });
}
import { randomUUID } from 'node:crypto';
