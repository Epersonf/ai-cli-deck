# Graph Report - ai-cli-deck-3  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7903 nodes · 22710 edges · 279 communities (206 shown, 73 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1182 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `78a51da4`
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
- Community 261
- Community 262
- Community 277

## God Nodes (most connected - your core abstractions)
1. `vitest` - 365 edges
2. `useT()` - 278 edges
3. `react` - 176 edges
4. `invalid()` - 135 edges
5. `Session` - 131 edges
6. `Container` - 124 edges
7. `notFound()` - 113 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `ChatEvent` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (279 total, 73 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (101): ChatHeader, ChatPane(), Props, useReportViewing(), useChat(), ChatTasks(), stop(), coarse() (+93 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (79): ChatLimitsDialog(), Limits, { global, chat }, Props, SendChoice, SteerDialog(), show(), DevicesDialog() (+71 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (67): SendProfileState, useSendProfile, Tool(), ToolProps, TreeTools(), ImportDialog(), branch(), flip() (+59 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (58): filterEntries(), MemorySource, Ask, PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup() (+50 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (37): ON, dirs, ExternalClientTokenService, ExternalClientTokenStore, ExternalExecAuditEntry, createAuth(), createOtp(), JsonAuthStore (+29 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (51): App(), Dialog, LoginScreen(), Mode, MessageOrigin, AppBridge, DeckWindow, useChatNotifications() (+43 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (33): locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+25 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (31): AgentToolsDeps, AgentToolsService, fakePython(), service(), service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture() (+23 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (51): ModePlates(), attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+43 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (40): draftOf(), DraftState, useDraft, useDraftText(), ConfirmDelete(), Props, Props, isTop() (+32 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (37): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), IdleTimer (+29 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (31): fakeQuery(), InputChannel, claudeProjectDir(), withIdleQuery(), Window, WINDOWS, claudeModels(), spec (+23 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (23): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Entry (+15 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (47): fakePython(), ON, ChatParams, ChatParamsSchema, toConfigPatch(), toInfo(), put(), service() (+39 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (52): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+44 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (21): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), removeProfile(), RuntimeFactory, SessionEdits (+13 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (38): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), PendingSecret, SecretBroker (+30 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (42): AgentSink, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), sink(), claude() (+34 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (45): ACCEPT, MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+37 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (53): machinePath(), writePath(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes() (+45 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (42): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+34 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (27): launcherWith(), state, talked(), later, talked(), theChat, Queue, setup() (+19 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (34): chatSupport(), defaultChatHome(), dirs, withPlugin(), read(), readLegacyKey(), readSecret(), writeSecret() (+26 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (31): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), ALIASES, parseProfileArgs() (+23 more)

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (20): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+12 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (17): SessionDirectory, ChatSessions, ChatWatchDeps, OrchestrationSessions, CreateOptions, WorkspaceDeps, SessionStorePort, Deps (+9 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (33): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin (+25 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (14): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+6 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (34): FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host, info() (+26 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (32): openProfile(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, ArchivedChats() (+24 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (33): onActivity(), SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest (+25 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+14 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (34): ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle() (+26 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (36): ClientRateLimiter, digest(), safeEqual(), SecurityOptions, aiClientAuthorized(), hash, token, isClientRequest() (+28 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (29): killTree(), CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml(), resolveCodex() (+21 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (9): LuaPlugins, LuaScriptPort, fengari, FengariApi, LuaApi, LuaLibraries, LuaScriptSandbox, LuaState (+1 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (22): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), addProfile(), configDir(), ProfileStorePort, HISTORY (+14 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (19): RtkHooks, RtkHooksDeps, Target, TARGETS, runInstallCommand(), tail(), env, node() (+11 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (18): Activity, ActivityTracker, clip(), summaryOf(), setup(), bookWith(), turn(), ChatSettle (+10 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (20): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+12 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (6): guardedSink(), AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (12): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, SignInService, AuthCli (+4 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (17): UserInput, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+9 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (23): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, newFileDiff() (+15 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+4 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (32): MemoryExplorer(), DRAG_TYPE, treeKey(), briefingUsed(), buildTree(), build(), byName(), byTitle() (+24 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (11): ChatBook, ChatSettings, ModelSource, RunState, RetryPersistence, Controls, runtimeControls(), RuntimeDeps (+3 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (17): Mux, text(), bridge(), PeerSocket, Headers, TunnelRequest, tunnelRequest(), tunnelSocket() (+9 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (19): NetworkService, PairingFlow, NetworkNode, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices() (+11 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (14): RewindRequest, AgentCapabilities, AgentRun, AgentSpec, PermissionAnswer, RewindResult, AskOptions, ClaudePermissions (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (4): Env, Installer, PersistentDeckConfig, start()

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (18): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+10 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (19): DesktopUpdateService, Launch, GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo() (+11 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (23): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+15 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (4): ChatRuntime, ChatSender, Deps, MemoryPrompt

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (27): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+19 more)

### Community 59 - "Community 59"
Cohesion: 0.14
Nodes (26): AgentTools, isApkPath(), PHONE_READINGS, PhoneReading, registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool() (+18 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 61 - "Community 61"
Cohesion: 0.06
Nodes (31): Params, ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams (+23 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (8): MessageQueue, Queued, TurnRunner, begin(), ImageInput, ChatOrigin, ChatOriginSchema, McpReloadResult

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (21): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (22): runSetup(), PluginRuntime, script, collectEntries(), walk(), zipStream(), inspectPluginArchive(), PluginArchive (+14 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (10): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+2 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 67 - "Community 67"
Cohesion: 0.07
Nodes (16): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), closers (+8 more)

### Community 68 - "Community 68"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (13): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+5 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (5): agentSecretTools(), createAgentTools(), phone(), self(), shown()

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (27): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), SecretView() (+19 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (20): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+12 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (21): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+13 more)

### Community 75 - "Community 75"
Cohesion: 0.14
Nodes (24): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+16 more)

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (11): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+3 more)

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (18): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+10 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (8): PluginContext, create(), binary(), setup(), create(), command(), create(), binary()

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (3): appendLog(), DeckNotification, DeckService

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 89 - "Community 89"
Cohesion: 0.14
Nodes (5): turn(), ThermalExecutionGate, Waiter, thermalRoutes(), registerOverloadTools()

### Community 90 - "Community 90"
Cohesion: 0.11
Nodes (13): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+5 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 92 - "Community 92"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (8): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, opencodeModels()

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (20): newestFirst(), Audit, resourceCache, Status, Entry, ResourceHistoryDialog(), { status, entries }, Audit (+12 more)

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (20): celsius(), fs, hostTemperatureC(), SensorFs, DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter() (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (11): seeded(), setup(), setup(), createMachine(), SecretEnvWriter, setup(), connect(), setupAgents() (+3 more)

### Community 99 - "Community 99"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore (+1 more)

### Community 100 - "Community 100"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemoryService, Props, MemoryState, CreateMemoryBody, MemoryScope

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (14): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, MemoryRelations(), FolderNode, RootNode (+6 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.13
Nodes (17): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, sessionRange(), useSessionSelection, SessionSelectionToolbar(), apply() (+9 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (26): typescript@^6.0.3, devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15 (+18 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (4): ActivityMonitor, DesktopApplication, ReleaseUpdater, WindowController

### Community 112 - "Community 112"
Cohesion: 0.08
Nodes (7): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginHooks, LoginSupport, UsageCredit

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (11): claudeCommand(), claudeLimits(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl() (+3 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, main (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.13
Nodes (14): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), PluginAuthentication, PluginInstallResult (+6 more)

### Community 117 - "Community 117"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (20): ImageInputSchema, ModelChoiceSchema, PartialSchema, QueuedMessageSchema, AssistantImageEventSchema, ChatEventSchema, ChatMessageOriginSchema, ClientMessageSchema (+12 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (7): setup(), customProfile(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 121 - "Community 121"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (19): OpenChatButton(), show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard() (+11 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (12): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+4 more)

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (18): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+10 more)

### Community 127 - "Community 127"
Cohesion: 0.14
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.15
Nodes (13): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), wsPeerSocket(), escape(), innerPath() (+5 more)

### Community 130 - "Community 130"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 134 - "Community 134"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (10): AGENT_GUIDE, agentGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create() (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (14): LiveCode(), CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+6 more)

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.10
Nodes (18): NetworkStore, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatus, NetworkStatusSchema (+10 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (8): GitReviewService, aiClientApiRoutes(), aiClientWorkspaceRoutes(), FileQuery, IdParams, TreeQuery, gitRoutes(), id()

### Community 142 - "Community 142"
Cohesion: 0.13
Nodes (6): isLoopback(), NetworkServiceDeps, Open, PairingRequests, setup(), PairingRequest

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 145 - "Community 145"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (15): fsDirRoutes(), Query, IdParams, signInRoutes(), idOf(), app(), service(), AuthInfoSchema (+7 more)

### Community 147 - "Community 147"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 153 - "Community 153"
Cohesion: 0.20
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 155 - "Community 155"
Cohesion: 0.18
Nodes (4): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 156 - "Community 156"
Cohesion: 0.18
Nodes (3): MemoryEmbedder, reject(), RESPONSE

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), useActiveSession(), Bell(), Props (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.23
Nodes (5): PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, FileLuaPluginStore

### Community 159 - "Community 159"
Cohesion: 0.20
Nodes (4): QueueStore, FileQueueStore, MemoryQueueStore, QueuedMessage

### Community 160 - "Community 160"
Cohesion: 0.19
Nodes (9): Block, focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Props, Older (+1 more)

### Community 162 - "Community 162"
Cohesion: 0.19
Nodes (10): MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX, authFailed(), isAuthText(), stripAuth() (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 164 - "Community 164"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 166 - "Community 166"
Cohesion: 0.13
Nodes (3): context(), FakeChild, ProviderInfoSchema

### Community 167 - "Community 167"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 169 - "Community 169"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 174 - "Community 174"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 175 - "Community 175"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 177 - "Community 177"
Cohesion: 0.25
Nodes (7): defaultShell(), Env, pathKey(), prependToPath(), killTree(), runShell(), ShellOptions

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 179 - "Community 179"
Cohesion: 0.15
Nodes (12): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema (+4 more)

### Community 181 - "Community 181"
Cohesion: 0.28
Nodes (3): agentMemory(), folderAt(), own()

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (4): startWakeSignal(), PortAllocator, SystemAdapter, startServer()

### Community 184 - "Community 184"
Cohesion: 0.21
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 187 - "Community 187"
Cohesion: 0.23
Nodes (8): PREFS, BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 191 - "Community 191"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 192 - "Community 192"
Cohesion: 0.23
Nodes (4): ReplyLinks, Body, Params, setup()

### Community 193 - "Community 193"
Cohesion: 0.29
Nodes (9): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+1 more)

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 196 - "Community 196"
Cohesion: 0.20
Nodes (9): AgentSetup, Message, Providers, Sessions, SETTINGS, AgentKind, EffortSchema, AGENT_EFFORTS (+1 more)

### Community 197 - "Community 197"
Cohesion: 0.31
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 198 - "Community 198"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 199 - "Community 199"
Cohesion: 0.29
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 200 - "Community 200"
Cohesion: 0.27
Nodes (8): CATALOG, en, DEFAULT_LOCALE, translateNow(), Catalog, interpolate(), makeTranslator(), Params

### Community 201 - "Community 201"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 202 - "Community 202"
Cohesion: 0.29
Nodes (3): TailnetRoute, firstOf(), LinkPoolDeps

### Community 203 - "Community 203"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 204 - "Community 204"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 205 - "Community 205"
Cohesion: 0.36
Nodes (8): ToolGlyph(), ToolKind, SearchIcon(), TerminalIcon(), MessageIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 206 - "Community 206"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 208 - "Community 208"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 210 - "Community 210"
Cohesion: 0.47
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 213 - "Community 213"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 214 - "Community 214"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 215 - "Community 215"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 216 - "Community 216"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 218 - "Community 218"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 221 - "Community 221"
Cohesion: 0.43
Nodes (4): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 222 - "Community 222"
Cohesion: 0.39
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 223 - "Community 223"
Cohesion: 0.36
Nodes (6): ChatState, ChatTask, runningCount(), TaskEvent, tasksFrom(), upsertTask()

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 225 - "Community 225"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 226 - "Community 226"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 227 - "Community 227"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 228 - "Community 228"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 229 - "Community 229"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 236 - "Community 236"
Cohesion: 0.40
Nodes (4): OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 241 - "Community 241"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 242 - "Community 242"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 245 - "Community 245"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 248 - "Community 248"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 249 - "Community 249"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 250 - "Community 250"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 252 - "Community 252"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 257 - "Community 257"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1972 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 21` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 23`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 51`, `Community 52`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 70`, `Community 73`, `Community 74`, `Community 75`, `Community 78`, `Community 79`, `Community 80`, `Community 81`, `Community 83`, `Community 86`, `Community 89`, `Community 90`, `Community 91`, `Community 92`, `Community 95`, `Community 97`, `Community 98`, `Community 99`, `Community 100`, `Community 105`, `Community 108`, `Community 109`, `Community 113`, `Community 115`, `Community 116`, `Community 117`, `Community 118`, `Community 120`, `Community 122`, `Community 125`, `Community 127`, `Community 136`, `Community 137`, `Community 138`, `Community 140`, `Community 142`, `Community 143`, `Community 146`, `Community 151`, `Community 155`, `Community 158`, `Community 160`, `Community 162`, `Community 163`, `Community 166`, `Community 174`, `Community 175`, `Community 176`, `Community 177`, `Community 178`, `Community 185`, `Community 186`, `Community 187`, `Community 190`, `Community 191`, `Community 192`, `Community 197`, `Community 198`, `Community 199`, `Community 200`, `Community 203`, `Community 210`, `Community 213`, `Community 214`, `Community 215`, `Community 221`, `Community 222`, `Community 223`, `Community 224`, `Community 225`, `Community 226`, `Community 227`, `Community 228`, `Community 229`, `Community 237`, `Community 243`, `Community 248`, `Community 255`, `Community 258`, `Community 260`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.028138974888200895 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 26` to `Community 0`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 12`, `Community 15`, `Community 19`, `Community 21`, `Community 25`, `Community 27`, `Community 29`, `Community 31`, `Community 34`, `Community 40`, `Community 41`, `Community 46`, `Community 179`, `Community 193`, `Community 66`, `Community 196`, `Community 209`, `Community 91`, `Community 92`, `Community 108`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03067270826071802 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 2`, `Community 5`, `Community 8`, `Community 137`, `Community 9`, `Community 14`, `Community 18`, `Community 157`, `Community 30`, `Community 31`, `Community 32`, `Community 162`, `Community 163`, `Community 48`, `Community 187`, `Community 72`, `Community 200`, `Community 210`, `Community 86`, `Community 222`, `Community 95`, `Community 100`, `Community 105`, `Community 108`, `Community 241`, `Community 122`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03523734709909101 - nodes in this community are weakly interconnected._