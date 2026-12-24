import type { FastifyRequest } from 'fastify';
import { describe, expect, it } from 'vitest';
import { AgentPairing } from '../../../application/agents/AgentPairing.js';
import { TagPairing } from '../../../application/agents/TagPairing.js';
import { AgentAccess } from './AgentAccess.js';

const SECRET = 'helper-secret';
const signed = (id: string) => ({ 'x-deck-tailnet-secret': SECRET, 'x-deck-node-id': id, 'x-deck-node-name': 'vm', 'x-deck-node-ip': '100.64.0.7' });
const req = (method: string, url: string, headers: Record<string, string>, ip = '127.0.0.1') => ({ method, url, headers, ip, routeOptions: { url: url.split('?')[0] }, log: { info: () => undefined }, query: Object.fromEntries(new URL(url, 'http://x').searchParams) }) as unknown as FastifyRequest;

const tagged = (id: string, tags: string) => ({ ...signed(id), 'x-deck-node-tags': tags });

function tagSetup() {
  const pairing = new AgentPairing({ now: () => 0, newId: () => 'r', newCode: () => '123456', store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } });
  const tags = new TagPairing({ now: () => 0, store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } });
  return { pairing, tags, access: new AgentAccess(pairing, () => SECRET, tags) };
}

async function setup(scopes: ('read' | 'files' | 'send' | 'create' | 'full')[]) {
  let n = 0;
  const pairing = new AgentPairing({ now: () => 0, newId: () => `r${n++}`, newCode: () => '123456', store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } });
  const ask = pairing.ask({ id: 'nPAIRED', name: 'vm', ip: '100.64.0.7' }, 'Duet', ['read', 'files', 'send', 'create', 'full']);
  pairing.choose(ask.id, scopes);
  await pairing.confirm(ask.id, { id: 'nPAIRED', name: 'vm', ip: '100.64.0.7' }, '123456');
  return { pairing, access: new AgentAccess(pairing, () => SECRET, new TagPairing({ now: () => 0, store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } })) };
}

