import { describe, expect, it } from 'vitest';
import { ClientRateLimiter } from './ClientRateLimiter.js';

describe('AI client rate limiter', () => {
  it('limits one token in a fixed window and resets after the window', () => {
    const limiter = new ClientRateLimiter(2, 60_000);
    expect(limiter.consume('hash', 1)).toBe(true);
    expect(limiter.consume('hash', 2)).toBe(true);
    expect(limiter.consume('hash', 3)).toBe(false);
    expect(limiter.consume('hash', 60_001)).toBe(true);
  });
});
