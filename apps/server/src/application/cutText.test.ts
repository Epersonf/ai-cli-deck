import { describe, expect, it } from 'vitest';
import { cutText } from './cutText';

describe('cutText', () => {
  it('keeps short text as it is', () => expect(cutText('abc', 3)).toBe('abc'));
  it('cuts the end and marks it', () => expect(cutText('abcdef', 4)).toBe('abc…'));
  it('can keep the last words instead', () => expect(cutText('abcdef', 4, 'end')).toBe('…def'));
  it('never leaves half a surrogate pair', () => {
    expect(cutText('ab😀cd', 4)).toBe('ab…');
    expect(cutText('ab😀cd', 4, 'end')).toBe('…cd');
  });
});
