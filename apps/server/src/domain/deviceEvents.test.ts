import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { deviceEvents } from './deviceEvents.js';

describe('deviceEvents', () => {
  it('cuts long strings anywhere inside a tool input', () => {
    const events: ChatEvent[] = [{ t: 'tool', id: '1', name: 'repl', input: { code: 'a'.repeat(50_000), list: ['b'.repeat(50_000), 7] } }];
    const [event] = deviceEvents(events);
    expect(JSON.stringify(event).length).toBeLessThan(45_000);
    expect(JSON.stringify(event)).toContain('30000 more characters');
  });

  it('leaves short tool inputs and the stored events as they are', () => {
    const events: ChatEvent[] = [{ t: 'tool', id: '1', name: 'Bash', input: { command: 'ls', timeout: 5, quiet: null } }];
    expect(deviceEvents(events)).toEqual(events);
  });

  it('drops image bytes', () => {
    const events: ChatEvent[] = [{ t: 'image', id: '1', mediaType: 'image/png', data: 'abc', name: 'a.png' }];
    expect(deviceEvents(events)).toEqual([{ ...events[0], data: '' }]);
  });
});
