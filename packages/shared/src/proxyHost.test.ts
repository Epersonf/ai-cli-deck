import { describe, expect, it } from 'vitest';
import { proxyHost, proxyTarget } from './proxyHost.js';

describe('proxy host', () => {
  it('names a site by a host label and gets the same origin back', () => {
    for (const origin of ['https://www.google.com', 'http://localhost:3000', 'http://[::1]:5173']) {
      const host = proxyHost(origin);
      expect(host).toMatch(/^[a-z2-7]+\.localhost$/);
      expect(proxyTarget(`${host}:8080`)).toBe(origin);
    }
  });

  it('reads only http(s) origins', () => {
    expect(proxyHost('ftp://example.com')).toBeNull();
    expect(proxyHost('not a url')).toBeNull();
    expect(proxyHost('https://example.com/path')).toBe(proxyHost('https://example.com'));
  });

  it('refuses a host too long for a DNS label', () => {
    expect(proxyHost(`https://${'a'.repeat(50)}.example.com`)).toBeNull();
  });

  it('ignores hosts that are not proxy hosts', () => {
    expect(proxyTarget('localhost:8080')).toBeNull();
    expect(proxyTarget('127.0.0.1')).toBeNull();
    expect(proxyTarget('evil.example.com')).toBeNull();
    expect(proxyTarget('ftp.localhost')).toBeNull();
    expect(proxyTarget('mzxw6ytb.localhost')).toBeNull();
  });
});
