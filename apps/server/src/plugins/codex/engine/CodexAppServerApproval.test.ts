import { describe, expect, it } from 'vitest';
import type { ChatEvent } from '@deck/shared';
import type { AgentSink } from '../../../domain/agent.js';
import { CodexAppServerApproval } from './CodexAppServerApproval.js';

const sinkFor = (events: ChatEvent[]): AgentSink => ({
  event: (event) => { events.push(event); },
  delta: () => undefined,
  chatId: () => undefined,
  model: () => undefined,
  usage: () => undefined,
  ended: () => undefined,
});

describe('Codex app-server approvals', () => {
  it('shows command approval in the chat and replies with the selected decision', async () => {
    const events: ChatEvent[] = [];
    const approvals = new CodexAppServerApproval(sinkFor(events));
    const response = approvals.request('item/commandExecution/requestApproval', {
      itemId: 'item-1', command: 'rm file', cwd: '/work', reason: 'outside sandbox',
      availableDecisions: ['accept', 'acceptForSession', 'decline'],
    });
    expect(events[0]).toMatchObject({ t: 'permission', id: 'item-1', tool: 'Bash', canAlways: true });
    approvals.answer('item-1', { allow: true });
    await expect(response).resolves.toEqual({ decision: 'accept' });
    expect(events[1]).toMatchObject({ t: 'permission-done', id: 'item-1', allowed: true });
  });

  it('declines file change requests through the same permission card', async () => {
    const events: ChatEvent[] = [];
    const approvals = new CodexAppServerApproval(sinkFor(events));
    const response = approvals.request('item/fileChange/requestApproval', { itemId: 'item-2', reason: 'edit file' });
    approvals.answer('item-2', { allow: false });
    await expect(response).resolves.toEqual({ decision: 'decline' });
    expect(events[0]).toMatchObject({ t: 'permission', tool: 'Edit', canAlways: false });
  });

  it('grants requested permissions only after approval', async () => {
    const approvals = new CodexAppServerApproval(sinkFor([]));
    const permissions = { fileSystem: { read: ['/tmp'] }, network: null };
    const response = approvals.request('item/permissions/requestApproval', { itemId: 'item-3', permissions });
    approvals.answer('item-3', { allow: true, always: true });
    await expect(response).resolves.toEqual({ permissions, scope: 'session' });
  });
});
