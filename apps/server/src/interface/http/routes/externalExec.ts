import type { FastifyInstance } from 'fastify';
import { ExecBodySchema, type ExecBody } from '@deck/shared';
import type { ExternalExecResult } from '../../../application/ExternalCommandRunner.js';
import type { ExternalExecAudit } from '../../../application/ExternalExecAudit.js';
import { parseWith } from '../errors.js';

interface ExternalExecRouteDeps {
  externalExec: { run(body: ExecBody): Promise<ExternalExecResult> };
  externalExecAudit: ExternalExecAudit;
}

export function externalExecRoutes(app: FastifyInstance, c: ExternalExecRouteDeps): void {
  app.post('/api/external/exec', async (request) => c.externalExec.run(parseWith(ExecBodySchema, request.body)));
  app.get('/api/external/exec/audit', async () => ({ entries: await c.externalExecAudit.list() }));
}
