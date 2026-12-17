import { basename } from 'node:path';
import type { Session } from '@deck/shared';

/** What to call a chat in a notice or a message: its name, or else its folder. */
export const chatLabel =
  (sessions: { get(id: string): Session | undefined }) =>
  (id: string): string => {
    const session = sessions.get(id);
    return session?.name ?? basename(session?.cwd ?? id);
  };
