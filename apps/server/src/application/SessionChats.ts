import type { ChatConfig, ChatEvent, ChatMessageOrigin, ChatUsage, ImageInput } from '@deck/shared';
import type { AgentConfig, PermissionAnswer } from '../domain/agent.js';
import type { ChatPage } from '../domain/ChatPage.js';
import { recentText } from './chatRepair.js';
import type { ChatRuntime } from './ChatRuntime.js';
import type { ChatSnapshot } from './ChatSnapshot.js';
import type { SessionRegistry } from './SessionRegistry.js';

/** What can be done with the conversations of the sessions: talk, stop, answer, configure, read. */
export class SessionChats {
  constructor(protected readonly reg: SessionRegistry) {}

  protected chatOf(id: string): ChatRuntime {
    return this.reg.require(id).chat;
  }

  /** Notes that the user just wrote in this chat: its main session moves to the top of the list. */
  private touch(id: string): void {
    this.reg.update(this.reg.rootOf(id), { lastMessageAt: new Date().toISOString() });
    void this.reg.persist();
  }

  async send(id: string, text: string, images: readonly ImageInput[] = []): Promise<void> {
    this.touch(id);
    await this.chatOf(id).send(text, images);
  }
  /** Sends an agent-to-agent message and records the calling chat and exact call time. */
  async sendFromAgent(
    id: string,
    text: string,
    origin: ChatMessageOrigin,
  ): Promise<void> {
    this.touch(id);
    await this.chatOf(id).send(text, [], text, origin);
  }
  async sendOrQueue(
    id: string,
    text: string,
    images: readonly ImageInput[] = [],
    steer = false,
  ): Promise<void> {
    this.touch(id);
    await this.chatOf(id).queue.sendOrQueue(text, images, steer);
  }
  readonly chooseRetry = (
    id: string,
    retryId: string,
    action: 'wait' | 'now' | 'cancel',
  ): Promise<void> => this.chatOf(id).chooseRetry(retryId, action);
  readonly compact = (id: string): Promise<void> => this.chatOf(id).compact();
  readonly supportsFork = async (id: string): Promise<boolean> =>
    (await this.chatOf(id).capabilities()).fork;
  readonly queued = (id: string) => this.chatOf(id).queue.view();
  readonly queueNow = (id: string, item: string): Promise<void> => this.chatOf(id).queue.now(item);
  readonly queueDrop = (id: string, item: string): void => this.chatOf(id).queue.drop(item);
  readonly interrupt = (id: string): void => this.chatOf(id).interrupt();
  readonly stopTask = (id: string, task: string): void => this.chatOf(id).stopTask(task);
  readonly reloadMcp = (id: string, servers: Record<string, unknown>) =>
    this.chatOf(id).reloadMcp(servers);
  readonly notice = (id: string, text: string): void => this.chatOf(id).notice(text);
  readonly usage = (id: string): ChatUsage => this.chatOf(id).usage();

  /** Edits a sent message: the chat goes back to before it and `text` is sent instead. */
  async rewind(
    id: string,
    edit: {
      messageId: string;
      text: string;
      images?: readonly ImageInput[];
      revertFiles?: boolean;
    },
  ): Promise<void> {
    const { messageId, text, images = [], revertFiles = false } = edit;
    await this.chatOf(id).rewind(messageId, text, images, revertFiles);
  }
  readonly answer = (id: string, permission: string, answer: PermissionAnswer): void =>
    this.chatOf(id).answer(permission, answer);
  readonly configure = (id: string, patch: Partial<AgentConfig>): void =>
    this.chatOf(id).configure(patch);
  /** The chat's current settings and what is on offer (models, efforts, modes). */
  readonly config = (id: string): ChatConfig => this.chatOf(id).config();

  /** The conversation for a device that connects; `newest`: only its newest page, the rest on request (`older`). */
  async snapshot(id: string, newest = false): Promise<ChatSnapshot> {
    const chat = this.chatOf(id);
    await chat.ready();
    await chat.capabilities();
    return chat.snapshot(newest);
  }

  /** The page of steps before position `before`. */
  async older(id: string, before: number): Promise<ChatPage> {
    const chat = this.chatOf(id);
    await chat.ready();
    return chat.older(before);
  }

  async image(id: string, imageId: string) {
    const chat = this.chatOf(id);
    await chat.ready();
    return chat.image(imageId);
  }

  readonly appendImage = (id: string, data: Buffer, name: string): Promise<string> =>
    this.chatOf(id).appendImage(data, name);

  async settings(id: string): Promise<ChatConfig> {
    return (await this.snapshot(id)).config;
  }

  /** Every step of the conversation kept so far. */
  async snapshotEvents(id: string): Promise<ChatEvent[]> {
    return (await this.snapshot(id)).events;
  }

  /** The recent conversation as text lines (for agent tools). */
  async recent(id: string, lines: number): Promise<string> {
    const chat = this.chatOf(id);
    await chat.ready();
    return recentText(chat.recent(), lines);
  }

  /** What the person asked first in this session ('' before any message). */
  async firstRequest(id: string): Promise<string> {
    const chat = this.reg.runtimes.get(id)?.chat;
    if (!chat) return '';
    await chat.ready();
    const first = chat.recent().find((e) => e.t === 'user');
    return first?.t === 'user' ? first.text : '';
  }

  async hasChat(id: string): Promise<boolean> {
    const chat = this.reg.runtimes.get(id)?.chat;
    if (!chat) return false;
    await chat.ready();
    return chat.recent().some((e) => e.t === 'user');
  }

  readonly lastAnswer = (id: string): string => this.reg.runtimes.get(id)?.chat.lastAnswer() ?? '';
  readonly isBusy = (id: string): boolean => this.reg.runtimes.get(id)?.chat.isBusy ?? false;

  /** Shows these steps as the start of the conversation (a saved chat opened here). */
  readonly seed = (id: string, events: readonly ChatEvent[]): Promise<void> =>
    this.chatOf(id).seed(events);

  /** A new conversation in the same session. */
  async clear(id: string): Promise<void> {
    await this.chatOf(id).clear();
  }
}
