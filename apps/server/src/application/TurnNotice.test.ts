import { describe, expect, it } from 'vitest';
import type { ChatBook } from './ChatBook.js';
import { TurnNotice } from './TurnNotice.js';
import type { DeckEvent } from '../domain/events.js';
import { EventBus } from '../domain/events.js';

describe('turn stop notices', () => {
  it('publishes one stopped event for an active turn and no finish event', () => {
    const bus = new EventBus();
    const events: DeckEvent[] = [];
    bus.subscribe((event) => events.push(event));
    const notice = new TurnNotice('c1', bus, { lastAnswer: () => 'partial' } as ChatBook);
    notice.stop();
    notice.began();
    notice.stop();
    notice.stop();
    notice.ended(null);
    expect(events).toEqual([{ kind: 'turn-stopped', sessionId: 'c1' }]);
  });
});
