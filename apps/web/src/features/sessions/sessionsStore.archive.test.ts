import type { Session } from '@deck/shared';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { useSessions } from './sessionsStore';

vi.mock('../../shared/api/endpoints', () => ({ api: { archiveSession: vi.fn() } }));

const chat = (id: string, archivedAt: string | null, at: string): Session =>
  ({ id, parentId: null, archivedAt, createdAt: at, updatedAt: at, lastMessageAt: at }) as unknown as Session;

describe('archiving the open chat', () => {
  beforeEach(() => {
    useSessions.setState({ sessions: [chat('a', null, '2026-01-02'), chat('b', null, '2026-01-01')], activeId: 'a' });
  });

  it('moves to the newest chat that is still active', async () => {
    vi.mocked(api.archiveSession).mockResolvedValue(chat('a', '2026-01-03', '2026-01-02'));
    await useSessions.getState().archive('a', true);
    expect(useSessions.getState().activeId).toBe('b');
  });

  it('keeps the open chat when another one is archived', async () => {
    vi.mocked(api.archiveSession).mockResolvedValue(chat('b', '2026-01-03', '2026-01-01'));
    await useSessions.getState().archive('b', true);
    expect(useSessions.getState().activeId).toBe('a');
  });

  it('leaves no open chat when the last active one is archived', async () => {
    useSessions.setState({ sessions: [chat('a', null, '2026-01-02')], activeId: 'a' });
    vi.mocked(api.archiveSession).mockResolvedValue(chat('a', '2026-01-03', '2026-01-02'));
    await useSessions.getState().archive('a', true);
    expect(useSessions.getState().activeId).toBeNull();
  });
});
