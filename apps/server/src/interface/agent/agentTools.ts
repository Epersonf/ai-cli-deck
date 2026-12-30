/* eslint-disable max-lines -- Existing session tool factory stays in this module. */
import type { McpServer } from '@deck/shared';
import { McpAdditions } from '../../application/McpAdditions.js';
import { mcpRequestedByUser } from '../../application/mcpRequestedByUser.js';
import { isApkPath } from './isApkPath.js';
import type { PhoneReading } from './phoneReadings.js';
import { forbidden, invalid, notFound } from '../../domain/errors.js';
import type { BatteryRule } from '../../application/batteryRule.js';
import { agentMemory } from '../../application/AgentMemory.js';
import { agentSkillTools, type AgentDeps } from './agentSkillTools.js';
import { agentPluginTools } from './agentPluginTools.js';
import { agentChatTools } from './agentChatTools.js';
import { agentMetaTools } from './agentMetaTools.js';
import { agentSecretTools } from './agentSecretTools.js';

const TITLE_MAX = 60;
/** How long a request that needs the person's tap on the phone may take. */
const ASK_MS = 45_000;

/**
 * Everything an agent may do, scoped to ONE session. Shared by MCP tools and the `clideck`
 * command so both behave identically. Sensitive values go only through explicit destination tools.
 */
