import { proxyHost } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { proxyRequestHeaders, proxyResponseHeaders } from './proxyHeaders.js';

describe('proxyRequestHeaders', () => {
  it('speaks as the browser to the site: its host, its origin, plain encoding', () => {
    const headers = proxyRequestHeaders(
      {
        host: 'abc.localhost:8080',
        origin: 'http://abc.localhost:8080',
        referer: 'http://abc.localhost:8080/page?q=1',
        cookie: 'sid=1',
        'accept-encoding': 'gzip',
        'user-agent': 'UA',
        'x-forwarded-for': '1.2.3.4',
      },
      'abc.localhost:8080',
      'https://www.google.com',
    );
    expect(headers).toEqual({
      origin: 'https://www.google.com',
      referer: 'https://www.google.com/page?q=1',
      cookie: 'sid=1',
      'user-agent': 'UA',
    });
  });
});

describe('proxyResponseHeaders', () => {
  it('drops what stops a page from being framed and what no longer matches the body', () => {
    const headers = proxyResponseHeaders(
      new Headers({
        'x-frame-options': 'DENY',
        'content-security-policy': "frame-ancestors 'none'",
        'content-length': '10',
        'content-encoding': 'gzip',
        'content-type': 'text/html',
        'cache-control': 'no-store',
      }),
      'abc.localhost:8080',
    );
    expect(headers).toEqual({ 'content-type': 'text/html', 'cache-control': 'no-store' });
  });

  it('sends redirects through the proxy', () => {
    const headers = proxyResponseHeaders(
      new Headers({ location: 'https://www.google.com/next' }),
      'abc.localhost:8080',
    );
    expect(headers['location']).toBe(`http://${proxyHost('https://www.google.com')}:8080/next`);
  });

  it('sends a redirect to another site through the proxy too (google.com to www.google.com)', () => {
    const headers = proxyResponseHeaders(
      new Headers({ location: 'https://www.google.com/?gws=1#a' }),
      'abc.localhost:8080',
    );
    expect(headers['location']).toBe(`http://${proxyHost('https://www.google.com')}:8080/?gws=1#a`);
  });

  it('leaves a relative redirect as it is', () => {
    const headers = proxyResponseHeaders(
      new Headers({ location: '/next?a=1' }),
      'abc.localhost:8080',
    );
    expect(headers['location']).toBe('/next?a=1');
  });
});
