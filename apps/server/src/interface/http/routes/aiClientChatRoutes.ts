import { AGENT_EFFORTS, AGENT_MODES, CHAT_META, PermissionModeSchema, DEFAULT_CLIENT_NAME } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { agentChatMode } from '../../../domain/agents/agentChatMode.js';
import { forbidden, invalid, notFound } from '../../../domain/errors.js';
import { aiClientChatState } from './aiClientChatState.js';
import type { Container } from '../../container.js';
import { agentOf } from '../agents/agentOf.js';
import { parseWith } from '../errors.js';
import { ChatParamsSchema, toConfigPatch } from '../../../application/chatParams.js';
import { quoteEvent } from '../../../application/quoteEvent.js';
import { createIntegrationChat } from '../../integration/createIntegrationChat.js';
import { IntegrationCreateSchema } from '../../integration/IntegrationCreateSchema.js';
import { integrationSender } from '../../integration/integrationSender.js';

const IdParams = z.object({ id: z.string().min(1).max(128) });
const CreateBody = z.object({
  agent: z.string().min(1).max(100),
  profile: z.string().min(1).max(100).optional(),
  model: z.string().min(1).max(200).optional(),
  mode: PermissionModeSchema.optional(),
  cwd: z.string().min(1).max(4000),
});
const MessageBody = z.object({
  text: z.string().min(1).max(20000),
  author: z.string().trim().min(1).max(40).default(DEFAULT_CLIENT_NAME),
  /** The id of the message this one answers. */
  replyTo: z.string().min(1).max(200).optional(),
  /** Agent parameters applied just before this message; they stay on the chat until changed. */
  config: ChatParamsSchema.optional(),
});
const DecisionBody = z.object({
  allow: z.boolean(),
  always: z.boolean().optional(),
  message: z.string().max(2000).optional(),
  answers: z.record(z.string(), z.string()).optional(),
});

/** AI client chat operations; every action delegates to the deck's existing session services. */
export function aiClientChatRoutes(app: FastifyInstance, c: Container): void {
  app.post('/api/chats', async (request, reply) => {
    const integration = IntegrationCreateSchema.safeParse(request.body);
    if (integration.success && c.integration) return reply.code(201).send(await createIntegrationChat(c.integration, integration.data.title));
    const body = parseWith(CreateBody, request.body);
    const paired = agentOf(request);
    if (body.mode !== undefined && paired && !paired.scopes.includes('full'))
      throw forbidden('Choosing the permission mode of a chat needs full access');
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
    if (paired) c.sessions.configure(session.id, { mode: body.mode ?? agentChatMode(provider) });
    request.log.info({ integration: 'ai-client', route: '/api/chats', chatId: session.id, outcome: 'created' }, 'AI client API call');
    return reply.code(201).send({ id: session.id, profile: providerId, agent: provider.agent, model: body.model ?? null, cwd: session.cwd, status: session.status });
  });

  app.get('/api/chats/:id', (request) => aiClientChatState(c, parseWith(IdParams, request.params).id, request.query));
  app.get('/api/chats/:id/events', (request) => aiClientChatState(c, parseWith(IdParams, request.params).id, request.query));

  app.post('/api/chats/:id/messages', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    const { text, author, config, replyTo } = parseWith(MessageBody, request.body);
    if (c.integration?.owns(id)) {
      if (config) throw invalid('An integration chat has no agent to configure');
      const message = await c.integration.post(id, integrationSender(request, author), text, replyTo);
      return reply.code(202).send({ accepted: true, chatId: id, author: message.sender.name, position: message.position });
    }
    if (agentOf(request) && !agentOf(request)?.scopes.includes('full') && config?.mode !== undefined) throw forbidden('A paired agent cannot change the permission mode of a chat');
    const sent = replyTo === undefined ? text : quoteEvent(await c.sessions.snapshotEvents(id), replyTo, text);
    if (config) c.sessions.configure(id, toConfigPatch(config));
    await c.sessions.sendFromAgent(id, sent, { sessionId: 'ai-client-integration', name: author, calledAt: new Date().toISOString() });
    return reply.code(202).send({ accepted: true, chatId: id, author });
  });

  /** Models and parameters a client can choose for a profile. */
  app.get('/api/providers/:id/models', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    const provider = c.providers.get(id);
    if (!provider) throw notFound(`Profile ${id}`);
    await Promise.race([c.catalog.refresh(id), new Promise((resolve) => setTimeout(resolve, 8000))]);
    reply.header('cache-control', 'no-store');
    return {
      profile: id,
      agent: provider.agent,
      defaultModel: c.models.defaultOf(id) ?? c.catalog.current(id),
      models: c.catalog.choices(id),
      efforts: provider.features?.efforts ?? AGENT_EFFORTS[provider.agent] ?? [],
      modes: provider.features?.modes ?? AGENT_MODES[provider.agent] ?? [],
      autoCompact: { supported: provider.features?.autoCompactThreshold ?? true, values: ['off', 'token count 10000-10000000', null] },
    };
  });

  app.get('/api/chats/:id/config', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    c.sessions.get(id);
    return c.sessions.config(id);
  });
  app.patch('/api/chats/:id/config', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const patch = toConfigPatch(parseWith(ChatParamsSchema, request.body));
    if (Object.keys(patch).length === 0) throw invalid('Send at least one of model, mode, effort, autoCompact');
    if (!c.sessions.get(id)) throw notFound(`Chat ${id}`);
    c.sessions.configure(id, patch);
    return c.sessions.config(id);
  });

  /** Interrupts the chat's running turn at the provider (same stop signal as the Stop button). */
  app.post('/api/chats/:id/stop', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    if (!c.sessions.get(id)) throw notFound(`Chat ${id}`);
    c.sessions.interrupt(id);
    request.log.info({ integration: 'ai-client', route: '/api/chats/:id/stop', chatId: id }, 'AI client API call');
    return { id, stopped: true };
  });

  app.delete('/api/chats/:id', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    if (c.integration?.owns(id)) await c.integration.remove(id);
    else await c.sessions.remove(id);
    return reply.code(204).send();
  });
  app.patch('/api/chats/:id/archive', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { archived } = parseWith(z.object({ archived: z.boolean() }), request.body);
    if (c.integration?.owns(id)) return { id, archived: (await c.integration.archive(id, archived)).archivedAt !== null, keptActive: [] };
    const session = await c.sessions.archive(id, archived);
    return { id, archived: session.archivedAt !== null, keptActive: archived ? c.sessions.workingChildren(id) : [] };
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

