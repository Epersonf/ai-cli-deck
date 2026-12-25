import type { PermissionMode } from '@deck/shared';
import { describe, expect, it, vi } from 'vitest';
import type { AgentSink } from '../../../domain/agent.js';
import { AntigravityPermissions } from './antigravityPermissions.js';

function ask(mode: PermissionMode, kind: string) {
  const event = vi.fn();
  const respond = vi.fn();
  const sink = { event } as unknown as AgentSink;
  const permissions = new AntigravityPermissions(sink, () => ({ respond }) as never, 'agy', () => mode);
  const options = [{ optionId: 'once', kind: 'allow_once' }, { optionId: 'no', kind: 'reject_once' }];
  permissions.request({ id: 1, params: { toolCall: { kind, title: 'tool' }, options } });
  return { event, respond };
}

describe('Antigravity automatic approval', () => {
  it.each([
    ['acceptEdits', 'edit'],
    ['bypassPermissions', 'execute'],
  ] as const)('allows %s on %s without asking', (mode, kind) => {
    expect(ask(mode, kind).respond).toHaveBeenCalledWith(1, {
      outcome: { outcome: 'selected', optionId: 'once' },
    });
  });

  it('asks the person about a command in accept edits', () => {
    const t = ask('acceptEdits', 'execute');
    expect(t.respond).not.toHaveBeenCalled();
    expect(t.event).toHaveBeenCalledWith(expect.objectContaining({ t: 'permission' }));
  });
});
