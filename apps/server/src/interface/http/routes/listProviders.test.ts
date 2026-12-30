import { describe, expect, it } from 'vitest';
import type { Container } from '../../container.js';
import { listProviders } from './listProviders.js';

const provider = (id: string) => ({ id, label: id, agent: 'claude' });

const container = (status: (id: string) => Promise<unknown>): Container =>
  ({
    providers: { list: () => [provider('claude'), provider('broken'), provider('codex')] },
    profiles: { has: () => false },
    remoteControl: { info: () => null },
    providerStatus: status,
  }) as unknown as Container;

describe('listProviders', () => {
  it('keeps every provider when the check of one of them fails', async () => {
    const list = await listProviders(
      container(async (id) => {
        if (id === 'broken') throw new Error('disk');
        return { status: 'ready', hint: null, canInstall: false, setupId: null };
      }),
    );
    expect(list.map((p) => p.id)).toEqual(['claude', 'broken', 'codex']);
    expect(list[0]?.status).toBe('ready');
    expect(list[1]).toMatchObject({ status: 'missing', hint: 'Could not check this provider' });
    expect(list[2]?.status).toBe('ready');
  });
});