export function createAgentTools(deps: AgentDeps, sessionId: string, originName?: string) {
  const storage = deps.storage;
  const self = () => {
    const session = deps.sessions.get(sessionId);
    if (!session) throw notFound(`Session ${sessionId}`);
    return session;
  };

  const phone = () => {
    if (!deps.phone) throw forbidden('Phone access is off: turn it on in the Android app settings');
    return deps.phone;
  };
  const shown = <T>(job: () => Promise<T>): Promise<T> => job();

  return {
    /** The deck's memory: notes for every chat and for this profile. */
    memory: agentMemory(deps.memoryAccess, sessionId),
    ...agentSkillTools(deps.agentTools, self),
    ...agentPluginTools(deps.luaPlugins, self),
    ...agentChatTools(deps.sessions, deps.providers, self, originName, deps.catalog, deps.models, deps.routines),
    ...agentMetaTools(deps, sessionId, self),
    ...agentSecretTools(deps, sessionId),

    /** Read-only inventory, rooted at the process-visible filesystem root (never Android host paths). */
    storageUsage: storage ? (path = '/', limit = 100) => storage.list(path, limit) : undefined,

    whoami: () => {
      const { id, provider, cwd, worktree, status } = self();
      return { id, provider, cwd, worktree, status };
    },

    /** Reserves one free server port briefly for this agent to start a local server. */
    serverPort: () => (self(), deps.sessions.allocateServerPort()),

    /** Lists sessions for this profile without exposing credentials or environment. */
    listSessions: () => {
      const me = self();
      return deps.sessions
        .list()
        .filter((s) => s.id !== me.id && s.provider === me.provider && deps.providers.get(s.provider) !== undefined)
        .map((s) => ({
          id: s.id,
          provider: s.provider,
          profile: deps.providers.get(s.provider)?.label ?? s.provider,
          cwd: s.cwd,
          status: s.status,
          sameFolderAsYou: s.cwd === me.cwd,
        }));
    },

    /** Reads (no argument) or sets the name shown for this terminal in the deck. Kept tiny on purpose. */
    title: async (name?: string) => {
      if (name === undefined) return { title: self().name };
      const clean = name.replace(/\s+/g, ' ').trim().slice(0, TITLE_MAX);
      return { title: (await deps.sessions.rename(sessionId, clean === '' ? null : clean)).name };
    },

    /**
     * Notes kept with this session. No key: all of them; a key alone: that value; key and value: save it
     * (an empty value removes it).
     */
    /** True when the Android app let agents use the phone (Settings > Phone access). */
    phoneEnabled: deps.phone !== null,
    phoneBattery: () => phone().request('GET', '/battery'),
    phoneDevice: () => phone().request('GET', '/device'),
    /** Read-only host readings: memory, storage, sensors, network (audited by the phone app). */
    phoneRead: (kind: PhoneReading) => phone().request('GET', `/${kind}`),
    phoneAudit: () => phone().request('GET', '/audit'),
    phoneUpdate: () => phone().request('POST', '/updates'),
    /** Stages a CLI Deck APK and starts Android's installer; the person confirms on the phone screen. */
    phoneInstallApk: (path: string) => (isApkPath(path) ? phone().request('POST', '/install/apk', { path }, 90_000) : Promise.reject(invalid('Path must be an .apk under /sdcard or /root'))),
    /** What the phone lets agents do right now (the user's checkboxes), for `clideck phone help`. */
    phoneCapabilities: () => phone().request('GET', '/capabilities'),
    /** Any enabled capability: `path` like /sms/send, `args` its options. The app enforces the checkboxes and taps. */
    phoneCall: (path: string, args: Record<string, unknown> = {}) => {
      if (!/^\/[a-z]+(\/[a-z]+)?$/.test(path)) throw invalid('Not a phone request');
      return phone().request('POST', path, args, ASK_MS);
    },
    phoneWifi: () => phone().request('GET', '/wifi'),
    phoneWifiScan: () => phone().request('GET', '/wifi/scan', undefined, 20_000),
    // These wait for the person to tap Allow on the phone.
    phoneWifiConnect: (ssid: string, password = '') =>
      phone().request('POST', '/wifi/connect', { ssid, password }, ASK_MS),
    phoneWifiEnable: (on: boolean) => phone().request('POST', '/wifi/enable', { on }, ASK_MS),
    phoneNotify: (text: string, title = '') => phone().request('POST', '/notify', { title, text }),

    /** Background jobs of this terminal's profile: a command that keeps running, or a watcher that notifies the phone. */
    taskList: () => deps.tasks.board.list(self().provider),
    taskRun: (command: string, name?: string) => deps.tasks.runProcess(self(), command, name),
    taskWatchBattery: (rule: BatteryRule, name?: string) =>
      deps.tasks.watchBattery(self(), rule, name),
    taskStop: (id: string) => deps.tasks.board.stop(id, self().provider),
    taskLog: (id: string) => ({ text: deps.tasks.log(id, self().provider) }),

    /** The custom MCP servers of this session's profile (no secrets). */
    mcpList: () => deps.mcpServers.list(self().provider),
    /** Loads the profile's current MCP servers into this chat now: no new chat needed. */
    mcpReload: () => deps.sessions.reloadMcp(sessionId, deps.mcpServers.sdk(self().provider)),

    /** Adds at once when the person's own message named the server; otherwise asks them first. */
    mcpAdd: async (server: McpServer, reason: string) => {
      if (mcpRequestedByUser(await deps.sessions.snapshotEvents(sessionId), server)) {
        await new McpAdditions(deps.mcpServers, deps.sessions).add(sessionId, server);
        return { status: 'added' as const };
      }
      const request = deps.approvals.proposeMcp(sessionId, server, reason);
      return { status: 'pending' as const, requestId: request.id };
    },

    proposeWorktree: (reason: string) => {
      const request = deps.approvals.propose(self().id, reason);
      return { status: 'pending' as const, requestId: request.id };
    },

    proposeFolder: async (path: string, reason: string) => {
      const request = await deps.approvals.proposeFolder(self().id, path, reason);
      return { status: 'pending' as const, requestId: request.id, path: request.path };
    },

    browserNavigate: (url: string) => shown(() => deps.browser.navigate(sessionId, url)),
    browserOutline: () => deps.browser.outline(sessionId),
    browserScreenshot: async () => {
      const image = await deps.browser.screenshot(sessionId);
      const id = await deps.sessions.appendImage(sessionId, image, 'Browser screenshot');
      return { image, shownInChat: true, imageId: id };
    },
    browserClick: (target: string) => shown(() => deps.browser.click(sessionId, target)),
    browserFill: (target: string, text: string) =>
      shown(() => deps.browser.fill(sessionId, target, text)),
    browserType: (text: string) =>
      shown(() => deps.browser.input(sessionId, { kind: 'type', text })),
    browserPress: (key: string) => shown(() => deps.browser.input(sessionId, { kind: 'key', key })),
    browserScroll: (dy: number) =>
      shown(() => deps.browser.input(sessionId, { kind: 'scroll', dy })),

    requestStatus: (requestId: string) => {
      const request = deps.approvals.get(requestId);
      if (request.sessionId !== sessionId) throw notFound(`Request ${requestId}`);
      return { status: request.status, path: request.resultPath };
    },
  };
}

export type AgentTools = ReturnType<typeof createAgentTools>;
