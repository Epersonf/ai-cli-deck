import { describe, expect, it } from 'vitest';
import type { DeckEvent } from '../../domain/events';
import { EventBus } from '../../domain/events';
import { ChatSettle } from './ChatSettle';

const wait = () => new Promise((r) => setTimeout(r, 5));

function setup() {
  const bus = new EventBus();
  const settle = new ChatSettle(bus, 1);
  const done: string[] = [];
  settle.start();
  settle.subscribe((id) => done.push(id));
  const emit = (event: DeckEvent) => bus.publish(event);
  return { settle, done, emit };
}

describe('ChatSettle', () => {
  it('settles when the answer ends', async () => {
    const { done, emit, settle } = setup();
    emit({ kind: 'busy', sessionId: 's', busy: true });
    expect(settle.isSettled('s')).toBe(false);
    emit({ kind: 'busy', sessionId: 's', busy: false });
    await wait();
    expect(done).toEqual(['s']);
  });

  it('does not settle while a message that was queued starts right after', async () => {
    const { done, emit } = setup();
    emit({ kind: 'busy', sessionId: 's', busy: true });
    emit({ kind: 'busy', sessionId: 's', busy: false });
    emit({ kind: 'busy', sessionId: 's', busy: true });
    await wait();
    expect(done).toEqual([]);
  });

  it('waits for background tasks and permissions', async () => {
    const { done, emit } = setup();
    emit({ kind: 'busy', sessionId: 's', busy: true });
    emit({
      kind: 'chat',
      sessionId: 's',
      event: { t: 'task', id: 't', title: 'dev', state: 'running' },
    });
    emit({
      kind: 'chat',
      sessionId: 's',
      event: { t: 'permission', id: 'p', tool: 'Bash', input: {}, canAlways: false, reason: null },
    });
    emit({ kind: 'busy', sessionId: 's', busy: false });
    await wait();
    expect(done).toEqual([]);
    emit({ kind: 'chat', sessionId: 's', event: { t: 'permission-done', id: 'p', allowed: true } });
    await wait();
    expect(done).toEqual([]);
    emit({
      kind: 'chat',
      sessionId: 's',
      event: { t: 'task', id: 't', title: 'dev', state: 'done' },
    });
    await wait();
    expect(done).toEqual(['s']);
  });
});
