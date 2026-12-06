# Graph Report - ai-cli-deck  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6451 nodes · 18744 edges · 215 communities (178 shown, 37 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 906 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8c3d4f36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56
- Community 57
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 116
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 141
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147
- Community 148
- Community 149
- Community 150
- Community 151
- Community 152
- Community 153
- Community 154
- Community 155
- Community 156
- Community 157
- Community 158
- Community 159
- Community 160
- Community 161
- Community 162
- Community 163
- Community 164
- Community 165
- Community 166
- Community 167
- Community 168
- Community 169
- Community 170
- Community 171
- Community 172
- Community 173
- Community 174
- Community 175
- Community 176
- Community 177
- Community 178
- Community 179
- Community 180
- Community 181
- Community 182
- Community 183
- Community 184
- Community 185
- Community 186
- Community 187
- Community 188
- Community 189
- Community 190
- Community 191
- Community 192
- Community 193
- Community 194
- Community 195
- Community 196
- Community 197
- Community 198
- Community 199
- Community 200
- Community 201
- Community 202
- Community 203
- Community 204
- Community 205
- Community 206
- Community 207
- Community 210
- Community 212

## God Nodes (most connected - your core abstractions)
1. `vitest` - 256 edges
2. `useT()` - 250 edges
3. `react` - 139 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 87 edges
8. `Session` - 82 edges
9. `createHarness()` - 80 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (215 total, 37 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (77): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), ChatPane(), Props (+69 more)

