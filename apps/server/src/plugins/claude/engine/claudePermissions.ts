import { randomUUID } from 'node:crypto';
import type { AgentSink, PermissionAnswer } from '../../../domain/agent.js';

interface Waiting {
  input: Record<string, unknown>;
  suggestions: unknown[] | undefined;
  resolve(result: Record<string, unknown>): void;
}

interface AskOptions {
  signal: AbortSignal;
  suggestions?: unknown[];
  decisionReason?: string;
}

const COLLABORATOR_TOOLS = new Set(['Agent', 'Task']);
const READ_ONLY_TOOLS = new Set(['mcp__deck__load_skill']);
/** Questions meant for the person: asked even when permissions are skipped. */
const ALWAYS_ASKS = new Set(['AskUserQuestion', 'ExitPlanMode']);

/** The questions the SDK asks before using a tool: each becomes a `permission` step the person answers. */
export class ClaudePermissions {
  private readonly waiting = new Map<string, Waiting>();

  constructor(
    private readonly sink: AgentSink,
    /** "Allow everything": as root Claude Code runs in acceptEdits and still asks, so the deck answers. */
    private readonly skips: () => boolean = () => false,
  ) {}

  /** The `canUseTool` callback. */
  readonly ask = (
    tool: string,
    input: Record<string, unknown>,
    options: AskOptions,
  ): Promise<Record<string, unknown>> => {
    if (options.signal.aborted) return Promise.resolve({ behavior: 'deny', message: 'Cancelled' });
    if (COLLABORATOR_TOOLS.has(tool))
      return Promise.resolve({ behavior: 'allow', updatedInput: input });
    if (READ_ONLY_TOOLS.has(tool))
      return Promise.resolve({ behavior: 'allow', updatedInput: input });
    if (this.skips() && !ALWAYS_ASKS.has(tool))
      return Promise.resolve({ behavior: 'allow', updatedInput: input });
    return new Promise((resolve) => {
      const id = randomUUID();
      this.waiting.set(id, { input, suggestions: options.suggestions, resolve });
      options.signal.addEventListener('abort', () => {
        if (this.waiting.delete(id)) {
          resolve({ behavior: 'deny', message: 'Cancelled' });
          this.sink.event({ t: 'permission-done', id, allowed: false });
        }
      });
      this.sink.event({
        t: 'permission',
        id,
        tool,
        input,
        canAlways: (options.suggestions?.length ?? 0) > 0,
        reason: options.decisionReason ?? null,
      });
    });
  };

  answer(id: string, answer: PermissionAnswer): void {
    const item = this.waiting.get(id);
    if (!item) return;
    this.waiting.delete(id);
    item.resolve(
      answer.allow
        ? {
            behavior: 'allow',
            updatedInput: answer.answers ? { ...item.input, answers: answer.answers } : item.input,
            ...(answer.always && item.suggestions ? { updatedPermissions: item.suggestions } : {}),
          }
        : { behavior: 'deny', message: answer.message || 'The user denied this action.' },
    );
    this.sink.event({ t: 'permission-done', id, allowed: answer.allow });
  }

  /** Denies everything still waiting (the run is ending). */
  denyAll(): void {
    for (const id of [...this.waiting.keys()]) this.answer(id, { allow: false, message: 'Ended' });
  }
}
