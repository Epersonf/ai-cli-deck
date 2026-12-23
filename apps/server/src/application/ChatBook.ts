import type { ChatEvent, ChatPartial } from '@deck/shared';
import type { EventBus } from '../domain/events.js';
import type { ChatPage } from '../domain/ChatPage.js';
import { ChatWindow } from '../domain/ChatWindow.js';
import type { ChatLogPort } from '../domain/ports.js';
import { withoutImageData } from '../domain/chatImage.js';
import { KEEP_EVENTS, PAGE_EVENTS, closeDangling, lastAnswer, trimLog } from './chatRepair.js';
import { resumeText } from './resumeText.js';

/** One conversation's steps: kept in memory, appended to the log on disk, and announced on the bus. */
export class ChatBook {
  private events: ChatEvent[] = [];
  private readonly partials = new Map<string, ChatPartial>();
  private loaded: Promise<void> | null = null;
  /** Steps that left memory from the front, so a position stays the same while the conversation is cut. */
  private dropped = 0;
  private cut: string | null = null;
  private readonly window = new ChatWindow(PAGE_EVENTS);

  constructor(
    private readonly id: string,
    private readonly log: ChatLogPort,
    private readonly bus: EventBus,
    private readonly transformResponse?: (text: string) => string,
    private readonly now: () => Date = () => new Date(),
  ) {}

  /** Reads the log once; what a restart left half done is closed first. */
  ready(): Promise<void> {
    this.loaded ??= this.load();
    return this.loaded;
  }

  private async load(): Promise<void> {
    const { events, trimmed } = trimLog(await this.log.load(this.id));
    const fixes = closeDangling(events);
    this.cut = resumeText(events);
    this.events = [...events, ...fixes];
    if (trimmed) await this.log.replace(this.id, this.events);
    else await this.log.append(this.id, fixes);
  }

  /** Once, what to say to carry on if a restart cut the last turn short or stopped background tasks; else null. */
  takeCut(): string | null {
    const cut = this.cut;
    this.cut = null;
    return cut;
  }

  add(event: ChatEvent): void {
    if ((event.t === 'text' || event.t === 'image') && !event.at)
      event = { ...event, at: this.now().toISOString() };
    if (event.t === 'text' && this.transformResponse) {
      try {
        event = { ...event, text: this.transformResponse(event.text) };
      } catch {
        // A broken optional plugin must not interrupt an agent turn.
      }
    }
    if (event.t === 'text' || event.t === 'thinking') this.partials.delete(event.id);
    this.events.push(event);
    if (this.events.length > KEEP_EVENTS * 2) this.keepNewest();
    void this.log.append(this.id, [event]).catch(() => undefined);
    const visible = event.t === 'image' ? withoutImageData([event])[0] : event;
    if (visible) this.bus.publish({ kind: 'chat', sessionId: this.id, event: visible });
  }

  delta(id: string, part: 'text' | 'thinking', text: string): void {
    const have = this.partials.get(id);
    this.partials.set(id, { id, kind: part, text: (have?.text ?? '') + text });
    this.bus.publish({ kind: 'delta', sessionId: this.id, id, part, text });
  }

  dropPartials(): void {
    this.partials.clear();
  }

  /** Shows these steps as the whole conversation (a saved chat opened here, or nothing). */
  async replace(events: readonly ChatEvent[]): Promise<void> {
    await this.ready();
    this.events = [...events].slice(-KEEP_EVENTS);
    this.dropped = 0;
    await this.log.replace(this.id, this.events);
  }

  private keepNewest(): void {
    this.dropped += this.events.length - KEEP_EVENTS;
    this.events = this.events.slice(-KEEP_EVENTS);
  }

  /** The newest steps: what a device draws when it opens the chat. */
  recent(): ChatPage {
    return this.page(this.events.length);
  }

  /** The steps before position `before` (a `start` given earlier); none once nothing older is kept. */
  older(before: number): ChatPage {
    return this.page(before - this.dropped);
  }

  private page(end: number): ChatPage {
    const { events, start } = this.window.of(this.events, end);
    return { events, start: start === 0 ? 0 : start + this.dropped };
  }

  all(): readonly ChatEvent[] {
    return this.events;
  }

  async image(id: string): Promise<Extract<ChatEvent, { t: 'image' }> | null> {
    const event = this.events.find((event): event is Extract<ChatEvent, { t: 'image' }> =>
      event.t === 'image' && event.id === id,
    );
    if (!event) return null;
    if (event.data !== '') return event;
    const data = await this.log.image(this.id, id);
    return data === null ? null : { ...event, data };
  }

  pending(): ChatPartial[] {
    return [...this.partials.values()];
  }

  lastAnswer(): string {
    return lastAnswer(this.events);
  }
}
