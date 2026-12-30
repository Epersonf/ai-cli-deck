import { CreateSessionBodySchema, SessionSchema } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { newSession } from './newSession.js';

describe('new session worktree access', () => {
  it('enables worktree requests when an API client omits the option', () => {
    const body = CreateSessionBodySchema.parse({ provider: 'claude', cwd: '/work' });
    const session = newSession(body, '/work', { id: 'session-1', now: new Date(0) });

    expect(session.worktree.enabled).toBe(true);
  });

  it('ignores the removed option when an older API client sends false', () => {
    const body = CreateSessionBodySchema.parse({
      provider: 'claude',
      cwd: '/work',
      useWorktree: false,
    });
    const session = newSession(body, '/work', { id: 'session-1', now: new Date(0) });

    expect(session.worktree.enabled).toBe(true);
  });

  it('normalizes legacy session worktree settings to enabled', () => {
    const body = CreateSessionBodySchema.parse({ provider: 'claude', cwd: '/work' });
    const session = newSession(body, '/work', { id: 'session-1', now: new Date(0) });
    const loaded = SessionSchema.parse({
      ...session,
      worktree: { ...session.worktree, enabled: false },
    });

    expect(loaded.worktree.enabled).toBe(true);
  });
});
