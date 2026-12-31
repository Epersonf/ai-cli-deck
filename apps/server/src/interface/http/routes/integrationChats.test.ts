import Fastify from 'fastify';
import { afterEach, describe, expect, it } from 'vitest';
import { quoteEvent } from '../../../application/quoteEvent.js';
import { integrationKit } from '../../../testing/integrationKit.js';
import type { AgentGrant } from '../../../domain/agents/AgentGrant.js';
import type { Container } from '../../container.js';
import { agentRules } from '../agents/agentRules.js';
import { seenClientRoutes } from '../agents/seenClientRoutes.js';
import { SeenClients } from '../../../application/agents/SeenClients.js';
import { rememberAgent } from '../agents/agentOf.js';
import { registerErrorHandler } from '../errors.js';
import { markClientRequest } from '../clientRequest.js';
import { aiClientApiRoutes } from './aiClientApi.js';
import { chatRoutes } from './chats.js';
import { subscriptionRoutes } from './subscriptions.js';
import { subscriptionKit } from '../../../testing/subscriptionKit.js';
import { scopeOfRoute } from '../../../domain/agents/scopeOfRoute.js';

const apps: ReturnType<typeof Fastify>[] = [];
const duet: AgentGrant = { node: { id: 'n1', name: 'duet-1', ip: '100.64.0.9' }, name: 'Claude Duet', scopes: ['read', 'send', 'create'], approvedAt: 'x' };

/** A request with `x-test-paired` counts as the approved agent, as the security hook would mark it. */
async function app() {
  const seenClients = new SeenClients({ now: () => Date.now(), store: { load: async () => [], save: async () => undefined } });
  const { chats } = await integrationKit(undefined, undefined, () => seenClients.list().map((client) => client.name));
  const { subscriptions } = await subscriptionKit('scoped');
  const container = {
    subscriptions,
    integration: chats,
    sessions: { list: () => [], get: () => undefined },
    chats: { titles: async () => ({}) },
    providers: { get: () => undefined },
    agentPairing: { record: () => undefined, grantOf: () => duet },
    seenClients,
    resolveCwd: (path: string) => path,
  } as unknown as Container;
  const server = Fastify();
  apps.push(server);
  registerErrorHandler(server);
  server.addHook('onRequest', async (request) => {
    if (request.headers['x-test-paired']) rememberAgent(request, duet);
    if (request.headers['x-test-token']) markClientRequest(request);
  });
  agentRules(server, container, () => []);
  chatRoutes(server, container);
  aiClientApiRoutes(server, container);
  subscriptionRoutes(server, container);
  seenClientRoutes(server, container);
  await server.ready();
  return server;
}

const paired = { 'x-test-paired': '1' };
const tokenClient = { 'x-test-token': '1' };

afterEach(async () => {
  await Promise.all(apps.splice(0).map((server) => server.close()));
});

