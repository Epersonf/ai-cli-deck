import type { ProviderInfo } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { makeSession } from '../../testing/fixtures';
import { groupSessions } from './groupSessions';

const info = (id: string, profile: boolean): ProviderInfo => ({
  id,
  label: id.toUpperCase(),
  status: 'ready',
  hint: null,
  canInstall: false,
  setupId: null,
  profile,
  agent: 'claude',
  keyState: 'none',
  signIn: 'account',
});

describe('groupSessions', () => {
  const providers = [
    info('codex', false),
    info('claude', false),
    info('work', true),
    info('empty', true),
  ];

  it('groups chats by profile and keeps empty user profiles', () => {
    const sessions = [makeSession('a', '/w', 'work'), makeSession('b', '/w', 'work')];
    const groups = groupSessions(providers, sessions);
    expect(groups.map((g) => [g.id, g.sessions.length])).toEqual([
      ['work', 2],
      ['empty', 0],
    ]);
  });

  it('shows a built-in CLI only while it has chats, after the profiles', () => {
    const groups = groupSessions(providers, [makeSession('a', '/w', 'codex')]);
    expect(groups.map((g) => g.id)).toEqual(['work', 'empty', 'codex']);
  });

  it('keeps chats whose profile no longer exists', () => {
    const groups = groupSessions(providers, [makeSession('a', '/w', 'gone')]);
    expect(groups.at(-1)).toMatchObject({ id: 'gone', label: 'gone', profile: false });
  });

  it('lists child chats as ordinary chats in their provider group', () => {
    const parent = makeSession('parent', '/w', 'claude');
    const child = { ...makeSession('child', '/w', 'claude'), parentId: parent.id };
    const groups = groupSessions(providers, [parent, child]);
    expect(groups.find((group) => group.id === 'claude')?.sessions.map((item) => item.id)).toEqual([
      'parent',
      'child',
    ]);
  });
});
