import { describe, expect, it } from 'vitest';
import { readNode } from './readNode.js';

const SECRET = 'helper-secret';
const good = { 'x-deck-tailnet-secret': SECRET, 'x-deck-node-id': 'nABC', 'x-deck-node-name': 'cloud-vm', 'x-deck-node-ip': '100.64.0.7' };

describe('tailnet node identity', () => {
  it('reads the node the helper vouched for, on a loopback connection', () => {
    expect(readNode(good, '127.0.0.1', SECRET)).toEqual({ id: 'nABC', name: 'cloud-vm', ip: '100.64.0.7', tags: [] });
  });

  it('refuses a forged identity: wrong secret, no secret, or a non-loopback connection', () => {
    expect(readNode({ ...good, 'x-deck-tailnet-secret': 'guess' }, '127.0.0.1', SECRET)).toBeNull();
    const unsigned = { ...good, 'x-deck-tailnet-secret': undefined };
    expect(readNode(unsigned, '127.0.0.1', SECRET)).toBeNull();
    expect(readNode(good, '100.64.0.9', SECRET)).toBeNull();
  });

  it('refuses a Funnel request even with a valid identity', () => {
    expect(readNode({ ...good, 'tailscale-funnel-request': '?1' }, '127.0.0.1', SECRET)).toBeNull();
  });

  it('refuses when the deck has no helper secret, and ignores a forged X-Forwarded-For', () => {
    expect(readNode(good, '127.0.0.1', '')).toBeNull();
    expect(readNode({ ...good, 'x-forwarded-for': '100.64.0.1, 100.64.0.7' }, '127.0.0.1', SECRET)?.ip).toBe('100.64.0.7');
  });

  it('refuses malformed node ids', () => {
    expect(readNode({ ...good, 'x-deck-node-id': 'a b;c' }, '127.0.0.1', SECRET)).toBeNull();
  });
});

describe('tailnet node tags', () => {
  const tagged = { ...good, 'x-deck-node-tags': 'tag:ai-client,tag:other' };

  it('reads the tags the helper signed from Tailscale', () => {
    expect(readNode(tagged, '127.0.0.1', SECRET)?.tags).toEqual(['tag:ai-client', 'tag:other']);
    expect(readNode(good, '127.0.0.1', SECRET)?.tags).toEqual([]);
  });

  it('drops anything that is not a well-formed tag', () => {
    const odd = { ...good, 'x-deck-node-tags': 'tag:ok, ,evil;tag,tag:a b,tag:fine' };
    expect(readNode(odd, '127.0.0.1', SECRET)?.tags).toEqual(['tag:ok', 'tag:fine']);
  });

  it('never trusts tags that do not come with the helper secret', () => {
    expect(readNode({ ...tagged, 'x-deck-tailnet-secret': 'guess' }, '127.0.0.1', SECRET)).toBeNull();
  });
});
