import { describe, expect, it } from 'vitest';
import type { AgentGrant } from '../../domain/agents/AgentGrant.js';
import { AgentPairing } from './AgentPairing.js';

const node = { id: 'nABC', name: 'cloud-vm', ip: '100.64.0.7' };
const other = { id: 'nXYZ', name: 'laptop', ip: '100.64.0.8' };

function setup() {
  let now = 0;
  let n = 0;
  const saved: AgentGrant[][] = [];
  const audit: string[] = [];
  const pairing = new AgentPairing({
    now: () => now,
    newId: () => `r${n++}`,
    newCode: () => '123456',
    store: { load: async () => [], save: async (grants) => void saved.push(grants) },
    audit: { record: (event) => void audit.push(`${event.kind}:${event.nodeId}`) },
  });
  return { pairing, saved, audit, advance: (ms: number) => (now += ms) };
}

describe('agent pairing', () => {
  it('denies an unpaired node everything', () => {
    expect(setup().pairing.grantOf(node.id)).toBeNull();
  });

  it('grants only the scopes the owner kept, never more than asked', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'Claude Duet', ['read', 'files', 'send']);
    pairing.choose(ask.id, ['read', 'create']);
    await pairing.confirm(ask.id, node, '123456');
    expect(pairing.grantOf(node.id)?.scopes).toEqual(['read']);
  });

  it('grants what was asked when the owner kept every scope', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'Claude Duet', ['read', 'send']);
    await pairing.confirm(ask.id, node, '123456');
    expect(pairing.grantOf(node.id)?.scopes).toEqual(['read', 'send']);
  });

  it('lets only the asking node follow its request', () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    expect(pairing.statusFor(ask.id, node)).toMatchObject({ status: 'pending' });
    expect(() => pairing.statusFor(ask.id, other)).toThrow('not found');
  });

  it('keeps one pending request per node and limits how often it may ask', () => {
    const { pairing, advance } = setup();
    pairing.ask(node, 'x', ['read']);
    expect(() => pairing.ask(node, 'x', ['read'])).toThrow('already waiting');
    for (let i = 0; i < 4; i += 1) {
      pairing.refuse(pairing.pending()[0]?.id ?? '');
      advance(1000);
      pairing.ask(node, 'x', ['read']);
    }
    pairing.refuse(pairing.pending()[0]?.id ?? '');
    expect(() => pairing.ask(node, 'x', ['read'])).toThrow('Too many');
  });

  it('expires a request after ten minutes', () => {
    const { pairing, advance } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    advance(10 * 60_000 + 1);
    expect(pairing.statusFor(ask.id, node)).toMatchObject({ status: 'expired' });
    expect(pairing.pending()).toEqual([]);
  });

  it('revokes at once, persists, and audits every step', async () => {
    const { pairing, saved, audit } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    await pairing.confirm(ask.id, node, '123456');
    expect(saved.at(-1)).toHaveLength(1);
    await pairing.revoke(node.id);
    expect(pairing.grantOf(node.id)).toBeNull();
    expect(saved.at(-1)).toHaveLength(0);
    expect(audit).toEqual(['asked:nABC', 'approved:nABC', 'revoked:nABC']);
  });

  it('gives every request a six digit code that only the owner list shows', () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    expect(pairing.pending()[0]?.code).toMatch(/^\d{6}$/);
    expect(JSON.stringify(pairing.statusFor(ask.id, node))).not.toContain('123456');
  });

  it('pairs on the right code alone, without the owner pressing approve', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'a', ['read']);
    expect(pairing.grantOf(node.id)).toBeNull();
    expect(await pairing.confirm(ask.id, node, '123456')).toMatchObject({ status: 'approved', scopes: ['read'] });
    expect(pairing.grantOf(node.id)?.scopes).toEqual(['read']);
  });

  it('lets the owner pair at once with approve, kept for later', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(other, 'b', ['read', 'files']);
    expect((await pairing.approve(ask.id, ['files'])).node.id).toBe(other.id);
    expect(pairing.grantOf(other.id)?.scopes).toEqual(['files']);
  });

  it('refuses a wrong code and ends the request after five tries', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    for (let i = 0; i < 4; i += 1) await expect(pairing.confirm(ask.id, node, '000000')).rejects.toThrow('Wrong code');
    await expect(pairing.confirm(ask.id, node, '000000')).rejects.toThrow('Too many');
    expect(pairing.statusFor(ask.id, node)).toMatchObject({ status: 'refused' });
    expect(pairing.pending()).toEqual([]);
  });

  it('lets only the asking node answer with the code', async () => {
    const { pairing } = setup();
    const ask = pairing.ask(node, 'x', ['read']);
    await expect(pairing.confirm(ask.id, other, '123456')).rejects.toThrow('not found');
  });
});
