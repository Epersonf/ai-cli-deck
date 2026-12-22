# Graph Report - ai-cli-deck-2  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8100 nodes · 23148 edges · 276 communities (211 shown, 65 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1220 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a537bc9`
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
- Community 274

## God Nodes (most connected - your core abstractions)
1. `vitest` - 377 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 135 edges
5. `Session` - 131 edges
6. `Container` - 124 edges
7. `notFound()` - 113 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `parseWith()` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (276 total, 65 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (99): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+91 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (81): MemoryApproval(), ChatLimitsDialog(), Limits, { global, chat }, useCacheSend(), DevicesDialog(), PairDialog(), Props (+73 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (82): App(), Dialog, ApprovalsPanel(), useApprovals, ChatHeader, OriginTag(), AppBridge, DeckWindow (+74 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (80): Attachments(), Props, ChatPane(), Props, useReportViewing(), coarse(), Composer, Props (+72 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (60): fakePython(), ON, ReplyLinks, PendingSecret, SecretBroker, forbidden(), MachinePort, ProfileBundles (+52 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (64): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), ToolGlyph(), ConfirmDelete(), Props (+56 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (37): jsonList(), AcpResponder, Permission, antigravityPromptUsage(), antigravityUsageUpdate(), num(), Json, obj() (+29 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (50): PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk(), Done, dosTime() (+42 more)

### Community 8 - "Community 8"
Cohesion: 0.06
Nodes (27): existingDir(), newSession(), Origin, removeProfile(), put(), RuntimeFactory, SessionEdits, SessionManager (+19 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (20): ChatBook, ChatEdits, planRewind(), ChatSettings, RunState, chatSink(), RetryPersistence, runtimeControls() (+12 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (22): fakePython(), ON, service(), dirs, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), Reading (+14 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (25): AgentToolsDeps, AgentToolsService, service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture(), GraphifyDeps, GraphifyInstaller (+17 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (40): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ClientStatus, LinkStatus (+32 more)

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (31): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+23 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (41): Pending, ApprovalService, conflict(), DeckError, ErrorKind, notFound(), STATUS, unavailable() (+33 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (64): createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes(), tools() (+56 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (28): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifier, ApprovalNotifierDeps, buttons() (+20 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (28): SecureLink, Head, Mux, StreamHandler, FakeLink, bridge(), PeerSocket, tunnel() (+20 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (43): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+35 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (21): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Entry (+13 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (39): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope() (+31 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (46): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+38 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (8): AgentRun, PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun, FakeRun

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (30): UsageReading, UserInput, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+22 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (44): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+36 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (23): AgentConfig, AgentSpec, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec() (+15 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (39): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+31 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (37): draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+29 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (26): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+18 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (15): chatReplay(), Origin, events, origin, Origin, replayPrompt(), RewindPlan, RewindRequest (+7 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (5): ChatCompaction, Deps, ChatRuntime, ChatTuning, TuningDeps

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (22): IdleTimer, InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+14 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (16): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, createMachine(), SecretEnvWriter (+8 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (9): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), PhoneConfirm (+1 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (23): fakeQuery(), antigravityDriver, claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+15 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (25): GitReviewDeps, GitReviewPort, PlaywrightEngine, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun (+17 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (18): NetworkHooks, TailnetRoute, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+10 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (26): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, OtpThrottle, setup(), base32Decode() (+18 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (23): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+15 more)

### Community 40 - "Community 40"
Cohesion: 0.05
Nodes (43): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AgentFeaturesSchema, AgentKindSchema, AutoCompact, AutoCompactSchema, EffortSchema, ImageInputSchema (+35 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (16): guardedSink(), AgentCapabilities, AgentSink, RewindResult, antigravityAuth(), AntigravityConfig, AntigravityRpc, Pending (+8 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (33): MemoryExplorer(), Props, DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle() (+25 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (26): TitlesState, useChatTitles, groupSessions(), SessionGroup, ProfileList(), ProfileRow(), Props, RowProps (+18 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+7 more)

### Community 46 - "Community 46"
Cohesion: 0.10
Nodes (35): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, HANDOVER_START, ChatFiles, chatTitle() (+27 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (6): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PersistentDeckConfig

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (21): filterEntries(), PortAllocator, PortRange, recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup() (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (8): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore, dirs

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (26): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), clip() (+18 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (25): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+17 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (19): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+11 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (32): FlowStepper(), KeyForm(), button(), calls, click(), host, info(), manifest (+24 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (20): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, createAuth(), assertSecureBind() (+12 more)

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (23): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+15 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (23): NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SharingSection(), apply() (+15 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (24): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+16 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (11): agentMemory(), folderAt(), own(), AgentMemoryDeps, MemoryFolderActions, defined(), MemoryNoteActions, MemoryDeps (+3 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (13): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+5 more)

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (20): killTree(), codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex() (+12 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (24): socketUrl(), ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch() (+16 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (16): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, MemoryRelations(), FolderProps, NoteProps (+8 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (24): newestFirst(), ChatUsageCharts(), Usage, Audit, resourceCache, Status, Entry, ResourceHistoryDialog() (+16 more)

### Community 67 - "Community 67"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 68 - "Community 68"
Cohesion: 0.07
Nodes (10): SinkHost, Cache, UsageMeter, CacheWarning, cacheWarning(), now, ChatState, request() (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (8): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore, Effort

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (5): agentSecretTools(), createAgentTools(), phone(), self(), shown()

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (12): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), setup(), setup(), fakeSessions() (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (9): ExternalExecAuditEntry, ProcUsageReader, createAgentPort(), engine(), TemporaryFileCleaner, SystemAdapter, FileUsageHistoryStore, SqliteExternalExecAudit (+1 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (13): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AgentSetup, AuthCli (+5 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), closers (+9 more)

### Community 77 - "Community 77"
Cohesion: 0.15
Nodes (25): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+17 more)

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (15): RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles() (+7 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (21): openProfile(), named(), chatTree(), walk(), list, of(), show(), TreeRow (+13 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (8): ChatSender, Deps, MemoryPrompt, MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 83 - "Community 83"
Cohesion: 0.12
Nodes (10): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+2 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 85 - "Community 85"
Cohesion: 0.10
Nodes (20): ApprovalsBadge(), LoginScreen(), submit(), Mode, ChatTasks(), stop(), HeaderPopover(), Props (+12 more)

### Community 86 - "Community 86"
Cohesion: 0.11
Nodes (19): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message() (+11 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 89 - "Community 89"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 90 - "Community 90"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (14): exportTemplate(), indent(), NOTES, TemplateServiceDeps, setup(), TemplateStorePort, BUILTIN_IDS, BUILTIN_TEMPLATES (+6 more)

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (24): call(), Env, readEnv(), csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show() (+16 more)

### Community 93 - "Community 93"
Cohesion: 0.17
Nodes (9): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), ProfileStorePort, CreateProfileBody, Profile (+1 more)

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 97 - "Community 97"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 98 - "Community 98"
Cohesion: 0.09
Nodes (24): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+16 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

### Community 103 - "Community 103"
Cohesion: 0.15
Nodes (17): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+9 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (26): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+18 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.17
Nodes (19): Actor, OVERLOAD_LIMITS, OverloadSettings, restoreSettings(), within(), integerIn(), validateOverloadSettings(), DEFAULT_SCHEDULING_ALGORITHM (+11 more)

### Community 108 - "Community 108"
Cohesion: 0.08
Nodes (11): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+3 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (13): ApprovalDeps, SessionDirectory, worktreePathFor(), GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus() (+5 more)

### Community 110 - "Community 110"
Cohesion: 0.10
Nodes (8): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), createTaskService(), Deps, FakeProcess

### Community 111 - "Community 111"
Cohesion: 0.16
Nodes (11): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+3 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 114 - "Community 114"
Cohesion: 0.10
Nodes (8): PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, PhoneCapsTest, RollbackPolicyTest

### Community 116 - "Community 116"
Cohesion: 0.20
Nodes (5): gateOf(), ThermalSnapshot, ThermalExecutionGate, thermalRoutes(), registerOverloadTools()

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (9): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), acquireWakeLock(), listen(), Props (+1 more)

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (4): SignInService, Provider, LoginSupport, createSignIn()

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.19
Nodes (18): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 122 - "Community 122"
Cohesion: 0.14
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 123 - "Community 123"
Cohesion: 0.16
Nodes (13): resolveCwd(), defaultShell(), Env, pathKey(), prependToPath(), machinePath(), Outgoing, readPath() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 127 - "Community 127"
Cohesion: 0.11
Nodes (6): setup(), launcherWith(), state, createBuiltin(), createProviderRegistry(), PROVIDERS

### Community 128 - "Community 128"
Cohesion: 0.13
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryState, MemoryTree

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (15): ProviderContext, chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider() (+7 more)

### Community 131 - "Community 131"
Cohesion: 0.16
Nodes (8): ActiveBook, decrement(), buildSnapshot(), SnapshotInput, GateWaiter, HostLoad, nextLane(), readTemperature()

### Community 132 - "Community 132"
Cohesion: 0.23
Nodes (11): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+3 more)

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 136 - "Community 136"
Cohesion: 0.17
Nodes (11): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+3 more)

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (9): deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl(), sdkQuery(), create() (+1 more)

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.12
Nodes (18): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus (+10 more)

### Community 140 - "Community 140"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 141 - "Community 141"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 142 - "Community 142"
Cohesion: 0.12
Nodes (4): ChatCommandGate, turn(), TurnSlot, CommandGate

### Community 143 - "Community 143"
Cohesion: 0.17
Nodes (6): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema

### Community 144 - "Community 144"
Cohesion: 0.15
Nodes (8): TemplateService, HISTORY, profileBundles(), device(), work, walk(), ProfilesState, TemplateInfo

### Community 145 - "Community 145"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 146 - "Community 146"
Cohesion: 0.22
Nodes (7): invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 150 - "Community 150"
Cohesion: 0.11
Nodes (4): context(), setup(), FakeChild, service()

### Community 151 - "Community 151"
Cohesion: 0.18
Nodes (10): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), networks, text() (+2 more)

### Community 153 - "Community 153"
Cohesion: 0.15
Nodes (6): DeviceDeps, createDeviceTools(), terminal(), peer(), setup(), text()

### Community 155 - "Community 155"
Cohesion: 0.22
Nodes (5): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 156 - "Community 156"
Cohesion: 0.19
Nodes (5): ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 157 - "Community 157"
Cohesion: 0.24
Nodes (3): OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 158 - "Community 158"
Cohesion: 0.22
Nodes (11): command(), HELP, exists(), installSlashCommands(), fail(), ok(), parseArgs(), Parsed (+3 more)

### Community 159 - "Community 159"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (15): none, DeckNameSchema, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PairCodeBodySchema (+7 more)

### Community 161 - "Community 161"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 162 - "Community 162"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.14
Nodes (3): ChatWatchDeps, ORCHESTRATION_LIMITS, OrchestrationSessions

### Community 164 - "Community 164"
Cohesion: 0.34
Nodes (10): LiveCode(), formatCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 166 - "Community 166"
Cohesion: 0.17
Nodes (13): CreateProfileBodySchema, isHttpUrl(), ProfileBundleSchema, ProfileSchema, RenameProfileBodySchema, SetProfileSecretBodySchema, template, fieldVars() (+5 more)

### Community 168 - "Community 168"
Cohesion: 0.17
Nodes (12): ChatParams, ChatParamsSchema, toConfigPatch(), Message, Providers, Sessions, SETTINGS, CreateBody (+4 more)

### Community 169 - "Community 169"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 170 - "Community 170"
Cohesion: 0.16
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 172 - "Community 172"
Cohesion: 0.24
Nodes (7): firstText(), opencodeAccounts(), opencodeAuth(), v2, create(), binary(), env()

### Community 173 - "Community 173"
Cohesion: 0.23
Nodes (7): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer()

### Community 174 - "Community 174"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 178 - "Community 178"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 179 - "Community 179"
Cohesion: 0.22
Nodes (6): ChatService, shorten(), toInfo(), IdParams, ListQuery, SessionChat

### Community 180 - "Community 180"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 183 - "Community 183"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 184 - "Community 184"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 186 - "Community 186"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 191 - "Community 191"
Cohesion: 0.24
Nodes (9): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore (+1 more)

### Community 192 - "Community 192"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 193 - "Community 193"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 195 - "Community 195"
Cohesion: 0.23
Nodes (3): ChatViewers, liveServices(), ChatWatch

### Community 196 - "Community 196"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 197 - "Community 197"
Cohesion: 0.17
Nodes (11): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResult, McpReloadResultSchema, McpServerListSchema (+3 more)

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 200 - "Community 200"
Cohesion: 0.31
Nodes (6): runInstallCommand(), tail(), env, node(), runRtkCommand(), tokenSavingWiring()

### Community 201 - "Community 201"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 202 - "Community 202"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 203 - "Community 203"
Cohesion: 0.29
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 204 - "Community 204"
Cohesion: 0.27
Nodes (8): CATALOG, en, DEFAULT_LOCALE, translateNow(), Catalog, interpolate(), makeTranslator(), Params

### Community 205 - "Community 205"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 206 - "Community 206"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 208 - "Community 208"
Cohesion: 0.42
Nodes (6): formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 210 - "Community 210"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 212 - "Community 212"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 214 - "Community 214"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 216 - "Community 216"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 217 - "Community 217"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 220 - "Community 220"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 221 - "Community 221"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 222 - "Community 222"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 223 - "Community 223"
Cohesion: 0.39
Nodes (5): ChatOverloadSettings, EligibilityInput, isEligible(), inRange(), validateChatPatch()

### Community 226 - "Community 226"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 227 - "Community 227"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 228 - "Community 228"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 229 - "Community 229"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 231 - "Community 231"
Cohesion: 0.48
Nodes (4): readReleaseInfo(), ReleaseInfo, VersionDeps, versionRoutes()

### Community 233 - "Community 233"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 240 - "Community 240"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 243 - "Community 243"
Cohesion: 0.40
Nodes (3): RtkHooksDeps, Target, TARGETS

### Community 245 - "Community 245"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 246 - "Community 246"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 247 - "Community 247"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 249 - "Community 249"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 250 - "Community 250"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 251 - "Community 251"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 253 - "Community 253"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 255 - "Community 255"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-4648`, `DECK_HOST` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2041 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **65 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 13` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 30`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 68`, `Community 71`, `Community 72`, `Community 74`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 85`, `Community 87`, `Community 91`, `Community 92`, `Community 93`, `Community 97`, `Community 102`, `Community 103`, `Community 108`, `Community 109`, `Community 112`, `Community 116`, `Community 117`, `Community 119`, `Community 122`, `Community 123`, `Community 127`, `Community 128`, `Community 129`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 141`, `Community 142`, `Community 144`, `Community 145`, `Community 149`, `Community 150`, `Community 151`, `Community 153`, `Community 155`, `Community 156`, `Community 158`, `Community 159`, `Community 162`, `Community 164`, `Community 166`, `Community 169`, `Community 172`, `Community 174`, `Community 178`, `Community 180`, `Community 183`, `Community 184`, `Community 185`, `Community 186`, `Community 192`, `Community 193`, `Community 196`, `Community 200`, `Community 201`, `Community 202`, `Community 203`, `Community 204`, `Community 208`, `Community 216`, `Community 217`, `Community 220`, `Community 221`, `Community 226`, `Community 227`, `Community 228`, `Community 229`, `Community 233`, `Community 240`, `Community 244`, `Community 249`, `Community 254`, `Community 256`, `Community 257`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026405021282735735 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 2`, `Community 3`, `Community 132`, `Community 5`, `Community 12`, `Community 25`, `Community 28`, `Community 159`, `Community 164`, `Community 42`, `Community 44`, `Community 54`, `Community 185`, `Community 58`, `Community 186`, `Community 65`, `Community 66`, `Community 204`, `Community 208`, `Community 85`, `Community 86`, `Community 87`, `Community 97`, `Community 247`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03037188517761115 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 80` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 132`, `Community 5`, `Community 135`, `Community 138`, `Community 140`, `Community 141`, `Community 12`, `Community 25`, `Community 28`, `Community 159`, `Community 164`, `Community 42`, `Community 44`, `Community 174`, `Community 54`, `Community 56`, `Community 185`, `Community 58`, `Community 193`, `Community 65`, `Community 66`, `Community 196`, `Community 208`, `Community 85`, `Community 86`, `Community 87`, `Community 220`, `Community 97`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03293438587556235 - nodes in this community are weakly interconnected._