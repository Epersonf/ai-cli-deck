import { describe, expect, it } from 'vitest';
import { messageTime } from './messageTime';

describe('messageTime', () => {
  it('shows date and time in the viewer locale', () => {
    const value = '2026-12-16T10:15:00.000Z';
    expect(messageTime(value)).toBe(
      new Intl.DateTimeFormat(undefined, { dateStyle: 'short', timeStyle: 'short' }).format(
        new Date(value),
      ),
    );
  });

  it('does not show a fabricated time for invalid legacy data', () => {
    expect(messageTime('invalid')).toBeNull();
  });
});
