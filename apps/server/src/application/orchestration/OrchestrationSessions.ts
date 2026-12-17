import type { ChatEvent, ChatOrigin, CreateSessionBody, ImageInput, Session } from '@deck/shared';
import type { CreateOptions } from '../SessionManagerDeps.js';

/** What the orchestration tools need from the sessions: the chats and what can be done with them. */
export interface OrchestrationSessions {
  get(id: string): Session | undefined;
  list(): Session[];
  create(body: CreateSessionBody, options?: CreateOptions): Promise<Session>;
  sendOrQueue(
    id: string,
    text: string,
    images: readonly ImageInput[],
    steer: boolean,
    origin?: ChatOrigin,
  ): Promise<void>;
  /** Hangs the chat under another in the chat tree (null = top level). */
  setTreeParent(id: string, treeParentId: string | null): Promise<Session>;
  archive(id: string, archived: boolean): Promise<Session>;
  snapshotEvents(id: string): Promise<ChatEvent[]>;
  isBusy(id: string): boolean;
  lastAnswer(id: string): string;
  /** What the person asked first in the chat ('' before any message). */
  firstRequest(id: string): Promise<string>;
}
