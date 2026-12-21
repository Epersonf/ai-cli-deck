import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { museApiAuthorized } from './museApiAccess.js';

const token = 'a'.repeat(64);
const hash = createHash('sha256').update(token).digest('hex');

describe('Muse API access', () => {
  it('accepts the dedicated bearer token from localhost', () => {
    expect(museApiAuthorized(`Bearer ${token}`, hash, '127.0.0.1')).toBe(true);
  });

  it('rejects the deck token, wrong token, and non-tailnet network peers', () => {
    expect(museApiAuthorized('Bearer deck-token', hash, '127.0.0.1')).toBe(false);
    expect(museApiAuthorized(`Bearer ${token}`, hash, '192.168.1.4')).toBe(false);
  });
});
