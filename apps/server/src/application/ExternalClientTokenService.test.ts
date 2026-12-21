import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { ExternalClientTokenService } from './ExternalClientTokenService.js';

describe('AI client token service', () => {
  it('persists only a hash and revokes it immediately', async () => {
    let stored: string | null = null;
    const service = new ExternalClientTokenService({
      load: async () => stored,
      save: async (hash) => { stored = hash; },
      delete: async () => { stored = null; },
    });
    const token = await service.rotate();
    expect(stored).toBe(createHash('sha256').update(token).digest('hex'));
    expect(stored).not.toBe(token);
    expect(service.hash).toBe(stored);
    await service.revoke();
    expect(service.hash).toBeNull();
    expect(stored).toBeNull();
  });
});
