import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { SEEN_CLIENT_LIMITS } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { JsonSeenClientStore } from '../../infrastructure/agents/JsonSeenClientStore.js';
import { SeenClients } from './SeenClients.js';

async function registry() {
  const path = join(await mkdtemp(join(tmpdir(), 'deck-seen-')), 'seen.json');
  let clock = 0;
  const open = async (): Promise<SeenClients> => {
    const clients = new SeenClients({ now: () => clock, store: new JsonSeenClientStore(path) });
    await clients.restore();
    return clients;
  };
  return { clients: await open(), reopen: open, tick: (ms: number) => (clock += ms) };
}

describe('clients seen without a pairing', () => {
  it('keeps each name once, across a restart, until the owner removes it', async () => {
    const { clients, reopen, tick } = await registry();
    clients.see('Muse', 'token');
    tick(120_000);
    clients.see(' muse ', 'token');
    clients.see('Owner', 'token');
    clients.see('AI client', 'token');
    clients.see('@@', 'token');
    expect(clients.list()).toEqual([{ name: 'Muse', via: 'token', firstSeenAt: new Date(0).toISOString(), lastSeenAt: new Date(120_000).toISOString() }]);
    await expect.poll(async () => (await reopen()).list().map((client) => client.name)).toEqual(['Muse']);
    expect(await clients.forget('MUSE')).toBe(true);
    expect(await clients.forget('MUSE')).toBe(false);
    expect((await reopen()).list()).toEqual([]);
  });

  it('drops the one unseen for longest past the limit', async () => {
    const { clients, tick } = await registry();
    for (let number = 0; number <= SEEN_CLIENT_LIMITS.clients; number += 1) {
      tick(1000);
      clients.see(`client ${number}`, 'token');
    }
    expect(clients.list()).toHaveLength(SEEN_CLIENT_LIMITS.clients);
    expect(clients.list().map((client) => client.name)).not.toContain('client 0');
  });
});
