import { describe, expect, it } from 'vitest';
import type { NetworkState } from '../domain/network.js';
import { NetworkService } from './NetworkService.js';
import { PairingRequests } from './PairingRequests.js';
import { PeerBook } from './PeerBook.js';

const key = Buffer.alloc(32, 7);

async function setup() {
  let state: NetworkState = { sharing: false, name: null, peers: [] };
  const book = await PeerBook.open({ load: async () => state, save: async (next) => void (state = next) }, () => new Date(0));
  const requests = new PairingRequests(() => 0, () => '0000', () => 'x');
  const service = new NetworkService<unknown>({
    book,
    requests,
    defaultName: 'me',
    peerPort: 7850,
    addresses: () => [],
    tailnet: () => 'me.tail1.ts.net:7850',
    idOf: () => 'peer-1',
  });
  return { book, service };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('pairing and linking over the tailnet', () => {
  it('keeps the tailnet address announced while pairing on the local network', async () => {
    const { book, service } = await setup();
    service.hooks.paired({ key, name: 'phone', port: 7850, addr: 'phone.tail1.ts.net:7850' }, '192.168.0.9');
    await flush();
    expect(book.get('peer-1')?.addresses).toEqual(['192.168.0.9:7850', 'phone.tail1.ts.net:7850']);
  });

  it('never stores the helper loopback address as a deck address', async () => {
    const { book, service } = await setup();
    service.hooks.paired({ key, name: 'far', port: 7850, addr: 'far.tail1.ts.net:7850' }, '127.0.0.1');
    await flush();
    service.hooks.reached('peer-1', null, '127.0.0.1', 7850, null);
    await flush();
    expect(book.get('peer-1')?.addresses).toEqual(['far.tail1.ts.net:7850']);
  });

  it('learns the tailnet address when a paired deck links in', async () => {
    const { book, service } = await setup();
    service.hooks.paired({ key, name: 'a', port: 7850, addr: null }, '192.168.0.9');
    await flush();
    service.hooks.reached('peer-1', null, '192.168.0.9', 7850, 'a.tail1.ts.net:7850');
    await flush();
    expect(book.get('peer-1')?.addresses).toContain('a.tail1.ts.net:7850');
  });

  it('keeps the tailnet address when many local addresses follow', async () => {
    const { book, service } = await setup();
    service.hooks.paired({ key, name: 'a', port: 7850, addr: 'a.tail1.ts.net:7850' }, '192.168.0.1');
    await flush();
    for (let i = 2; i < 9; i += 1) {
      service.hooks.reached('peer-1', `192.168.0.${i}:7850`, null, null);
      await flush();
    }
    expect(book.get('peer-1')?.addresses).toHaveLength(5);
    expect(book.get('peer-1')?.addresses).toContain('a.tail1.ts.net:7850');
  });

  it('reports this deck tailnet address in the status', async () => {
    const { service } = await setup();
    service.attach({ id: 'me', port: null, share: async () => undefined, unshare: async () => undefined, discover: async () => [], ask: async () => { throw new Error('x'); }, link: async () => ({}), online: () => false, drop: () => undefined });
    expect(service.status().tailnet).toBe('me.tail1.ts.net:7850');
  });
});
