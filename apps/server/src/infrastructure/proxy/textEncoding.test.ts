import { describe, expect, it } from 'vitest';
import { textEncoding } from './textEncoding.js';

describe('textEncoding', () => {
  it('reads the charset of a content type, utf-8 when none is given', () => {
    expect(textEncoding('text/html; charset=UTF-8')).toBe('utf8');
    expect(textEncoding('text/html')).toBe('utf8');
    expect(textEncoding('text/html; charset=ISO-8859-1')).toBe('latin1');
  });

  it('gives null for a charset that cannot be rewritten without damage', () => {
    expect(textEncoding('text/html; charset=shift_jis')).toBeNull();
  });
});
