import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { forbidden } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { agentOf } from './agentOf.js';
import { folderAllowed } from './folderAllowed.js';
import { IntegrationCreateSchema } from '../../integration/IntegrationCreateSchema.js';

const CwdBody = z.object({ cwd: z.string().min(1).max(4000) });

/** What only approved agents are held to, on top of their scopes (new chats stay in the allowed folders; send and stop reach any chat); the owner and token clients are not touched. */
export function agentRules(app: FastifyInstance, c: Container, folders: () => readonly string[]): void {
  app.addHook('preHandler', async (request) => {
    const grant = agentOf(request);
    if (!grant || grant.scopes.includes('full')) return;
    const path = request.url.split('?')[0] ?? '';
    if (request.method === 'POST' && path === '/api/chats' && !IntegrationCreateSchema.safeParse(request.body).success) {
      const { cwd } = CwdBody.parse(request.body);
      const target = c.resolveCwd(cwd);
      if (!folderAllowed(folders(), target)) throw forbidden('Agents may only create chats in the allowed folders');
    }
  });
  app.addHook('onResponse', async (request, reply) => {
    const grant = agentOf(request);
    if (grant) c.agentPairing.record({ kind: 'action', nodeId: grant.node.id, detail: `${request.method} ${request.url.split('?')[0]} -> ${reply.statusCode}` });
  });
}
