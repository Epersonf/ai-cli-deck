import {
  ForkSessionBodySchema,
  OpenChatBodySchema,
  RestartSessionBodySchema,
  type SessionChat,
} from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { toInfo } from '../../../application/ChatService.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';
import { invalid } from '../../../domain/errors.js';

const IdParams = z.object({ id: z.string().min(1) });
const ListQuery = z.object({
  provider: z.string().min(1).optional(),
  cwd: z.string().min(1).optional(),
  query: z.string().max(200).optional(),
  includeArchived: z.enum(['true', 'false']).default('false'),
});

/** Conversations: what a session can continue, starting over, forking or moving them, and the saved ones. */
export function chatRoutes(app: FastifyInstance, c: Container): void {
  const idOf = (params: unknown): string => parseWith(IdParams, params).id;

  app.get('/api/sessions/:id/chat', async (request): Promise<SessionChat> => {
    const id = idOf(request.params);
    return c.chats.info(id);
  });

  app.post('/api/sessions/:id/restart', async (request, reply) => {
    const body = parseWith(RestartSessionBodySchema, request.body ?? {});
    await c.chatActions.restart(idOf(request.params), body);
    return reply.code(204).send();
  });

  app.post('/api/sessions/:id/fork', async (request, reply) => {
    const body = parseWith(ForkSessionBodySchema, request.body ?? {});
    return reply.code(201).send(await c.chatActions.fork(idOf(request.params), body));
  });

  // A side chat: a branch of this conversation under the same main session.
  app.post('/api/sessions/:id/side', async (request, reply) => {
    return reply.code(201).send(await c.chatActions.side(idOf(request.params)));
  });

  app.get('/api/chats/titles', () => c.chats.titles());

  app.get('/api/chats', async (request) => {
    const { provider, cwd, query, includeArchived } = parseWith(ListQuery, request.query);
    if (provider && cwd) {
      const saved = (await c.chats.list(provider, c.resolveCwd(cwd))).map(toInfo);
      return query
        ? saved.filter((chat) => `${chat.title} ${chat.id}`.toLowerCase().includes(query.toLowerCase()))
        : saved;
    }
    if (provider || cwd) throw invalid('provider and cwd must be supplied together');
    const titles = await c.chats.titles();
    const chats = c.sessions.list()
      .filter((session) => includeArchived === 'true' || session.archivedAt === null)
      .map((session) => ({
        id: session.id,
        title: session.name ?? titles[session.id] ?? 'New chat',
        profile: c.providers.get(session.provider)?.label ?? session.provider,
        profileId: session.provider,
        agent: c.providers.get(session.provider)?.agent ?? session.provider,
        cwd: session.cwd,
        status: session.status,
        lastMessageAt: session.lastMessageAt,
        archived: session.archivedAt !== null,
      }));
    const terms = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];
    const found = chats.filter((chat) => {
      const text = `${chat.title} ${chat.profile} ${chat.profileId} ${chat.cwd}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
    return { chats: found, total: found.length };
  });

  app.post('/api/chats/open', async (request, reply) => {
    const body = parseWith(OpenChatBodySchema, request.body);
    const opened = await c.chatActions.open({ ...body, cwd: c.resolveCwd(body.cwd) });
    return reply.code(201).send(opened);
  });
}
