# Graph Report - graph-src  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8184 nodes · 23259 edges · 278 communities (205 shown, 73 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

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
- Community 208
- Community 209
- Community 210
- Community 211
- Community 212
- Community 213
- Community 214
- Community 215
- Community 216
- Community 217
- Community 218
- Community 219
- Community 220
- Community 221
- Community 222
- Community 223
- Community 224
- Community 225
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 247
- Community 248
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253
- Community 254
- Community 255
- Community 256
- Community 257
- Community 258
- Community 259
- Community 260
- Community 276

## God Nodes (most connected - your core abstractions)
1. `vitest` - 380 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 135 edges
5. `Container` - 124 edges
6. `notFound()` - 113 edges
7. `Session` - 104 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `parseWith()` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts
- `ChatRetry` --references--> `ChatRetry`  [EXTRACTED]
  apps/server/src/application/ChatRetry.ts → packages/shared/src/retry.ts

## Import Cycles
- None detected.

## Communities (278 total, 73 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (48): ChatBook, walkBack(), ChatEdits, ChatSender, Deps, ChatSettings, RunState, ChatSnapshot (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (82): ChatLimitsDialog(), Limits, { global, chat }, OriginTag(), Permission, Question, Props, SteerDialog() (+74 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (81): App(), LoginScreen(), Mode, ChatHeader, ChatTasks(), stop(), HeaderPopover(), Props (+73 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (82): autoCompactId(), autoCompactOptions(), STEPS, ChatPane(), Props, useReportViewing(), useChat(), coarse() (+74 more)

