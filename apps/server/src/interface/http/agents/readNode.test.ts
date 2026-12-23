import { describe, expect, it } from 'vitest';
import { readNode } from './readNode.js';

const SECRET = 'helper-secret';
const good = { 'x-deck-tailnet-secret': SECRET, 'x-deck-node-id': 'nABC', 'x-deck-node-name': 'cloud-vm', 'x-deck-node-ip': '100.64.0.7' };

describe('tailnet node identity', () => {
  it('reads the node the helper vouched for, on a loopback connection', () => {
    expect(readNode(good, '127.0.0.1', SECRET)).toEqual({ id: 'nABC', name: 'cloud-vm', ip: '100.64.0.7' });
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
