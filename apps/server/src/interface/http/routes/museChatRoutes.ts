import { CHAT_META } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { invalid, notFound } from '../../../domain/errors.js';
import { museChatState } from './museChatState.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const IdParams = z.object({ id: z.string().min(1).max(128) });
const CreateBody = z.object({
  agent: z.string().min(1).max(100),
  profile: z.string().min(1).max(100).optional(),
  model: z.string().min(1).max(200).optional(),
  cwd: z.string().min(1).max(4000),
});
const MessageBody = z.object({ text: z.string().min(1).max(20000), author: z.string().trim().min(1).max(40).default('AI client') });
const DecisionBody = z.object({
  allow: z.boolean(),
  always: z.boolean().optional(),
  message: z.string().max(2000).optional(),
  answers: z.record(z.string(), z.string()).optional(),
});

/** Muse chat operations; every action delegates to the deck's existing session services. */
export function museChatRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/chats', () => c.sessions.list());
  app.post('/api/chats', async (request, reply) => {
    const body = parseWith(CreateBody, request.body);
    const providerId = body.profile ?? body.agent;
    const provider = c.providers.get(providerId);
    if (!provider) throw notFound(`Profile ${providerId}`);
    if (body.agent !== provider.id && body.agent !== provider.agent)
      throw invalid(`Agent ${body.agent} does not match profile ${providerId}`);
    const session = await c.sessions.create({
      provider: providerId,
      cwd: c.resolveCwd(body.cwd),
      useWorktree: false,
      chatId: null,
      parentId: null,
    }, body.model ? { meta: { [CHAT_META.model]: body.model } } : {});
    request.log.info({ integration: 'ai-client', route: '/api/chats', chatId: session.id, outcome: 'created' }, 'AI client API call');
    return reply.code(201).send({ id: session.id, profile: providerId, agent: provider.agent, model: body.model ?? null, cwd: session.cwd, status: session.status });
  });

  app.get('/api/chats/:id', (request) => museChatState(c, parseWith(IdParams, request.params).id, request.query));
  app.get('/api/chats/:id/events', (request) => museChatState(c, parseWith(IdParams, request.params).id, request.query));

  app.post('/api/chats/:id/messages', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    const { text, author } = parseWith(MessageBody, request.body);
    await c.sessions.sendFromAgent(id, text, { sessionId: 'ai-client-integration', name: author, calledAt: new Date().toISOString() });
    return reply.code(202).send({ accepted: true, chatId: id, author });
  });

  app.delete('/api/chats/:id', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    await c.sessions.remove(id);
    return reply.code(204).send();
  });
  app.patch('/api/chats/:id/archive', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { archived } = parseWith(z.object({ archived: z.boolean() }), request.body);
    const session = await c.sessions.archive(id, archived);
    return { id, archived: session.archivedAt !== null };
  });
  app.post('/api/chats/:id/permissions/:permissionId/decision', (request) => {
    const { id, permissionId } = parseWith(IdParams.extend({ permissionId: z.string().min(1).max(200) }), request.params);
    const body = parseWith(DecisionBody, request.body);
    c.sessions.answer(id, permissionId, {
      allow: body.allow,
      ...(body.always !== undefined && { always: body.always }),
      ...(body.message !== undefined && { message: body.message }),
      ...(body.answers !== undefined && { answers: body.answers }),
    });
    return { accepted: true, chatId: id, permissionId };
  });
}