### Community 1 - "Community 1"
Cohesion: 0.06
Nodes (70): ON, put(), ProfileBundles, ProviderStatusInfo, Container, createApp(), LEVELS, logLevel() (+62 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (44): Props, SendChoice, SteerDialog(), show(), host, host, show(), Demo() (+36 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (48): ConfirmDelete(), Props, ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs() (+40 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (52): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), Origin, planRewind(), replayPrompt(), RewindPlan (+44 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (49): Tool(), ToolProps, TreeTools(), DRAG_TYPE, FolderRow(), NoteRow(), TitlesState, useChatTitles (+41 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (57): Attachments(), Props, coarse(), Composer(), heard(), interrupt(), onKey(), send() (+49 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (53): copy(), dispatchMessage(), draftOf(), DraftState, useDraft, Markdown, openLink(), Props (+45 more)

### Community 8 - "Community 8"
Cohesion: 0.06
Nodes (43): Props, MemoryBranch(), Props, View, MemoryExplorer(), Props, treeKey(), briefingUsed() (+35 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (34): SecureLink, viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), Head, inside() (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.07
Nodes (37): AgentMemoryTools, Line, linesOf(), memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder() (+29 more)

### Community 11 - "Community 11"
Cohesion: 0.07
Nodes (27): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+19 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (30): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, withPlugin() (+22 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (54): Attachment, AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props, seconds() (+46 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (31): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+23 more)

### Community 15 - "Community 15"
Cohesion: 0.10
Nodes (30): killTree(), locate(), antigravityAuth(), jsonList(), AntigravityPermissions, antigravityCommand(), antigravityPromptUsage(), antigravityUsageUpdate() (+22 more)

### Community 16 - "Community 16"
Cohesion: 0.08
Nodes (42): Client, AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates() (+34 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (27): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeCommand() (+19 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (40): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (28): PortAllocator, createAgentPort(), engine(), assertSecureBind(), isLoopbackHost(), LOOPBACK, defaultShell(), Env (+20 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (19): PermissionAnswer, IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+11 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (37): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+29 more)

### Community 22 - "Community 22"
Cohesion: 0.08
Nodes (18): AcpResponder, Permission, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec() (+10 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (32): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+24 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (21): agentMemory(), folderAt(), own(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons() (+13 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (39): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+31 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (23): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+15 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (37): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+29 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (9): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+1 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (33): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerNotification() (+25 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (32): AuthBanner(), Props, FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click() (+24 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (30): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+22 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (14): SessionDirectory, ChatSessions, SessionStorePort, FileSchema, JsonSessionStore, Deps, FakeStore, ForkState (+6 more)

### Community 36 - "Community 36"
Cohesion: 0.11
Nodes (30): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+22 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (32): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), initToken(), ChatSocket (+24 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (19): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), seeded(), setup() (+11 more)

### Community 39 - "Community 39"
Cohesion: 0.13
Nodes (30): BrowserInstall(), FrameView(), Props, NewTabMenu(), Props, PreviewPanel(), Props, currentUrl() (+22 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (14): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema (+6 more)

### Community 44 - "Community 44"
Cohesion: 0.15
Nodes (7): ChatBook, ChatEdits, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (21): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+13 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (24): useChat(), ModelDropdown(), choose(), ModeModelBar(), OptionsToggle(), RISKY, BarState, initial() (+16 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (11): closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), ChatLogPort, FileChatLog (+3 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (14): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), RuntimeFactory, size(), Runtime (+6 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (22): @fastify/websocket@^11.3.6, proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy() (+14 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (25): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+17 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 53 - "Community 53"
Cohesion: 0.13
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+5 more)

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (13): LimitBook, LimitProbe, limit, setup(), Entry, ModelCatalog, setup(), FactoryDeps (+5 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (16): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInDeps, AuthCli, LoginKind, Props, Props (+8 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (10): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult, LoginChild (+2 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (9): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command(), create() (+1 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (18): Ask, PairingFlow, PendingAsk, none, DeckNameSchema, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody (+10 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (13): ShownCode, FoundDeck, NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover() (+5 more)

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (5): root, host(), trackViewport(), Viewport, ViewportHost

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (10): AgentCapabilities, AgentConfig, AgentPort, AgentRun, AgentSink, AgentSpec, RewindResult, Context (+2 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 67 - "Community 67"
Cohesion: 0.07
Nodes (8): PageDiagnosis, VIEWPORT, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, BROWSER_VIEWPORT, playwright-core

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (11): RunnerDeps, TurnRunner, ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment() (+3 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (6): UserInput, AppTurn, CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering, rollout

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (23): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+15 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (19): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (4): ModelBook, ModelStore, modelSource(), memoryServices()

### Community 76 - "Community 76"
Cohesion: 0.13
Nodes (8): NetworkServiceDeps, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 77 - "Community 77"
Cohesion: 0.16
Nodes (7): removeProfile(), SessionEdits, SessionManager, withMeta(), sessionRetry(), sessionRoutes(), tasksTerminal()

### Community 78 - "Community 78"
Cohesion: 0.14
Nodes (18): runSetup(), PluginRuntime, collectEntries(), walk(), zipStream(), inspectPluginArchive(), PluginArchive, exportPlugin() (+10 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (12): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), ListenerHandlers (+4 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (17): ChatActions, newBody(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, CHAT_ID (+9 more)

### Community 85 - "Community 85"
Cohesion: 0.14
Nodes (17): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), cache (+9 more)

### Community 86 - "Community 86"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+13 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 90 - "Community 90"
Cohesion: 0.11
Nodes (20): runShell(), shellWaiting(), waiting, withShellOutput(), install(), chatApi, ApiError, errorBody() (+12 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (17): digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+9 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (11): createDeviceTools(), terminal(), peer(), setup(), text(), IdParams, SendProfileBody, NetworkSettingsBodySchema (+3 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (12): AgentToolsService, service(), tokenSavingWiring(), JsonAgentToolsStore, times, AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus (+4 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (10): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), memoryAccess(), isLocalUrl() (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (6): NetworkService, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (9): dirs, AGENT_GUIDE, claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS, codexGuide() (+1 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (16): MachinePort, killTree(), runShell(), ShellOptions, IdParams, machineRoutes(), idOf(), ScreenQuery (+8 more)

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 101 - "Community 101"
Cohesion: 0.09
Nodes (26): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0, playwright-core@^1.64.1 (+18 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (6): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (12): script, BUILTIN_PLUGIN_ROOT, bundledManifests(), configOptions, send(), update(), [variant, ...args], args (+4 more)

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 105 - "Community 105"
Cohesion: 0.10
Nodes (12): MemoryStorePort, JsonMemoryStore, tree, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema (+4 more)

### Community 107 - "Community 107"
Cohesion: 0.18
Nodes (15): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+7 more)

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (10): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), McpServer (+2 more)

### Community 109 - "Community 109"
Cohesion: 0.15
Nodes (3): SignInFlows, SignInService, createSignIn()

### Community 110 - "Community 110"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.11
Nodes (7): BrowserTabs, Listener, ChatViewers, liveServices(), label(), ReplyLinks, setup()

### Community 113 - "Community 113"
Cohesion: 0.09
Nodes (7): Host, PartialText, ChatsState, config, Props, AgentFeatures, ChatConfig

### Community 114 - "Community 114"
Cohesion: 0.12
Nodes (17): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+9 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (4): GrokConfig, GrokRpc, Pending, GrokSession

### Community 117 - "Community 117"
Cohesion: 0.15
Nodes (4): AntigravityConfig, AntigravityRpc, Pending, AntigravitySession

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (8): PlaywrightEngine, ChatFiles, chatServices(), Deps, GitOutput, GitRun, runGit(), workspaceServices()

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (15): LoginBody, LoginFailure, ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema (+7 more)

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 121 - "Community 121"
Cohesion: 0.14
Nodes (7): asLimits(), Limit, LimitStore, ModelState, JsonLimitStore, FileSchema, JsonModelStore

### Community 122 - "Community 122"
Cohesion: 0.28
Nodes (6): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf()

### Community 123 - "Community 123"
Cohesion: 0.14
Nodes (4): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore

### Community 124 - "Community 124"
Cohesion: 0.16
Nodes (10): PortRange, Target, TARGETS, conflict(), DeckError, ErrorKind, forbidden(), STATUS (+2 more)

### Community 125 - "Community 125"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 126 - "Community 126"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 127 - "Community 127"
Cohesion: 0.15
Nodes (16): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+8 more)

### Community 128 - "Community 128"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 130 - "Community 130"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.15
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 132 - "Community 132"
Cohesion: 0.10
Nodes (12): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, TreeQuery, AGENT_PATH (+4 more)

### Community 133 - "Community 133"
Cohesion: 0.11
Nodes (3): context(), FakeChild, service()

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 135 - "Community 135"
Cohesion: 0.20
Nodes (7): PluginContext, opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary(), env()

### Community 136 - "Community 136"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (8): BrowserView(), typeLive(), isLead(), textChange(), Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 139 - "Community 139"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+8 more)

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (8): MemoryStore, StoredAuth, newSecret(), createAuth(), createOtp(), JsonAuthStore, StoredAuthSchema, ScryptHasher

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (4): Open, PairingRequests, setup(), PairingRequest

### Community 143 - "Community 143"
Cohesion: 0.19
Nodes (6): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (7): agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityDriver, create(), binary(), setup()

### Community 145 - "Community 145"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.20
Nodes (12): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), extensionOf() (+4 more)

### Community 150 - "Community 150"
Cohesion: 0.23
Nodes (13): base32Decode(), base32Encode(), checkTotp(), hotp(), otpauthUri(), secondsLeft(), stepOf(), SECRET (+5 more)

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (11): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+3 more)

### Community 152 - "Community 152"
Cohesion: 0.20
Nodes (6): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 153 - "Community 153"
Cohesion: 0.18
Nodes (12): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput (+4 more)

### Community 155 - "Community 155"
Cohesion: 0.20
Nodes (5): AgentToolsDeps, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS

### Community 156 - "Community 156"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 157 - "Community 157"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 158 - "Community 158"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 160 - "Community 160"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 161 - "Community 161"
Cohesion: 0.22
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 162 - "Community 162"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 163 - "Community 163"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 164 - "Community 164"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 165 - "Community 165"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 166 - "Community 166"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 167 - "Community 167"
Cohesion: 0.29
Nodes (3): firstLine(), TurnNotifier, TurnNotifierDeps

### Community 168 - "Community 168"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 171 - "Community 171"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 175 - "Community 175"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 176 - "Community 176"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 177 - "Community 177"
Cohesion: 0.27
Nodes (6): CacheWarning, cacheWarning(), now, Props, request(), ChatUsage

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 180 - "Community 180"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 182 - "Community 182"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 185 - "Community 185"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 186 - "Community 186"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 187 - "Community 187"
Cohesion: 0.39
Nodes (4): runInstallCommand(), env, node(), runRtkCommand()

### Community 188 - "Community 188"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 189 - "Community 189"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 191 - "Community 191"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (5): chatReplay(), Origin, events, origin, replay()

### Community 195 - "Community 195"
Cohesion: 0.48
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 197 - "Community 197"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 200 - "Community 200"
Cohesion: 0.50
Nodes (3): chatSupport(), defaultChatHome(), ChatFormat

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 207 - "Community 207"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4226`, `RFC-4648`, `RFC-6238` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1630 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 11` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 43`, `Community 45`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 61`, `Community 62`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 78`, `Community 85`, `Community 86`, `Community 90`, `Community 91`, `Community 92`, `Community 95`, `Community 96`, `Community 98`, `Community 100`, `Community 102`, `Community 103`, `Community 105`, `Community 107`, `Community 108`, `Community 112`, `Community 113`, `Community 119`, `Community 121`, `Community 126`, `Community 127`, `Community 130`, `Community 131`, `Community 133`, `Community 138`, `Community 140`, `Community 142`, `Community 144`, `Community 147`, `Community 149`, `Community 150`, `Community 151`, `Community 152`, `Community 153`, `Community 156`, `Community 157`, `Community 158`, `Community 161`, `Community 163`, `Community 164`, `Community 166`, `Community 167`, `Community 168`, `Community 169`, `Community 174`, `Community 175`, `Community 176`, `Community 177`, `Community 183`, `Community 185`, `Community 186`, `Community 187`, `Community 188`, `Community 189`, `Community 193`, `Community 197`, `Community 205`, `Community 210`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4226` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03536110278693437 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 16` to `Community 0`, `Community 2`, `Community 3`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 138`, `Community 13`, `Community 21`, `Community 23`, `Community 25`, `Community 32`, `Community 39`, `Community 47`, `Community 69`, `Community 73`, `Community 86`, `Community 100`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.05708460754332314 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 2` to `Community 0`, `Community 3`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 138`, `Community 13`, `Community 16`, `Community 145`, `Community 21`, `Community 25`, `Community 32`, `Community 37`, `Community 39`, `Community 46`, `Community 47`, `Community 51`, `Community 56`, `Community 185`, `Community 62`, `Community 69`, `Community 70`, `Community 73`, `Community 86`, `Community 100`, `Community 126`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04523458868083316 - nodes in this community are weakly interconnected._