// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { makeSession } from '../../testing/fixtures';
import { useSessions } from '../sessions/sessionsStore';
import { useMessageFocus } from './messageFocusStore';
import { ToolCard } from './ToolCard';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const done = (name: string, input: unknown, output: string) => ({
  kind: 'tool' as const,
  id: 't',
  name,
  input,
  result: { output, isError: false },
});

describe('the Open chat button of a chat-tool card', () => {
  const host = document.createElement('div');
  afterEach(() => host.replaceChildren());
  beforeEach(() => {
    useMessageFocus.getState().clear();
    useSessions.setState({
      sessions: [makeSession('s1', '/a'), { ...makeSession('s2', '/b'), archivedAt: 'T' }],
      activeId: 's1',
    });
  });

  function show(block: ReturnType<typeof done>) {
    const root = createRoot(host);
    act(() => root.render(<ToolCard block={block} sessionId="s1" open={false} onToggle={() => {}} />));
    return host.querySelector<HTMLButtonElement>('.open-chat');
  }

  it('opens an archived chat without restoring it, and marks the sent message', () => {
    const button = show(done('mcp__deck__send_to_chat', { chat: 's2' }, '{"sent":true,"at":"T9"}'));
    act(() => button?.click());
    expect(useSessions.getState().activeId).toBe('s2');
    expect(useSessions.getState().sessions[1]?.archivedAt).toBe('T');
    expect(useMessageFocus.getState().target).toEqual({ sessionId: 's2', from: 's1', at: 'T9' });
  });

  it('only opens the chat for the other tools', () => {
    const button = show(done('mcp__deck__read_chat', { chat: 's2' }, '{}'));
    act(() => button?.click());
    expect(useSessions.getState().activeId).toBe('s2');
    expect(useMessageFocus.getState().target).toBeNull();
  });

  it('is disabled when the chat is gone, and absent for other tools', () => {
    expect(show(done('mcp__deck__read_chat', { chat: 'gone' }, '{}'))?.disabled).toBe(true);
    host.replaceChildren();
    expect(show(done('Bash', { command: 'ls' }, ''))).toBeNull();
  });
});
