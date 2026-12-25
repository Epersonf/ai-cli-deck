import type { AgentKind, AutoCompact } from '@deck/shared';

/** Agents whose CLI takes no threshold: the deck compacts them itself between turns. */
const DECK_MANAGED: readonly AgentKind[] = ['antigravity', 'opencode'];

interface Turn {
  kind: AgentKind;
  limit: AutoCompact | null | undefined;
  used: number | null | undefined;
  compact(): Promise<void>;
  failed(): void;
}

export class AutoCompactTrigger {
  private running = false;

  /** Called when a chat goes idle; true when a compaction was started in place of the next message. */
  idle(turn: Turn): boolean {
    // The idle that ends our own compaction never starts another one.
    if (this.running) {
      this.running = false;
      return false;
    }
    const { kind, limit, used } = turn;
    if (!DECK_MANAGED.includes(kind) || typeof limit !== 'number' || !used || used < limit) return false;
    this.running = true;
    void turn.compact().catch(() => {
      this.running = false;
      turn.failed();
    });
    return true;
  }
}
