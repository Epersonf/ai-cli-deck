import { describe, expect, it } from 'vitest';
import { proxyCookie } from './proxyCookie.js';

describe('proxyCookie', () => {
  it('keeps the cookie for the proxy host, readable from inside the frame', () => {
    expect(proxyCookie('sid=1; Domain=.google.com; Path=/; Secure; HttpOnly; SameSite=Lax')).toBe(
      'sid=1; Path=/; HttpOnly; SameSite=None; Secure',
    );
  });

  it('adds nothing but the frame attributes to a plain cookie', () => {
    expect(proxyCookie('a=b')).toBe('a=b; SameSite=None; Secure');
  });
});
