import {
  ForkSessionBodySchema,
  OpenChatBodySchema,
  RestartSessionBodySchema,
  type SessionChat,
  INTEGRATION_AGENT,
} from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { toInfo } from '../../../application/ChatService.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';
import { invalid } from '../../../domain/errors.js';
import { integrationChatView } from '../../integration/integrationChatView.js';

const IdParams = z.object({ id: z.string().min(1) });
const ListQuery = z.object({
  provider: z.string().min(1).optional(),
  cwd: z.string().min(1).optional(),
  query: z.string().max(200).optional(),
  includeArchived: z.enum(['true', 'false']).default('false'),
  /** false (default): active only; true: archived only; all: both. Overrides includeArchived. */
  archived: z.enum(['true', 'false', 'all']).optional(),
  status: z.string().min(1).max(40).optional(),
  /** `integration`: only the chats between integrated clients. */
  agent: z.literal(INTEGRATION_AGENT).optional(),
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
    const { provider, cwd, query, includeArchived, archived, status, agent } = parseWith(ListQuery, request.query);
    if (provider && cwd) {
      const saved = (await c.chats.list(provider, c.resolveCwd(cwd))).map(toInfo);
      return query
        ? saved.filter((chat) => `${chat.title} ${chat.id}`.toLowerCase().includes(query.toLowerCase()))
        : saved;
    }
    if (provider || cwd) throw invalid('provider and cwd must be supplied together');
    const mode = archived ?? (includeArchived === 'true' ? 'all' : 'false');
    const terms = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];
    const matches = (text: string): boolean => terms.every((term) => text.toLowerCase().includes(term));
    const visible = (isArchived: boolean): boolean => mode === 'all' || (mode === 'true') === isArchived;
    const integration = (c.integration?.list() ?? [])
      .filter((chat) => visible(chat.archivedAt !== null) && (status === undefined || status === 'idle'))
      .map(integrationChatView)
      .filter((chat) => matches(`${chat.title} ${chat.profile}`));
    if (agent) return { chats: integration, total: integration.length };
    const titles = await c.chats.titles();
    const chats = c.sessions.list()
      .filter((session) => visible(session.archivedAt !== null))
      .filter((session) => status === undefined || session.status === status)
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
    const found = chats.filter((chat) => matches(`${chat.title} ${chat.profile} ${chat.profileId} ${chat.cwd}`));
    const counted = await Promise.all(found.map(async (chat) => ({ ...chat, eventCount: (await c.sessions.snapshotEvents(chat.id)).length })));
    const all = [...counted, ...integration];
    return { chats: all, total: all.length };
  });

  app.post('/api/chats/open', async (request, reply) => {
    const body = parseWith(OpenChatBodySchema, request.body);
    const opened = await c.chatActions.open({ ...body, cwd: c.resolveCwd(body.cwd) });
    return reply.code(201).send(opened);
  });
}
