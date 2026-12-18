import type { ChatEvent } from '@deck/shared';

/** Keeps large assistant image bytes out of replay and page payloads. */
export function withoutImageData(events: readonly ChatEvent[]): ChatEvent[] {
  return events.map((event) => event.t === 'image' ? { ...event, data: '' } : event);
}
