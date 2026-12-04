import { describe, expect, it } from 'vitest';
import { frameUrl } from './frameUrl';

describe('frameUrl', () => {
  it('keeps a full http(s) address', () => {
    expect(frameUrl('https://example.com/a?b=1')).toBe('https://example.com/a?b=1');
    expect(frameUrl('http://localhost:3000')).toBe('http://localhost:3000/');
  });

  it('assumes http for local addresses and https for the rest', () => {
    expect(frameUrl('localhost:3000/app')).toBe('http://localhost:3000/app');
    expect(frameUrl('127.0.0.1:5173')).toBe('http://127.0.0.1:5173/');
    expect(frameUrl('google.com')).toBe('https://google.com/');
  });

  it('refuses what is not a web address', () => {
    expect(frameUrl('')).toBeNull();
    expect(frameUrl('javascript:alert(1)')).toBeNull();
    expect(frameUrl('file:///etc/passwd')).toBeNull();
    expect(frameUrl('two words')).toBeNull();
    expect(frameUrl('https://user:pw@example.com')).toBeNull();
  });
});
