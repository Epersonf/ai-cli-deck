import { describe, expect, it } from 'vitest';
import { isWithin, stricter } from './isWithin.js';

describe('limit comparison', () => {
  it('treats a removed limit as the loosest', () => {
    expect(isWithin(5, null)).toBe(true);
    expect(isWithin(null, null)).toBe(true);
    expect(isWithin(null, 5)).toBe(false);
    expect(isWithin(6, 5)).toBe(false);
    expect(stricter(null, 7)).toBe(7);
    expect(stricter(3, null)).toBe(3);
    expect(stricter(null, null)).toBeNull();
    expect(stricter(3, 7)).toBe(3);
  });
});
