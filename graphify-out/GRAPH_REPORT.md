# Graph Report - ai-cli-deck  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8251 nodes · 23255 edges · 292 communities (214 shown, 78 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1238 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b9cdfcb7`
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
- Community 271
- Community 272
- Community 273
- Community 274
- Community 290

## God Nodes (most connected - your core abstractions)
1. `vitest` - 381 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 135 edges
5. `Container` - 125 edges
6. `notFound()` - 113 edges
7. `createHarness()` - 96 edges
8. `Json` - 93 edges
9. `parseWith()` - 91 edges
10. `fastify` - 82 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `TemplateService` --references--> `ProfileTemplate`  [EXTRACTED]
  apps/server/src/application/TemplateService.ts → packages/shared/src/template.ts

## Import Cycles
- None detected.

## Communities (292 total, 78 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (41): ChatBook, walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+33 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (111): autoCompactId(), autoCompactOptions(), STEPS, MessageOrigin, ChatHeader, Props, ChatPane(), Props (+103 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (75): Attachments(), Props, AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), Props (+67 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (45): killTree(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions, Permission (+37 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (71): ChatLimitsDialog(), Limits, { global, chat }, Permission, Question, QuestionCard(), answerOf(), skip() (+63 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (55): fakePython(), ON, ReplyLinks, put(), SecretBroker, MachinePort, HISTORY, ProfileBundles (+47 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (61): ApprovalsBadge(), useApprovals, OpenChatButton(), OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm (+53 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (68): TemplateService, notFound(), walk(), ProviderStatusInfo, createApp(), LEVELS, logLevel(), serveStatic() (+60 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (34): fakePython(), ON, service(), dirs, Reading, createAuth(), JsonAuthStore, StoredAuthSchema (+26 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (51): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin (+43 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (45): App(), Dialog, ApprovalsPanel(), MemoryApproval(), AppBridge, DeckWindow, useChatNotifications(), BackWindow (+37 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (27): AgentToolsDeps, AgentToolsService, service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture(), GraphifyDeps, GraphifyInstaller (+19 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (4): MainActivity, PhoneAccessCard, SettingsActivity, Ui

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (48): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+40 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (20): RewindRequest, guardedSink(), Controls, AgentCapabilities, AgentPort, AgentSink, AgentSpec, RewindResult (+12 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (44): ClientRateLimiter, machinePath(), Outgoing, readPath(), writePath(), SecurityOptions, aiClientAuthorized(), hash (+36 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (19): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory, SessionEdits (+11 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (25): HelperLog, HELPER_PATTERNS, ExternalExecAuditEntry, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), ProcUsageReader, createAgentPort() (+17 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (31): IdleTimer, InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), ClaudeUsageAnswer (+23 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (39): Tool(), ToolProps, TreeTools(), DRAG_TYPE, FolderRow(), NoteRow(), TitlesState, useChatTitles (+31 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (40): Props, View, MemoryExplorer(), MemoryRelations(), treeKey(), useMemory, briefingUsed(), buildTree() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (46): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+38 more)

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (35): removeProfile(), conflict(), DeckError, ErrorKind, forbidden(), STATUS, DeviceRequest, jsonCall() (+27 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (14): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari (+6 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (42): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink(), claude() (+34 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (34): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), AppTurn (+26 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (10): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), start() (+2 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (41): FlowStepper(), copy(), KeyForm(), Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo (+33 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (35): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+27 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (38): openProfile(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, newestFirst() (+30 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (26): launcherWith(), state, setup(), talked(), later, talked(), theChat, setup() (+18 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (18): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+10 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (8): AgentRun, PermissionAnswer, UserInput, AntigravityRun, CodexAppServerSteering, GrokRun, OpenCodeRun, FakeRun

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (40): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+32 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (17): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+9 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (26): GitReviewDeps, GitReviewPort, ChatFiles, chatServices(), GitReviewCli, pathsOf(), RESTORE, GitOutput (+18 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (26): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4() (+18 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (29): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), bridge(), PeerSocket (+21 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (20): Activity, ActivityTracker, clip(), summaryOf(), setup(), Queue, startWakeSignal(), seeded() (+12 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (18): ChatServiceDeps, ModelSource, Entry, AccountLimit, ChatReader, ChatSupport, ModelListing, Provider (+10 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (22): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, unavailable(), runInstallCommand() (+14 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (30): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE (+22 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 45 - "Community 45"
Cohesion: 0.05
Nodes (17): SessionDirectory, ChatSessions, SessionStorePort, Deps, FakeStore, chatTree(), walk(), list (+9 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (9): ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), memoryServices(), FileSchema (+1 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (31): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+23 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (28): copy(), draftOf(), DraftState, useDraft, useDraftText(), mentionInChat(), mentionPath(), copy() (+20 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (10): AgentLauncher, setup(), LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, RunState, utf8Locale() (+2 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (14): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+6 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (20): PluginContext, PluginInstallResult, script, chatSupport(), defaultChatHome(), BUILTIN_PLUGIN_ROOT, bundledManifests(), AGENT_GUIDE (+12 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (32): ClientStatus, LinkStatus, AIClientLogDialog(), LogEntry, ProviderInstall(), install(), StatusSchema, API_BASE (+24 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (25): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, PendingSecret, ExternalShellOptions, killTree(), retain(), runExternalShell() (+17 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (34): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, CacheDetails(), HistoryDetails() (+26 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort (+4 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (24): FolderPicker(), Props, useDirs(), forkChoices(), list, loadProviders(), NewSessionDialog(), submit() (+16 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (23): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+15 more)

### Community 58 - "Community 58"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (19): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+11 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (12): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 65 - "Community 65"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (30): call(), Env, readEnv(), BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran() (+22 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (14): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+6 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (7): SecureLink, Head, Mux, StreamHandler, FakeLink, text(), tunnelRequest()

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (26): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), codexDriver (+18 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (5): BundledBinaryIntegrity, RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (27): show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), ToolGlyph() (+19 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (10): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, ShownCode (+2 more)

### Community 74 - "Community 74"
Cohesion: 0.15
Nodes (11): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), ProfileStorePort, BUILTIN_IDS, BUILTIN_TEMPLATES (+3 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (16): LoginThrottle, Window, WrongPasswordError, clientKey(), isLocalClient(), authRoutes(), otpRefusal(), tooMany() (+8 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (11): setup(), WebhookService, WebhookServiceDeps, WebhookPayloadSchema, WebhookSettings, WebhookStatus, WebhookStatusSchema, WebhookTestResult (+3 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (10): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+2 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (17): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, NoteProps, FolderNode, RootNode, Props (+9 more)

### Community 81 - "Community 81"
Cohesion: 0.21
Nodes (21): AgentTools, registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools(), failure(), run() (+13 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (12): DesktopUpdateService, Launch, GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored() (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.15
Nodes (21): Actor, OVERLOAD_LIMITS, OverloadSettings, restoreSettings(), within(), integerIn(), validateOverloadSettings(), DEFAULT_SCHEDULING_ALGORITHM (+13 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (9): PortAllocator, PortRange, QueueStore, SessionManagerDeps, ChatLogPort, FileQueueStore, FileSchema, MemoryQueueStore (+1 more)

### Community 87 - "Community 87"
Cohesion: 0.10
Nodes (16): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+8 more)

### Community 88 - "Community 88"
Cohesion: 0.10
Nodes (16): terminalIo, defaultShell(), Env, pathKey(), prependToPath(), dirs, Env, findExecutable() (+8 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AgentSetup, AuthCli (+3 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 94 - "Community 94"
Cohesion: 0.10
Nodes (14): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, app(), apps (+6 more)

### Community 95 - "Community 95"
Cohesion: 0.15
Nodes (11): setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions(), sessionOf() (+3 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (22): PairingFlow, NetworkStore, DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema (+14 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (17): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (8): ChatOverloadSettings, EligibilityInput, isEligible(), OverloadConfig, OverloadFile, ResourceAuditEntry, inRange(), validateChatPatch()

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (7): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (11): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+3 more)

### Community 103 - "Community 103"
Cohesion: 0.17
Nodes (21): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNetstackListenerIsTrustedWhileItsServeLoopRuns() (+13 more)

### Community 104 - "Community 104"
Cohesion: 0.17
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (12): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), mcpServerRoutes() (+4 more)

### Community 106 - "Community 106"
Cohesion: 0.16
Nodes (13): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+5 more)

### Community 107 - "Community 107"
Cohesion: 0.21
Nodes (20): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+12 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (10): PluginRuntime, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand() (+2 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (12): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 115 - "Community 115"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 118 - "Community 118"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (9): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles() (+1 more)

### Community 120 - "Community 120"
Cohesion: 0.17
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.14
Nodes (5): ChatCommandGate, gateOf(), ThermalExecutionGate, TurnSlot, CommandGate

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (7): Ask, Open, PairingRequests, setup(), FoundDeck, PendingAsk, PairingRequest

### Community 123 - "Community 123"
Cohesion: 0.12
Nodes (19): AgentKindSchema, CreateProfileBodySchema, isHttpUrl(), ProfileBundle, ProfileBundleSchema, RenameProfileBodySchema, SetProfileSecretBodySchema, template (+11 more)

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (13): ChatSummary, DeepFound, DeepList, fold(), foldMapped(), matchesQuery(), wordsOf(), DeepLimits (+5 more)

### Community 127 - "Community 127"
Cohesion: 0.15
Nodes (15): EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, QueuedMessageSchema, AGENT_EFFORTS, AssistantImageEventSchema, ChatEventSchema (+7 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 131 - "Community 131"
Cohesion: 0.21
Nodes (8): toConfigPatch(), invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (5): ChatFinder, ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (13): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+5 more)

### Community 134 - "Community 134"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 135 - "Community 135"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 137 - "Community 137"
Cohesion: 0.21
Nodes (7): applyMemoryRequest(), createMachine(), SecretEnvWriter, setup(), connect(), setupAgents(), memoryAccess()

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (13): command(), DEVICE_USAGE, HELP, exists(), installSlashCommands(), deck, fail(), ok() (+5 more)

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (17): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+9 more)

### Community 140 - "Community 140"
Cohesion: 0.19
Nodes (10): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (9): celsius(), fs, hostTemperatureC(), SensorFs, GateWaiter, nextLane(), readTemperature(), orderCandidates() (+1 more)

### Community 142 - "Community 142"
Cohesion: 0.20
Nodes (7): OtpAccess, OtpAccessDeps, OtpRefused, otpauthUri(), secondsLeft(), OtpSetup, SetAuthModeBody

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (7): profileBundles(), device(), work, createProfileService(), Deps, ensureHome(), inUse()

### Community 144 - "Community 144"
Cohesion: 0.15
Nodes (6): TemplateServiceDeps, setup(), TemplateStorePort, TEMPLATE_SKELETON, FileTemplateStore, ProfileTemplate

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 147 - "Community 147"
Cohesion: 0.13
Nodes (11): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ConnectionView, connectionView() (+3 more)

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (3): ActiveBook, decrement(), turn()

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (4): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 150 - "Community 150"
Cohesion: 0.20
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 151 - "Community 151"
Cohesion: 0.11
Nodes (3): context(), FakeChild, service()

### Community 152 - "Community 152"
Cohesion: 0.19
Nodes (5): ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 153 - "Community 153"
Cohesion: 0.23
Nodes (11): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+3 more)

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (11): MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand() (+3 more)

### Community 155 - "Community 155"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 157 - "Community 157"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 158 - "Community 158"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 159 - "Community 159"
Cohesion: 0.12
Nodes (14): chatApi, CHAT_ID, CHAT_META, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema (+6 more)

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (6): MemoryStore, active(), StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 162 - "Community 162"
Cohesion: 0.12
Nodes (3): ChatFinderDeps, ChatWatchDeps, OrchestrationSessions

### Community 163 - "Community 163"
Cohesion: 0.19
Nodes (11): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), FileSchema (+3 more)

### Community 165 - "Community 165"
Cohesion: 0.18
Nodes (7): MessageList(), Props, { rowRender }, OlderButton(), Props, show(), useStickToBottom()

### Community 166 - "Community 166"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 169 - "Community 169"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 171 - "Community 171"
Cohesion: 0.25
Nodes (12): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), stepOf(), SECRET, RFC-6238 (+4 more)

### Community 173 - "Community 173"
Cohesion: 0.19
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 174 - "Community 174"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 175 - "Community 175"
Cohesion: 0.14
Nodes (10): EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, MemoryScopeSchema, EVENTS_WS_PATH (+2 more)

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (13): AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+5 more)

### Community 179 - "Community 179"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 180 - "Community 180"
Cohesion: 0.21
Nodes (8): VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery, voiceRoutes(), WAV_TYPES

### Community 181 - "Community 181"
Cohesion: 0.29
Nodes (4): FileReader, kindOf(), FolderSizer, resolveBrowse()

### Community 184 - "Community 184"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 185 - "Community 185"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 187 - "Community 187"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 192 - "Community 192"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 193 - "Community 193"
Cohesion: 0.27
Nodes (5): buildSnapshot(), SnapshotInput, HostLoad, ThermalSnapshot, thermalRoutes()

### Community 194 - "Community 194"
Cohesion: 0.17
Nodes (3): ListenerHandlers, listenForPeers(), wsWire()

### Community 195 - "Community 195"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 196 - "Community 196"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 198 - "Community 198"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 199 - "Community 199"
Cohesion: 0.17
Nodes (3): PluginAuthentication, LoginChild, PluginAuthMethod

### Community 201 - "Community 201"
Cohesion: 0.29
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 203 - "Community 203"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 204 - "Community 204"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 208 - "Community 208"
Cohesion: 0.24
Nodes (6): claudeChats, claudeProjectDir(), claudeRewind(), entryBefore(), restoreFiles(), codexChats

### Community 209 - "Community 209"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 210 - "Community 210"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (7): DEFAULT_AUTO_COMPACT, parseAutoCompact(), ChatParams, ChatParamsSchema, AutoCompact, AutoCompactSchema, PermissionModeSchema

### Community 215 - "Community 215"
Cohesion: 0.24
Nodes (4): bookWith(), turn(), FakeChatLog, HarnessOptions

### Community 216 - "Community 216"
Cohesion: 0.31
Nodes (6): exportTemplate(), indent(), NOTES, parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 217 - "Community 217"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 218 - "Community 218"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 219 - "Community 219"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 220 - "Community 220"
Cohesion: 0.20
Nodes (9): AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBodySchema (+1 more)

### Community 221 - "Community 221"
Cohesion: 0.20
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 225 - "Community 225"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 227 - "Community 227"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 228 - "Community 228"
Cohesion: 0.33
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 229 - "Community 229"
Cohesion: 0.39
Nodes (3): create(), binary(), setup()

### Community 231 - "Community 231"
Cohesion: 0.28
Nodes (7): Props, ChatInput, ChatTarget, json(), Made, orchestrationTarget(), Sent

### Community 232 - "Community 232"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 233 - "Community 233"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 236 - "Community 236"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 237 - "Community 237"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 239 - "Community 239"
Cohesion: 0.48
Nodes (3): chatLabel(), createWebhook(), JsonWebhookStore

### Community 240 - "Community 240"
Cohesion: 0.38
Nodes (3): killTree(), runShell(), ShellOptions

### Community 241 - "Community 241"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 247 - "Community 247"
Cohesion: 0.40
Nodes (4): OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 251 - "Community 251"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 254 - "Community 254"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 258 - "Community 258"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 259 - "Community 259"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 260 - "Community 260"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 262 - "Community 262"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 268 - "Community 268"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-6238`, `RFC-4648` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2155 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **78 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 31` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 13`, `Community 14`, `Community 15`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 30`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 45`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 61`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 71`, `Community 72`, `Community 73`, `Community 74`, `Community 75`, `Community 77`, `Community 79`, `Community 81`, `Community 84`, `Community 85`, `Community 87`, `Community 88`, `Community 90`, `Community 94`, `Community 95`, `Community 97`, `Community 102`, `Community 104`, `Community 105`, `Community 106`, `Community 107`, `Community 112`, `Community 116`, `Community 120`, `Community 121`, `Community 122`, `Community 123`, `Community 126`, `Community 127`, `Community 133`, `Community 134`, `Community 135`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 141`, `Community 143`, `Community 144`, `Community 147`, `Community 148`, `Community 149`, `Community 151`, `Community 152`, `Community 153`, `Community 154`, `Community 157`, `Community 158`, `Community 160`, `Community 165`, `Community 169`, `Community 171`, `Community 173`, `Community 174`, `Community 179`, `Community 180`, `Community 184`, `Community 185`, `Community 196`, `Community 198`, `Community 201`, `Community 202`, `Community 203`, `Community 207`, `Community 208`, `Community 209`, `Community 210`, `Community 211`, `Community 214`, `Community 215`, `Community 216`, `Community 217`, `Community 227`, `Community 228`, `Community 229`, `Community 231`, `Community 232`, `Community 236`, `Community 237`, `Community 240`, `Community 241`, `Community 251`, `Community 253`, `Community 255`, `Community 258`, `Community 263`, `Community 266`, `Community 269`, `Community 272`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.024322632567289636 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 131` to `Community 0`, `Community 132`, `Community 5`, `Community 133`, `Community 7`, `Community 136`, `Community 9`, `Community 8`, `Community 11`, `Community 140`, `Community 142`, `Community 15`, `Community 16`, `Community 143`, `Community 22`, `Community 23`, `Community 37`, `Community 38`, `Community 170`, `Community 49`, `Community 179`, `Community 180`, `Community 53`, `Community 181`, `Community 190`, `Community 63`, `Community 192`, `Community 193`, `Community 74`, `Community 75`, `Community 76`, `Community 81`, `Community 85`, `Community 90`, `Community 94`, `Community 95`, `Community 97`, `Community 228`, `Community 104`, `Community 107`, `Community 240`, `Community 119`, `Community 122`, `Community 253`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02431994235272924 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 4` to `Community 1`, `Community 2`, `Community 6`, `Community 10`, `Community 19`, `Community 20`, `Community 21`, `Community 147`, `Community 154`, `Community 27`, `Community 28`, `Community 30`, `Community 35`, `Community 165`, `Community 48`, `Community 52`, `Community 54`, `Community 184`, `Community 56`, `Community 57`, `Community 72`, `Community 210`, `Community 218`, `Community 111`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.026048565121412803 - nodes in this community are weakly interconnected._