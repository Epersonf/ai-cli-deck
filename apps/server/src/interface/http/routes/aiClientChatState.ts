import type { Container } from '../../container.js';
import { notFound } from '../../../domain/errors.js';
import { parseWith } from '../errors.js';
import { z } from 'zod';

const EventsQuery = z.object({
  after: z.coerce.number().int().nonnegative().optional(),
  limit: z.coerce.number().int().min(1).max(500).default(100),
});

/** Returns a bounded event page with status so AI client can poll without replaying the full chat. */
export async function aiClientChatState(c: Container, id: string, rawQuery: unknown) {
  const { after, limit } = parseWith(EventsQuery, rawQuery);
  if (c.integration?.owns(id)) return c.integration.page(id, after, limit);
  const session = c.sessions.get(id);
  if (!session) throw notFound(`Chat ${id}`);
  const all = await c.sessions.snapshotEvents(id);
  const start = after ?? Math.max(0, all.length - limit);
  const events = all.slice(start, start + limit);
  return {
    id,
    profile: session.provider,
    cwd: session.cwd,
    status: session.status,
    eventCount: all.length,
    events,
    nextAfter: start + events.length,
    hasMore: start + events.length < all.length,
  };
}
