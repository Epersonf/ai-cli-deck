/* eslint-disable max-lines -- Existing transport dependency contract stays in this module. */
import type { RemoteControlService } from '../application/RemoteControlService.js';
import type { CrashJournal } from '../application/crash/CrashJournal.js';
import type { ProviderPlugins } from '../infrastructure/plugins/registry.js';
import type { PublicConfig } from '@deck/shared';
import type { AgentMemoryDeps } from '../application/AgentMemory.js';
import type { MemoryService } from '../application/MemoryService.js';
import type { MemoryRagService } from '../application/MemoryRagService.js';
import type { ModelBook } from '../application/ModelBook.js';
import type { ModelCatalog } from '../application/ModelCatalog.js';
import type { ProfileService } from '../application/ProfileService.js';
import type { SignInService } from '../application/SignInService.js';
import type { TaskService } from '../application/TaskService.js';
import type { TemplateService } from '../application/TemplateService.js';
import type { ProviderStatusInfo } from '../infrastructure/providers/status.js';
import type { ChatViewers } from '../application/ChatViewers.js';
import type { ActivityTracker } from '../application/ActivityTracker.js';
import type { ReplyLinks } from '../application/ReplyLinks.js';
import type { ApprovalNotifier } from '../application/ApprovalNotifier.js';
import type { ApprovalService } from '../application/ApprovalService.js';
import type { AuthService } from '../application/AuthService.js';
import type { OtpAccess } from '../application/OtpAccess.js';
import type { LoginThrottle } from '../application/LoginThrottle.js';
import type { ChatActions } from '../application/ChatActions.js';
import type { ChatOrchestration } from '../application/orchestration/ChatOrchestration.js';
import type { ChatWatch } from '../application/orchestration/ChatWatch.js';
import type { WebhookService } from '../application/webhook/WebhookService.js';
import type { ChatService } from '../application/ChatService.js';
import type { BrowserService } from '../application/BrowserService.js';
import type { SessionManager } from '../application/SessionManager.js';
import type { Subscriptions } from '../application/subscriptions/Subscriptions.js';
import type { IntegrationChats } from '../application/IntegrationChats.js';
import type { ServerErrorLog } from '../application/ServerErrorLog.js';
import type { WorkspaceService } from '../application/WorkspaceService.js';
import type { GitReviewService } from '../application/GitReviewService.js';
import type { NetworkService } from '../application/NetworkService.js';
import type { AgentGate } from './http/agents/AgentDecision.js';
import type { AgentPairing } from '../application/agents/AgentPairing.js';
import type { TagPairing } from '../application/agents/TagPairing.js';
import type { SeenClients } from '../application/agents/SeenClients.js';
import type { PairingFlow } from '../application/PairingFlow.js';
import type { PairingRequests } from '../application/PairingRequests.js';
import type { EventBus } from '../domain/events.js';
import type { PhonePort } from '../domain/ports.js';
import type { VoicePort } from '../domain/voice.js';
import type { ProviderRegistry } from '../domain/provider.js';
import type { MachinePort } from '../infrastructure/machine/machineWiring.js';
import type { DeviceRequest } from '../infrastructure/peers/deviceCall.js';
import type { ProfileBundles } from '../infrastructure/providers/profileBundle.js';
import type { TokenSavingService } from '../application/TokenSavingService.js';
import type { AgentToolsService } from '../application/AgentToolsService.js';
import type { McpServers } from '../application/McpServers.js';
import type { McpOAuthService } from '../application/McpOAuthService.js';
import type { DesktopUpdateService } from '../application/DesktopUpdateService.js';
import type { LuaPlugins } from '../application/LuaPlugins.js';
import type { SecretBroker } from '../application/SecretBroker.js';
import type { SecretEnvWriter } from '../infrastructure/machine/SecretEnvWriter.js';
import type { StorageInspector } from '../infrastructure/fs/StorageInspector.js';
import type { TailscaleStatus } from '../infrastructure/network/TailscaleStatus.js';
import type { ExternalCommandRunner } from '../application/ExternalCommandRunner.js';
import type { ExternalExecAudit } from '../application/ExternalExecAudit.js';
import type { ExternalRuntimeEvents } from '../application/ExternalRuntimeEvents.js';
import type { ChatUsageSampler } from '../application/usage/ChatUsageSampler.js';
import type { ThermalExecutionGate } from '../application/ThermalExecutionGate.js';
import type { RoutineService } from '../application/routines/RoutineService.js';
export interface SecurityOptions {
  bindHost: string;
  allowedHosts?: readonly string[] | (() => readonly string[]);
  isValidIntegrationToken?(provided: string | undefined): boolean;
  agents?: AgentGate;
  /** `loopbackClient`: the request comes from this machine itself (exempt from login in OTP mode). */
  isValidToken(provided: string | undefined, loopbackClient: boolean): boolean;
  allowedOrigins: readonly string[];
}
/** Everything the transport layer needs, wired once in the composition root. */
export interface Container {
  remoteControl: RemoteControlService;
  tailnet: TailscaleStatus;
  externalExec: ExternalCommandRunner;
  externalExecAudit: ExternalExecAudit;
  externalRuntimeEvents: ExternalRuntimeEvents;
  crashJournal: CrashJournal;
  serverErrors: ServerErrorLog;
  thermal: ThermalExecutionGate;
  chatUsage?: ChatUsageSampler;
  sessions: SessionManager;
  /** Chats between integrated clients; no agent runs in them. */
  integration?: IntegrationChats;
  /** Listeners of chat events. */
  subscriptions?: Subscriptions;
  /** Scheduled messages sent by the Deck. */
  routines?: RoutineService;
  chats: ChatService;
  chatActions: ChatActions;
  /** What agents do with the other chats: list, read, start, message, archive. */
  orchestration: ChatOrchestration;
  /** "Tell me when that chat is done" requests of the agents. */
  chatWatch: ChatWatch;
  /** The address told when a chat finishes answering. */
  webhook: WebhookService;
  /** A folder as typed by the user (`~` expanded). */
  resolveCwd(cwd: string): string;
  /** Null unless the Android app enabled phone access. */
  phone: PhonePort | null;
  approvals: ApprovalService;
  /** Approve / Reject buttons on the phone notification; absent without phone access. */
  approvalNotifier?: ApprovalNotifier;
  /** The secret addresses behind the Reply box of a phone notification; absent without phone access. */
  replyLinks?: ReplyLinks;
  /** What every terminal is doing, pushed to devices as it changes. */
  activity?: ActivityTracker;
  /** Which chats are on someone's screen (their finished answers are not announced). */
  viewers?: ChatViewers;
  /** The browser tabs of each session, one list for every device. */
  workspace: WorkspaceService;
  /** Read-only size inventory of filesystem paths visible to this server process. */
  storage?: StorageInspector;
  gitReview: GitReviewService;
  browser: BrowserService;
  secretBroker: SecretBroker;
  secretEnv: SecretEnvWriter;
  providers: ProviderRegistry;
  bus: EventBus;
  publicConfig: PublicConfig;
  /** `fresh` skips what was remembered about installed CLIs (right after an install). */
  providerStatus(id: string, options?: { fresh?: boolean }): Promise<ProviderStatusInfo>;
  profiles: ProfileService;
  templates: TemplateService;
  providerPlugins?: ProviderPlugins;
  /** Profiles packed to move to another device, and unpacked from one. */
  profileBundles: ProfileBundles;
  tasks: TaskService;
  /** The deck's notes, global and per profile. */
  memory: MemoryService;
  memoryRag: MemoryRagService;
  /** Agent-created Lua hooks in a restricted interpreter. */
  luaPlugins?: LuaPlugins;
  tokenSaving: TokenSavingService;
  agentTools: AgentToolsService;
  /** The custom MCP servers of each profile. */
  mcpServers: McpServers;
  mcpOAuth?: McpOAuthService;
  /** What the agents' memory tool works with. */
  memoryAccess: AgentMemoryDeps;
  /** The default model of each provider, and the last that answered. */
  models: ModelBook;
  /** The models each provider offers right now. */
  catalog: ModelCatalog;
  /** Signing in and out of the agents, and who is signed in. */
  signIn: SignInService;
  /** Speech to text for the microphone button. */
  voice: VoicePort;
  security: SecurityOptions;
  /** Sharing this deck and its paired decks; `tunnel()` gives the link the `/peer/` proxy uses. */
  network: NetworkService<unknown>;
  pairing: PairingFlow;
  pairingRequests: PairingRequests;
  agentPairing: AgentPairing;
  /** Tailscale tags the owner approved once; the nodes that carry them are paired with those scopes. */
  tagPairing: TagPairing;
  seenClients?: SeenClients;
  /** Runs commands and reads terminals for agents (also a paired deck's, through a link). */
  machine: MachinePort;
  /** A device's API: a paired deck through its link, or this deck (null). What agents act through. */
  device(peer: string | null): DeviceRequest;
  auth: AuthService;
  throttle: LoginThrottle;
  /** One-time-code sign-in and the switch between modes. */
  otp: OtpAccess;
  staticDir: string | null;
  desktopUpdate?: DesktopUpdateService;
}
