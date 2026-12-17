import { z } from 'zod';
import { AssistantImageEventSchema } from './assistantImage.js';
import { ChatOriginSchema } from './chatOrigin.js';
import { ChatRetrySchema, RetryHintSchema } from './retry.js';
/** Which agent engine drives a session. They talk to the model themselves; the deck only renders the chat. */
export const AgentKindSchema = z
  .string()
  .regex(/^[a-z][a-z0-9-]*$/)
  .max(80);
export type AgentKind = z.infer<typeof AgentKindSchema>;
/** Claude's permission modes (auto: a classifier decides, dontAsk: deny what is not pre-approved); Codex maps them to its sandbox (plan: read-only, bypass: full access, the rest: workspace). */
export const PermissionModeSchema = z.enum([
  'default',
  'acceptEdits',
  'auto',
  'dontAsk',
  'plan',
  'bypassPermissions',
]);
export type PermissionMode = z.infer<typeof PermissionModeSchema>;

export const EffortSchema = z.enum(['low', 'medium', 'high', 'xhigh', 'max']);
export type Effort = z.infer<typeof EffortSchema>;
export const AgentFeaturesSchema = z.object({
  modes: z.array(PermissionModeSchema).min(1),
  efforts: z.array(EffortSchema),
  compaction: z.enum(['none', 'message', 'native']),
  autoCompactThreshold: z.boolean(),
  cacheIdleRiskMs: z.number().positive().nullable().default(null),
});
export type AgentFeatures = z.infer<typeof AgentFeaturesSchema>;
/** An image or PDF the person attached to a message (sent as base64, never stored in the chat log). */
export const ImageInputSchema = z.object({
  mediaType: z.string().max(100),
  data: z.string().max(14_000_000),
  name: z.string().max(200).optional(),
});
export type ImageInput = z.infer<typeof ImageInputSchema>;

/** A message waiting for the answer in progress to end; kept on disk without its attachments. */
export const QueuedMessageSchema = z.object({ id: z.string(), text: z.string() });
export type QueuedMessage = z.infer<typeof QueuedMessageSchema>;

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
    at: z.string(),
    /** Set when another chat sent this message (not the person). */
    origin: ChatOriginSchema.optional(),
  }),
  /** A finished piece of the assistant's answer (markdown). Replaces the partial text with the same id. */
  z.object({ t: z.literal('text'), id: z.string(), text: z.string() }),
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

/** A model the agent offers. The list comes from the agent or its endpoint at run time, never from the deck's code. */
export const ModelChoiceSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string().nullable().default(null),
});
export type ModelChoice = z.infer<typeof ModelChoiceSchema>;
/**
 * When the agent compacts the conversation by itself: `'off'` never, a number of context tokens at which
 * it does, or null for the agent's own default.
 */
export const AutoCompactSchema = z.union([
  z.literal('off'),
  z.number().int().min(10_000).max(10_000_000),
]);
export type AutoCompact = z.infer<typeof AutoCompactSchema>;

/** What the person may change about the running chat, and what is on offer. */
export const ChatConfigSchema = z.object({
  agent: AgentKindSchema,
  features: AgentFeaturesSchema.optional(),
  /** Detected on the server for the executable used by this profile. */
  canCompact: z.boolean().optional(),
  compacting: z.boolean().optional(),
  retry: ChatRetrySchema.nullable().optional(),
  /** The model picked for this chat; null: the default of the profile/agent is used. */
  model: z.string().nullable(),
  /** The model actually answering now (as the agent reported it); null until known. */
  effectiveModel: z.string().nullable().default(null),
  /** The default the person set for this provider/profile; null: the agent's own default. */
  defaultModel: z.string().nullable().default(null),
  mode: PermissionModeSchema,
  effort: EffortSchema.nullable(),
  autoCompact: AutoCompactSchema.nullable().default(null),
  /** Models for the picker, discovered at run time (any text is still accepted). May be empty. */
  modelChoices: z.array(ModelChoiceSchema),
  /** The conversation id the agent saved (what "continue" resumes); null before the first answer. */
  chatId: z.string().nullable(),
});
export type ChatConfig = z.infer<typeof ChatConfigSchema>;

/** Text of an answer being written, not yet a finished `text`/`thinking` event. */
export const PartialSchema = z.object({
  id: z.string(),
  kind: z.enum(['text', 'thinking']),
  text: z.string(),
});
export type ChatPartial = z.infer<typeof PartialSchema>;
