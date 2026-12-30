import { describe, expect, it } from 'vitest';
import { EventBus } from '../domain/events.js';
import { WakeSignal } from './WakeSignal.js';

function setup(tasks = { running: false }) {
  const bus = new EventBus();
  const lines: string[] = [];
  new WakeSignal({ bus, tasksRunning: () => tasks.running, routinesExist: () => false, emit: (l) => lines.push(l) }).start();
  return { bus, lines };
}

describe('WakeSignal', () => {
  it('starts idle', () => {
    expect(setup().lines).toEqual(['[deck-wake] 0']);
  });

  it('stays awake while a routine exists', () => {
    const bus = new EventBus();
    const lines: string[] = [];
    new WakeSignal({ bus, tasksRunning: () => false, routinesExist: () => true, emit: (line) => lines.push(line) }).start();
    expect(lines).toEqual(['[deck-wake] 1']);
  });

  it('stays awake until every busy chat is done', () => {
    const { bus, lines } = setup();
    bus.publish({ kind: 'busy', sessionId: 'a', busy: true });
    bus.publish({ kind: 'busy', sessionId: 'b', busy: true });
    bus.publish({ kind: 'busy', sessionId: 'a', busy: false });
    expect(lines).toEqual(['[deck-wake] 0', '[deck-wake] 1']);
    bus.publish({ kind: 'removed', sessionId: 'b' });
    expect(lines.at(-1)).toBe('[deck-wake] 0');
  });
});
