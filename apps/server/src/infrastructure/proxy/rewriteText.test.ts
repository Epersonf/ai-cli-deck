import { describe, expect, it } from 'vitest';
import { rewriteText } from './rewriteText.js';

const site = { origin: 'https://www.google.com', host: 'abc.localhost:8080' };

describe('rewriteText', () => {
  it('points the site own addresses at the proxy', () => {
    const html = '<a href="https://www.google.com/search">x</a> <img src="//www.google.com/a.png">';
    expect(rewriteText(html, site.origin, site.host)).toBe(
      '<a href="http://abc.localhost:8080/search">x</a> <img src="//abc.localhost:8080/a.png">',
    );
  });

  it('also rewrites addresses written escaped inside scripts and JSON', () => {
    expect(rewriteText('{"u":"https:\\/\\/www.google.com\\/x"}', site.origin, site.host)).toBe(
      '{"u":"http:\\/\\/abc.localhost:8080\\/x"}',
    );
  });

  it('leaves other sites alone', () => {
    const text = '<script src="https://www.gstatic.com/x.js"></script>';
    expect(rewriteText(text, site.origin, site.host)).toBe(text);
  });
});
