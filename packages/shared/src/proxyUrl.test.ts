import { describe, expect, it } from 'vitest';
import { proxyHost } from './proxyHost.js';
import { proxyUrl } from './proxyUrl.js';

const deck = { protocol: 'http:', hostname: 'localhost', port: '8080' };

describe('proxyUrl', () => {
  it('puts a page on the proxy host of its site, same path', () => {
    expect(proxyUrl('https://www.google.com/search?q=a#top', deck)).toBe(
      `http://${proxyHost('https://www.google.com')}:8080/search?q=a#top`,
    );
  });

  it('works from 127.0.0.1 and with no port in the address', () => {
    const url = proxyUrl('http://localhost:3000', {
      protocol: 'http:',
      hostname: '127.0.0.1',
      port: '',
    });
    expect(url).toBe(`http://${proxyHost('http://localhost:3000')}/`);
  });

  it('is unavailable when the deck is opened from another device or over https', () => {
    expect(proxyUrl('https://a.com', { ...deck, hostname: '192.168.1.5' })).toBeNull();
    expect(proxyUrl('https://a.com', { ...deck, protocol: 'https:' })).toBeNull();
  });

  it('is unavailable for what is not an http(s) page', () => {
    expect(proxyUrl('javascript:alert(1)', deck)).toBeNull();
  });
});
