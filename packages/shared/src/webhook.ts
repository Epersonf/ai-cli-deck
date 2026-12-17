import { z } from 'zod';

/** What the person configures: where to tell, and when. */
export const WebhookSettingsSchema = z.object({
  enabled: z.boolean().default(false),
  url: z.string().max(2000).default(''),
  /** Signs each call (HMAC-SHA256). Empty: unsigned. Never sent back to a client. */
  secret: z.string().max(500).default(''),
  /** Only chats the person marked, instead of every chat that finishes. */
  onlyMarked: z.boolean().default(false),
  /** Allow addresses on this machine or its network (blocked by default). */
  allowLocal: z.boolean().default(false),
});
export type WebhookSettings = z.infer<typeof WebhookSettingsSchema>;

/** What a client sends: `secret` left out keeps the saved one. */
export const WebhookUpdateSchema = WebhookSettingsSchema.extend({
  secret: z.string().max(500).optional(),
});
export type WebhookUpdate = z.infer<typeof WebhookUpdateSchema>;

/** What a client reads: the secret itself stays on the server. */
export const WebhookStatusSchema = WebhookSettingsSchema.omit({ secret: true }).extend({
  hasSecret: z.boolean(),
});
export type WebhookStatus = z.infer<typeof WebhookStatusSchema>;

export const WebhookTestResultSchema = z.object({
  ok: z.boolean(),
  /** Why it failed (never contains the secret). */
  error: z.string().nullable(),
});
export type WebhookTestResult = z.infer<typeof WebhookTestResultSchema>;

/** The JSON a finished chat posts. */
export const WebhookPayloadSchema = z.object({
  event: z.literal('chat.finished'),
  chatId: z.string(),
  title: z.string(),
  cwd: z.string(),
  finishedAt: z.string(),
  lastMessage: z.string(),
  durationMs: z.number().int().nonnegative(),
});
export type WebhookPayload = z.infer<typeof WebhookPayloadSchema>;
