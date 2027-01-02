import type { ChatEvent } from '@deck/shared';
import { withoutImageData } from './chatImage.js';
import { clipStrings } from './clipStrings.js';

/** Longest string of a tool input a device gets: a page of them stays well under one link frame. */
const INPUT_LIMIT = 20_000;

/** Events as a device draws them: no image bytes, no huge tool inputs (the log keeps them whole). */
export function deviceEvents(events: readonly ChatEvent[]): ChatEvent[] {
  return withoutImageData(events).map((event) =>
    event.t === 'tool' ? { ...event, input: clipStrings(event.input, INPUT_LIMIT) } : event,
  );
}
