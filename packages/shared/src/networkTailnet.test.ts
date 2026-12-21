import { describe, expect, it } from 'vitest';
import { isTailnetHost, parsePeerAddress } from './network.js';

describe('isTailnetHost', () => {
  it('accepts MagicDNS names and the Tailscale address range', () => {
    expect(isTailnetHost('deck.tail3deb48.ts.net')).toBe(true);
    expect(isTailnetHost('DECK.Tail3deb48.TS.NET')).toBe(true);
    expect(isTailnetHost('100.64.0.1')).toBe(true);
    expect(isTailnetHost('100.127.255.254')).toBe(true);
  });

  it('refuses everything else, including look-alikes', () => {
    for (const host of [
      '192.168.1.5',
      '100.63.255.255',
      '100.128.0.1',
      '100.64.0.256',
      '127.0.0.1',
      'ts.net',
      'evil.com',
      'deck.ts.net.evil.com',
      'deck.ts.net:7850',
      '',
    ]) {
      expect(isTailnetHost(host), host).toBe(false);
    }
  });

  it('works on the host part of a peer address', () => {
    expect(isTailnetHost(parsePeerAddress('deck.tail3deb48.ts.net:7850', 7850)?.host ?? '')).toBe(true);
  });
});

describe('isTailnetAddress', () => {
  it('tells tailnet addresses from local ones', async () => {
    const { isTailnetAddress } = await import('./network.js');
    expect(isTailnetAddress('deck.tail1.ts.net:7850')).toBe(true);
    expect(isTailnetAddress('100.101.1.2:7850')).toBe(true);
    expect(isTailnetAddress('192.168.0.5:7850')).toBe(false);
  });
});