describe('integration chats through the normal chat routes', () => {
  it('manages chat observer subscriptions through the existing authenticated subscription routes', async () => {
    const server = await app();
    const created = await server.inject({ method: 'POST', url: '/api/subscriptions', payload: { event: 'onFinish', chatId: 'c1', observerChatId: 'c2' } });
    expect(created.statusCode).toBe(201);
    expect(created.json()).toMatchObject({ event: 'onFinish', kind: 'chat', chatId: 'c1', observerChatId: 'c2' });
    expect((await server.inject('/api/subscriptions')).json()).toMatchObject({ subscriptions: [{ kind: 'chat', chatId: 'c1', observerChatId: 'c2' }] });
    expect((await server.inject({ method: 'DELETE', url: `/api/subscriptions/${created.json<{ id: string }>().id}` })).statusCode).toBe(204);
    const scoped = await server.inject({ method: 'POST', url: '/api/subscriptions', headers: paired, payload: { event: 'onFinish', chatId: 'c1', observerChatId: 'c2' } });
    expect(scoped.statusCode).toBe(403);
  }, 15_000);

  it('lets a paired agent and a token client talk, naming the paired one by its grant', async () => {
    const server = await app();
    const created = await server.inject({ method: 'POST', url: '/api/chats', headers: paired, payload: { agent: 'integration', title: 'Muse and Duet' } });
    expect(created.statusCode).toBe(201);
    const url = `/api/chats/${created.json<{ id: string }>().id}`;
    const first = await server.inject({ method: 'POST', url: `${url}/messages`, headers: paired, payload: { text: 'hello', author: 'the owner' } });
    expect(first.json()).toMatchObject({ accepted: true, author: 'Claude Duet', position: 0 });
    await server.inject({ method: 'POST', url: `${url}/messages`, headers: tokenClient, payload: { text: 'hi', author: 'Muse' } });
    expect((await server.inject(`${url}/events?after=0`)).json()).toMatchObject({
      eventCount: 2,
      events: [{ text: 'hello', sender: { id: 'n1', via: 'node' } }, { text: 'hi', sender: { name: 'Muse', via: 'token' } }],
    });
    expect((await server.inject('/api/chats')).json()).toMatchObject({ total: 1, chats: [{ agent: 'integration', title: 'Muse and Duet', eventCount: 2 }] });
    expect((await server.inject({ method: 'POST', url: `${url}/messages`, payload: { text: 'x', config: { model: 'opus' } } })).statusCode).toBe(400);
  });

  it('lets the owner write from the Deck app, tagging and answering, marked as the owner', async () => {
    const server = await app();
    const { id } = (await server.inject({ method: 'POST', url: '/api/chats', payload: { agent: 'integration', title: 'Orders' } })).json<{ id: string }>();
    await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, payload: { text: 'do it', author: 'Owner' } });
    await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, payload: { text: 'thanks', replyTo: `${id}:0` } });
    await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, headers: paired, payload: { text: 'ok', author: 'Owner' } });
    await server.inject({ method: 'POST', url: `/api/chats/${id}/messages`, headers: { 'x-forwarded-for': '100.64.0.2' }, payload: { text: 'me', author: 'Owner' } });
    expect((await server.inject(`/api/chats/${id}/events?after=0`)).json()).toMatchObject({
      events: [{ mentions: [], replyTo: null, sender: { via: 'owner' } }, { replyTo: { id: `${id}:0`, author: 'Owner', excerpt: 'do it' }, sender: { via: 'owner' } }, { sender: { name: 'Claude Duet', via: 'node' } }, { sender: { via: 'token' } }],
    });
  });

  it('quotes the answered message to the agent of a normal chat', async () => {
    const events = [{ t: 'text', id: 'e1', text: 'Shall I   deploy?' }] as const;
    expect(quoteEvent([...events], 'e1', 'yes')).toBe('> Assistant: Shall I deploy?\n\nyes');
    expect(() => quoteEvent([...events], 'e2', 'yes')).toThrow('No message');
  });

  it('renames, archives and deletes it, and lists only integration chats on request', async () => {
    const server = await app();
    const { id } = (await server.inject({ method: 'POST', url: '/api/chats', payload: { agent: 'integration', title: 'Old' } })).json<{ id: string }>();
    await server.inject({ method: 'PATCH', url: `/api/chats/${id}/title`, payload: { title: 'New' } });
    await server.inject({ method: 'PATCH', url: `/api/chats/${id}/archive`, payload: { archived: true } });
    expect((await server.inject('/api/chats?agent=integration')).json()).toMatchObject({ total: 0 });
    expect((await server.inject('/api/chats?agent=integration&archived=all')).json()).toMatchObject({ chats: [{ title: 'New', archived: true }] });
    expect((await server.inject({ method: 'DELETE', url: `/api/chats/${id}` })).statusCode).toBe(204);
    expect((await server.inject(`/api/chats/${id}`)).statusCode).toBe(404);
  });

  it('adds, lists and removes subscriptions over HTTP, with scripts only for full access', async () => {
    const server = await app();
    const scoped = await server.inject({ method: 'POST', url: '/api/subscriptions', headers: paired, payload: { event: 'onFinish', script: 'x' } });
    expect(scoped.statusCode).toBe(403);
    const made = await server.inject({ method: 'POST', url: '/api/subscriptions', payload: { event: 'onFinish', script: 'x' } });
    expect(made.statusCode).toBe(201);
    expect((await server.inject('/api/subscriptions')).json()).toMatchObject({ subscriptions: [{ event: 'onFinish', kind: 'script', target: 'x' }] });
    expect((await server.inject({ method: 'DELETE', url: `/api/subscriptions/${made.json<{ id: string }>().id}` })).statusCode).toBe(204);
    expect(scopeOfRoute('POST', '/api/subscriptions')).toBe('read');
  });

  it('lists a token client by the name it gives, and names its messages with it', async () => {
    const server = await app();
    const created = await server.inject({ method: 'POST', url: '/api/chats', headers: paired, payload: { agent: 'integration', title: 'Group' } });
    const url = `/api/chats/${created.json().id as string}`;
    const named = { ...tokenClient, 'x-deck-client': 'Muse' };
    await server.inject({ method: 'GET', url: `${url}/events?after=0`, headers: named });
    expect((await server.inject({ method: 'GET', url: '/api/integrations/clients' })).json()).toMatchObject({ clients: [{ name: 'Muse', via: 'token' }] });
    expect((await server.inject({ method: 'POST', url: `${url}/messages`, headers: named, payload: { text: 'here' } })).json()).toMatchObject({ author: 'Muse' });
    await server.inject({ method: 'POST', url: `${url}/messages`, headers: tokenClient, payload: { text: 'also', author: 'Other' } });
    expect((await server.inject({ method: 'GET', url: `${url}/events?after=0` })).json().members).toEqual(['Muse', 'Other']);
    expect((await server.inject({ method: 'DELETE', url: '/api/integrations/clients/Muse' })).statusCode).toBe(204);
    expect((await server.inject({ method: 'DELETE', url: '/api/integrations/clients/Muse' })).statusCode).toBe(404);
  });
});
