import { z } from 'zod';
import { AssistantImageEventSchema } from './assistantImage.js';
import { RetryHintSchema } from './retry.js';

/** Identifies the chat that asked another chat to handle this message. */
export const ChatMessageOriginSchema = z.object({
  sessionId: z.string(),
  name: z.string(),
  calledAt: z.string(),
  deviceId: z.string().optional(),
  deviceName: z.string().optional(),
});
export type ChatMessageOrigin = z.infer<typeof ChatMessageOriginSchema>;

/**
 * One step of a conversation, the same for every agent. The server keeps these in a per-session log
 * (so a reload, another device or a restart shows the chat) and sends them live as `event` messages.
 * Ids tie a tool result and a permission answer to what they answer.
 */
export const ChatEventSchema = z.discriminatedUnion('t', [
  z.object({
    t: z.literal('user'),
    id: z.string(),
    text: z.string(),
    /** Attachments are not kept: only what they were. */
    attachments: z
      .array(z.object({ mediaType: z.string(), name: z.string().nullable() }))
      .default([]),
    at: z.string(), origin: ChatMessageOriginSchema.optional(),
  }),
  /** A finished piece of the assistant's answer (markdown). Replaces the partial text with the same id. */
  z.object({ t: z.literal('text'), id: z.string(), text: z.string(), at: z.string().optional() }),
  AssistantImageEventSchema,
  z.object({ t: z.literal('thinking'), id: z.string(), text: z.string() }),
  /** The agent started a tool: `name` is the agent's own (Bash, Edit, Read, shell, apply_patch...). */
  z.object({ t: z.literal('tool'), id: z.string(), name: z.string(), input: z.unknown() }),
  z.object({
    t: z.literal('tool-result'),
    /** The `tool` event it answers. */
    id: z.string(),
    output: z.string(),
    isError: z.boolean().default(false),
  }),
  /** The agent asks before using a tool. Answered with a client `permission` message. */
  z.object({
    t: z.literal('permission'),
    id: z.string(),
    tool: z.string(),
    input: z.unknown(),
    /** The person may allow this kind of action for the rest of the chat. */
    canAlways: z.boolean().default(false),
    reason: z.string().nullable().default(null),
  }),
  z.object({
    t: z.literal('permission-done'),
    id: z.string(),
    allowed: z.boolean(),
  }),
  z.object({ t: z.literal('turn-start') }),
  z.object({
    t: z.literal('turn-end'),
    /** Set when the turn failed (not signed in, bad key, network...). */
    error: z.string().nullable().default(null),
    costUsd: z.number().nullable().default(null),
    durationMs: z.number().nullable().default(null),
    retry: RetryHintSchema.nullable().optional(),
  }),
  z.object({ t: z.literal('notice'), level: z.enum(['info', 'error']), text: z.string() }),
  /** A background job the agent started (a dev server, a build...). Upserted by id; shown in the tasks panel. */
  z.object({
    t: z.literal('task'),
    id: z.string(),
    title: z.string(),
    state: z.enum(['running', 'done', 'failed', 'stopped']),
  }),
]);
export type ChatEvent = z.infer<typeof ChatEventSchema>;
