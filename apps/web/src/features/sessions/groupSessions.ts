import type { ProviderInfo, Session } from '@deck/shared';

export interface SessionGroup {
  id: string;
  label: string;
  /** True for profiles made by the user: they can be renamed and deleted. */
  profile: boolean;
  sessions: Session[];
  /** The CLI is installed and usable: it stays listed even with no active chats. */
  ready?: boolean;
}

/**
 * One group per profile, in creation order. Child chats remain selectable in the same profile;
 * a profile you made always appears, even when empty, so you can add a terminal to it.
 */
export function groupSessions(
  providers: readonly ProviderInfo[],
  sessions: readonly Session[],
): SessionGroup[] {
  const main = [...sessions];
  const known = new Set(providers.map((p) => p.id));
  const alias = new Map<string, string>();
  const canonical = providers.find((p) => p.id === 'codex');
  const duplicate = providers.find((p) => p.id === 'codex-2' && p.label === 'Codex');
  if (canonical && duplicate) alias.set(duplicate.id, canonical.id);
  const groups: SessionGroup[] = providers.filter((p) => p.id !== 'codex-2' || !alias.has(p.id)).map((p) => ({
    id: p.id,
    label: p.label,
    profile: p.profile,
    ready: p.status === 'ready',
    sessions: main.filter((s) => (alias.get(s.provider) ?? s.provider) === p.id),
  }));
  const orphans = [...new Set(main.map((s) => s.provider))]
    .filter((id) => !known.has(id))
    .map((id) => ({
      id,
      label: id,
      profile: false,
      ready: false,
      sessions: main.filter((s) => s.provider === id),
    }));
  return [...groups, ...orphans]
    .filter((g) => g.profile || g.ready || g.sessions.length > 0)
    .sort((a, b) => Number(b.profile) - Number(a.profile));
}
