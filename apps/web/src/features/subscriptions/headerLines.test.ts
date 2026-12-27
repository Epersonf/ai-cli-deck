import { describe, expect, it } from 'vitest';
import { headerLines } from './headerLines';

describe('headers typed in the subscription form', () => {
  it('reads Name: value lines and drops the rest', () => {
    expect(headerLines('Authorization: Bearer a:b \n\nnot a header\nanthropic-version:2023-06-01')).toEqual({
      Authorization: 'Bearer a:b',
      'anthropic-version': '2023-06-01',
    });
  });
});
