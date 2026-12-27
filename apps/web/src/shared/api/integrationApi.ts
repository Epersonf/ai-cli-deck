import { INTEGRATION_AGENT, IntegrationMessageSchema, OWNER_NAME } from '@deck/shared';
import { z } from 'zod';
import { request } from './client';

const IntegrationEntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
  lastMessageAt: z.string().nullable(),
  archived: z.boolean(),
  eventCount: z.number(),
});
export type IntegrationEntry = z.infer<typeof IntegrationEntrySchema>;

const ListSchema = z.object({ chats: z.array(IntegrationEntrySchema) });
const PageSchema = z.object({
  events: z.array(IntegrationMessageSchema),
  members: z.array(z.string()),
  nextAfter: z.number(),
  hasMore: z.boolean(),
});

const chat = (id: string): string => `/api/chats/${encodeURIComponent(id)}`;

/** The chats between integrated clients, through the deck's normal chat routes. */
export const integrationApi = {
  list: () => request(ListSchema, 'GET', `/api/chats?agent=${INTEGRATION_AGENT}&archived=all`),
  messages: (id: string, after: number) => request(PageSchema, 'GET', `${chat(id)}/events?after=${after}&limit=500`),
  send: (id: string, text: string, replyTo: string | undefined) =>
    request(z.unknown(), 'POST', `${chat(id)}/messages`, { text, author: OWNER_NAME, ...(replyTo !== undefined && { replyTo }) }),
  rename: (id: string, title: string) => request(z.unknown(), 'PATCH', `${chat(id)}/title`, { title }),
  archive: (id: string, archived: boolean) => request(z.unknown(), 'PATCH', `${chat(id)}/archive`, { archived }),
  remove: (id: string) => request(z.unknown(), 'DELETE', chat(id)),
};
