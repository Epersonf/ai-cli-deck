import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';
import { TagPairing } from '../../../application/agents/TagPairing.js';
import type { Container } from '../../container.js';
import { registerErrorHandler } from '../errors.js';
import { agentTagRoutes } from './agentTagRoutes.js';

async function setup() {
  const tagPairing = new TagPairing({ now: () => 0, store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } });
  const app = Fastify();
  registerErrorHandler(app);
  agentTagRoutes(app, { tagPairing } as unknown as Container);
  await app.ready();
  return { app, tagPairing };
}

describe('agent tag routes', () => {
  it('approves a tag once with the scopes the owner kept, and lists it', async () => {
    const { app } = await setup();
    const approved = await app.inject({ method: 'POST', url: '/api/pairing/tags', payload: { tag: 'tag:ai-client', scopes: ['read', 'send'] } });
    expect(approved.statusCode).toBe(200);
    expect(approved.json()).toMatchObject({ tag: 'tag:ai-client', scopes: ['read', 'send'], nodes: [] });
    expect((await app.inject('/api/pairing/tags')).json()).toMatchObject({ scopes: ['read', 'files', 'send', 'create', 'full'], tags: [{ tag: 'tag:ai-client' }] });
  });

  it('refuses a name that is not a tag and an unknown scope', async () => {
    const { app } = await setup();
    expect((await app.inject({ method: 'POST', url: '/api/pairing/tags', payload: { tag: 'bad name', scopes: ['read'] } })).statusCode).toBe(400);
    expect((await app.inject({ method: 'POST', url: '/api/pairing/tags', payload: { tag: 'tag:x', scopes: ['root'] } })).statusCode).toBe(400);
  });

  it('revokes the tag by its encoded name and answers 404 for one that was not approved', async () => {
    const { app, tagPairing } = await setup();
    await tagPairing.approve('tag:ai-client', ['read']);
    expect((await app.inject({ method: 'DELETE', url: '/api/pairing/tags/tag%3Aai-client' })).statusCode).toBe(204);
    expect(tagPairing.tags()).toEqual([]);
    expect((await app.inject({ method: 'DELETE', url: '/api/pairing/tags/tag%3Aai-client' })).statusCode).toBe(404);
  });
});
