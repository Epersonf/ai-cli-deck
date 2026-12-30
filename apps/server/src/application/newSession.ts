import type { CreateSessionBody, Session } from '@deck/shared';

interface Origin {
  id: string;
  now: Date;
}

/** A fresh session record, waiting for its first message. */
export function newSession(
  body: Pick<CreateSessionBody, 'provider'> & { parentId?: string | null | undefined },
  cwd: string,
  from: Origin,
): Session {
  return {
    id: from.id,
    provider: body.provider,
    cwd,
    status: 'idle',
    createdAt: from.now.toISOString(),
    lastMessageAt: null,
    worktree: { enabled: true, path: null, branch: null },
    sharedCwdWith: [],
    name: null,
    parentId: body.parentId ?? null,
    treeParentId: null,
    archivedAt: null,
    meta: {},
  };
}
