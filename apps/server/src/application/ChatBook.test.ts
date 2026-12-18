import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { EventBus } from '../domain/events.js';
import { FakeChatLog } from '../testing/fakeAgent.js';
import { ChatBook } from './ChatBook.js';

const turn = (n: number): ChatEvent[] => [
  { t: 'user', id: `u${n}`, text: `ask ${n}`, attachments: [], at: '' },
  { t: 'text', id: `a${n}`, text: `answer ${n}` },
  { t: 'turn-end', error: null, costUsd: null, durationMs: null },
];

async function bookWith(turns: number): Promise<ChatBook> {
  const book = new ChatBook('s', new FakeChatLog(), new EventBus());
  await book.ready();
  for (let n = 0; n < turns; n += 1) for (const event of turn(n)) book.add(event);
  return book;
}

/** Everything the chat can reach by asking for older pages until none is left. */
function walkBack(book: ChatBook): ChatEvent[] {
  let page = book.recent();
  const pages = [page.events];
  while (page.start > 0) {
    page = book.older(page.start);
    pages.unshift(page.events);
  }
  return pages.flat();
}

describe('ChatBook pages', () => {
  it('adds a timestamp when an assistant message is recorded', async () => {
    const at = '2026-12-16T10:15:00.000Z';
    const book = new ChatBook('timestamp-chat', new FakeChatLog(), new EventBus(), undefined, () => new Date(at));
    await book.ready();
    book.add({ t: 'text', id: 'answer', text: 'hello' });
    expect(book.all()).toEqual([{ t: 'text', id: 'answer', text: 'hello', at }]);
  });

  it('keeps the originating chat and call time on relayed agent messages', async () => {
    const origin = {
      sessionId: 'orchestrator', name: 'Orchestrator', calledAt: '2026-12-16T10:14:59.000Z',
    };
    const book = new ChatBook('target-chat', new FakeChatLog(), new EventBus());
    await book.ready();
    book.add({
      t: 'user', id: 'request', text: 'inspect this', attachments: [],
      at: '2026-12-16T10:15:00.000Z', origin,
    });
    expect(book.all()[0]).toMatchObject({ origin });
  });

  it('applies enabled response hooks before storing visible text', async () => {
    const book = new ChatBook('hook-chat', new FakeChatLog(), new EventBus(), (text) => text.toUpperCase());
    await book.ready();
    book.add({ t: 'text', id: 'answer', text: 'hello' });
    expect(book.lastAnswer()).toBe('HELLO');
  });

  it('keeps image bytes stored but emits placeholders to connected clients', async () => {
    const bus = new EventBus();
    const log = new FakeChatLog();
    const at = '2026-12-16T10:15:00.000Z';
    const book = new ChatBook('image-chat', log, bus, undefined, () => new Date(at));
    await book.ready();
    const image: ChatEvent = {
      t: 'image', id: 'image-1', mediaType: 'image/png', data: 'large-base64', name: 'chart.png',
    };
    let pushed: ChatEvent | undefined;
    bus.subscribe((event) => { if (event.kind === 'chat') pushed = event.event; });
    book.add(image);
    expect(pushed).toEqual({ ...image, data: '', at });
    expect(await book.image('image-1')).toEqual({ ...image, at });
  });

  it('opens a short conversation whole, with nothing older', async () => {
    const book = await bookWith(2);
    expect(book.recent()).toEqual({ events: [...book.all()], start: 0 });
  });

  it('opens a long conversation with its end only, then walks back through all of it', async () => {
    const book = await bookWith(300);
    const first = book.recent();
    expect(first.events.length).toBeLessThan(book.all().length);
    expect(first.events[0]?.t).toBe('user');
    expect(first.start).toBeGreaterThan(0);
    expect(walkBack(book)).toEqual([...book.all()]);
  });

  it('keeps positions steady while old steps are dropped from memory', async () => {
    const book = await bookWith(2000);
    const { start } = book.recent();
    const before = book.older(start);
    for (const event of turn(2000)) book.add(event); // passes the cap: the oldest half goes
    expect(book.all().length).toBeLessThan(6000);
    expect(book.older(start)).toEqual(before);
  });

  it('has nothing older once what is left in memory is shown', async () => {
    const book = await bookWith(2001);
    let page = book.recent();
    while (page.start > 0) page = book.older(page.start);
    expect(page.start).toBe(0);
    expect(book.older(1)).toEqual({ events: [], start: 0 });
  });

  it('starts counting again when the conversation is replaced', async () => {
    const book = await bookWith(2001);
    await book.replace(turn(0));
    expect(book.recent()).toEqual({ events: turn(0), start: 0 });
  });
});