describe('agent access', () => {
  it('turns an unpaired node away, but lets it ask to pair', async () => {
    const { access } = await setup(['read']);
    expect(access.decide(req('GET', '/api/chats', signed('nSTRANGER')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('POST', '/api/pairing/requests', signed('nSTRANGER')))).toEqual({ allow: true });
    expect(access.decide(req('POST', '/api/pairing/requests/abc-1/confirm', signed('nSTRANGER')))).toEqual({ allow: true });
    expect(access.decide(req('POST', '/api/pair/abc-1/confirm', signed('nSTRANGER')))).toEqual({ allow: true });
  });

  it('refuses a missing scope and every unlisted route', async () => {
    const { access } = await setup(['read']);
    expect(access.decide(req('GET', '/api/chats', signed('nPAIRED')))).toEqual({ allow: true });
    expect(access.decide(req('GET', '/api/files?path=a.ts', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403, error: 'Scope not granted' });
    expect(access.decide(req('POST', '/api/approvals/a/decision', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('PUT', '/api/resources/performance', signed('nPAIRED')))).toMatchObject({ allow: false });
  });

  it('treats a forged identity (bad secret, foreign address, funnel) as no identity', async () => {
    const { access } = await setup(['read']);
    expect(access.decide(req('GET', '/api/chats', { ...signed('nPAIRED'), 'x-deck-tailnet-secret': 'guess' }))).toMatchObject({ status: 401 });
    expect(access.decide(req('GET', '/api/chats', signed('nPAIRED'), '100.64.0.99'))).toMatchObject({ status: 401 });
    expect(access.decide(req('GET', '/api/chats', { ...signed('nPAIRED'), 'tailscale-funnel-request': '?1' }))).toMatchObject({ status: 401 });
    expect(access.decide(req('GET', '/api/chats', { ...signed('nSTRANGER'), 'x-forwarded-for': '100.64.0.7' }))).toMatchObject({ status: 403 });
  });

  it('blocks secret files even with the files scope', async () => {
    const { access } = await setup(['files']);
    expect(access.decide(req('GET', '/api/files?path=src/a.ts', signed('nPAIRED')))).toEqual({ allow: true });
    expect(access.decide(req('GET', '/api/files?path=app/.env', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
  });

  it('stops answering the moment the owner revokes', async () => {
    const { access, pairing } = await setup(['read']);
    expect(access.decide(req('GET', '/api/chats', signed('nPAIRED')))).toEqual({ allow: true });
    await pairing.revoke('nPAIRED');
    expect(access.decide(req('GET', '/api/chats', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
  });

  it('lets any paired agent reach the MCP endpoint, whatever its scopes, and nobody else', async () => {
    const { access } = await setup([]);
    expect(access.decide(req('POST', '/api/agent-mcp', signed('nPAIRED')))).toEqual({ allow: true });
    expect(access.decide(req('POST', '/api/agent-mcp', signed('nSTRANGER')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('GET', '/api/agent-mcp', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
  });

  it('keeps secret files out of a git diff for a read-only agent too', async () => {
    const { access } = await setup(['read']);
    expect(access.decide(req('GET', '/api/chats/c1/git/diff?path=app/.env', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('GET', '/api/chats/c1/git/diff?path=src/a.ts', signed('nPAIRED')))).toEqual({ allow: true });
  });

  it('lets a node whose tag Tailscale confirmed and the owner approved use the tag scopes, and only those', async () => {
    const { access, tags } = tagSetup();
    await tags.approve('tag:ai-client', ['read']);
    expect(access.decide(req('GET', '/api/chats', tagged('nVM', 'tag:ai-client')))).toEqual({ allow: true });
    expect(access.decide(req('GET', '/api/files?path=a.ts', tagged('nVM', 'tag:ai-client')))).toMatchObject({ allow: false, error: 'Scope not granted' });
    expect(access.decide(req('GET', '/api/chats', tagged('nVM', 'tag:other')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('GET', '/api/chats', signed('nVM')))).toMatchObject({ allow: false, status: 403 });
  });

  it('stops a tagged node at once when the owner revokes the tag', async () => {
    const { access, tags } = tagSetup();
    await tags.approve('tag:ai-client', ['read']);
    await tags.revoke('tag:ai-client');
    expect(access.decide(req('GET', '/api/chats', tagged('nVM', 'tag:ai-client')))).toMatchObject({ allow: false, status: 403 });
  });

  it('adds what the tag gives to what the node was paired for on its own', async () => {
    const { access, tags, pairing } = tagSetup();
    const node = { id: 'nVM', name: 'vm', ip: '100.64.0.7', tags: ['tag:ai-client'] };
    const ask = pairing.ask(node, 'Duet', ['files']);
    await pairing.confirm(ask.id, node, '123456');
    await tags.approve('tag:ai-client', ['read']);
    expect(access.decide(req('GET', '/api/chats', tagged('nVM', 'tag:ai-client')))).toEqual({ allow: true });
    expect(access.decide(req('GET', '/api/files?path=a.ts', tagged('nVM', 'tag:ai-client')))).toEqual({ allow: true });
  });

  it('keeps every owner route out of reach of a tagged agent', async () => {
    const { access, tags } = tagSetup();
    await tags.approve('tag:ai-client', ['read', 'files', 'send', 'create']);
    expect(access.decide(req('POST', '/api/pairing/tags', tagged('nVM', 'tag:ai-client')))).toMatchObject({ allow: false, status: 403 });
    expect(access.decide(req('DELETE', '/api/pairing/tags/tag%3Aai-client', tagged('nVM', 'tag:ai-client')))).toMatchObject({ allow: false, status: 403 });
  });

  it('lets full access use owner, login, profile, future API and socket routes', async () => {
    const { access } = await setup(['full']);
    for (const [method, url] of [
      ['POST', '/api/external/exec'], ['POST', '/api/approvals/a1/decision'], ['PATCH', '/api/chats/c1/config'],
      ['GET', '/api/chats'], ['GET', '/api/files?path=a.ts'], ['POST', '/api/external/secret'], ['PUT', '/api/resources/performance'],
      ['GET', '/api/profiles'], ['POST', '/api/pairing/tags'], ['PUT', '/api/settings'], ['POST', '/api/providers/claude/login'],
      ['GET', '/api/future-owner-route'], ['GET', '/ws/events'],
    ] as const) expect(access.decide(req(method, url, signed('nPAIRED'))), `${method} ${url}`).toEqual({ allow: true });
    expect(access.decide(req('GET', '/outside', signed('nPAIRED')))).toMatchObject({ allow: false, status: 403 });
  });

  it('keeps command running out of a grant that has only the four plain scopes', async () => {
    const { access } = await setup(['read', 'files', 'send', 'create']);
    expect(access.decide(req('POST', '/api/external/exec', signed('nPAIRED')))).toMatchObject({ allow: false, error: 'Scope not granted' });
    expect(access.decide(req('POST', '/api/approvals/a1/decision', signed('nPAIRED')))).toMatchObject({ allow: false });
  });

  it('does not hide secret files from full access, as it does not from the token', async () => {
    const { access } = await setup(['full']);
    expect(access.decide(req('GET', '/api/files?path=app/.env', signed('nPAIRED')))).toEqual({ allow: true });
  });

  it('gives a node full access through its tag too', async () => {
    const { access, tags } = tagSetup();
    await tags.approve('tag:ai-client', ['full']);
    expect(access.decide(req('POST', '/api/external/exec', tagged('nVM', 'tag:ai-client')))).toEqual({ allow: true });
  });
});
