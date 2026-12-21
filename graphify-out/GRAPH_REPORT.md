# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7359 nodes · 21203 edges · 249 communities (191 shown, 58 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1050 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9655c863`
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
- Community 229
- Community 230
- Community 231
- Community 232
- Community 247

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
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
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

## Communities (249 total, 58 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (123): AgentMemoryDeps, fakePython(), ON, put(), ProviderStatusInfo, Container, createApp(), LEVELS (+115 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (89): ChatHeader, Props, Props, ChatTarget, OriginTag(), ChatTask, transcript(), ConfirmRequest (+81 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (68): ON, resolveCwd(), folders, PendingSecret, SecretBroker, createAuth(), createOtp(), JsonAuthStore (+60 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (95): ChatPane(), Props, useReportViewing(), EMPTY, useChat(), useChats, ChatTasks(), stop() (+87 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (48): AgentToolsDeps, AgentToolsService, fakePython(), service(), service(), BrowserHarnessDeps, BrowserHarnessInstaller, dirs (+40 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (48): AgentMemoryTools, filterEntries(), importRequest(), PortAllocator, PortRange, recoverDirectory(), removeProfile(), IGNORED (+40 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (36): locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+28 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (47): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+39 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (52): ModePlates(), Attachments(), Props, TodoPanel(), attachmentImageUrl(), EntryIcon(), KINDS, FileList() (+44 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (53): draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+45 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (63): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, OtpActive(), formatCode() (+55 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (28): AgentConfig, UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect(), spec() (+20 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (28): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+20 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (24): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, dial(), answerQueries(), Beacon (+16 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (50): LoginScreen(), submit(), Mode, AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer() (+42 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (41): established(), loadIdentity(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+33 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (38): retryPending(), UserMessage(), save(), DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props (+30 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (16): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, SignInService, AuthCli (+8 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (36): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), viaSelf(), bridge(), PeerSocket (+28 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (33): fakeQuery(), sink(), script, dirs, input(), runs, setup(), spec() (+25 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (34): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), AppBridge, DeckWindow (+26 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (35): NetworkService, PairingFlow, NetworkNode, digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal() (+27 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (36): Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf(), Props (+28 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (25): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff() (+17 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (28): ChatActions, newBody(), SETTINGS, turnsToEvents(), ChatService, shorten(), toInfo(), ChatFilesPort (+20 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (14): asLimits(), Limit, LimitBook, LimitStore, ModelCatalog, setup(), FactoryDeps, SessionManagerDeps (+6 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (41): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+33 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (16): PluginContext, create(), binary(), setup(), deepseekCredits(), create(), sdkQuery(), create() (+8 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (40): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+32 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (35): runSetup(), PluginRuntime, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+27 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (12): agentChatTools(), profile(), relay(), sourceName(), target(), view(), agentPluginTools(), requireService() (+4 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (13): SessionDirectory, ChatSessions, ChatWatchDeps, OrchestrationSessions, WorkspaceDeps, SessionStorePort, Deps, FakeStore (+5 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (7): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt, RuntimeDeps, ChatMessageOrigin

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (14): AgentCapabilities, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, AskOptions (+6 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (34): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+26 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (5): main(), newManager(), TestProxyBlocksLoopbackOnlyAgentRoutes(), stringValue(), manager

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (29): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, VoiceStatus, Asset, MODEL (+21 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (9): bookWith(), turn(), ChatLogPort, FileChatLog, FakeChatLog, HarnessOptions, ChatsState, base (+1 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (22): GitPort, ProcessHandle, ProcessPort, ProcessSpec, WorktreePort, exitCodeOf(), GitCli, parseGitStatus() (+14 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (16): InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+8 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (31): AuthBanner(), Props, FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click() (+23 more)

### Community 45 - "Community 45"
Cohesion: 0.12
Nodes (12): ChatBook, ChatSettings, RunState, retryPlan(), now, usage, state, runtimeControls() (+4 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (26): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+18 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (20): LoginThrottle, Window, OtpAccess, OtpAccessDeps, OtpRefused, Client, clientKey(), isLocalClient() (+12 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (14): walkBack(), ChatSnapshot, Host, ChatPage, ChatWindow, chat, autoCompactId(), autoCompactOptions() (+6 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (16): ChatServiceDeps, LimitProbe, limit, setup(), AccountLimit, ChatReader, ChatSupport, AgentSetup (+8 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (10): MemoryEmbeddingPort, MemoryRagService, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort, HitSchema (+2 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (15): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), ChatSettle, State (+7 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+7 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (28): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+20 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (4): DeckService, Env, Installer, PersistentDeckConfig

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (31): MuseRateLimiter, assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost() (+23 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (12): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+4 more)

### Community 57 - "Community 57"
Cohesion: 0.14
Nodes (26): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools() (+18 more)

### Community 58 - "Community 58"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (13): agentMemory(), folderAt(), own(), memoryBriefing(), memoryListing(), MemoryPage, titles(), defined() (+5 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (5): RuntimeFactory, SessionEdits, SessionManager, SessionRegistry, sessionRetry()

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (15): killTree(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), SANDBOX, toml() (+7 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (14): ChatViewers, liveServices(), ChatOrchestration, setup(), many(), setup(), ChatWatch, setup() (+6 more)

### Community 65 - "Community 65"
Cohesion: 0.11
Nodes (31): call(), Env, readEnv(), BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran() (+23 more)

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (15): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+7 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (22): RelatedMemory, MemoryBranch(), Props, View, NoteProps, briefingUsed(), build(), byName() (+14 more)

### Community 68 - "Community 68"
Cohesion: 0.15
Nodes (29): ChatEntry, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine() (+21 more)

### Community 69 - "Community 69"
Cohesion: 0.11
Nodes (24): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), clip() (+16 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (6): LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (5): BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, start(), BroadcastReceiver

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (8): PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneReply, PhoneRouter, PhoneWifi

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (6): DeckDiagnostics, DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (6): ChatRetry, RetryDeps, RetryPersistence, RetryTask, RetryTimer, ChatRetry

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (13): MessageQueue, Queued, ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment() (+5 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (8): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, text(), FileSchema, JsonNetworkStore

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 87 - "Community 87"
Cohesion: 0.18
Nodes (21): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+13 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (5): compactOpenCode(), OpenCodeConfig, OpenCodeRpc, Pending, OpenCodeSession

### Community 93 - "Community 93"
Cohesion: 0.19
Nodes (7): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), ProfileStorePort, CreateProfileBody, Profile

### Community 94 - "Community 94"
Cohesion: 0.13
Nodes (20): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), createTemplateProvider(), envFor(), ownHome() (+12 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 97 - "Community 97"
Cohesion: 0.13
Nodes (17): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (14): ChatActionsDeps, existingDir(), newSession(), Origin, CreateOptions, size(), withMeta(), Runtime (+6 more)

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (13): TemplateService, withPlugin(), HISTORY, profileBundles(), ProfileBundles, device(), work, walk() (+5 more)

### Community 101 - "Community 101"
Cohesion: 0.14
Nodes (12): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), mcpServerRoutes() (+4 more)

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (8): AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS, providerCtx

### Community 103 - "Community 103"
Cohesion: 0.12
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 104 - "Community 104"
Cohesion: 0.16
Nodes (14): applyModes(), AuthChange, SavedModes, secretOf(), hasher, AuthSource, chooseAuthSource(), AuthMode (+6 more)

### Community 105 - "Community 105"
Cohesion: 0.15
Nodes (11): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+3 more)

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (9): applyMemoryRequest(), seeded(), setup(), setup(), setup(), setupAgents(), fakeMemory(), FakeMemoryStore (+1 more)

### Community 107 - "Community 107"
Cohesion: 0.16
Nodes (14): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.17
Nodes (20): OpenChatButton(), show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard() (+12 more)

### Community 109 - "Community 109"
Cohesion: 0.24
Nodes (18): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+10 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.16
Nodes (3): applyInput(), PageDriver, PageInfo

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), tunnelSocket(), wsPeerSocket() (+6 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (6): MarkdownMemoryStore, MemoryMarkdownCodec, NoteHeader, NoteHeaderSchema, MemoryEntrySchema, MemoryFolderSchema

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (17): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), FileSchema (+9 more)

### Community 119 - "Community 119"
Cohesion: 0.19
Nodes (17): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (8): AuthDeps, MemoryStore, active(), AuthStorePort, StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 123 - "Community 123"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 124 - "Community 124"
Cohesion: 0.14
Nodes (17): IdParams, RelatedQuery, TreeQuery, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema (+9 more)

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (12): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage() (+4 more)

### Community 126 - "Community 126"
Cohesion: 0.21
Nodes (10): CATALOG, en, Messages, es, fr, it, ja, pt (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (6): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (9): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.12
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+9 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (11): message(), useLoginFlow(), AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema (+3 more)

### Community 136 - "Community 136"
Cohesion: 0.14
Nodes (3): MuseTokenService, MuseTokenStore, FileMuseTokenStore

### Community 137 - "Community 137"
Cohesion: 0.15
Nodes (5): NetworkServiceDeps, Open, PairingRequests, setup(), PairingRequest

### Community 138 - "Community 138"
Cohesion: 0.20
Nodes (12): command(), DEVICE_USAGE, HELP, exists(), installSlashCommands(), fail(), ok(), parseArgs() (+4 more)

### Community 139 - "Community 139"
Cohesion: 0.18
Nodes (11): MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand() (+3 more)

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (13): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AssistantImageEventSchema (+5 more)

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (8): setup(), exportTemplate(), indent(), NOTES, setup(), BUILTIN_IDS, BUILTIN_TEMPLATES, TEMPLATE_SKELETON

### Community 142 - "Community 142"
Cohesion: 0.20
Nodes (3): MemoryEmbedder, reject(), RESPONSE

### Community 143 - "Community 143"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.24
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 145 - "Community 145"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 146 - "Community 146"
Cohesion: 0.27
Nodes (5): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 147 - "Community 147"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (4): ModelSource, Entry, ModelListing, ModelChoice

### Community 149 - "Community 149"
Cohesion: 0.24
Nodes (4): MemoryStorePort, JsonMemoryStore, tree, MemoryTree

### Community 150 - "Community 150"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 151 - "Community 151"
Cohesion: 0.13
Nodes (14): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+6 more)

### Community 154 - "Community 154"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (4): TemplateServiceDeps, TemplateStorePort, FileTemplateStore, ProfileTemplate

### Community 156 - "Community 156"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 157 - "Community 157"
Cohesion: 0.30
Nodes (4): TailnetLinkStatus, TailscaleStatus, museTokenRoutes(), app()

### Community 159 - "Community 159"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 160 - "Community 160"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 161 - "Community 161"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 162 - "Community 162"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (10): DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog, interpolate() (+2 more)

### Community 166 - "Community 166"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 167 - "Community 167"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 168 - "Community 168"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 171 - "Community 171"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 172 - "Community 172"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.22
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 175 - "Community 175"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.20
Nodes (3): server, viteEntry, webRoot

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 179 - "Community 179"
Cohesion: 0.27
Nodes (6): CacheWarning, cacheWarning(), now, ChatState, request(), ChatUsage

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 183 - "Community 183"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 185 - "Community 185"
Cohesion: 0.28
Nodes (3): Props, MemoryState, MemoryScope

### Community 186 - "Community 186"
Cohesion: 0.31
Nodes (8): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal()

### Community 189 - "Community 189"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 190 - "Community 190"
Cohesion: 0.42
Nodes (7): ToolGlyph(), SearchIcon(), TerminalIcon(), MessageIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 191 - "Community 191"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 192 - "Community 192"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 193 - "Community 193"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 194 - "Community 194"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 196 - "Community 196"
Cohesion: 0.43
Nodes (4): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 197 - "Community 197"
Cohesion: 0.46
Nodes (5): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 198 - "Community 198"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 199 - "Community 199"
Cohesion: 0.32
Nodes (6): chatTree(), walk(), list, of(), show(), TreeRow

### Community 200 - "Community 200"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 201 - "Community 201"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 202 - "Community 202"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 204 - "Community 204"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 205 - "Community 205"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 215 - "Community 215"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 216 - "Community 216"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 218 - "Community 218"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 219 - "Community 219"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 220 - "Community 220"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 221 - "Community 221"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 222 - "Community 222"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 226 - "Community 226"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **33 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+28 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1858 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **58 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 12` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 20`, `Community 23`, `Community 24`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 53`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 73`, `Community 74`, `Community 75`, `Community 76`, `Community 82`, `Community 83`, `Community 84`, `Community 87`, `Community 94`, `Community 97`, `Community 99`, `Community 101`, `Community 102`, `Community 104`, `Community 105`, `Community 106`, `Community 107`, `Community 108`, `Community 109`, `Community 110`, `Community 119`, `Community 122`, `Community 125`, `Community 126`, `Community 128`, `Community 130`, `Community 133`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 141`, `Community 143`, `Community 144`, `Community 146`, `Community 149`, `Community 150`, `Community 154`, `Community 156`, `Community 157`, `Community 160`, `Community 162`, `Community 166`, `Community 167`, `Community 172`, `Community 176`, `Community 179`, `Community 187`, `Community 189`, `Community 191`, `Community 192`, `Community 196`, `Community 197`, `Community 198`, `Community 199`, `Community 200`, `Community 201`, `Community 204`, `Community 205`, `Community 206`, `Community 218`, `Community 219`, `Community 229`, `Community 231`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _33 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.032815490262298776 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 16` to `Community 1`, `Community 3`, `Community 134`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 139`, `Community 14`, `Community 143`, `Community 21`, `Community 23`, `Community 29`, `Community 161`, `Community 162`, `Community 44`, `Community 46`, `Community 178`, `Community 58`, `Community 191`, `Community 74`, `Community 76`, `Community 82`, `Community 107`, `Community 109`, `Community 121`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03278802645318482 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 23` to `Community 1`, `Community 3`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 139`, `Community 14`, `Community 143`, `Community 16`, `Community 21`, `Community 29`, `Community 163`, `Community 44`, `Community 46`, `Community 180`, `Community 76`, `Community 108`, `Community 109`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02660838892722951 - nodes in this community are weakly interconnected._