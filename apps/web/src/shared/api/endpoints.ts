import { AgentPairingSchema, type AgentScope } from '../../features/settings/agentPairing';
import { AgentTagsSchema } from '../../features/settings/agentTags';
import {
  ApprovalRequestSchema,
  AuthStatusSchema,
  LoginResponseSchema,
  FileContentSchema,
  GitStatusSchema,
  ProfileSchema,
  ProviderInfoSchema,
  PublicConfigSchema,
  SessionSchema,
  TaskLogSchema,
  TaskSchema,
  TemplateInfoSchema,
  FindResponseSchema,
  TreeResponseSchema,
  type ApprovalDecision,
  type CreateProfileBody,
  type CreateSessionBody,
  TokenSavingStatusSchema,
  AgentToolsSettingsSchema,
  AgentToolsStatusSchema,
  ActiveIntegrationListSchema,
  DesktopUpdateSchema,
  SeenClientSchema,
} from '@deck/shared';
import { z } from 'zod';
import { extensionOf, request, sendRaw, withToken } from './client';

type CreateSessionBodyInput = Omit<CreateSessionBody, 'chatId'> & { chatId?: string | null };

const enc = encodeURIComponent;
const session = (id: string): string => `/api/sessions/${enc(id)}`;
const AiClientStateSchema = z.enum([
  'unavailable',
  'disabled',
  'starting',
  'needs-approval',
  'not-connected',
  'serve-inactive',
  'https-required',
  'ready',
  'error',
]);
const ThermalStatusSchema = z.object({
  temperatureC: z.number().nullable(),
  thresholdC: z.number(),
  activeChats: z.number(),
  queuedChats: z.number(),
  queue: z.array(z.object({ chatId: z.string().nullable(), position: z.number(), queuedAt: z.string(), waitingMs: z.number() })),
  queueTruncated: z.boolean(),
  queueReason: z.string().nullable(),
  maxConcurrentChats: z.number(),
  effectiveConcurrentChats: z.number(),
  limitReason: z.string().nullable(),
  paused: z.boolean(),
  reason: z.string().nullable(),
  freeMemoryBytes: z.number(),
  totalMemoryBytes: z.number(),
  memoryUsedPercent: z.number(),
  cpuPercent: z.number().nullable(),
  settings: z.object({
    maxConcurrentChats: z.number(),
    temperatureLimitC: z.number(),
    memoryReserveMiB: z.number(),
    memoryPerChatMiB: z.number(),
    cpuPausePercent: z.number(),
    schedulingAlgorithm: z.enum(['round-robin', 'fifo', 'fewest-active']),
    schedulingGranularity: z.enum(['request', 'command']),
    chatMemoryLimitMiB: z.number(),
    chatCpuLimitPercent: z.number(),
  }),
});
const ChatUsageSchema = z.object({
  chatId: z.string(),
  memoryMiB: z.number(),
  cpuPercent: z.number(),
  processes: z.number(),
  history: z.array(z.object({ at: z.number(), memoryMiB: z.number(), cpuPercent: z.number() })),
});
const ChatResourceSettingsSchema = z.object({
  maxConcurrentTurns: z.number(),
  temperatureLimitC: z.number(),
  memoryBudgetMiB: z.number(),
  memoryLimitMiB: z.number(),
  cpuLimitPercent: z.number(),
});
const ResourceAuditSchema = z.object({
  at: z.string(),
  actor: z.enum(['deck-ui', 'external-ai-client']),
  scope: z.enum(['global', 'chat']),
  target: z.string(),
  changed: z.record(z.string(), z.object({ before: z.unknown(), after: z.unknown() })),
});

