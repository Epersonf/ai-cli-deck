import type { FastifyRequest } from 'fastify';
import { describe, expect, it } from 'vitest';
import { AgentPairing } from '../../../application/agents/AgentPairing.js';
import { AgentAccess } from './AgentAccess.js';

const SECRET = 'helper-secret';
const signed = (id: string) => ({ 'x-deck-tailnet-secret': SECRET, 'x-deck-node-id': id, 'x-deck-node-name': 'vm', 'x-deck-node-ip': '100.64.0.7' });
const req = (method: string, url: string, headers: Record<string, string>, ip = '127.0.0.1') => ({ method, url, headers, ip, query: Object.fromEntries(new URL(url, 'http://x').searchParams) }) as unknown as FastifyRequest;

async function setup(scopes: ('read' | 'files' | 'send' | 'create')[]) {
  let n = 0;
  const pairing = new AgentPairing({ now: () => 0, newId: () => `r${n++}`, newCode: () => '123456', store: { load: async () => [], save: async () => undefined }, audit: { record: () => undefined } });
  const ask = pairing.ask({ id: 'nPAIRED', name: 'vm', ip: '100.64.0.7' }, 'Duet', ['read', 'files', 'send', 'create']);
  pairing.choose(ask.id, scopes);
  await pairing.confirm(ask.id, { id: 'nPAIRED', name: 'vm', ip: '100.64.0.7' }, '123456');
  return { pairing, access: new AgentAccess(pairing, () => SECRET) };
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
});
