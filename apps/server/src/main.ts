import { RemoteControlService } from './application/RemoteControlService.js';
import { ClaudeRemoteLauncher } from './infrastructure/remoteControl/ClaudeRemoteLauncher.js';
import { JsonRemoteControlStore } from './infrastructure/remoteControl/JsonRemoteControlStore.js';
/* eslint-disable max-lines -- this existing composition root wires the application services. */
import { randomInt, randomUUID } from 'node:crypto';
import { AgentPairing } from './application/agents/AgentPairing.js';
import { TagPairing } from './application/agents/TagPairing.js';
import { FileAgentAudit } from './infrastructure/agents/FileAgentAudit.js';
import { JsonGrantStore } from './infrastructure/agents/JsonGrantStore.js';
import { JsonTagGrantStore } from './infrastructure/agents/JsonTagGrantStore.js';
import { SeenClients } from './application/agents/SeenClients.js';
import { JsonSeenClientStore } from './infrastructure/agents/JsonSeenClientStore.js';
import { AgentAccess } from './interface/http/agents/AgentAccess.js';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import type { FastifyInstance } from 'fastify';
import { MCP_PATH, SETUP_SPECS } from '@deck/shared';
import { PortAllocator } from './application/PortAllocator.js';
import { ServerErrorLog } from './application/ServerErrorLog.js';
import { AgentLauncher } from './application/AgentLauncher.js';
import { SessionManager } from './application/SessionManager.js';
import { EventBus } from './domain/events.js';
import { LoginThrottle } from './application/LoginThrottle.js';
import { assertSecureBind } from './infrastructure/config/bind.js';
import { createAuth, createOtp } from './infrastructure/auth/authWiring.js';
import { loadConfig } from './infrastructure/config/loadConfig.js';
import { defaultShell } from './infrastructure/config/platform.js';
import { workspaceServices } from './infrastructure/workspaceWiring.js';
import { chatServices } from './infrastructure/chatWiring.js';
import { networkServices } from './infrastructure/networkWiring.js';
import { createMachine } from './infrastructure/machine/machineWiring.js';
import { GitCli } from './infrastructure/git/GitCli.js';
import { SystemAdapter } from './infrastructure/net/SystemAdapter.js';
import { ProviderStatusResolver, realStatusDeps } from './infrastructure/providers/status.js';
import { tokenSavingWiring } from './infrastructure/providers/tokenSavingWiring.js';
import { createProviderRegistry } from './infrastructure/providers/registry.js';
import { createTaskService } from './infrastructure/tasks/taskWiring.js';
import { stringEnv } from './infrastructure/config/stringEnv.js';
import { phoneFromEnv } from './infrastructure/phone/HttpPhoneBridge.js';
import { FileChatLog } from './infrastructure/store/FileChatLog.js';
import { SqliteExternalExecAudit } from './infrastructure/store/SqliteExternalExecAudit.js';
import { SqliteIntegrationChatStore } from './infrastructure/store/SqliteIntegrationChatStore.js';
import { IntegrationChats } from './application/IntegrationChats.js';
import { Subscriptions } from './application/subscriptions/Subscriptions.js';
import { ChatEventHub } from './application/subscriptions/ChatEventHub.js';
import { SqliteSubscriptionStore } from './infrastructure/store/SqliteSubscriptionStore.js';
import { chatLabel } from './application/chatLabel.js';
import { SUBSCRIPTION_LIMITS } from '@deck/shared';
import { ExternalCommandRunner } from './application/ExternalCommandRunner.js';
import { ExternalRuntimeEvents } from './application/ExternalRuntimeEvents.js';
import { createSignIn } from './infrastructure/signin/signInWiring.js';
import { createVoice } from './infrastructure/voice/voiceWiring.js';
import { createAgentPort } from './infrastructure/agents/agentPort.js';
import { FileQueueStore } from './infrastructure/store/FileQueueStore.js';
import { FileUsageHistoryStore } from './infrastructure/store/FileUsageHistoryStore.js';
import { FileBriefingStore } from './infrastructure/store/FileBriefingStore.js';
import { JsonSessionStore } from './infrastructure/store/JsonSessionStore.js';
import { memoryServices } from './infrastructure/memoryWiring.js';
import { runCommand } from './infrastructure/machine/exec.js';
import { createApp } from './interface/http/createApp.js';
import { liveServices, startWakeSignal } from './application/liveServices.js';
import { createWebhook } from './application/webhook/createWebhook.js';
import { listen } from './interface/http/listen.js';
import { DesktopUpdateService } from './application/DesktopUpdateService.js';
import { LuaPlugins } from './application/LuaPlugins.js';
import { LuaScriptSandbox } from './infrastructure/plugins/LuaScriptSandbox.js';
import { FileLuaPluginStore } from './infrastructure/plugins/FileLuaPluginStore.js';
import { SecretBroker } from './application/SecretBroker.js';
import { SecretEnvWriter } from './infrastructure/machine/SecretEnvWriter.js';
import { StorageInspector } from './infrastructure/fs/StorageInspector.js';
import { TemporaryFileCleaner } from './infrastructure/fs/TemporaryFileCleaner.js';
import { TailscaleStatus } from './infrastructure/network/TailscaleStatus.js';
import { TailnetWatchdog } from './infrastructure/network/TailnetWatchdog.js';
import { ChatUsageSampler } from './application/usage/ChatUsageSampler.js';
import { ProcUsageReader } from './application/usage/ProcUsageReader.js';
import { ThermalExecutionGate } from './application/ThermalExecutionGate.js';
import { HelperLog } from './application/crash/HelperLog.js';
import { processCount } from './application/crash/processCount.js';
import { routineWiring } from './infrastructure/routineWiring.js';
import { CrashJournal } from './application/crash/CrashJournal.js';
import { installCrashHandlers } from './application/crash/installCrashHandlers.js';
import { freemem, totalmem } from 'node:os';
export async function startServer(): Promise<FastifyInstance> {
  new TemporaryFileCleaner().start();
  const phone = phoneFromEnv(process.env); // before sessions copy the environment
  const { config, paths } = await loadConfig(process.env);
  const thermal = new ThermalExecutionGate(Number(process.env['DECK_MAX_CONCURRENT_CHATS'] ?? 10), phone, join(paths.stateDir, 'thermal.json'));
  const [, auth] = await Promise.all([thermal.restore(), createAuth(paths.configDir, config.host, config.password)]);
  thermal.start();
  const chatUsage = new ChatUsageSampler(new ProcUsageReader());
  thermal.attachUsage(chatUsage);
  chatUsage.start();
  const tailnet = new TailscaleStatus(undefined, undefined, join(paths.stateDir, 'tailnet-host.txt'));
  await tailnet.restore();
  void tailnet.read(); // a slow Tailscale helper must not delay startup
  const tailnetWatchdog = new TailnetWatchdog(tailnet);
  setInterval(() => void tailnetWatchdog.tick().catch(() => undefined), 10_000).unref();
  const externalRuntimeEvents = new ExternalRuntimeEvents([
    join(paths.configDir, 'runtime-events.jsonl'),
    join(paths.stateDir, 'runtime-events.jsonl'),
    join(paths.stateDir, 'tailscale', 'runtime-events.jsonl'),
  ]);
  assertSecureBind(config.host, auth.required);
  const here = dirname(fileURLToPath(import.meta.url));
  const appRoot = process.env['DECK_APP_ROOT'] ?? resolve(here, '..', '..', '..');
  const serverDir = join(appRoot, 'apps', 'server');
  const providers = createProviderRegistry();
  const statusResolver = new ProviderStatusResolver(SETUP_SPECS, realStatusDeps());
  const system = new SystemAdapter();
  const git = new GitCli(runCommand);
  const bus = new EventBus();
  const shellName = defaultShell(process.env, process.platform);
  const profileWiring = await tokenSavingWiring({
    configDir: paths.configDir,
    stateDir: paths.stateDir,
    appDir: serverDir,
    providers,
    status: statusResolver,
  });
  const { isPeerToken, ...network } = await networkServices({
    ...paths,
    ...config,
    name: process.env['DECK_NAME'],
    tailnet,
  });
  const kept = await memoryServices({ ...paths, providers, bus, system });
  const luaPlugins = new LuaPlugins(
    new FileLuaPluginStore(join(paths.configDir, 'lua-plugins')),
    new LuaScriptSandbox(),
  );
  await luaPlugins.load();
  const agentAudit = new FileAgentAudit(join(paths.configDir, 'agent-audit.log'));
  const agentPairing = new AgentPairing({ now: () => Date.now(), newId: randomUUID, newCode: () => String(randomInt(0, 1_000_000)).padStart(6, '0'), store: new JsonGrantStore(join(paths.configDir, 'agent-clients.json')), audit: agentAudit });
  await agentPairing.restore();
  const tagPairing = new TagPairing({ now: () => Date.now(), store: new JsonTagGrantStore(join(paths.configDir, 'agent-tags.json')), audit: agentAudit });
  await tagPairing.restore();
  const seenClients = new SeenClients({ now: () => Date.now(), store: new JsonSeenClientStore(join(paths.configDir, 'seen-clients.json')) });
  await seenClients.restore();
  const launcher = new AgentLauncher({
    providers,
    briefingStore: new FileBriefingStore(join(paths.stateDir, 'briefings')),
    mcpBaseUrl: `http://127.0.0.1:${config.port}${MCP_PATH}`,
    deckUrl: `http://127.0.0.1:${config.port}`,
    binDir: join(serverDir, 'bin'),
    baseEnv: stringEnv(),
    ...kept.launcher,
    ...profileWiring.launcherHooks,
    phoneEnabled: () => phone !== null,
    pairedDevices: () => network.network.peers().map((peer) => peer.name),
  });
  const sessions = new SessionManager({
    executionGate: thermal,
    limits: kept.limits,
    models: kept.models,
    catalog: kept.catalog,
    launcher,
    usageHistoryStore: new FileUsageHistoryStore(join(paths.stateDir, 'usage')),
    queueStore: new FileQueueStore(join(paths.stateDir, 'queues')),
    memoryContext: (profileId, query) => kept.rag.context(profileId, query),
    luaPlugins,
    agent: createAgentPort(providers),
    providers,
    store: new JsonSessionStore(join(paths.stateDir, 'sessions.json')),
    log: new FileChatLog(join(paths.stateDir, 'chats')),
    ports: new PortAllocator(config.portRange, (p) => system.isPortFree(p)),
    system,
    bus,
  });
  const remoteControl = new RemoteControlService({
    providers,
    profiles: profileWiring.profiles,
    launcher: new ClaudeRemoteLauncher(),
    store: new JsonRemoteControlStore(join(paths.stateDir, 'remote-control.json')),
    directory: config.defaultCwd ?? homedir(),
  });
  await remoteControl.load();
  const recent: string[] = [];
  bus.subscribe((event) => {
    recent.push(`${new Date().toISOString()} ${event.kind}${'sessionId' in event ? ` ${event.sessionId}` : ''}`);
    if (recent.length > 30) recent.shift();
  });
  const crashJournal = new CrashJournal({
    dir: join(paths.stateDir, 'crash'),
    supervisorEvents: () => externalRuntimeEvents.list(),
    release: () => readFile(process.env['DECK_RELEASE_MARKER'] ?? '/opt/.deck-installed', 'utf8').then((text) => text.trim() || null),
    helperWarnings: (since) => new HelperLog(process.env['DECK_TSNET_LOG'] ?? '/tmp/deck-tsnet.log').warnings(since),
    sample: () => ({
      memory: { rssMiB: Math.round(process.memoryUsage().rss / 1048576), freeMiB: Math.round(freemem() / 1048576), totalMiB: Math.round(totalmem() / 1048576) },
      temperatureC: thermal.snapshot().temperatureC,
      processes: processCount(),
      workingChats: sessions.list().filter((session) => session.status === 'working').map((session) => session.id),
      recentEvents: [...recent],
    }),
  });
  await crashJournal.begin();
  if (process.env['DECK_EMBEDDED_SERVER'] !== '1') installCrashHandlers(crashJournal);
  await sessions.restore((id) => crashJournal.note(`${new Date().toISOString()} resumed ${id}`));
  const routines = await routineWiring(sessions, bus, join(paths.stateDir, 'routines.sqlite'));
  const tasks = createTaskService({
    sessions,
    launcher,
    bus,
    phone,
    shellName,
    newId: () => system.newId(),
  });
  startWakeSignal(bus, tasks, () => routines.service.hasAny());
  const webhook = await createWebhook({ stateDir: paths.stateDir, bus, sessions });
  const externalExecAudit = await SqliteExternalExecAudit.open(join(paths.stateDir, 'external-exec-audit.sqlite'));
  const integration = new IntegrationChats({ publish: (signal) => bus.publish({ kind: 'integration', signal }), store: await SqliteIntegrationChatStore.open(join(paths.stateDir, 'integration-chats.sqlite')), newId: randomUUID, now: () => Date.now(), members: () => [...agentPairing.grants().map((grant) => grant.name), ...seenClients.list().map((client) => client.name)] });
  await integration.ensureGeneral();
  const externalExec = new ExternalCommandRunner(externalExecAudit, config.defaultCwd ?? homedir(), defaultShell(process.env, process.platform));
  const subscriptions = new Subscriptions({
    store: await SqliteSubscriptionStore.open(join(paths.stateDir, 'subscriptions.sqlite'), join(paths.configDir, 'subscriptions.key')),
    newId: randomUUID,
    now: () => Date.now(),
    chatExists: (id) => (integration.owns(id) ? integration.list().some((chat) => chat.id === id) : sessions.get(id) !== undefined),
    chatProfile: (id) => sessions.get(id)?.provider ?? null,
    sendToChat: (observerId, text) => sessions.sendOrQueue(observerId, text, [], false),
    accessOf: (nodeId) => {
      const scopes = [...(agentPairing.grantOf(nodeId)?.scopes ?? []), ...tagPairing.tags().filter((tag) => tag.nodes.some((node) => node.id === nodeId)).flatMap((tag) => tag.scopes)];
      return scopes.includes('full') ? 'full' : scopes.includes('read') ? 'scoped' : 'none';
    },
    runScript: async (script, env) => {
      const result = await externalExec.run({ command: script, timeoutSec: SUBSCRIPTION_LIMITS.scriptSeconds }, env);
      return result.exitCode === 0 ? null : result.timedOut ? 'Timed out' : `Exit code ${String(result.exitCode)}`;
    },
  });
  new ChatEventHub({ bus, sessions, label: chatLabel(sessions), dispatch: (signal) => subscriptions.dispatch(signal) }).start();
  const app = await createApp({
    thermal,
    chatUsage,
    externalExec,
    externalExecAudit,
    externalRuntimeEvents,
    crashJournal,
    serverErrors: new ServerErrorLog(),
    tailnet,
    sessions,
    integration,
    subscriptions,
    routines: routines.service,
    webhook,
    phone,
    ...chatServices({ sessions, providers, system }),
    ...liveServices({
      mcpServers: profileWiring.mcpServers,
      worktrees: git,
      system,
      sessions,
      bus,
      phone,
      port: config.port,
      memory: kept.memory,
      providers,
    }),
    ...workspaceServices({ sessions, setCwd: sessions.setCwd, git, system }),
    storage: new StorageInspector(),
    secretBroker: new SecretBroker(bus, () => system.newId()),
    secretEnv: new SecretEnvWriter(),
    providers,
    bus,
    providerStatus: (id, options) => statusResolver.resolve(id, options),
    ...profileWiring,
    remoteControl,
    tasks,
    models: kept.models,
    catalog: kept.catalog,
    memory: kept.memory,
    memoryRag: kept.rag,
    luaPlugins,
    signIn: createSignIn(providers, profileWiring.profiles),
    voice: createVoice(paths.stateDir),
    ...network,
    agentPairing,
    tagPairing,
    seenClients,
    machine: createMachine({ defaultCwd: config.defaultCwd ?? homedir() }),
    publicConfig: { defaultCwd: config.defaultCwd ?? homedir() },
    auth,
    throttle: new LoginThrottle(() => Date.now()),
    otp: createOtp(auth),
    security: {
      bindHost: config.host,
      allowedHosts: () => tailnet.allowedHostname ? [tailnet.allowedHostname] : config.allowedHosts,
      allowedOrigins: config.allowedOrigins,
      isValidToken: (token, local) => auth.isValidToken(token, local) || isPeerToken(token),
      agents: new AgentAccess(agentPairing, () => tailnet.helperSecret, tagPairing),
      isValidIntegrationToken: (token) => auth.accessToken !== null && auth.isValidToken(token, false),
    },
    staticDir: paths.staticDir ?? join(appRoot, 'apps', 'web', 'dist'),
    ...(process.platform === 'win32' &&
    paths.staticDir !== null &&
    process.env['DECK_DESKTOP_SHELL'] !== '1'
      ? {
          desktopUpdate: new DesktopUpdateService(
            appRoot,
            process.pid,
            process.platform,
            config.port,
          ),
        }
      : {}),
  });
  app.addHook('onClose', async () => { remoteControl.close(); thermal.close(); chatUsage.stop(); crashJournal.stop(); routines.stop(); await luaPlugins.close(); });
  await listen(app, {
    host: config.host,
    port: config.port,
    defaultPassword: auth.isDefault,
  });
  return app;
}

const entry = process.argv[1] ? resolve(process.argv[1]) === fileURLToPath(import.meta.url) : false;
if (entry && process.env['DECK_EMBEDDED_SERVER'] !== '1') {
  void startServer().catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
}
