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
      'https://www.google.com',
      'abc.localhost:8080',
    );
    expect(headers).toEqual({ 'content-type': 'text/html', 'cache-control': 'no-store' });
  });

  it('sends redirects through the proxy', () => {
    const headers = proxyResponseHeaders(
      new Headers({ location: 'https://www.google.com/next' }),
      'https://www.google.com',
      'abc.localhost:8080',
    );
    expect(headers['location']).toBe('http://abc.localhost:8080/next');
  });
});
