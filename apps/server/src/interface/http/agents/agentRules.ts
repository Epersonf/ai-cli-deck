import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { forbidden } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { agentOf } from './agentOf.js';
import { folderAllowed } from './folderAllowed.js';

/** Modes in which the chat runs tools without asking the owner: an agent may not drive such a chat. */
const UNGUARDED = new Set(['bypassPermissions', 'auto', 'acceptEdits']);
const CHAT_ACTION = /^\/api\/(?:chats\/([A-Za-z0-9._-]+)\/(?:messages|stop)|sessions\/([A-Za-z0-9._-]+)\/interrupt)$/;
const CwdBody = z.object({ cwd: z.string().min(1).max(4000) });

/** What only approved agents are held to, on top of their scopes; the owner and token clients are not touched. */
export function agentRules(app: FastifyInstance, c: Container, folders: () => readonly string[]): void {
  app.addHook('preHandler', async (request) => {
    const grant = agentOf(request);
    if (!grant) return;
    const path = request.url.split('?')[0] ?? '';
    if (request.method === 'POST' && path === '/api/chats') {
      const { cwd } = CwdBody.parse(request.body);
      const target = c.resolveCwd(cwd);
      if (!folderAllowed(folders(), target)) throw forbidden('Agents may only create chats in the allowed folders');
      return;
    }
    const id = CHAT_ACTION.exec(path)?.slice(1).find(Boolean);
    if (!id) return;
    const { config } = await c.sessions.snapshot(id);
    if (UNGUARDED.has(config.mode)) throw forbidden('This chat runs without asking for approval; an agent may not drive it');
  });
  app.addHook('onResponse', async (request, reply) => {
    const grant = agentOf(request);
    if (grant) c.agentPairing.record({ kind: 'action', nodeId: grant.node.id, detail: `${request.method} ${request.url.split('?')[0]} -> ${reply.statusCode}` });
  });
}
