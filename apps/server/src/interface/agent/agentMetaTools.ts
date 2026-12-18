import { invalid } from '../../domain/errors.js';
import type { AgentDeps } from './agentSkillTools.js';

const internal = (key: string): boolean => key.startsWith('agentChat');

/** Stores agent notes while keeping reserved chat-orchestration limits under server control. */
export function agentMetaTools(deps: Pick<AgentDeps, 'sessions'>, sessionId: string, self: () => { meta: Record<string, string> }) {
  return {
    meta: async (key?: string, value?: string) => {
      const meta = self().meta;
      if (key === undefined)
        return Object.fromEntries(Object.entries(meta).filter(([name]) => !internal(name)));
      if (internal(key)) {
        if (value !== undefined) throw invalid('This metadata key is reserved by chat orchestration');
        return { [key]: null };
      }
      if (value === undefined) return { [key]: meta[key] ?? null };
      return deps.sessions.setMeta(sessionId, key, value);
    },
  };
}