### Community 4 - "Community 4"
Cohesion: 0.06
Nodes (40): AgentSink, UserInput, antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc (+32 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (48): fakeQuery(), sink(), IdleTimer, InputChannel, claudeProjectDir(), withIdleQuery(), Window, WINDOWS (+40 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (60): Tool(), ToolProps, TreeTools(), MemoryExplorer(), MemoryRelations(), DRAG_TYPE, FolderRow(), NoteRow() (+52 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (58): ChatParams, toConfigPatch(), handoverPrompt(), importRequest(), PortRange, clip(), header(), sections() (+50 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (37): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+29 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (50): fakePython(), ON, MachinePort, Container, registerErrorHandler(), clientKey(), Params, CreateBody (+42 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (36): DesktopUpdateService, Launch, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), PortAllocator, ChatUsageSampler, GitPort (+28 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (26): fakePython(), ON, service(), dirs, dirs, ExternalExecAuditEntry, Limit, Reading (+18 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (36): Entry, AccountLimit, ChatFilesPort, ChatReader, ChatSupport, AgentSetup, ModelListing, Provider (+28 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (40): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, dirs (+32 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (33): key, setup(), Ask, PairingFlow, Open, PairingRequests, setup(), merge() (+25 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (25): AgentToolsDeps, AgentToolsService, service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture(), GraphifyDeps, GraphifyInstaller (+17 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (41): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), AndroidBridge, downloadImage() (+33 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (54): Attachments(), Props, MessageRow, Props, seconds(), messageTime(), OpenChatButton(), Props (+46 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (8): ChatCompaction, Deps, ChatRetry, ChatRuntime, RetryDeps, RetryTask, RetryTimer, Runtime

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (43): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+35 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (38): Dialog, AppBridge, DeckWindow, useChatNotifications(), NearbyList(), useNetwork, PairingRequestHost(), PeerList() (+30 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (24): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+16 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (41): ImportDialog(), branch(), flip(), Props, buildTree(), ProfileDialog(), Props, useProfiles (+33 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (23): ApprovalDeps, ChatActionsDeps, SETTINGS, ChatService, ChatServiceDeps, shorten(), existingDir(), resolveCwd() (+15 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (30): AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem(), itemType (+22 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (52): createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes(), tools() (+44 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (31): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), Post, signBody() (+23 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (30): ExternalClientTokenService, ExternalClientTokenStore, MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoiceStatus, FileExternalClientTokenStore, Asset (+22 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (43): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+35 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (33): Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+25 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (21): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), seeded(), setup() (+13 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (26): bookWith(), turn(), eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+18 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (7): guardedSink(), PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (18): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+10 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (24): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin() (+16 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (23): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, unavailable(), runInstallCommand() (+15 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 38 - "Community 38"
Cohesion: 0.05
Nodes (6): BundledBinaryIntegrity, Env, Installer, PersistentDeckConfig, start(), BundledBinaryIntegrityTest

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (17): AgentCapabilities, AgentPort, AgentRun, AgentSpec, RewindResult, codexArgs(), codexConfigArgs(), isProot() (+9 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (28): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (13): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari (+5 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (33): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+25 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+10 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (25): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+17 more)

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (31): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest, newestFirst() (+23 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (34): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+26 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (15): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+7 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (24): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelRequest, TunnelResponse, DeviceDeps (+16 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (28): ClientRateLimiter, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope(), markClientRequest(), FORWARDED (+20 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (8): agentPluginTools(), requireService(), agentSecretTools(), createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 52 - "Community 52"
Cohesion: 0.14
Nodes (27): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools() (+19 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (25): FolderPicker(), Props, useDirs(), forkChoices(), list, ForkDialog(), ForkHost(), useFork (+17 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (28): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+20 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (30): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+22 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (12): ChatCommandGate, gateOf(), gateWith(), readTemperature(), ThermalSnapshot, turn(), ThermalExecutionGate, TurnSlot (+4 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (17): SessionDirectory, ChatSessions, SessionStorePort, JsonSessionStore, Deps, FakeStore, chatTree(), walk() (+9 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (13): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+5 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (23): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+15 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (17): applyMemoryRequest(), PendingSecret, SecretBroker, defaultShell(), Env, pathKey(), prependToPath(), createMachine() (+9 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (18): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), MemoryStore (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.11
Nodes (5): SessionEdits, size(), withMeta(), SessionRegistry, META_LIMITS

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (10): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, ImageInput, QueuedMessage (+2 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (20): MessageList(), { rowRender }, OlderButton(), Props, show(), TodoPanel(), useStickToBottom(), Dropdown() (+12 more)

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (23): buildSnapshot(), SnapshotInput, HostLoad, Actor, OVERLOAD_LIMITS, OVERLOAD_MESSAGES, OverloadSettings, restoreSettings() (+15 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (16): reader(), REPLIES, socks5Connect(), SocksAgent, servers, dial(), TailnetRoute, closers (+8 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (11): SocksProxy, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings (+3 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (32): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+24 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (12): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalService (+4 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (23): ProviderContext, AGENT_GUIDE, read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+15 more)

### Community 78 - "Community 78"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (22): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+14 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (11): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryBriefing(), memoryListing(), MemoryPage (+3 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (9): ChatViewers, cutText(), liveServices(), ChatWatch, ORCHESTRATION_LIMITS, ReplyLinks, forbidden(), phone() (+1 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (19): OtpAccess, OtpAccessDeps, OtpRefused, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret() (+11 more)

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (5): root, initToken(), AppErrorBoundary, Props, State

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (12): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff(), parseBranch() (+4 more)

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (11): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), setup(), setup(), fakeSessions() (+3 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (17): terminalIo, chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+9 more)

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 90 - "Community 90"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (6): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NetworkStatus

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (16): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, FolderNode, RootNode, Draft (+8 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (19): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket() (+11 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (8): GitReviewService, ModelCatalog, setup(), aiClientApiRoutes(), aiClientChatRoutes(), aiClientWorkspaceRoutes(), gitRoutes(), id()

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.14
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.11
Nodes (19): ChatActions, newBody(), turnsToEvents(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery (+11 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (17): message(), useReview(), act(), filesMayHaveChanged(), TickState, timers, useFilesTick, gitApi (+9 more)

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (16): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), tunnelRequest() (+8 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 106 - "Community 106"
Cohesion: 0.09
Nodes (10): CacheWarning, cacheWarning(), now, Props, ChatsState, ChatState, ChatTask, Props (+2 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (20): runShell(), shellWaiting(), waiting, withShellOutput(), install(), StatusSchema, API_BASE, errorBody() (+12 more)

### Community 109 - "Community 109"
Cohesion: 0.18
Nodes (20): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+12 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (8): ActiveBook, decrement(), ChatOverloadSettings, GateWaiter, EligibilityInput, isEligible(), nextLane(), usageOf()

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (15): script, BUILTIN_PLUGIN_ROOT, dirs, input(), runs, setup(), spec(), BLOCKS (+7 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (10): fromReplay(), EMPTY, config, config, useChats, olderBlocks(), runningCount(), TaskEvent (+2 more)

### Community 113 - "Community 113"
Cohesion: 0.11
Nodes (11): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+3 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.21
Nodes (18): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (7): MemoryFolderActions, defined(), MemoryNoteActions, Props, MemoryState, CreateMemoryBody, MemoryScope

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (19): DecisionBody, IdParams, ListQuery, IdParams, RelatedQuery, TreeQuery, ApprovalDecisionSchema, ApprovalRequestSchema (+11 more)

### Community 124 - "Community 124"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (14): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ClientStatus, LinkStatus (+6 more)

### Community 129 - "Community 129"
Cohesion: 0.16
Nodes (4): BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (5): TestVectorStore, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (3): ModelBook, modelSource(), memoryServices()

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (7): active(), Client, OtpThrottle, setup(), hasher, MemoryAuthStore, otpKit()

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 134 - "Community 134"
Cohesion: 0.09
Nodes (4): LoginChild, context(), setup(), FakeChild

### Community 136 - "Community 136"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 139 - "Community 139"
Cohesion: 0.15
Nodes (15): ChatParamsSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema (+7 more)

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 143 - "Community 143"
Cohesion: 0.19
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, SignInMethod

### Community 144 - "Community 144"
Cohesion: 0.17
Nodes (6): MemoryEmbeddingPort, RelatedMemory, MemoryTextChunks, MemoryVectorHit, MemoryVectorStorePort, RESPONSE

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (11): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+3 more)

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (16): LoginBody, LoginFailure, ModeChangedSchema, TriesSchema, WaitSchema, ApiError, AuthStatusSchema, ChangePasswordBody (+8 more)

### Community 147 - "Community 147"
Cohesion: 0.11
Nodes (16): chatApi, AgentFeaturesSchema, AgentKindSchema, ForkSessionBody, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema (+8 more)

### Community 148 - "Community 148"
Cohesion: 0.15
Nodes (8): LoginThrottle, Window, authRoutes(), tooMany(), app(), enable(), send(), LAN

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (3): OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 150 - "Community 150"
Cohesion: 0.12
Nodes (8): removeProfile(), put(), ProviderStatusInfo, ArchiveBody, ForceQuery, IdParams, sessionRoutes(), tasksTerminal()

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (13): machinePath(), Outgoing, readPath(), writePath(), isClientRequest(), requests, definedOnly(), ReadQuery (+5 more)

### Community 153 - "Community 153"
Cohesion: 0.26
Nodes (13): LiveCode(), CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+5 more)

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 155 - "Community 155"
Cohesion: 0.14
Nodes (3): DeckDiagnostics, appendLog(), PastExits

### Community 156 - "Community 156"
Cohesion: 0.22
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (4): MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 158 - "Community 158"
Cohesion: 0.16
Nodes (5): ChatUsage, UsagePoint, UsageReader, ChatUsageSource, ProcUsageReader

### Community 159 - "Community 159"
Cohesion: 0.17
Nodes (6): pinnedLookup(), PinnedPost, postPinned(), base, HttpPhoneBridge, phoneFromEnv()

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (9): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env() (+1 more)

### Community 162 - "Community 162"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 163 - "Community 163"
Cohesion: 0.12
Nodes (5): newSession(), Origin, ChatWatchDeps, OrchestrationSessions, CreateSessionBody

### Community 164 - "Community 164"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 166 - "Community 166"
Cohesion: 0.12
Nodes (16): DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.17
Nodes (3): RollbackPolicy, PhoneCapsTest, RollbackPolicyTest

### Community 168 - "Community 168"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 169 - "Community 169"
Cohesion: 0.20
Nodes (6): claudeLimits(), deepseekCredits(), create(), sdkQuery(), create(), binary()

### Community 170 - "Community 170"
Cohesion: 0.21
Nodes (12): build(), byName(), byTitle(), canMoveFolder(), countNotes(), walk(), heightOf(), MoveVerdict (+4 more)

### Community 171 - "Community 171"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 173 - "Community 173"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (9): checkWav(), VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery, voiceRoutes() (+1 more)

### Community 179 - "Community 179"
Cohesion: 0.16
Nodes (4): AuthService, digest(), safeEqual(), status()

### Community 180 - "Community 180"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 184 - "Community 184"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 185 - "Community 185"
Cohesion: 0.29
Nodes (6): draftOf(), DraftState, useDraft, useDraftText(), mentionInChat(), mentionPath()

### Community 186 - "Community 186"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 190 - "Community 190"
Cohesion: 0.19
Nodes (11): dependencies, dompurify@^3.4.17, marked@^18.2.0, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml(), marked (+3 more)

### Community 191 - "Community 191"
Cohesion: 0.26
Nodes (6): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), Bell(), Props

### Community 192 - "Community 192"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 193 - "Community 193"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 194 - "Community 194"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 196 - "Community 196"
Cohesion: 0.18
Nodes (3): ModelState, ModelStore, JsonModelStore

### Community 197 - "Community 197"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 198 - "Community 198"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 199 - "Community 199"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 200 - "Community 200"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 203 - "Community 203"
Cohesion: 0.29
Nodes (8): ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user(), toMessage()

### Community 204 - "Community 204"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 205 - "Community 205"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 206 - "Community 206"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 207 - "Community 207"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 208 - "Community 208"
Cohesion: 0.31
Nodes (5): PasswordHash, ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 209 - "Community 209"
Cohesion: 0.27
Nodes (9): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+1 more)

### Community 210 - "Community 210"
Cohesion: 0.33
Nodes (7): qrcode@^1.5.4, formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), qrcode

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 214 - "Community 214"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 216 - "Community 216"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 218 - "Community 218"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 221 - "Community 221"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 222 - "Community 222"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 223 - "Community 223"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 227 - "Community 227"
Cohesion: 0.48
Nodes (4): readReleaseInfo(), ReleaseInfo, VersionDeps, versionRoutes()

### Community 228 - "Community 228"
Cohesion: 0.40
Nodes (4): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompact, AutoCompactSchema

### Community 235 - "Community 235"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 236 - "Community 236"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 237 - "Community 237"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 238 - "Community 238"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 240 - "Community 240"
Cohesion: 0.70
Nodes (5): useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 241 - "Community 241"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 244 - "Community 244"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 245 - "Community 245"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 246 - "Community 246"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 248 - "Community 248"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 252 - "Community 252"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2071 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 64`, `Community 67`, `Community 69`, `Community 70`, `Community 71`, `Community 76`, `Community 77`, `Community 79`, `Community 81`, `Community 82`, `Community 83`, `Community 84`, `Community 86`, `Community 87`, `Community 88`, `Community 92`, `Community 98`, `Community 103`, `Community 106`, `Community 107`, `Community 110`, `Community 111`, `Community 112`, `Community 113`, `Community 115`, `Community 116`, `Community 120`, `Community 125`, `Community 130`, `Community 132`, `Community 139`, `Community 140`, `Community 142`, `Community 143`, `Community 144`, `Community 145`, `Community 146`, `Community 148`, `Community 151`, `Community 153`, `Community 154`, `Community 156`, `Community 157`, `Community 158`, `Community 159`, `Community 160`, `Community 165`, `Community 168`, `Community 170`, `Community 173`, `Community 174`, `Community 180`, `Community 184`, `Community 185`, `Community 186`, `Community 190`, `Community 192`, `Community 194`, `Community 197`, `Community 198`, `Community 199`, `Community 203`, `Community 204`, `Community 206`, `Community 210`, `Community 218`, `Community 221`, `Community 222`, `Community 228`, `Community 236`, `Community 237`, `Community 244`, `Community 253`, `Community 257`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.027577184720041864 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 58` to `Community 0`, `Community 129`, `Community 128`, `Community 2`, `Community 133`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 147`, `Community 23`, `Community 26`, `Community 30`, `Community 163`, `Community 40`, `Community 52`, `Community 53`, `Community 65`, `Community 66`, `Community 82`, `Community 211`, `Community 86`, `Community 87`, `Community 98`, `Community 106`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03051913196840733 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 2`, `Community 3`, `Community 6`, `Community 16`, `Community 17`, `Community 20`, `Community 22`, `Community 153`, `Community 154`, `Community 29`, `Community 165`, `Community 42`, `Community 45`, `Community 53`, `Community 55`, `Community 191`, `Community 67`, `Community 92`, `Community 225`, `Community 235`, `Community 240`, `Community 125`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.033915918752952294 - nodes in this community are weakly interconnected._