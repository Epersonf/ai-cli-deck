# Graph Report - ai-cli-deck  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7882 nodes · 22608 edges · 285 communities (206 shown, 79 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1175 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10e0e5fc`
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
- Community 283

## God Nodes (most connected - your core abstractions)
1. `vitest` - 361 edges
2. `useT()` - 278 edges
3. `react` - 174 edges
4. `invalid()` - 135 edges
5. `Session` - 131 edges
6. `Container` - 122 edges
7. `notFound()` - 113 edges
8. `createHarness()` - 94 edges
9. `Json` - 93 edges
10. `ChatEvent` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts

## Import Cycles
- None detected.

## Communities (285 total, 79 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (36): ChatBook, bookWith(), turn(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS (+28 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (71): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+63 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (70): fakePython(), ON, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), ReplyLinks, machinePath(), Outgoing (+62 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (72): Props, ChatPane(), Props, useReportViewing(), ChatTasks(), stop(), coarse(), Composer (+64 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (61): ChatHeader, FocusState, useMessageFocus, Props, ChatTarget, OriginTag(), ConfirmHost(), ConfirmRequest (+53 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (40): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+32 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (26): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+18 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (47): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+39 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (29): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory (+21 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (71): ChatService, shorten(), toInfo(), createApp(), LEVELS, logLevel(), serveStatic(), apps (+63 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (50): ChatLimitsDialog(), Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf() (+42 more)