export const api = {
  authStatus: () => request(AuthStatusSchema, 'GET', '/api/auth'),
  changePassword: (current: string | null, next: string | null) =>
    request(LoginResponseSchema, 'PUT', '/api/password', { current, next }),
  config: () => request(PublicConfigSchema, 'GET', '/api/config'),
  desktopUpdate: () => request(DesktopUpdateSchema, 'GET', '/api/desktop-update'),
  skipDesktopUpdate: (target: string) =>
    request(z.void(), 'POST', '/api/desktop-update/skip', { target }),
  applyDesktopUpdate: (target: string) =>
    request(z.object({ accepted: z.literal(true) }), 'POST', '/api/desktop-update/apply', {
      target,
    }),
  tokenSaving: () => request(TokenSavingStatusSchema, 'GET', '/api/token-saving'),
  setTokenSaving: (enabled: boolean) =>
    request(TokenSavingStatusSchema, 'PUT', '/api/token-saving', { enabled }),
  agentTools: () => request(AgentToolsStatusSchema, 'GET', '/api/agent-tools'),
  answerSecretRequest: (id: string, requestId: string, secret: string) =>
    request(z.object({ accepted: z.literal(true) }), 'POST', `${session(id)}/secret-request`, {
      requestId,
      secret,
    }),
  setAgentTools: (settings: z.infer<typeof AgentToolsSettingsSchema>) =>
    request(AgentToolsStatusSchema, 'PUT', '/api/agent-tools', settings),
  providers: () => request(z.array(ProviderInfoSchema), 'GET', '/api/providers'),
  setRemoteControl: (id: string, enabled: boolean) =>
    request(z.undefined(), 'PUT', `/api/providers/${id}/remote-control`, { enabled }),
  aiClientStatus: () => request(z.object({
    enabled: z.boolean(),
    state: AiClientStateSchema,
    url: z.string().nullable(),
    loginUrl: z.string().nullable(),
    cause: z.string().nullable().optional(),
    stage: z.string().optional(),
    elapsedMs: z.number().nonnegative().optional(),
  }), 'GET', '/api/integrations/ai-client', undefined, { signal: AbortSignal.timeout(4000) }),
  agentPairing: () => request(AgentPairingSchema, 'GET', '/api/pairing/agents'),
  approveAgent: (id: string, scopes: AgentScope[]) => request(z.object({ paired: z.boolean() }), 'POST', `/api/pairing/requests/${encodeURIComponent(id)}/approve`, { scopes }),
  setAgentScopes: (id: string, scopes: AgentScope[]) => request(z.unknown(), 'PUT', `/api/pairing/requests/${encodeURIComponent(id)}/scopes`, { scopes }),
  refuseAgent: (id: string) => request(z.unknown(), 'POST', `/api/pairing/requests/${encodeURIComponent(id)}/refuse`, {}),
  seenClients: () => request(z.object({ clients: z.array(SeenClientSchema) }), 'GET', '/api/integrations/clients'),
  forgetClient: (name: string) => request(z.unknown(), 'DELETE', `/api/integrations/clients/${encodeURIComponent(name)}`),
  agentTags: () => request(AgentTagsSchema, 'GET', '/api/pairing/tags'),
  approveAgentTag: (tag: string, scopes: AgentScope[]) => request(z.unknown(), 'POST', '/api/pairing/tags', { tag, scopes }),
  revokeAgentTag: (tag: string) => request(z.unknown(), 'DELETE', `/api/pairing/tags/${encodeURIComponent(tag)}`),
  revokeAgent: (nodeId: string) => request(z.unknown(), 'DELETE', `/api/pairing/agents/${encodeURIComponent(nodeId)}`),
  aiClientLog: () => request(z.object({ command: z.string(), lines: z.array(z.string()) }), 'GET', '/api/integrations/ai-client/log'),
  enableAiClientLink: () => request(z.object({
    state: AiClientStateSchema,
    url: z.string().nullable(),
    loginUrl: z.string().nullable(),
    cause: z.string().nullable().optional(),
    stage: z.string().optional(),
    elapsedMs: z.number().nonnegative().optional(),
  }), 'POST', '/api/integrations/ai-client/link', {}),
  reconnectAiClientLink: () => request(z.object({
    state: AiClientStateSchema,
    url: z.string().nullable(),
    loginUrl: z.string().nullable(),
    cause: z.string().nullable().optional(),
    stage: z.string().optional(),
    elapsedMs: z.number().nonnegative().optional(),
  }), 'POST', '/api/integrations/ai-client/reconnect', {}),
  switchAiClientAccount: () => request(z.object({
    state: AiClientStateSchema,
    url: z.string().nullable(),
    loginUrl: z.string().nullable(),
    cause: z.string().nullable().optional(),
    stage: z.string().optional(),
    elapsedMs: z.number().nonnegative().optional(),
  }), 'POST', '/api/integrations/ai-client/switch-account', {}),
  disableAiClientLink: () => request(z.object({
    state: AiClientStateSchema,
    url: z.string().nullable(),
    loginUrl: z.string().nullable(),
    cause: z.string().nullable().optional(),
    stage: z.string().optional(),
    elapsedMs: z.number().nonnegative().optional(),
  }), 'DELETE', '/api/integrations/ai-client/link'),
  resourcesStatus: () => request(ThermalStatusSchema, 'GET', '/api/resources/performance'),
  updateResourceSettings: (settings: Partial<{ maxConcurrentChats: number; temperatureLimitC: number; memoryReserveMiB: number; memoryPerChatMiB: number; cpuPausePercent: number; schedulingAlgorithm: 'round-robin' | 'fifo' | 'fewest-active'; schedulingGranularity: 'request' | 'command'; chatMemoryLimitMiB: number; chatCpuLimitPercent: number }>) =>
    request(ThermalStatusSchema, 'PUT', '/api/resources/performance', settings),
  chatResourceSettings: (chatId: string) => request(z.object({ chatId: z.string(), chatSettings: ChatResourceSettingsSchema, globalSettings: ThermalStatusSchema.shape.settings }), 'GET', `/api/chats/${enc(chatId)}/resources`),
  updateChatResourceSettings: (chatId: string, settings: Partial<{ maxConcurrentTurns: number; temperatureLimitC: number; memoryBudgetMiB: number; memoryLimitMiB: number; cpuLimitPercent: number }>) =>
    request(z.object({ chatId: z.string(), chatSettings: ChatResourceSettingsSchema, globalSettings: ThermalStatusSchema.shape.settings }), 'PUT', `/api/chats/${enc(chatId)}/resources`, settings),
  chatUsage: () => request(z.object({ chats: z.array(ChatUsageSchema) }), 'GET', '/api/resources/performance/usage'),
  resourceAudit: () => request(z.object({ entries: z.array(ResourceAuditSchema) }), 'GET', '/api/resources/performance/audit'),
  integrations: (profile: string) =>
    request(ActiveIntegrationListSchema, 'GET', `/api/profiles/${enc(profile)}/integrations`),
  sessions: () => request(z.array(SessionSchema), 'GET', '/api/sessions'),
  interruptSession: (id: string) => request(z.object({ id: z.string(), stopped: z.literal(true) }), 'POST', `${session(id)}/interrupt`, {}),
  phoneAudit: () => request(z.object({ entries: z.array(z.object({ at: z.string(), path: z.string(), result: z.string() })) }), 'GET', '/api/phone/audit'),
  requestPhoneUpdate: () => request(z.object({ requested: z.literal(true) }), 'POST', '/api/phone/update-request', {}),
  chatImage: (sessionId: string, imageId: string) =>
    request(
      z.object({ mediaType: z.string(), data: z.string(), name: z.string() }),
      'GET',
      `${session(sessionId)}/images/${enc(imageId)}`,
    ),
  createSession: (body: CreateSessionBodyInput) =>
    request(SessionSchema, 'POST', '/api/sessions', body, { signal: AbortSignal.timeout(20000) }),
  openSide: (id: string) => request(SessionSchema, 'POST', `${session(id)}/side`, {}),
  renameSession: (id: string, name: string | null) =>
    request(SessionSchema, 'PATCH', session(id), { name }),
  setSessionFolder: (id: string, path: string) =>
    request(SessionSchema, 'PUT', `${session(id)}/cwd`, { path }),
  archiveSession: (id: string, archived: boolean) =>
    request(SessionSchema, 'PATCH', `${session(id)}/archive`, { archived }),
  freeSessionFromTree: (id: string) =>
    request(SessionSchema, 'DELETE', `${session(id)}/tree-parent`),
  templates: () => request(z.array(TemplateInfoSchema), 'GET', '/api/templates'),
  templateSkeleton: () =>
    request(z.object({ text: z.string() }), 'GET', '/api/templates/skeleton').then((r) => r.text),
  exportTemplate: (id: string) =>
    request(
      z.object({ text: z.string() }),
      'GET',
      `/api/templates/${encodeURIComponent(id)}/export`,
    ).then((r) => r.text),
  importTemplate: (text: string) => request(TemplateInfoSchema, 'POST', '/api/templates', { text }),
  removeTemplate: (id: string) =>
    request(z.void(), 'DELETE', `/api/templates/${encodeURIComponent(id)}`),
  chatTitles: () => request(z.record(z.string(), z.string()), 'GET', '/api/chats/titles'),
  tasks: () => request(z.array(TaskSchema), 'GET', '/api/tasks'),
  taskLog: (id: string) =>
    request(TaskLogSchema, 'GET', `/api/tasks/${encodeURIComponent(id)}/log`).then((r) => r.text),
  removeTask: (id: string) => request(z.void(), 'DELETE', `/api/tasks/${encodeURIComponent(id)}`),
  removeFinishedTasks: (profile: string) =>
    request(z.void(), 'DELETE', `/api/tasks/finished?profile=${encodeURIComponent(profile)}`),
  createProfile: (body: CreateProfileBody) => request(ProfileSchema, 'POST', '/api/profiles', body),
  deleteProfile: (id: string, force = false) =>
    request(
      z.object({ ended: z.number() }),
      'DELETE',
      `/api/profiles/${enc(id)}${force ? '?force=1' : ''}`,
    ),
  /** Replaces the API key of a profile (kept in its own folder, never sent back). */
  setProfileSecret: (id: string, secret: string) =>
    request(z.void(), 'PUT', `/api/profiles/${enc(id)}/secret`, { secret }),
  renameProfile: (id: string, label: string) =>
    request(ProfileSchema, 'PATCH', `/api/profiles/${enc(id)}`, { label }),
  deleteSession: (id: string) => request(z.void(), 'DELETE', session(id)),
  tree: (id: string, path: string, show: { hidden: boolean; ignored: boolean }) =>
    request(
      TreeResponseSchema,
      'GET',
      `${session(id)}/tree?path=${enc(path)}&hidden=${show.hidden}&ignored=${show.ignored}`,
    ),
  /** Files of the session folder that match what was typed after `@`. */
  findFiles: (id: string, query: string) =>
    request(FindResponseSchema, 'GET', `${session(id)}/find?q=${enc(query)}`),
  file: (id: string, path: string) =>
    request(FileContentSchema, 'GET', `${session(id)}/file?path=${enc(path)}`),
  entrySize: (id: string, path: string) =>
    request(
      z.object({ size: z.number().nonnegative() }),
      'GET',
      `${session(id)}/size?path=${enc(path)}`,
    ),
  deleteEntry: (id: string, path: string) =>
    request(z.void(), 'DELETE', `${session(id)}/file?path=${enc(path)}`),
  git: (id: string) => request(GitStatusSchema, 'GET', `${session(id)}/git`),
  upload: (id: string, dir: string, file: File) =>
    sendRaw(`${session(id)}/upload?dir=${enc(dir)}&name=${enc(file.name)}`, file),
  paste: (id: string, blob: Blob) =>
    sendRaw(`${session(id)}/paste?ext=${enc(extensionOf(blob.type))}`, blob),
  approvals: () => request(z.array(ApprovalRequestSchema), 'GET', '/api/approvals?status=pending'),
  decide: (id: string, decision: ApprovalDecision) =>
    request(ApprovalRequestSchema, 'POST', `/api/approvals/${enc(id)}/decision`, { decision }),
};

/** URL of a session file served raw (images, audio, video, pdf). */
export const rawUrl = (id: string, path: string): string =>
  withToken(`${session(id)}/raw?path=${enc(path)}`);

/** A session file as a download (saved instead of displayed). */
export const downloadUrl = (id: string, path: string): string =>
  withToken(`${session(id)}/raw?path=${enc(path)}&download=1`);

/** A session folder as a .zip download. */
export const zipUrl = (id: string, path: string): string =>
  withToken(`${session(id)}/zip?path=${enc(path)}`);
