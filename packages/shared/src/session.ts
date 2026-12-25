import { z } from 'zod';
import { AgentKindSchema } from './agent.js';
import { PluginAuthMethodSchema } from './plugin.js';

/** `idle`: waiting for the next message; `working`: the agent is answering. */
export const SessionStatusSchema = z.enum(['idle', 'working']);
export type SessionStatus = z.infer<typeof SessionStatusSchema>;

export const WorktreeInfoSchema = z.object({
  enabled: z.boolean(),
  path: z.string().nullable(),
  branch: z.string().nullable(),
});
export type WorktreeInfo = z.infer<typeof WorktreeInfoSchema>;

export const SessionSchema = z.object({
  id: z.string(),
  provider: z.string(),
  cwd: z.string(),
  status: SessionStatusSchema,
  createdAt: z.string(),
  /** When the user last sent a message in this chat (ISO); null until the first one. The session list is ordered by it. */
  lastMessageAt: z.string().nullable().default(null),
  port: z.number().int(),
  worktree: WorktreeInfoSchema,
  sharedCwdWith: z.array(z.string()),
  /** User-chosen display name; null means the default "provider · folder" label. */
  name: z.string().nullable().default(null),
  /** Set for a side chat opened from another session. */
  parentId: z.string().nullable().default(null),
  /** The chat this one hangs under in the chat tree (set when a chat starts or links another); null = top level. */
  treeParentId: z.string().nullable().default(null),
  /** Archived chats leave the default profile lists but remain available for restoration. */
  archivedAt: z.string().nullable().default(null),
  /** Small notes kept with the session: the deck's own (`chat`, `model`, `mode`, `effort`, see CHAT_META) and the agent's. */
  meta: z.record(z.string(), z.string()).default({}),
});
export type Session = z.infer<typeof SessionSchema>;

export const CreateSessionBodySchema = z.object({
  provider: z.string().min(1),
  cwd: z.string().min(1),
  useWorktree: z.boolean().default(false),
  /** Resume this saved conversation of the provider's agent (an id from the chat list). */
  chatId: z.string().min(1).nullable().default(null),
  /** Open this as a side chat of that session (set by the server, not by clients). */
  parentId: z.string().min(1).nullable().optional(),
});
export type CreateSessionBody = z.infer<typeof CreateSessionBodySchema>;

export const META_LIMITS = {
  keys: 12,
  keyLength: 32,
  valueLength: 500,
  totalLength: 3000,
} as const;

export const ProviderStatusSchema = z.enum(['ready', 'missing']);
export type ProviderStatus = z.infer<typeof ProviderStatusSchema>;

export const RemoteControlInfoSchema = z.object({
  enabled: z.boolean(),
  /** Folder Remote Control opens; enabling it also trusts this folder for Claude. */
  directory: z.string(),
  error: z.string().nullable(),
});
export type RemoteControlInfo = z.infer<typeof RemoteControlInfoSchema>;

export const SetRemoteControlBodySchema = z.object({ enabled: z.boolean() });

export const ProviderInfoSchema = z.object({
  /** Present only for profiles of the official Claude provider. */
  remoteControl: RemoteControlInfoSchema.optional(),
  id: z.string(),
  label: z.string(),
  /** missing = the agent's CLI is not installed. */
  status: ProviderStatusSchema,
  hint: z.string().nullable(),
  /** True when `clideck setup <id>` can download the CLI for the user. */
  canInstall: z.boolean(),
  /** Built-in CLI that `clideck setup` should install for this entry (profiles share their base's). */
  setupId: z.string().nullable().default(null),
  /** True for user-made profiles, which can be renamed. Built-in entries cannot. */
  profile: z.boolean().default(false),
  /** Which agent engine runs it. */
  agent: AgentKindSchema.default('claude'),
  /** `missing`: its template asks for an API key and none is saved yet (the chat cannot answer). */
  keyState: z.enum(['none', 'set', 'missing']).default('none'),
  /** `key`: only an API key signs it in (custom endpoint, DeepSeek); `account`: the CLI's own sign-in methods apply. */
  signIn: z.enum(['account', 'key']).default('account'),
  authMethods: z.array(PluginAuthMethodSchema).optional(),
});
export type ProviderInfo = z.infer<typeof ProviderInfoSchema>;

export const RenameSessionBodySchema = z.object({
  name: z
    .string()
    .trim()
    .max(60)
    .transform((value) => (value === '' ? null : value))
    .nullable(),
});
