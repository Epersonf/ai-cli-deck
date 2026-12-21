# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7344 nodes · 21168 edges · 246 communities (184 shown, 62 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1051 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `92a68545`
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
- Community 228
- Community 229
- Community 230
- Community 244

## God Nodes (most connected - your core abstractions)
1. `vitest` - 332 edges
2. `useT()` - 266 edges
3. `react` - 167 edges
4. `Session` - 131 edges
5. `invalid()` - 126 edges
6. `Container` - 114 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `ChatEvent` - 91 edges
10. `createHarness()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts

## Import Cycles
- None detected.

## Communities (246 total, 62 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (82): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+74 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (24): ChatBook, ChatEdits, ChatRuntime, ChatSender, Deps, ChatSettings, RunState, chatSink() (+16 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (75): Tool(), ToolProps, TreeTools(), FolderRow(), NoteRow(), onActivity(), working, ArchivedChats() (+67 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (66): App(), Dialog, OriginTag(), AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), ConfirmRequest (+58 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (74): ChatHeader, ChatPane(), Props, useReportViewing(), EMPTY, useChat(), useChats, ChatTasks() (+66 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (60): ApprovalsPanel(), MemoryApproval(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props (+52 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (38): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifierDeps, Pending, batteryName() (+30 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (46): draftOf(), DraftState, useDraft, useDraftText(), ConfirmDelete(), Props, ExplorerOptions(), Props (+38 more)

### Community 8 - "Community 8"
Cohesion: 0.08
Nodes (33): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityPermissions, Permission, AntigravityRpc, AntigravitySession (+25 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (36): fakePython(), ON, service(), dirs, folders, script, StoredAuthSchema, depth() (+28 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (47): AgentMemoryTools, memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder() (+39 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (49): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink(), claude() (+41 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (54): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), FileViewer(), Props, TextBody() (+46 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (56): LoginScreen(), Mode, Attachments(), Props, ToolGlyph(), ToolKind, attachmentImageUrl(), KINDS (+48 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (58): fakePython(), ON, createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes() (+50 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (18): AgentLauncher, LauncherDeps, SessionDirectory, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingStore, ChatSessions (+10 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (27): ChatServiceDeps, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+19 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (19): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+11 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (39): MemoryBranch(), Props, View, MemoryExplorer(), Props, DRAG_TYPE, briefingUsed(), buildTree() (+31 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (27): GitReviewDeps, GitReviewService, GitReviewPort, ChatFiles, GitReviewCli, pathsOf(), RESTORE, GitOutput (+19 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (19): AgentRun, IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv() (+11 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (32): checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post (+24 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (25): BriefingSnapshot, startWakeSignal(), createAgentPort(), engine(), createAuth(), createOtp(), JsonAuthStore, chatServices() (+17 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (44): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), ClaudeFailure (+36 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (26): killTree(), Pending, config, FakeServer, spec(), CodexAppServerError, CodexAppServerProcess, Pending (+18 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (25): ApprovalDeps, existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), Runtime, withSharedCwd() (+17 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (27): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+19 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (34): established(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+26 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (29): cutText(), ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions (+21 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (26): MuseTokenService, MuseTokenStore, MIN_AUDIO_BYTES, VoiceStatus, FileMuseTokenStore, Asset, MODEL, MODEL_FILE (+18 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (28): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+20 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (13): guardedSink(), AgentCapabilities, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AskOptions, ClaudePermissions (+5 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (40): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), CacheDetails(), HistoryDetails() (+32 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (20): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginContext, PluginHooks, PluginInstallResult (+12 more)

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (41): clip(), header(), sections(), origin, transcript(), TranscriptOrigin, ChatEntry, ChatReader (+33 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (15): UserInput, AppServer, CodexAppServerConnection, connect(), codexAppServerInput(), AppTurn, CodexAppServerRun, THREAD_RECREATED (+7 more)

### Community 37 - "Community 37"
Cohesion: 0.11
Nodes (35): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+27 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (38): ComposerRow(), MicButton(), recordable(), OptionsToggle(), RISKY, mainAction(), Props, SendButton() (+30 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, HomeWidgets

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (33): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), viaSelf(), bridge(), PeerSocket (+25 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (24): AgentToolsDeps, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, PortRange, DeckError, ErrorKind, forbidden() (+16 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (5): main(), newManager(), TestProxyBlocksLoopbackOnlyAgentRoutes(), stringValue(), manager

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (11): LuaPlugins, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari, FengariApi, LuaLibraries (+3 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (16): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatWatch, setup(), setup() (+8 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (26): ChatCompaction, Deps, AgentSetup, AgentKind, AutoCompactSchema, Effort, EffortSchema, ImageInputSchema (+18 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (24): DesktopUpdateService, Launch, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand() (+16 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (20): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), setup(), addProfile(), ALIASES, configDir() (+12 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (16): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+8 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (31): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+23 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (4): DeckService, Env, Installer, PersistentDeckConfig

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (14): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+6 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (20): defaultShell(), Env, pathKey(), prependToPath(), runRtkCommand(), withPlugin(), createProfileService(), Deps (+12 more)

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (31): TemplateServiceDeps, TemplateStorePort, varsFor(), FileTemplateStore, AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema (+23 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (26): MuseRateLimiter, digest(), safeEqual(), SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+18 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 58 - "Community 58"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (7): RuntimeFactory, SessionEdits, SessionManager, size(), withMeta(), SessionRegistry, sessionRetry()

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (20): ChatViewers, liveServices(), ReplyLinks, MachinePort, ProfileBundles, ProviderStatusInfo, Container, IdParams (+12 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (3): DeckBridge, NotifyReplyReceiver, start()

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (23): ChatActions, newBody(), ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+15 more)

### Community 65 - "Community 65"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (22): removeProfile(), put(), registerErrorHandler(), IdParams, memoryRoutes(), RelatedQuery, app(), TreeQuery (+14 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (13): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+5 more)

### Community 69 - "Community 69"
Cohesion: 0.12
Nodes (24): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), formatSecret() (+16 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (21): ApprovalsBadge(), useApprovals, RemoteBadge(), ImportDialog(), branch(), flip(), Props, MemoryHost() (+13 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (20): customProfile(), chatSupport(), defaultChatHome(), AGENT_GUIDE, claude, createBuiltin(), codex, read() (+12 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (9): BoardDeps, Entry, TaskBoard, TaskService, options(), createTaskService(), setupTasks(), TasksState (+1 more)

### Community 74 - "Community 74"
Cohesion: 0.14
Nodes (4): AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (23): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+15 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (20): fold(), searchTools(), ToolEntry, ToolGroup, ToolRow(), OFF, open(), RTK (+12 more)

### Community 77 - "Community 77"
Cohesion: 0.10
Nodes (21): Origin, planRewind(), RewindPlan, RewindRequest, invalid(), Entry, isFolder(), listDirs() (+13 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (5): agentSecretTools(), createAgentTools(), phone(), self(), shown()

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (19): LoginThrottle, Window, clientKey(), isLocalClient(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes() (+11 more)

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (7): RtkHooks, service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (23): Params, ImportBody, ListQuery, NoteParams, Params, WriteBody, approvalRoutes(), DecisionBody (+15 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 83 - "Community 83"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (17): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+9 more)

### Community 85 - "Community 85"
Cohesion: 0.09
Nodes (15): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+7 more)

### Community 86 - "Community 86"
Cohesion: 0.11
Nodes (20): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), tunnelSocket(), wsPeerSocket(), escape() (+12 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (10): agentMemory(), folderAt(), own(), AgentMemoryDeps, ApprovalService, worktreePathFor(), conflict(), notFound() (+2 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (4): ModelBook, ModelStore, modelSource(), memoryServices()

### Community 90 - "Community 90"
Cohesion: 0.10
Nodes (14): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events, origin (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (8): MessageQueue, Queued, QueueStore, HarnessOptions, MemoryQueueStore, QueuedMessage, ChatOrigin, ChatOriginSchema

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (7): AgentConfig, compactOpenCode(), OpenCodeConfig, OpenCodeRpc, Pending, OpenCodeSession, AutoCompact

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
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 97 - "Community 97"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (14): exportTemplate(), indent(), NOTES, TemplateService, HISTORY, profileBundles(), device(), work (+6 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (4): ActivityMonitor, DesktopApplication, ReleaseUpdater, WindowController

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (5): Active, SignInFlows, SignInService, createSignIn(), SignInFlow

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (8): applyMemoryRequest(), PendingSecret, SecretBroker, createMachine(), setup(), connect(), setupAgents(), memoryAccess()

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (7): claudeLimits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 107 - "Community 107"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 108 - "Community 108"
Cohesion: 0.19
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (20): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+12 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (8): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, LoginSupport, SignInMethod

### Community 112 - "Community 112"
Cohesion: 0.16
Nodes (14): machinePath(), Outgoing, readPath(), writePath(), isMuseRequest(), requests, fileRoutes(), ReadQuery (+6 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.11
Nodes (19): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+11 more)

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (9): JsonAgentToolsStore, times, AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema (+1 more)

### Community 117 - "Community 117"
Cohesion: 0.18
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 118 - "Community 118"
Cohesion: 0.15
Nodes (5): TestVectorStore, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (4): LoginChild, context(), setup(), FakeChild

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (15): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+7 more)

### Community 123 - "Community 123"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (7): WorkspaceService, museApiRoutes(), FileQuery, IdParams, museWorkspaceRoutes(), TreeQuery, workspaceRoutes()

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 128 - "Community 128"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (12): killTree(), runShell(), ShellOptions, SecretDestination, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult (+4 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (4): createDeviceTools(), terminal(), createDeviceTransfer(), plain()

### Community 132 - "Community 132"
Cohesion: 0.20
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 133 - "Community 133"
Cohesion: 0.18
Nodes (6): MemoryEmbeddingPort, RelatedMemory, TestEmbedder, MemoryTextChunks, MemoryVectorHit, RESPONSE

### Community 134 - "Community 134"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 135 - "Community 135"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 137 - "Community 137"
Cohesion: 0.19
Nodes (13): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState (+5 more)

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 140 - "Community 140"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 143 - "Community 143"
Cohesion: 0.34
Nodes (10): LiveCode(), formatCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (3): DeckDiagnostics, Lang, ContextWrapper

### Community 147 - "Community 147"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 150 - "Community 150"
Cohesion: 0.20
Nodes (5): ApprovalNotifier, buttons(), request, setup(), tokenOf()

### Community 151 - "Community 151"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 153 - "Community 153"
Cohesion: 0.21
Nodes (3): MemoryStorePort, JsonMemoryStore, tree

### Community 155 - "Community 155"
Cohesion: 0.30
Nodes (4): TailnetLinkStatus, TailscaleStatus, museTokenRoutes(), app()

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 158 - "Community 158"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 159 - "Community 159"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (14): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+6 more)

### Community 163 - "Community 163"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 165 - "Community 165"
Cohesion: 0.18
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 168 - "Community 168"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 169 - "Community 169"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 170 - "Community 170"
Cohesion: 0.26
Nodes (8): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_MODES

### Community 171 - "Community 171"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 173 - "Community 173"
Cohesion: 0.24
Nodes (3): launcherWith(), state, createProviderRegistry()

### Community 175 - "Community 175"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 176 - "Community 176"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 177 - "Community 177"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (5): forkChoices(), list, ForkDialog(), ForkHost(), useFork

### Community 179 - "Community 179"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 180 - "Community 180"
Cohesion: 0.25
Nodes (7): BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 182 - "Community 182"
Cohesion: 0.18
Nodes (10): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResultSchema, McpServerListSchema, McpServerViewSchema (+2 more)

### Community 183 - "Community 183"
Cohesion: 0.31
Nodes (3): PluginInfo, agentPluginTools(), requireService()

### Community 184 - "Community 184"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 188 - "Community 188"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 190 - "Community 190"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 192 - "Community 192"
Cohesion: 0.28
Nodes (4): agentMetaTools(), internal(), AgentDeps, agentSkillTools()

### Community 194 - "Community 194"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 195 - "Community 195"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 199 - "Community 199"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 200 - "Community 200"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 201 - "Community 201"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 204 - "Community 204"
Cohesion: 0.33
Nodes (6): scripts, build, build:main, build:server, dist:win, typecheck

### Community 207 - "Community 207"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 211 - "Community 211"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 212 - "Community 212"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 215 - "Community 215"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 218 - "Community 218"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 219 - "Community 219"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 220 - "Community 220"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 221 - "Community 221"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 225 - "Community 225"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **33 isolated node(s):** `RFC-4648`, `host`, `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` (+28 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1853 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **62 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 45`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 58`, `Community 61`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 73`, `Community 75`, `Community 76`, `Community 79`, `Community 83`, `Community 84`, `Community 85`, `Community 90`, `Community 98`, `Community 101`, `Community 104`, `Community 105`, `Community 109`, `Community 111`, `Community 112`, `Community 115`, `Community 116`, `Community 117`, `Community 118`, `Community 120`, `Community 122`, `Community 123`, `Community 125`, `Community 127`, `Community 129`, `Community 133`, `Community 135`, `Community 137`, `Community 139`, `Community 143`, `Community 147`, `Community 150`, `Community 151`, `Community 153`, `Community 155`, `Community 158`, `Community 159`, `Community 160`, `Community 163`, `Community 164`, `Community 167`, `Community 168`, `Community 169`, `Community 170`, `Community 173`, `Community 175`, `Community 176`, `Community 177`, `Community 178`, `Community 179`, `Community 180`, `Community 184`, `Community 194`, `Community 196`, `Community 199`, `Community 200`, `Community 207`, `Community 211`, `Community 213`, `Community 218`, `Community 223`, `Community 228`, `Community 229`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `host`, `DECK_HOST` to the rest of the system?**
  _33 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.032321968512146804 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 77` to `Community 1`, `Community 129`, `Community 132`, `Community 10`, `Community 14`, `Community 15`, `Community 19`, `Community 21`, `Community 151`, `Community 152`, `Community 25`, `Community 28`, `Community 30`, `Community 37`, `Community 40`, `Community 168`, `Community 42`, `Community 45`, `Community 174`, `Community 47`, `Community 46`, `Community 49`, `Community 51`, `Community 183`, `Community 60`, `Community 64`, `Community 192`, `Community 67`, `Community 78`, `Community 88`, `Community 90`, `Community 98`, `Community 103`, `Community 105`, `Community 111`, `Community 112`, `Community 125`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.037999141262344355 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 3` to `Community 0`, `Community 2`, `Community 4`, `Community 5`, `Community 7`, `Community 139`, `Community 12`, `Community 13`, `Community 143`, `Community 18`, `Community 147`, `Community 158`, `Community 159`, `Community 32`, `Community 164`, `Community 38`, `Community 169`, `Community 178`, `Community 179`, `Community 58`, `Community 194`, `Community 69`, `Community 70`, `Community 76`, `Community 83`, `Community 101`, `Community 120`, `Community 121`, `Community 123`, `Community 124`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03213507625272331 - nodes in this community are weakly interconnected._