import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { vi } from 'vitest';
import { Subscriptions } from '../application/subscriptions/Subscriptions.js';
import type { Post } from '../application/webhook/postPinned.js';
import { SqliteSubscriptionStore } from '../infrastructure/store/SqliteSubscriptionStore.js';

/** Real subscriptions over a sealed database in a temporary folder, with the network and the shell faked. */
export async function subscriptionKit(access: 'none' | 'scoped' | 'full' = 'full') {
  const folder = await mkdtemp(join(tmpdir(), 'deck-subscriptions-'));
  const database = join(folder, 'subscriptions.sqlite');
  const post = vi.fn<Post>().mockResolvedValue(200);
  const runScript = vi.fn<(script: string, env: Record<string, string>) => Promise<string | null>>(async () => null);
  const sendToChat = vi.fn<(observerId: string, text: string) => Promise<void>>(async () => undefined);
  let made = 0;
  const open = async (): Promise<Subscriptions> => new Subscriptions({
    store: await SqliteSubscriptionStore.open(database, join(folder, 'key')),
    newId: () => `s${++made}`,
    now: () => 0,
    chatExists: (id) => ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].includes(id),
    chatProfile: (id) => ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].includes(id) ? 'profile-one' : null,
    sendToChat,
    accessOf: () => access,
    runScript,
    post,
    resolve: async () => ['93.184.216.34'],
  });
  return { subscriptions: await open(), reopen: open, database, post, runScript, sendToChat };
}
