import { excerptOf, type ChatEvent, type Session } from '@deck/shared';
import type { DeckEvent, EventBus } from '../../domain/events.js';
import type { ChatSignal } from '../../domain/subscription/ChatSignal.js';

interface Deps {
  bus: EventBus;
  sessions: { list(): Session[] };
  label(id: string): string;
  dispatch(signal: ChatSignal): Promise<void>;
}

interface Known {
  title: string;
  name: string | null;
  archived: boolean;
}

const MESSAGE = 4000;

/** Observes the deck's events and turns them into chat signals for the subscriptions. */
export class ChatEventHub {
  private readonly known = new Map<string, Known>();

  constructor(private readonly d: Deps) {}

  start(): () => void {
    for (const session of this.d.sessions.list()) this.remember(session);
    return this.d.bus.subscribe((event) => {
      const signal = this.signalOf(event);
      if (signal) void this.d.dispatch(signal).catch(() => undefined);
    });
  }

  private signalOf(event: DeckEvent): ChatSignal | null {
    switch (event.kind) {
      case 'integration':
        return event.signal;
      case 'session':
        return this.sessionSignal(event.session);
      case 'removed': {
        const title = this.known.get(event.sessionId)?.title ?? event.sessionId;
        this.known.delete(event.sessionId);
        return { event: 'onDelete', chatId: event.sessionId, title };
      }
      case 'chat':
        return this.chatSignal(event.sessionId, event.event);
      case 'turn-done': {
        const chat = { chatId: event.sessionId, title: this.title(event.sessionId) };
        return event.error === null
          ? { event: 'onFinish', ...chat, message: excerptOf(event.answer) }
          : { event: 'onError', ...chat, error: excerptOf(event.error) };
      }
      case 'turn-stopped':
        return { event: 'onStop', chatId: event.sessionId, title: this.title(event.sessionId) };
      default:
        return null;
    }
  }

  private sessionSignal(session: Session): ChatSignal | null {
    const before = this.known.get(session.id);
    const now = this.remember(session);
    const chat = { chatId: session.id, title: now.title };
    if (!before) return { event: 'onCreate', ...chat };
    if (before.archived !== now.archived) return { event: now.archived ? 'onArchive' : 'onRestore', ...chat };
    return before.name === now.name ? null : { event: 'onRename', ...chat };
  }

  private chatSignal(chatId: string, event: ChatEvent): ChatSignal | null {
    const chat = { chatId, title: this.title(chatId) };
    if (event.t === 'permission') return { event: 'onPermissionRequest', ...chat, messageId: event.id, message: event.tool };
    if (event.t !== 'user') return null;
    return { event: 'onReceiveMessage', ...chat, messageId: event.id, sender: event.origin?.name ?? 'Owner', message: event.text.slice(0, MESSAGE) };
  }

  private remember(session: Session): Known {
    const known = { title: session.name ?? this.d.label(session.id), name: session.name, archived: session.archivedAt !== null };
    this.known.set(session.id, known);
    return known;
  }

  private title(id: string): string {
    return this.known.get(id)?.title ?? this.d.label(id);
  }
}
