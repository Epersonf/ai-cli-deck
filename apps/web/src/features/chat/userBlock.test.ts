import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { applyEvent } from './blocks';

const base: Extract<ChatEvent, { t: 'user' }> = {
  t: 'user',
  id: 'u',
  text: 'hi',
  attachments: [],
  at: '2026-01-01T00:00:00Z',
};

describe('user rows', () => {
  it('carry the chat a message came from', () => {
    const origin = { sessionId: 'other', name: 'Other', calledAt: '2026-01-01T00:00:00Z' };
    expect(applyEvent([], { ...base, origin })[0]).toMatchObject({ kind: 'user', origin });
  });

  it('have no origin when the person wrote them', () => {
    expect(applyEvent([], base)[0]).not.toHaveProperty('origin');
  });
});
