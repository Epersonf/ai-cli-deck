import type { ProviderInfo } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { makeSession } from '../../testing/fixtures';
import { groupSessions } from './groupSessions';

const info = (id: string, profile: boolean, status: ProviderInfo['status'] = 'missing'): ProviderInfo => ({
  id,
  label: id.toUpperCase(),
  status,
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

  it('keeps an installed built-in CLI listed with no active chats, e.g. after all its chats were archived', () => {
    const list = [info('codex', false, 'ready'), info('claude', false, 'ready'), info('gemini', false)];
    const archived = { ...makeSession('a', '/w', 'codex'), archivedAt: '2026-12-22T00:00:00.000Z' };
    const active = [archived, makeSession('b', '/w', 'claude')].filter((s) => s.archivedAt === null);
    expect(groupSessions(list, active).map((g) => g.id)).toEqual(['codex', 'claude']);
  });

  it('shows a built-in CLI only while it has chats, after the profiles', () => {
    const groups = groupSessions(providers, [makeSession('a', '/w', 'codex')]);
    expect(groups.map((g) => g.id)).toEqual(['work', 'empty', 'codex']);
  });

  it('shows one canonical Codex row and keeps chats from both stored provider ids', () => {
    const providers = [
      { ...info('codex', false), label: 'Codex', agent: 'codex' as const },
      { ...info('codex-2', true), label: 'Codex', agent: 'codex' as const },
    ];
    const sessions = [makeSession('built-in', '/w', 'codex'), makeSession('profile', '/w', 'codex-2')];
    const groups = groupSessions(providers, sessions);
    expect(groups).toHaveLength(1);
    expect(groups[0]?.id).toBe('codex');
    expect(groups[0]?.sessions.map((session) => session.id)).toEqual(['built-in', 'profile']);
    expect(sessions.map((session) => session.provider)).toEqual(['codex', 'codex-2']);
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
