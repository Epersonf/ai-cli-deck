import { AUTH_MARKER } from '../domain/authError.js';
import type { EventBus } from '../domain/events.js';
import type { PhonePort } from '../domain/ports.js';
import { chatSignalNotification, type ChatSignal } from './chatSignal.js';

const TEXT_CHARS = 200;

export interface TurnNotifierDeps {
  bus: EventBus;
  /** Null unless the Android app enabled phone access. */
  phone: PhonePort | null;
  /** What to call a chat in the notification. */
  label(sessionId: string): string;
  /** The secret address behind the Reply box of a chat's notification; absent without phone access. */
  replyUrl?(sessionId: string): string;
  /** True while a device has this chat open and in view: nothing to announce then. */
  isViewed?(sessionId: string): boolean;
  now?(): number;
}

const firstLine = (text: string): string =>
  (text.split('\n').find((line) => line.trim() !== '') ?? '').trim().slice(0, TEXT_CHARS);

/**
 * Tells the person, on every device, when an agent finishes an answer, fails, or waits for a decision.
 * Silent while the person is looking at that chat. An answer the person stopped is not news. Devices get a `notify` push; the phone also gets a system notification.
 */
export class TurnNotifier {
  private seq = 0;

  constructor(private readonly deps: TurnNotifierDeps) {}

  start(): void {
    this.deps.bus.subscribe((event) => {
      if (event.kind === 'turn-done') {
        if (event.error)
          this.tell(event.sessionId, 'error', firstLine(event.error.replace(AUTH_MARKER, '')));
        else this.tell(event.sessionId, 'done', firstLine(event.answer) || 'Finished');
      } else if (event.kind === 'approval' && event.request.kind === 'memory') {
        if (event.request.status === 'pending')
          this.tell(event.request.sessionId, 'permission', event.request.reason);
      } else if (event.kind === 'chat' && event.event.t === 'permission') {
        this.tell(event.sessionId, 'permission', `Needs approval: ${event.event.tool}`);
      }
    });
  }

  private tell(sessionId: string, reason: 'done' | 'error' | 'permission', text: string): void {
    const viewed = this.deps.isViewed?.(sessionId) ?? false;
    const title = this.deps.label(sessionId);
    if (!viewed) this.deps.bus.publish({ kind: 'notify', sessionId, title, text, reason });
    const signal: ChatSignal = reason === 'done' ? 'turn-end' : reason === 'error' ? 'error' : 'approval';
    const note = chatSignalNotification({
      signal,
      chatId: sessionId,
      chatTitle: title,
      summary: text,
      at: this.deps.now?.() ?? Date.now(),
      seq: (this.seq += 1),
    });
    // A finished answer can be replied to from the notification itself; a request for approval cannot.
    const replyUrl = reason === 'permission' ? undefined : this.deps.replyUrl?.(sessionId);
    void this.deps.phone
      ?.request('POST', '/notify', { title: note.title, text: note.text, sessionId, key: note.key, ...(replyUrl && { replyUrl }) })
      .catch(() => undefined);
  }
}
