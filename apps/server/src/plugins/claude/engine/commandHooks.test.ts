import { describe, expect, it } from 'vitest';
import type { AgentSpec } from '../../../domain/agent.js';
import { commandHooks } from './claudeOptions.js';

type Hook = (input: unknown, id: unknown, ctx: { signal?: AbortSignal }) => Promise<unknown>;
type Hooks = { hooks: Record<string, Array<{ hooks: Hook[] }>> };

describe('commandHooks', () => {
  it('adds nothing without a command gate', () => {
    expect(commandHooks({} as AgentSpec)).toEqual({});
  });
  it('asks the gate before a command and tells it when the command ends or fails', async () => {
    const calls: string[] = [];
    const spec = { commandGate: { enter: async (id: string) => { calls.push(`enter:${id}`); }, leave: (id: string) => { calls.push(`leave:${id}`); } } } as unknown as AgentSpec;
    const { hooks } = commandHooks(spec) as unknown as Hooks;
    const fire = async (event: string, id: string): Promise<void> => { await hooks[event]?.[0]?.hooks[0]?.({ tool_use_id: id }, id, {}); };
    await fire('PreToolUse', 't1');
    await fire('PostToolUse', 't1');
    await fire('PostToolUseFailure', 't2');
    expect(calls).toEqual(['enter:t1', 'leave:t1', 'leave:t2']);
  });
});