### Community 11 - "Community 11"
Cohesion: 0.09
Nodes (31): AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions, Permission, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+23 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (45): TitlesState, useChatTitles, chatTree(), walk(), list, of(), show(), TreeRow (+37 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (45): guardedSink(), UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink() (+37 more)

### Community 14 - "Community 14"
Cohesion: 0.07
Nodes (46): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+38 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (40): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+32 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (46): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelRequest, DEVICE_ACTIONS, DeviceAction (+38 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (39): ClientRateLimiter, LoginThrottle, Window, WrongPasswordError, SecurityOptions, markClientRequest(), clientKey(), FORWARDED (+31 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (44): autoCompactId(), autoCompactOptions(), STEPS, useChat(), ComposerRow(), MicButton(), recordable(), ModelDropdown() (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (45): draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+37 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (27): resolveCwd(), startWakeSignal(), LuaPlugins, PluginInfo, PortAllocator, PortRange, SystemPort, createAgentPort() (+19 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (22): ApprovalService, worktreePathFor(), Open, PairingRequests, setup(), conflict(), DeckError, ErrorKind (+14 more)

### Community 22 - "Community 22"
Cohesion: 0.08
Nodes (27): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+19 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (22): InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), createClaudeDriver(), QueryFn (+14 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (19): SecureLink, viaSelf(), Head, Mux, StreamHandler, FakeLink, bridge(), PeerSocket (+11 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (22): fakePython(), ON, service(), dirs, folders, local, remote, folder() (+14 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (31): ChatParams, ChatParamsSchema, toConfigPatch(), PendingSecret, SecretBroker, invalid(), Entry, isFolder() (+23 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (24): registerNewProfile(), ProfileService, ProfileServiceDeps, removeProfile(), TemplateService, ProfileStorePort, HISTORY, profileBundles() (+16 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (23): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, runInstallCommand() (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (20): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, Skill (+12 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+16 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (19): AgentCapabilities, AgentRun, AgentSink, AgentSpec, RewindResult, claudeProjectDir(), AskOptions, ClaudePermissions (+11 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (21): Entry, ModelListing, killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityAuth(), AntigravityConfig (+13 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (26): isLoopback(), NetworkService, NetworkServiceDeps, PairingFlow, NetworkNode, deck(), NetworkStore, DeckNameSchema (+18 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (34): MemoryExplorer(), MemoryRelations(), treeKey(), briefingUsed(), buildTree(), build(), byName(), byTitle() (+26 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (21): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, TaskService, createTaskService() (+13 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (15): ChatRetry, memoryBriefing(), RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer (+7 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (15): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+7 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (13): walkBack(), chatReplay(), Origin, events, origin, ChatSnapshot, replay(), ChatPage (+5 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (24): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, OtpThrottle, setup(), base32Decode() (+16 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (27): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+19 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (25): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+17 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (20): base, reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial() (+12 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (16): UserInput, IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+8 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (31): AuthBanner(), Props, FlowStepper(), KeyForm(), button(), calls, click(), host (+23 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (16): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, answerQueries(), Beacon, broadcastTargets() (+8 more)

### Community 50 - "Community 50"
Cohesion: 0.14
Nodes (27): AgentTools, DeviceTools, isApkPath(), registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools() (+19 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (4): Env, Installer, PersistentDeckConfig, start()

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (12): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+4 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (27): runSetup(), terminalIo, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+19 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (23): setup(), exportTemplate(), indent(), NOTES, TemplateServiceDeps, addProfile(), ALIASES, configDir() (+15 more)

### Community 55 - "Community 55"
Cohesion: 0.05
Nodes (8): root, AppErrorBoundary, Props, State, host(), trackViewport(), Viewport, ViewportHost

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (4): PermissionAnswer, AntigravityRun, GrokRun, OpenCodeRun

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (25): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), ClaudeFailure (+17 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (30): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+22 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (6): SinkHost, UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (19): PluginContext, PluginInstallResult, PluginRuntime, stringEnv(), PluginArchive, pluginContext(), agentEnv(), loginEnv() (+11 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (24): Explorer, FilesPanel(), Props, clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout() (+16 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (27): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+19 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (16): dirs, createProfileService(), Deps, ensureHome(), Env, findExecutable(), ProviderStatusResolver, READY (+8 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (22): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), mcpServerRoutes(), NameParams, Params (+14 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (10): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema (+2 more)

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (20): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), tunnel(), tunnelSocket() (+12 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (24): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), FileViewer(), Props, TextBody() (+16 more)

### Community 71 - "Community 71"
Cohesion: 0.13
Nodes (17): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf() (+9 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 75 - "Community 75"
Cohesion: 0.08
Nodes (26): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AgentSetup, AgentKind, AutoCompactSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema (+18 more)

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (11): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+3 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (11): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, networks (+3 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (24): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+16 more)

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.12
Nodes (3): appendLog(), DeckNotification, DeckService

### Community 84 - "Community 84"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 85 - "Community 85"
Cohesion: 0.13
Nodes (4): turn(), ThermalExecutionGate, Waiter, registerOverloadTools()

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (18): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecRouteDeps, externalExecRoutes(), makeApp(), servers, IdParams (+10 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (8): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, AutoCompact

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (14): MessageList(), Props, { rowRender }, OlderButton(), Props, show(), Older, useFocusMessage() (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (25): OpenChatButton(), show(), ChatInput, json(), Made, orchestrationTarget(), Sent, Permission (+17 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AuthCli, LoginChild, LoginKind (+1 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 99 - "Community 99"
Cohesion: 0.14
Nodes (13): RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles() (+5 more)

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (12): MemoryBranch(), Props, View, DRAG_TYPE, FolderRow(), NoteProps, NoteRow(), FolderNode (+4 more)

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (18): newestFirst(), Audit, resourceCache, Status, Entry, ResourceHistoryDialog(), Audit, INITIAL (+10 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (9): LuaScriptPort, fengari, FengariApi, LuaLibraries, LuaScriptSandbox, LuaState, OpenLibrary, connect() (+1 more)

### Community 104 - "Community 104"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (15): AIClientConnection(), copy(), copyCurrentToken(), delayed(), refresh(), ClientStatus, LinkStatus, AIClientLogDialog() (+7 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (16): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal() (+8 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (3): LuaPluginRecord, LuaPluginStorePort, FileLuaPluginStore

### Community 109 - "Community 109"
Cohesion: 0.09
Nodes (6): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginHooks, LoginSupport

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (15): Attachment, MessageOrigin, MessageRow, Props, seconds(), messageTime(), Props, UserMessage() (+7 more)

### Community 111 - "Community 111"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (19): guard(), TestForgetAccountRemovesIdentityButNotPeerData(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener() (+11 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (5): BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore, dirs

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (7): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), OpenChatBody

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (7): chatLabel(), createWebhook(), setup(), WebhookService, JsonWebhookStore, WebhookSettings, WebhookSettingsSchema

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (13): filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, FilesPort, FileContentSchema, FileEntry (+5 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.17
Nodes (3): AgentLauncher, LauncherDeps, ProviderContext

### Community 121 - "Community 121"
Cohesion: 0.20
Nodes (11): ChatOrchestration, setup(), many(), setup(), setup(), setup(), fakeSessions(), sessionOf() (+3 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (7): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess, FakeProcessPort

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (11): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver (+3 more)

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (7): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), Props, GitChange, GitDiff

### Community 127 - "Community 127"
Cohesion: 0.20
Nodes (5): TailnetLinkStatus, TailscaleStatus, aiClientTokenRoutes(), app(), DEFAULT_PEER_PORT

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (17): ToolGlyph(), EntryIcon(), KINDS, Props, SearchIcon(), TerminalIcon(), MessageIcon(), FileIcon() (+9 more)

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (14): EMPTY, McpAddDialog(), save(), McpDialog(), run(), message(), claude, codex (+6 more)

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (6): customProfile(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 133 - "Community 133"
Cohesion: 0.21
Nodes (5): SignInFlows, SignInService, signInRoutes(), idOf(), SignInFlow

### Community 135 - "Community 135"
Cohesion: 0.10
Nodes (18): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, ProviderPluginManifestSchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema (+10 more)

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
Nodes (6): MemoryStorePort, JsonMemoryStore, Props, MemoryState, MemoryScope, MemoryTree

### Community 140 - "Community 140"
Cohesion: 0.13
Nodes (14): NoteHeader, NoteHeaderSchema, IdParams, RelatedQuery, TreeQuery, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema (+6 more)

### Community 141 - "Community 141"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 142 - "Community 142"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 145 - "Community 145"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 146 - "Community 146"
Cohesion: 0.19
Nodes (12): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+4 more)

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 149 - "Community 149"
Cohesion: 0.14
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.18
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (14): script, isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT, BLOCKS (+6 more)

### Community 153 - "Community 153"
Cohesion: 0.26
Nodes (12): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), submit() (+4 more)

### Community 155 - "Community 155"
Cohesion: 0.22
Nodes (12): AgentMemoryTools, findPath(), folderPath(), subtree(), ensurePath(), importInto(), ImportJob, importRequest() (+4 more)

### Community 156 - "Community 156"
Cohesion: 0.20
Nodes (9): RESTORE, GitOutput, GitRun, runGit(), newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ() (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.24
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.17
Nodes (12): Origin, planRewind(), replayPrompt(), RewindPlan, RewindRequest, clip(), header(), sections() (+4 more)

### Community 159 - "Community 159"
Cohesion: 0.21
Nodes (7): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, ChatFiles, FakeChatReader

### Community 160 - "Community 160"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 161 - "Community 161"
Cohesion: 0.23
Nodes (4): GitReviewService, gitRoutes(), id(), GitReview

### Community 162 - "Community 162"
Cohesion: 0.22
Nodes (9): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), parseClientMessage(), ServerMessage (+1 more)

### Community 163 - "Community 163"
Cohesion: 0.24
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 164 - "Community 164"
Cohesion: 0.21
Nodes (11): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+3 more)

### Community 167 - "Community 167"
Cohesion: 0.22
Nodes (13): DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter(), SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS, SchedulingAlgorithm, ChatOverloadSettings (+5 more)

### Community 168 - "Community 168"
Cohesion: 0.27
Nodes (4): entry(), setup(), WorkspaceService, workspaceRoutes()

### Community 169 - "Community 169"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 170 - "Community 170"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 173 - "Community 173"
Cohesion: 0.22
Nodes (7): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 174 - "Community 174"
Cohesion: 0.22
Nodes (5): deepseekCredits(), create(), sdkQuery(), create(), binary()

### Community 176 - "Community 176"
Cohesion: 0.13
Nodes (12): chatApi, CHAT_ID, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema, OpenChatBodySchema (+4 more)

### Community 179 - "Community 179"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 180 - "Community 180"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 185 - "Community 185"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 186 - "Community 186"
Cohesion: 0.26
Nodes (3): agentMemory(), folderAt(), own()

### Community 188 - "Community 188"
Cohesion: 0.24
Nodes (11): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+3 more)

### Community 190 - "Community 190"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 192 - "Community 192"
Cohesion: 0.36
Nodes (9): fold(), foldMapped(), matchesQuery(), wordsOf(), DeepLimits, DeepMatch, deepSearch(), excerptOf() (+1 more)

### Community 194 - "Community 194"
Cohesion: 0.29
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 195 - "Community 195"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 196 - "Community 196"
Cohesion: 0.30
Nodes (8): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState, ChevronIcon()

### Community 197 - "Community 197"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.31
Nodes (7): ChatList, ChatSummary, DeepFound, DeepList, ListOptions, DeepResult, ORCHESTRATION_LIMITS

### Community 201 - "Community 201"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 202 - "Community 202"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 203 - "Community 203"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 204 - "Community 204"
Cohesion: 0.35
Nodes (9): socketUrl(), getToken(), sessionSocketUrl(), memoryPush(), openEventsSocket(), connect(), wake(), url() (+1 more)

### Community 205 - "Community 205"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 206 - "Community 206"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (4): openLongChat(), turn(), FakeChatLog, HarnessOptions

### Community 210 - "Community 210"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 211 - "Community 211"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 214 - "Community 214"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 215 - "Community 215"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 216 - "Community 216"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 218 - "Community 218"
Cohesion: 0.47
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 220 - "Community 220"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 221 - "Community 221"
Cohesion: 0.25
Nodes (7): ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, EVENTS_WS_PATH, PushMessageSchema

### Community 222 - "Community 222"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 225 - "Community 225"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 227 - "Community 227"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 231 - "Community 231"
Cohesion: 0.38
Nodes (3): setup(), TEMPLATE_SKELETON, IdParams

### Community 232 - "Community 232"
Cohesion: 0.43
Nodes (5): ExternalShellOptions, killTree(), retain(), runExternalShell(), options

### Community 235 - "Community 235"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 237 - "Community 237"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 242 - "Community 242"
Cohesion: 0.33
Nodes (5): API_PREFIX, DEFAULT_PORT_RANGE, DEFAULT_SERVER_PORT, MCP_PATH, WS_PATH

### Community 243 - "Community 243"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 246 - "Community 246"
Cohesion: 0.50
Nodes (3): aiClientAuthorized(), hash, token

### Community 247 - "Community 247"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 251 - "Community 251"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 252 - "Community 252"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 253 - "Community 253"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 254 - "Community 254"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 256 - "Community 256"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 262 - "Community 262"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1975 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **79 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 22` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 65`, `Community 68`, `Community 70`, `Community 71`, `Community 72`, `Community 75`, `Community 76`, `Community 77`, `Community 80`, `Community 82`, `Community 85`, `Community 86`, `Community 90`, `Community 91`, `Community 96`, `Community 99`, `Community 101`, `Community 103`, `Community 105`, `Community 110`, `Community 113`, `Community 115`, `Community 116`, `Community 117`, `Community 118`, `Community 121`, `Community 123`, `Community 128`, `Community 129`, `Community 132`, `Community 135`, `Community 140`, `Community 141`, `Community 144`, `Community 148`, `Community 149`, `Community 150`, `Community 151`, `Community 153`, `Community 156`, `Community 157`, `Community 158`, `Community 160`, `Community 162`, `Community 163`, `Community 164`, `Community 168`, `Community 169`, `Community 173`, `Community 179`, `Community 180`, `Community 181`, `Community 192`, `Community 194`, `Community 195`, `Community 196`, `Community 201`, `Community 203`, `Community 207`, `Community 210`, `Community 216`, `Community 218`, `Community 220`, `Community 225`, `Community 227`, `Community 231`, `Community 232`, `Community 236`, `Community 237`, `Community 238`, `Community 243`, `Community 245`, `Community 246`, `Community 251`, `Community 252`, `Community 258`, `Community 263`, `Community 266`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03125228185469149 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 10` to `Community 1`, `Community 129`, `Community 3`, `Community 4`, `Community 7`, `Community 12`, `Community 15`, `Community 18`, `Community 19`, `Community 146`, `Community 153`, `Community 164`, `Community 36`, `Community 45`, `Community 48`, `Community 59`, `Community 188`, `Community 62`, `Community 63`, `Community 196`, `Community 70`, `Community 82`, `Community 90`, `Community 218`, `Community 91`, `Community 226`, `Community 100`, `Community 101`, `Community 105`, `Community 110`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03217247097844113 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 129`, `Community 3`, `Community 4`, `Community 7`, `Community 138`, `Community 10`, `Community 12`, `Community 141`, `Community 142`, `Community 15`, `Community 18`, `Community 19`, `Community 146`, `Community 153`, `Community 163`, `Community 164`, `Community 36`, `Community 44`, `Community 45`, `Community 48`, `Community 55`, `Community 59`, `Community 188`, `Community 62`, `Community 63`, `Community 196`, `Community 70`, `Community 82`, `Community 211`, `Community 90`, `Community 218`, `Community 220`, `Community 100`, `Community 101`, `Community 105`, `Community 110`, `Community 238`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0375484496124031 - nodes in this community are weakly interconnected._