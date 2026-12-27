import {
  GENERAL_CHAT_ID,
  GENERAL_CHAT_TITLE,
  INTEGRATION_AGENT,
  INTEGRATION_LIMITS,
  excerptOf,
  type ChatEventName,
  type IntegrationChat,
  type IntegrationMessage,
  type IntegrationSender,
} from '@deck/shared';
import type { ChatSignal } from '../domain/subscription/ChatSignal.js';
import type { IntegrationChatStore } from '../domain/integration/IntegrationChatStore.js';
import { conflict, invalid, notFound, unavailable } from '../domain/errors.js';
import { mentionsIn } from '../domain/integration/mentionsIn.js';
import { ClientRateLimiter } from './ClientRateLimiter.js';

const PREFIX = `${INTEGRATION_AGENT}-`;

interface Deps {
  store: IntegrationChatStore;
  newId(): string;
  now(): number;
  /** The names of the clients the owner integrated with this deck. */
  members?(): string[];
  /** Observers of what happens in these chats. */
  publish?(signal: ChatSignal): void;
}

/** Chats between integrated clients: messages are kept and read, and no agent is ever started. */
export class IntegrationChats {
  private readonly limiter = new ClientRateLimiter(INTEGRATION_LIMITS.perMinute);

  constructor(private readonly d: Deps) {}

  /** Whether this chat id belongs here rather than to the sessions. */
  owns(id: string): boolean {
    return id.startsWith(PREFIX);
  }

  /** The general group first, then the latest active. */
  list(): IntegrationChat[] {
    return this.d.store.chats().sort((a, b) => Number(b.id === GENERAL_CHAT_ID) - Number(a.id === GENERAL_CHAT_ID));
  }

  /** Creates the general group when the deck has none yet. */
  async ensureGeneral(): Promise<void> {
    if (this.d.store.chat(GENERAL_CHAT_ID)) return;
    await this.d.store.save(this.blank(GENERAL_CHAT_ID, GENERAL_CHAT_TITLE));
  }

  get(id: string): IntegrationChat {
    const chat = this.d.store.chat(id);
    if (!chat) throw notFound(`Chat ${id}`);
    return chat;
  }

  /** Everyone of the group but the owner: the integrated clients and those that ever wrote. */
  members(): string[] {
    return [...new Set([...(this.d.members?.() ?? []), ...this.d.store.senders()])].sort();
  }

  async create(title: string): Promise<IntegrationChat> {
    if (this.list().length >= INTEGRATION_LIMITS.chats) throw conflict('Too many integration chats: delete one first');
    const chat = this.blank(`${PREFIX}${this.d.newId()}`, this.title(title));
    await this.d.store.save(chat);
    this.emit('onCreate', chat);
    return chat;
  }

  async rename(id: string, title: string): Promise<IntegrationChat> {
    this.keepGeneral(id);
    const chat = { ...this.get(id), title: this.title(title) };
    await this.d.store.save(chat);
    this.emit('onRename', chat);
    return chat;
  }

  async archive(id: string, archived: boolean): Promise<IntegrationChat> {
    this.keepGeneral(id);
    const chat = { ...this.get(id), archivedAt: archived ? this.time() : null };
    await this.d.store.save(chat);
    this.emit(archived ? 'onArchive' : 'onRestore', chat);
    return chat;
  }

  async remove(id: string): Promise<void> {
    this.keepGeneral(id);
    const chat = this.get(id);
    await this.d.store.remove(id);
    this.emit('onDelete', chat);
  }

  async post(id: string, sender: IntegrationSender, text: string, replyTo?: string): Promise<IntegrationMessage> {
    const chat = this.get(id);
    if (chat.archivedAt !== null) throw conflict('This integration chat is archived');
    if (text.length === 0 || text.length > INTEGRATION_LIMITS.text) throw invalid(`A message takes 1 to ${INTEGRATION_LIMITS.text} characters`);
    const replied = replyTo === undefined ? null : this.quoted(id, replyTo);
    if (!this.limiter.consume(sender.id, this.d.now())) throw unavailable('Too many messages, wait a minute');
    const at = this.time();
    const position = chat.messageCount;
    const message: IntegrationMessage = { t: 'user', id: `${id}:${position}`, position, text, at, sender, mentions: mentionsIn(text, this.members()), replyTo: replied };
    // Only the latest messages are kept, so a group never fills up.
    await this.d.store.append({ ...chat, lastMessageAt: at, messageCount: position + 1 }, message, position + 1 - INTEGRATION_LIMITS.messages);
    this.emit('onReceiveMessage', chat, { messageId: message.id, sender: sender.name, mentions: message.mentions, message: text });
    return message;
  }

  /** A page of messages from position `after`; without it, the newest ones. */
  page(id: string, after: number | undefined, limit: number) {
    const { messageCount } = this.get(id);
    const start = after ?? Math.max(0, messageCount - limit);
    const events = this.d.store.messages(id, start, limit);
    const last = events[events.length - 1];
    const nextAfter = last ? last.position + 1 : start;
    return { id, profile: INTEGRATION_AGENT, agent: INTEGRATION_AGENT, status: 'idle' as const, members: this.members(), eventCount: messageCount, events, nextAfter, hasMore: nextAfter < messageCount };
  }

  private emit(event: ChatEventName, { id, title }: IntegrationChat, extra: Partial<ChatSignal> = {}): void {
    this.d.publish?.({ event, chatId: id, title, ...extra });
  }

  private quoted(chatId: string, messageId: string) {
    const position = Number(messageId.slice(chatId.length + 1));
    const [found] = Number.isInteger(position) && messageId === `${chatId}:${position}` ? this.d.store.messages(chatId, position, 1) : [];
    if (found?.id !== messageId) throw invalid(`No message ${messageId} in this chat`);
    return { id: messageId, author: found.sender.name, excerpt: excerptOf(found.text) };
  }

  private keepGeneral(id: string): void {
    if (id === GENERAL_CHAT_ID) throw conflict('The general group is always there');
  }

  private blank(id: string, title: string): IntegrationChat {
    return { id, title, createdAt: this.time(), lastMessageAt: null, archivedAt: null, messageCount: 0 };
  }

  private title(value: string): string {
    const title = value.trim().slice(0, INTEGRATION_LIMITS.title);
    if (!title) throw invalid('An integration chat needs a title');
    return title;
  }

  private time(): string {
    return new Date(this.d.now()).toISOString();
  }
}
