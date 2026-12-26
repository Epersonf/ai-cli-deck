import { describe, expect, it } from 'vitest';
import type { AgentSink } from '../../../domain/agent.js';
import { ClaudePermissions } from './claudePermissions.js';

function setup() {
  const events: { t: string }[] = [];
  const sink = { event: (e: { t: string }) => events.push(e) } as unknown as AgentSink;
  return { events, permissions: new ClaudePermissions(sink) };
}
const signal = new AbortController().signal;

describe('ClaudePermissions', () => {
  it('lets the read-only load_skill tool through without asking', async () => {
    const { events, permissions } = setup();
    const reply = await permissions.ask('mcp__deck__load_skill', { name: 'caveman' }, { signal });
    expect(reply).toMatchObject({ behavior: 'allow', updatedInput: { name: 'caveman' } });
    expect(events).toEqual([]);
  });

  it('still asks for any other tool, including enable_graphify', () => {
    const { events, permissions } = setup();
    void permissions.ask('mcp__deck__enable_graphify', {}, { signal });
    expect(events.map((e) => e.t)).toEqual(['permission']);
  });

  it('allows tools without asking when permissions are skipped', async () => {
    const events: { t: string }[] = [];
    const sink = { event: (e: { t: string }) => events.push(e) } as unknown as AgentSink;
    const permissions = new ClaudePermissions(sink, () => true);
    const reply = await permissions.ask('Bash', { command: 'ls' }, { signal });
    expect(reply).toMatchObject({ behavior: 'allow' });
    expect(events).toEqual([]);
    void permissions.ask('AskUserQuestion', {}, { signal });
    expect(events.map((e) => e.t)).toEqual(['permission']);
  });
});
