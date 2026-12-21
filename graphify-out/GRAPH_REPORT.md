# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7345 nodes · 21181 edges · 266 communities (192 shown, 74 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1050 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `31c9b0dd`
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
- Community 245
- Community 246
- Community 247
- Community 248
- Community 250
- Community 264

## God Nodes (most connected - your core abstractions)
1. `vitest` - 333 edges
2. `useT()` - 266 edges
3. `react` - 167 edges
4. `Session` - 131 edges
5. `invalid()` - 126 edges
6. `Container` - 115 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `ChatEvent` - 91 edges
10. `createHarness()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts

## Import Cycles
- None detected.

## Communities (266 total, 74 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (48): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer() (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (96): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+88 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (83): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), ChatHeader, OriginTag(), ImportDialog(), branch() (+75 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (53): AgentConfig, UserInput, killTree(), locate(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList() (+45 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (99): fakePython(), ON, put(), ProfileBundles, ProviderStatusInfo, Container, createApp(), LEVELS (+91 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (52): AgentMemoryTools, AgentToolsDeps, ApprovalService, worktreePathFor(), existingDir(), resolveCwd(), GraphifyDeps, PIP_TIMEOUT_MS (+44 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (61): ChatPane(), Props, useReportViewing(), coarse(), Composer, Props, host, Parent() (+53 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (53): ConfirmRequest, ConfirmState, useConfirm, DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props (+45 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (34): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+26 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (55): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink(), claude() (+47 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (16): guardedSink(), AgentCapabilities, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityRun, AskOptions (+8 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (23): SessionDirectory, ChatSessions, newSession(), Origin, FactoryDeps, RuntimeFactory, SessionEdits, SessionManager (+15 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (53): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+45 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (34): agentMemory(), folderAt(), own(), memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder() (+26 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (33): fakePython(), ON, service(), dirs, folders, local, remote, RawFileEntry (+25 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (37): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), AppTurn (+29 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (45): LoginThrottle, Window, MuseRateLimiter, WrongPasswordError, SecurityOptions, clientKey(), FORWARDED, hostnameOf() (+37 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (17): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelCatalog (+9 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (46): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+38 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (47): eventsToTurns(), chatReplay(), Origin, events, origin, Origin, replayPrompt(), RewindPlan (+39 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (28): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+20 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (38): MachinePort, killTree(), runShell(), ShellOptions, DeviceRequest, jsonCall(), jsonOf(), DEVICE_ACTIONS (+30 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (36): PREFS, SaverSection(), SettingsDialog(), reason(), open(), STATUS, WebhookDialog(), test() (+28 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (16): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+8 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (42): yaml@^2.9.1, RtkHooksDeps, Target, TARGETS, NoteHeader, NoteHeaderSchema, IdParams, RelatedQuery (+34 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (28): ApprovalDeps, filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+20 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (31): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), useLayout, BackWindow (+23 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (18): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+10 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (35): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+27 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, HomeWidgets

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (24): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch() (+16 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (20): startWakeSignal(), PortAllocator, ChatFilesPort, SystemPort, createAgentPort(), engine(), createAuth(), ChatFiles (+12 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (25): PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, digest(), safeEqual() (+17 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, MemoryRagService, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort (+4 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (21): parse(), text(), viaLink(), viaSelf(), Mux, text(), bridge(), PeerSocket (+13 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (34): ChatTasks(), stop(), HeaderPopover(), Props, FlowStepper(), KeyForm(), LoginStartButton(), button() (+26 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (5): main(), newManager(), TestProxyBlocksLoopbackOnlyAgentRoutes(), stringValue(), manager

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (21): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), addProfile(), ALIASES, configDir(), parseProfileArgs() (+13 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (29): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, MessageRow, Props (+21 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (22): PluginRuntime, runInstallCommand(), env, node(), runRtkCommand(), dirs, withPlugin(), createProfileService() (+14 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (30): forkChoices(), list, ForkDialog(), ForkHost(), useFork, AIClientConnection(), copy(), copyCurrentToken() (+22 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (31): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+23 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, PhonePort, ProcessHandle (+8 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (4): DeckService, Env, Installer, PersistentDeckConfig

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (22): NetworkService, NetworkNode, NetworkStore, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema (+14 more)

### Community 47 - "Community 47"
Cohesion: 0.13
Nodes (28): AgentTools, DeviceActionShape, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool() (+20 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (31): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+23 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (31): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, profile() (+23 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (25): MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE (+17 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (14): AGENT_GUIDE, agentGuide(), create(), binary(), create(), binary(), firstText(), opencodeAccounts() (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 56 - "Community 56"
Cohesion: 0.11
Nodes (13): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatWatch, setup(), setup() (+5 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (24): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), RISKY, BarState (+16 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (22): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parentOf() (+14 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (3): DeckBridge, NotifyReplyReceiver, start()

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (28): OpenChatButton(), Props, show(), ChatInput, ChatTarget, json(), Made, orchestrationTarget() (+20 more)

### Community 61 - "Community 61"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (19): codexGuide(), codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex() (+11 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (27): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+19 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (10): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), ChatWatchDeps, OrchestrationSessions, CreateOptions (+2 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (14): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, script, BUILTIN_PLUGIN_ROOT (+6 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (11): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+3 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (12): dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (17): Entry, ModelListing, claudeCommand(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+9 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (16): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+8 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (7): BoardDeps, Entry, TaskBoard, TaskService, setupTasks(), TasksState, Task

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (16): exportTemplate(), indent(), NOTES, TemplateService, setup(), HISTORY, profileBundles(), device() (+8 more)

### Community 77 - "Community 77"
Cohesion: 0.10
Nodes (14): fromReplay(), EMPTY, config, config, useChat(), useChats, olderBlocks(), runningCount() (+6 more)

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (8): ListenerHandlers, listenForPeers(), tunnel(), memoryWires(), make(), Wire, wsWire(), ws

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (30): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+22 more)

### Community 82 - "Community 82"
Cohesion: 0.14
Nodes (18): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+10 more)

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (12): setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema, WebhookStatus (+4 more)

### Community 84 - "Community 84"
Cohesion: 0.12
Nodes (5): Active, SignInFlows, SignInService, Provider, SignInFlow

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.14
Nodes (16): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+8 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.14
Nodes (11): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+3 more)

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (8): Queued, QueueStore, FileQueueStore, FileSchema, HarnessOptions, MemoryQueueStore, QueuedMessage, ChatOrigin

### Community 93 - "Community 93"
Cohesion: 0.11
Nodes (7): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, PairedWith, PairingAsk

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 95 - "Community 95"
Cohesion: 0.19
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (8): launcherWith(), state, customProfile(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 98 - "Community 98"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 101 - "Community 101"
Cohesion: 0.17
Nodes (8): applyMemoryRequest(), folder(), createMachine(), SecretEnvWriter, setup(), connect(), setupAgents(), memoryAccess()

### Community 102 - "Community 102"
Cohesion: 0.19
Nodes (11): RelatedMemory, MemoryBranch(), Props, View, MemoryRelations(), FolderNode, RootNode, EMPTY (+3 more)

### Community 103 - "Community 103"
Cohesion: 0.15
Nodes (13): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), wsPeerSocket(), escape(), innerPath() (+5 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (13): socketUrl(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket(), connect() (+5 more)

### Community 105 - "Community 105"
Cohesion: 0.18
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, AgentKind (+1 more)

### Community 107 - "Community 107"
Cohesion: 0.18
Nodes (15): buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders(), walk() (+7 more)

### Community 108 - "Community 108"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 110 - "Community 110"
Cohesion: 0.20
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 113 - "Community 113"
Cohesion: 0.10
Nodes (10): configOptions, send(), update(), args, configOptions, send(), update(), server (+2 more)

### Community 114 - "Community 114"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (15): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema (+7 more)

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (9): JsonAgentToolsStore, times, AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema (+1 more)

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (4): MuseTokenService, MuseTokenStore, FileMuseTokenStore, directories

### Community 119 - "Community 119"
Cohesion: 0.34
Nodes (15): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+7 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+9 more)

### Community 122 - "Community 122"
Cohesion: 0.19
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 123 - "Community 123"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 125 - "Community 125"
Cohesion: 0.19
Nodes (6): McpServers, toSdk(), view(), Props, McpServer, McpServerView

### Community 127 - "Community 127"
Cohesion: 0.20
Nodes (13): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+5 more)

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (8): Block, MessageList(), Props, { rowRender }, OlderButton(), Props, show(), useStickToBottom()

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (9): MemoryExplorer(), Props, DRAG_TYPE, briefingUsed(), NamePrompt(), Props, NoteEditor(), Props (+1 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 132 - "Community 132"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (11): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, ChatState (+3 more)

### Community 135 - "Community 135"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 138 - "Community 138"
Cohesion: 0.17
Nodes (3): NetworkServiceDeps, PairingRequests, setup()

### Community 139 - "Community 139"
Cohesion: 0.20
Nodes (6): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 140 - "Community 140"
Cohesion: 0.21
Nodes (7): npmHelp(), SetupIo, setupProvider(), claude, Props, ProviderPicker(), setupSpecFor()

### Community 141 - "Community 141"
Cohesion: 0.21
Nodes (11): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+3 more)

### Community 142 - "Community 142"
Cohesion: 0.24
Nodes (5): CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml()

### Community 143 - "Community 143"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (3): DeckDiagnostics, Lang, ContextWrapper

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (6): LuaScriptPort, fengari, FengariApi, LuaScriptSandbox, LuaState, OpenLibrary

### Community 146 - "Community 146"
Cohesion: 0.20
Nodes (9): checkWav(), VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery, voiceRoutes() (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 149 - "Community 149"
Cohesion: 0.26
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 150 - "Community 150"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 153 - "Community 153"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 154 - "Community 154"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (4): TemplateServiceDeps, TemplateStorePort, FileTemplateStore, ProfileTemplate

### Community 156 - "Community 156"
Cohesion: 0.25
Nodes (9): machinePath(), Outgoing, readPath(), writePath(), isMuseRequest(), requests, fileRoutes(), ReadQuery (+1 more)

### Community 158 - "Community 158"
Cohesion: 0.30
Nodes (4): TailnetLinkStatus, TailscaleStatus, museTokenRoutes(), app()

### Community 160 - "Community 160"
Cohesion: 0.22
Nodes (9): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_EFFORTS (+1 more)

### Community 161 - "Community 161"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 162 - "Community 162"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 164 - "Community 164"
Cohesion: 0.28
Nodes (4): OtpAccess, OtpAccessDeps, createOtp(), OtpSetup

### Community 165 - "Community 165"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 166 - "Community 166"
Cohesion: 0.28
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 169 - "Community 169"
Cohesion: 0.18
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 171 - "Community 171"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 172 - "Community 172"
Cohesion: 0.23
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 173 - "Community 173"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 174 - "Community 174"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 179 - "Community 179"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 180 - "Community 180"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 181 - "Community 181"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 182 - "Community 182"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 183 - "Community 183"
Cohesion: 0.27
Nodes (8): CATALOG, en, DEFAULT_LOCALE, translateNow(), Catalog, interpolate(), makeTranslator(), Params

### Community 184 - "Community 184"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.18
Nodes (10): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResultSchema, McpServerListSchema, McpServerViewSchema (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.27
Nodes (3): PasswordHash, JsonAuthStore, ScryptHasher

### Community 187 - "Community 187"
Cohesion: 0.31
Nodes (7): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType()

### Community 188 - "Community 188"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 192 - "Community 192"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 194 - "Community 194"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 196 - "Community 196"
Cohesion: 0.22
Nodes (3): openLongChat(), turn(), FakeChatLog

### Community 198 - "Community 198"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 199 - "Community 199"
Cohesion: 0.31
Nodes (8): Draft, Moving, Naming, useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 200 - "Community 200"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 201 - "Community 201"
Cohesion: 0.22
Nodes (8): ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, OtpSetupSchema, SetAuthModeBody, SetAuthModeBodySchema, RFC-4648

### Community 202 - "Community 202"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 203 - "Community 203"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 205 - "Community 205"
Cohesion: 0.29
Nodes (3): OtpRefused, active(), otpKit()

### Community 208 - "Community 208"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 210 - "Community 210"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 211 - "Community 211"
Cohesion: 0.32
Nodes (5): AUTH_PREFIX, authFailed(), isAuthText(), fold(), user

### Community 212 - "Community 212"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 213 - "Community 213"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 214 - "Community 214"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 218 - "Community 218"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 225 - "Community 225"
Cohesion: 0.47
Nodes (4): Props, TreeToggle(), ChevronIcon(), Props

### Community 226 - "Community 226"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 228 - "Community 228"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 229 - "Community 229"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 233 - "Community 233"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 234 - "Community 234"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 235 - "Community 235"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 242 - "Community 242"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **33 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `DECK_HOST` (+28 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1853 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 20` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 31`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 63`, `Community 64`, `Community 66`, `Community 67`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 79`, `Community 82`, `Community 83`, `Community 88`, `Community 91`, `Community 96`, `Community 97`, `Community 101`, `Community 102`, `Community 105`, `Community 107`, `Community 110`, `Community 114`, `Community 115`, `Community 116`, `Community 118`, `Community 119`, `Community 123`, `Community 127`, `Community 128`, `Community 131`, `Community 132`, `Community 133`, `Community 138`, `Community 140`, `Community 141`, `Community 142`, `Community 145`, `Community 146`, `Community 150`, `Community 153`, `Community 154`, `Community 156`, `Community 158`, `Community 160`, `Community 161`, `Community 165`, `Community 166`, `Community 168`, `Community 171`, `Community 172`, `Community 173`, `Community 174`, `Community 180`, `Community 181`, `Community 183`, `Community 187`, `Community 194`, `Community 198`, `Community 200`, `Community 205`, `Community 208`, `Community 210`, `Community 211`, `Community 212`, `Community 213`, `Community 219`, `Community 220`, `Community 226`, `Community 233`, `Community 240`, `Community 245`, `Community 247`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _33 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.023967501692620175 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 11` to `Community 2`, `Community 4`, `Community 5`, `Community 133`, `Community 8`, `Community 14`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 25`, `Community 26`, `Community 31`, `Community 32`, `Community 42`, `Community 44`, `Community 48`, `Community 49`, `Community 56`, `Community 189`, `Community 65`, `Community 72`, `Community 75`, `Community 78`, `Community 83`, `Community 92`, `Community 121`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02548440065681445 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 40` to `Community 128`, `Community 1`, `Community 2`, `Community 129`, `Community 6`, `Community 7`, `Community 12`, `Community 18`, `Community 150`, `Community 22`, `Community 26`, `Community 161`, `Community 36`, `Community 168`, `Community 42`, `Community 174`, `Community 48`, `Community 181`, `Community 182`, `Community 53`, `Community 57`, `Community 58`, `Community 60`, `Community 188`, `Community 198`, `Community 88`, `Community 102`, `Community 109`, `Community 114`, `Community 119`, `Community 120`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.035849056603773584 - nodes in this community are weakly interconnected._