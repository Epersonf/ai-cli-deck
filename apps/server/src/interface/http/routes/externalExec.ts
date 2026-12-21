import type { FastifyInstance } from 'fastify';
import { ExecBodySchema } from '@deck/shared';
import type { ExternalCommandRunner } from '../../../application/ExternalCommandRunner.js';
import { parseWith } from '../errors.js';

export function externalExecRoutes(app: FastifyInstance, c: Pick<import('../../container.js').Container, 'externalExec' | 'externalExecAudit'>): void {
  app.post('/api/external/exec', async (request) => c.externalExec.run(parseWith(ExecBodySchema, request.body)));
  app.get('/api/external/exec/audit', async () => ({ entries: await c.externalExecAudit.list() }));
}
