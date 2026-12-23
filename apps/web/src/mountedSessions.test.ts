import type { Session } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { mountedSessions } from './mountedSessions';

const chat = (id: string, parentId: string | null = null, archivedAt: string | null = null): Session =>
  ({ id, parentId, archivedAt }) as Session;

describe('mountedSessions', () => {
  const sessions = [chat('a'), chat('old', null, 'x'), chat('a-side', 'a'), chat('old-side', 'old', 'x')];

  it('skips archived chats and the side chats of archived chats', () => {
    expect(mountedSessions(sessions, 'a').map((s) => s.id)).toEqual(['a', 'a-side']);
  });

  it('keeps an archived chat that is open, with its side chats', () => {
    expect(mountedSessions(sessions, 'old').map((s) => s.id)).toEqual(['a', 'old', 'a-side', 'old-side']);
  });

  it('keeps an archived side chat that is open, with its parent', () => {
    expect(mountedSessions(sessions, 'old-side').map((s) => s.id)).toEqual(['a', 'old', 'a-side', 'old-side']);
  });
});
