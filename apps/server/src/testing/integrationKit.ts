import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IntegrationChats } from '../application/IntegrationChats.js';
import type { ChatSignal } from '../domain/subscription/ChatSignal.js';
import { SqliteIntegrationChatStore } from '../infrastructure/store/SqliteIntegrationChatStore.js';

/** Real integration chats over a database in a temporary folder; `reopen` reads it back as after a restart. */
export async function integrationKit(now: () => number = () => Date.now(), publish: (signal: ChatSignal) => void = () => undefined, members?: () => string[]) {
  const path = join(await mkdtemp(join(tmpdir(), 'deck-integration-')), 'chats.sqlite');
  let made = 0;
  const open = async (): Promise<IntegrationChats> =>
    new IntegrationChats({ store: await SqliteIntegrationChatStore.open(path), newId: () => String(++made), now, publish, ...(members && { members }) });
  return { chats: await open(), reopen: open };
}
