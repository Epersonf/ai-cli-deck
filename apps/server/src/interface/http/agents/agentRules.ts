import { relative, resolve } from 'node:path';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { forbidden } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { agentOf } from './agentOf.js';

const CwdBody = z.object({ cwd: z.string().min(1).max(4000) });

const inside = (root: string, path: string): boolean => {
  const up = relative(resolve(root), resolve(path));
  return up === '' || (!up.startsWith('..') && !up.startsWith('/'));
};

/** What only approved agents are held to, on top of their scopes (the `send` scope reaches every chat); the owner and token clients are not touched. */
export function agentRules(app: FastifyInstance, c: Container, folders: () => readonly string[]): void {
  app.addHook('preHandler', async (request) => {
    const grant = agentOf(request);
    if (!grant) return;
    const path = request.url.split('?')[0] ?? '';
    if (request.method === 'POST' && path === '/api/chats') {
      const { cwd } = CwdBody.parse(request.body);
      const target = c.resolveCwd(cwd);
      if (!folders().some((root) => inside(root, target))) throw forbidden('Agents may only create chats in the allowed folders');
    }
  });
  app.addHook('onResponse', async (request, reply) => {
    const grant = agentOf(request);
    if (grant) c.agentPairing.record({ kind: 'action', nodeId: grant.node.id, detail: `${request.method} ${request.url.split('?')[0]} -> ${reply.statusCode}` });
  });
}
