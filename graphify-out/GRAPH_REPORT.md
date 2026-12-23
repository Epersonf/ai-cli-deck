# Graph Report - ai-cli-deck  (2026-12-23)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8291 nodes · 23400 edges · 288 communities (212 shown, 76 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1246 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b0dc7f35`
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
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 270
- Community 286

## God Nodes (most connected - your core abstractions)
1. `vitest` - 389 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 137 edges
5. `Container` - 129 edges
6. `notFound()` - 115 edges
7. `createHarness()` - 96 edges
8. `parseWith()` - 95 edges
9. `Json` - 93 edges
10. `fastify` - 85 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (288 total, 76 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (91): ChatHeader, Props, ChatTasks(), HeaderPopover(), Props, Props, ChatTarget, OriginTag() (+83 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (78): fakePython(), ON, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), SecretBroker, StorageInspector, MachinePort (+70 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (70): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+62 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (78): copy(), CacheWarning, cacheWarning(), now, ChatPane(), Props, useReportViewing(), stop() (+70 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (54): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), exportTemplate(), indent() (+46 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (40): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+32 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (43): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+35 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (49): ClientPairing, setup(), Ask, Open, PairingRequests, setup(), PendingSecret, DeckError (+41 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (28): asLimits(), Limit, LimitBook, LimitStore, limit, setup(), ModelBook, ModelState (+20 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (62): MessageOrigin, retryPending(), Props, UserMessage(), save(), DevicesDialog(), NearbyList(), useNetwork (+54 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (60): ChatLimitsDialog(), Limits, { global, chat }, ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN (+52 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (70): toInfo(), machinePath(), Outgoing, readPath(), writePath(), createApp(), LEVELS, logLevel() (+62 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (64): useChat(), ComposerRow(), MicButton(), recordable(), ModelFooter(), OptionsToggle(), RISKY, mainAction() (+56 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (26): AgentConfig, AcpResponder, Permission, AppServer, CodexAppServerConnection, config, connect(), FakeServer (+18 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (32): DesktopUpdateService, Launch, PortAllocator, PortRange, createAgentPort(), engine(), createAuth(), chatServices() (+24 more)

### Community 15 - "Community 15"
Cohesion: 0.08
Nodes (31): AgentSink, killTree(), locate(), AntigravityMap, jsonList(), AntigravityPermissions, antigravityPromptUsage(), num() (+23 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (22): LauncherDeps, SessionDirectory, BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), WorkspaceDeps, SessionStorePort (+14 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (4): MainActivity, PhoneAccessCard, SettingsActivity, Ui

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (44): App(), Dialog, openProfile(), ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen() (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (47): ModelDropdown(), choose(), FlowStepper(), copy(), KeyForm(), LoginStartButton(), button(), calls (+39 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (42): ImportDialog(), branch(), flip(), Props, View, MemoryHost(), MemoryPage(), MemoryExplorer() (+34 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (20): existingDir(), resolveCwd(), LimitProbe, newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits (+12 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (40): ClientRateLimiter, LoginThrottle, Window, OtpRefused, SecurityOptions, aiClientAuthorized(), aiClientScope(), markClientRequest() (+32 more)

### Community 23 - "Community 23"
Cohesion: 0.08
Nodes (48): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+40 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (40): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+32 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (19): fakePython(), ON, service(), dirs, local, remote, NO_LIMITS, Reading (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (10): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), start() (+2 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (27): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeCommand() (+19 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (26): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+18 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (27): GitReviewDeps, GitReviewService, GitReviewPort, ChatFiles, GitReviewCli, pathsOf(), RESTORE, GitOutput (+19 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (41): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+33 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (30): NetworkHooks, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), selfUrl(), viaLink() (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (24): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, Skill (+16 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (12): ChatBook, ChatSettings, RunState, RetryPersistence, RuntimeDeps, TurnNotice, RunnerDeps, run (+4 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (38): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents(), Block (+30 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (16): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+8 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (31): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, newestFirst(), ChatUsageCharts() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (17): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, runInstallCommand() (+9 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (30): runSetup(), script, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+22 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityRun, antigravityUsageUpdate(), GrokRun, OpenCodeRun

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (21): jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter(), DeviceRouter (+13 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+8 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (13): UserInput, IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), execItem() (+5 more)

### Community 47 - "Community 47"
Cohesion: 0.14
Nodes (27): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools() (+19 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (11): ChatCommandGate, gateOf(), buildSnapshot(), SnapshotInput, HostLoad, readTemperature(), ThermalSnapshot, ThermalExecutionGate (+3 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (28): UsageReading, providerRetry(), now, retryClock(), at(), Json, record(), retryTime() (+20 more)

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (5): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (23): toConfigPatch(), agentChatTools(), profile(), relay(), sourceName(), target(), view(), Message (+15 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (20): base, forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), networks (+12 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (14): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AgentSetup, AuthCli (+6 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (18): MemoryMarkdownCodec, NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, NoteProps, FolderNode, RootNode (+10 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (12): AgentCapabilities, AgentPort, AgentRun, AgentSpec, RewindResult, codexArgs(), codexConfigArgs(), isProot() (+4 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (25): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+17 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (22): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, FilesPort, GitPort (+14 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (22): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+14 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (22): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+14 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (5): BundledBinaryIntegrity, RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (12): setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema, WebhookStatus (+4 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (9): PermissionAnswer, InputChannel, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup(), Waiting (+1 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (15): BoardDeps, Entry, TaskBoard, TasksState, NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, Task (+7 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (8): PluginContext, create(), binary(), setup(), create(), command(), create(), binary()

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (9): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture(), InstallProgressTracker, PlannedStep, Step, plan (+1 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (3): FileChatLog, ChatsState, ChatEvent

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (20): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+12 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (24): ChatSupport, chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider() (+16 more)

### Community 78 - "Community 78"
Cohesion: 0.13
Nodes (26): OpenChatButton(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), ToolGlyph() (+18 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (11): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, autoCompactId(), autoCompactOptions(), STEPS (+3 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 83 - "Community 83"
Cohesion: 0.12
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (16): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+8 more)

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (13): fromReplay(), EMPTY, config, config, useChats, olderBlocks(), runningCount(), TaskEvent (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.09
Nodes (30): dependencies, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0 (+22 more)

### Community 88 - "Community 88"
Cohesion: 0.10
Nodes (6): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NetworkStatus

### Community 89 - "Community 89"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 90 - "Community 90"
Cohesion: 0.16
Nodes (21): Actor, OVERLOAD_LIMITS, OverloadSettings, ceiling(), restoreSettings(), within(), inRange(), validateChatPatch() (+13 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (9): antigravityModels(), parseAntigravityModels(), antigravityAuth(), AntigravityConfig, antigravityDriver, antigravityCommand(), AntigravityRpc, Pending (+1 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (15): AuthDeps, hasher, MemoryStore, AuthSource, chooseAuthSource(), AuthStorePort, DEFAULT_PASSWORD, PasswordHasherPort (+7 more)

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (8): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 99 - "Community 99"
Cohesion: 0.18
Nodes (21): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+13 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryTree

### Community 103 - "Community 103"
Cohesion: 0.23
Nodes (24): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+16 more)

### Community 104 - "Community 104"
Cohesion: 0.17
Nodes (21): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNetstackListenerIsTrustedWhileItsServeLoopRuns() (+13 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (11): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, sniffType(), FileQuery (+3 more)

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (15): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, loadConfig(), mergeConfig(), Paths (+7 more)

### Community 107 - "Community 107"
Cohesion: 0.10
Nodes (13): dirs, Env, findExecutable(), READY, realStatusDeps(), StatusDeps, deps(), resolver() (+5 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (18): DEFAULT_AUTO_COMPACT, parseAutoCompact(), ChatParams, ChatParamsSchema, AutoCompact, AutoCompactSchema, EffortSchema, ModelChoiceSchema (+10 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (16): ChatService, ChatServiceDeps, shorten(), ChatReader, CHAT_ID, CHAT_META, ChatFormatSchema, ChatInfo (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (6): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 111 - "Community 111"
Cohesion: 0.08
Nodes (18): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+10 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (7): ActiveBook, decrement(), GateWaiter, nextLane(), orderCandidates(), rotateAfter(), turn()

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 117 - "Community 117"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.15
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (11): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver (+3 more)

### Community 121 - "Community 121"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 122 - "Community 122"
Cohesion: 0.14
Nodes (11): @anthropic-ai/claude-agent-sdk@^0.3.322, deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl(), sdkQuery() (+3 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (16): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.10
Nodes (18): PairingFlow, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH (+10 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (3): SignInService, Provider, LoginSupport

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (4): ChatActions, newBody(), SETTINGS, turnsToEvents()

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (8): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), Props, McpServer, McpServerView

### Community 132 - "Community 132"
Cohesion: 0.12
Nodes (7): AccountLimit, ProviderUsageSnapshot, PluginHooks, PluginInstallResult, PluginRuntime, withPlugin(), UsageCredit

### Community 133 - "Community 133"
Cohesion: 0.19
Nodes (12): CodexBin, resolveCodex(), cache, codexCapabilities(), codexDriver, codexLimits(), codexUsage(), Json (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.29
Nodes (17): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+9 more)

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (12): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ConnectionView, connectionView() (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 139 - "Community 139"
Cohesion: 0.19
Nodes (4): OverloadConfig, OverloadFile, ResourceAuditEntry, registerOverloadTools()

### Community 140 - "Community 140"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 141 - "Community 141"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (14): Block, ChatState, Props, MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX (+6 more)

### Community 143 - "Community 143"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 144 - "Community 144"
Cohesion: 0.11
Nodes (18): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+10 more)

### Community 145 - "Community 145"
Cohesion: 0.14
Nodes (6): applyModes(), AuthChange, secretOf(), AuthService, make(), AuthMode

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.18
Nodes (5): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (5): claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 150 - "Community 150"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.13
Nodes (17): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+9 more)

### Community 152 - "Community 152"
Cohesion: 0.11
Nodes (13): chatApi, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ForkSessionBody, MemoryRequestSchema (+5 more)

### Community 153 - "Community 153"
Cohesion: 0.18
Nodes (8): agentMemory(), folderAt(), own(), AgentMemoryTools, memoryListing(), MemoryPage, titles(), CreateMemoryBodySchema

### Community 155 - "Community 155"
Cohesion: 0.11
Nodes (3): context(), FakeChild, service()

### Community 156 - "Community 156"
Cohesion: 0.18
Nodes (15): applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage(), commandHooks(), enter() (+7 more)

### Community 158 - "Community 158"
Cohesion: 0.19
Nodes (5): ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 159 - "Community 159"
Cohesion: 0.13
Nodes (4): ListenerHandlers, listenForPeers(), Wire, wsWire()

### Community 160 - "Community 160"
Cohesion: 0.17
Nodes (8): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, show(), Older, useFocusMessage()

### Community 161 - "Community 161"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 162 - "Community 162"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 164 - "Community 164"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 165 - "Community 165"
Cohesion: 0.21
Nodes (11): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+3 more)

### Community 166 - "Community 166"
Cohesion: 0.18
Nodes (7): MessageList(), { rowRender }, OlderButton(), Props, show(), TodoPanel(), useStickToBottom()

### Community 168 - "Community 168"
Cohesion: 0.26
Nodes (11): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+3 more)

### Community 169 - "Community 169"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (3): bookWith(), turn(), withoutImageData()

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 173 - "Community 173"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 174 - "Community 174"
Cohesion: 0.18
Nodes (6): LuaScriptPort, fengari, FengariApi, LuaScriptSandbox, LuaState, OpenLibrary

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (8): defaultShell(), Env, pathKey(), prependToPath(), options(), killTree(), runShell(), ShellOptions

### Community 178 - "Community 178"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 179 - "Community 179"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 180 - "Community 180"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 184 - "Community 184"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 187 - "Community 187"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 191 - "Community 191"
Cohesion: 0.24
Nodes (8): ChatActionsDeps, handoverPrompt(), clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 193 - "Community 193"
Cohesion: 0.26
Nodes (6): ChatOverloadSettings, EligibilityInput, isEligible(), isWithin(), stricter(), Limit

### Community 194 - "Community 194"
Cohesion: 0.18
Nodes (7): host, ChatConfigSchema, ImageInputSchema, PartialSchema, ClientMessageSchema, parseClientMessage(), ServerMessageSchema

### Community 195 - "Community 195"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 197 - "Community 197"
Cohesion: 0.32
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 198 - "Community 198"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 199 - "Community 199"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 200 - "Community 200"
Cohesion: 0.17
Nodes (11): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema (+3 more)

### Community 201 - "Community 201"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (5): ChatEntry, ChatFilesPort, ChatTurn, FakeChatFiles, FakeChatReader

### Community 204 - "Community 204"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 206 - "Community 206"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 207 - "Community 207"
Cohesion: 0.27
Nodes (8): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal()

### Community 208 - "Community 208"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 210 - "Community 210"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 215 - "Community 215"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 217 - "Community 217"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 219 - "Community 219"
Cohesion: 0.33
Nodes (3): HelperLog, HELPER_PATTERNS, HelperWarning

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 224 - "Community 224"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 225 - "Community 225"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 226 - "Community 226"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 227 - "Community 227"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 228 - "Community 228"
Cohesion: 0.39
Nodes (4): PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort

### Community 230 - "Community 230"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 232 - "Community 232"
Cohesion: 0.43
Nodes (5): codexModels(), configModel(), parseCatalog(), Row, RunCodex

### Community 233 - "Community 233"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 234 - "Community 234"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 235 - "Community 235"
Cohesion: 0.38
Nodes (3): SavedModes, PasswordHash, ScryptHasher

### Community 238 - "Community 238"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 246 - "Community 246"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 249 - "Community 249"
Cohesion: 0.50
Nodes (3): retryPlan(), now, usage

### Community 253 - "Community 253"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 255 - "Community 255"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 256 - "Community 256"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 257 - "Community 257"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 259 - "Community 259"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 266 - "Community 266"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-6238`, `RFC-4648` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2164 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **76 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 57`, `Community 59`, `Community 61`, `Community 64`, `Community 65`, `Community 68`, `Community 69`, `Community 70`, `Community 72`, `Community 73`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 81`, `Community 83`, `Community 84`, `Community 86`, `Community 89`, `Community 91`, `Community 92`, `Community 94`, `Community 95`, `Community 99`, `Community 102`, `Community 105`, `Community 106`, `Community 107`, `Community 108`, `Community 110`, `Community 114`, `Community 118`, `Community 119`, `Community 122`, `Community 123`, `Community 133`, `Community 134`, `Community 135`, `Community 141`, `Community 142`, `Community 143`, `Community 146`, `Community 148`, `Community 149`, `Community 151`, `Community 155`, `Community 156`, `Community 158`, `Community 160`, `Community 162`, `Community 164`, `Community 165`, `Community 166`, `Community 168`, `Community 171`, `Community 173`, `Community 174`, `Community 175`, `Community 178`, `Community 179`, `Community 180`, `Community 181`, `Community 184`, `Community 185`, `Community 191`, `Community 193`, `Community 194`, `Community 195`, `Community 198`, `Community 199`, `Community 205`, `Community 208`, `Community 220`, `Community 224`, `Community 225`, `Community 226`, `Community 228`, `Community 232`, `Community 233`, `Community 234`, `Community 238`, `Community 240`, `Community 246`, `Community 249`, `Community 251`, `Community 255`, `Community 263`, `Community 267`, `Community 268`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.030649280817314155 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 23` to `Community 0`, `Community 2`, `Community 3`, `Community 134`, `Community 135`, `Community 9`, `Community 10`, `Community 12`, `Community 142`, `Community 18`, `Community 19`, `Community 20`, `Community 24`, `Community 165`, `Community 38`, `Community 166`, `Community 42`, `Community 58`, `Community 61`, `Community 78`, `Community 210`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.025839793281653745 - nodes in this community are weakly interconnected._
- **Why does `SessionChats` connect `Community 68` to `Community 34`, `Community 21`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02579121398205007 - nodes in this community are weakly interconnected._