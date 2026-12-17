# Graph Report - ai-cli-deck  (2026-12-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7072 nodes · 20363 edges · 236 communities (195 shown, 41 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 996 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b30e339`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 296 edges
2. `useT()` - 268 edges
3. `react` - 149 edges
4. `Session` - 124 edges
5. `invalid()` - 108 edges
6. `notFound()` - 98 edges
7. `Container` - 97 edges
8. `Json` - 93 edges
9. `createHarness()` - 86 edges
10. `ChatEvent` - 84 edges

## Surprising Connections (you probably didn't know these)
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (236 total, 41 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (71): ChatTasks(), Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf() (+63 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (67): show(), onActivity(), working, ArchivedChats(), Props, TitlesState, useChatTitles, groupSessions() (+59 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (50): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, LoginScreen(), Mode, AppBridge (+42 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (48): MemoryApproval(), ProfileDialog(), Props, ProfilesState, useProfiles, FIELD_KEYS, fieldTexts(), KNOWN (+40 more)

### Community 4 - "Community 4"
Cohesion: 0.08
Nodes (30): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand(), AntigravityRpc, Pending (+22 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (47): ON, checkWav(), WavCheck, wavHeader(), VoicePort, ProfileBundles, ProviderStatusInfo, TEMPLATE_SKELETON (+39 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (48): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments(), Props (+40 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (52): autoCompactId(), autoCompactOptions(), STEPS, CacheWarning, cacheWarning(), now, ChatPane(), Props (+44 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (36): DesktopUpdateService, Launch, startWakeSignal(), createAuth(), createOtp(), defaultShell(), Env, pathKey() (+28 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (46): runSetup(), PluginContext, PluginInstallResult, PluginRuntime, script, centralRecord(), collectEntries(), walk() (+38 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (37): BrowserInstall(), Props, BrowserView(), typeLive(), frameUrl(), FrameView(), isLead(), textChange() (+29 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (42): ImportDialog(), branch(), flip(), Props, View, MemoryHost(), MemoryPage(), MemoryExplorer() (+34 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (30): sink(), isWithin(), resolveInside(), tree, FileSchema, configOptions, send(), update() (+22 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (30): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), Mux, text(), bridge() (+22 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (30): filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+22 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (22): AGENT_GUIDE, agentGuide(), create(), binary(), deepseekCredits(), create(), sdkQuery(), create() (+14 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (50): assertSecureBind(), isLoopbackHost(), LOOPBACK, proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders() (+42 more)

### Community 18 - "Community 18"
Cohesion: 0.08
Nodes (30): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+22 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (44): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), OriginTag(), ToolGlyph(), UserMessage() (+36 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (35): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), AppTurn (+27 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (29): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, withPlugin() (+21 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (26): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), fakePython(), service(), GraphifyDeps (+18 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (41): useMessageFocus, MessageList(), MessageRow, Props, seconds(), OlderButton(), Props, show() (+33 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 25 - "Community 25"
Cohesion: 0.10
Nodes (39): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+31 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (7): AgentRun, PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (20): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, ProviderContext, runInstallCommand() (+12 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (18): AgentConfig, UserInput, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec() (+10 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (9): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity (+1 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (44): toInfo(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools() (+36 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (18): fakeQuery(), locate(), claudeCommand(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+10 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (30): Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (14): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+6 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 35 - "Community 35"
Cohesion: 0.10
Nodes (20): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), addProfile(), ALIASES, configDir() (+12 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (31): ChatHeader(), Markdown, openLink(), Props, transcript(), useRunCommand(), copy(), showSidePane() (+23 more)

### Community 37 - "Community 37"
Cohesion: 0.13
Nodes (29): AgentMemoryTools, Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom() (+21 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (22): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, digest(), safeEqual(), ipv4() (+14 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (4): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start()

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (18): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+10 more)

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (18): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+10 more)

### Community 42 - "Community 42"
Cohesion: 0.12
Nodes (28): AgentDeps, AgentTools, DeviceTools, OrchestrationDeps, OrchestrationTools, registerBrowserTools(), connect(), registerDeviceTool() (+20 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (20): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+12 more)

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (7): ChatRuntime, MessageQueue, Queued, originPrompt(), Props, ImageInput, ChatOrigin

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (13): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+5 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (23): useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SendProfileHost(), SendProfileState, useSendProfile (+15 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (9): BootReceiver, DeckDiagnostics, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm (+1 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (11): guardedSink(), AgentCapabilities, AgentSink, AgentSpec, RewindResult, AskOptions, ClaudePermissions, READ_ONLY_TOOLS (+3 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (14): QueueStore, FactoryDeps, SessionManagerDeps, AgentPort, ChatLogPort, SystemPort, ProviderRegistry, Deps (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (13): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatWatch, setup(), setup() (+5 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (14): IdleTimer, InputChannel, applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage() (+6 more)

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (22): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+14 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (29): ACCEPT, ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show() (+21 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (26): b64(), bytesOf(), hangUp(), inbox(), Msg, askPairing(), Me, nameOf() (+18 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (23): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+15 more)

### Community 59 - "Community 59"
Cohesion: 0.12
Nodes (8): put(), RuntimeFactory, SessionEdits, SessionManager, SessionRegistry, sessionRetry(), sessionRoutes(), tasksTerminal()

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (16): FileViewer(), Props, TextBody(), BrowserInput, BrowserStatusSchema, PageInfo, PageInfoSchema, extensionOf() (+8 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (16): SessionDirectory, ChatSessions, SessionStorePort, JsonSessionStore, Deps, FakeStore, chatTree(), walk() (+8 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 65 - "Community 65"
Cohesion: 0.13
Nodes (8): ChatEdits, ChatSettings, RunState, runtimeControls(), RuntimeDeps, Props, AgentFeatures, ChatConfig

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (13): Entry, ModelCatalog, setup(), AccountLimit, ChatSupport, ModelListing, ProviderUsageSnapshot, PluginHooks (+5 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+5 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (12): agentMemory(), folderAt(), own(), AgentMemoryDeps, PortAllocator, PortRange, DeckError, forbidden() (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (17): ChatActions, newBody(), SETTINGS, turnsToEvents(), chatApi, CHAT_ID, ChatFormatSchema, ChatInfo (+9 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (13): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AgentSetup, AuthCli, LoginChild (+5 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 77 - "Community 77"
Cohesion: 0.13
Nodes (20): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+12 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (4): SignInFlows, SignInService, Provider, LoginSupport

### Community 81 - "Community 81"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (8): DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore, dirs

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemoryDeps, MemoryService, Props, MemoryState, MemoryScope

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (14): ImportJob, MemoryStorePort, JsonMemoryStore, CreateMemoryBody, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBody, ImportMemoryBodySchema (+6 more)

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (13): fromReplay(), EMPTY, config, useChats, olderBlocks(), runningCount(), TaskEvent, tasksFrom() (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (10): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), memoryAccess(), isLocalUrl() (+2 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (21): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+13 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (11): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+3 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (10): killTree(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), SANDBOX, toml() (+2 more)

### Community 91 - "Community 91"
Cohesion: 0.14
Nodes (17): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+9 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (9): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), JsonLimitStore (+1 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 97 - "Community 97"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (21): install(), StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE (+13 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (23): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.17
Nodes (16): ephemeralKey(), publicOf(), rawOf(), SigningKey, signingKey(), SPKI, verifySignature(), acceptLink() (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (16): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), SocketHandlers (+8 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (18): eventsToTurns(), chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt() (+10 more)

### Community 107 - "Community 107"
Cohesion: 0.10
Nodes (8): MemoryBranch(), Props, FolderProps, NoteProps, Props, Props, MemoryEntry, MemoryFolder

### Community 108 - "Community 108"
Cohesion: 0.19
Nodes (5): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes()

### Community 109 - "Community 109"
Cohesion: 0.21
Nodes (19): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+11 more)

### Community 110 - "Community 110"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 112 - "Community 112"
Cohesion: 0.16
Nodes (12): ChatBook, bookWith(), turn(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+4 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (14): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), MachinePort, killTree(), runShell() (+6 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (16): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+8 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 116 - "Community 116"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 117 - "Community 117"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (12): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+4 more)

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 122 - "Community 122"
Cohesion: 0.14
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request() (+8 more)

### Community 123 - "Community 123"
Cohesion: 0.21
Nodes (13): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+5 more)

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (7): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (9): ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatFilesPort, ChatReader, ChatTurn, FakeChatReader (+1 more)

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (5): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (15): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+7 more)

### Community 131 - "Community 131"
Cohesion: 0.19
Nodes (11): ChatActionsDeps, existingDir(), newSession(), Origin, CreateOptions, size(), withMeta(), Runtime (+3 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (17): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), sessionSocketUrl(), EventsHandlers, memoryPush() (+9 more)

### Community 134 - "Community 134"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 135 - "Community 135"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 136 - "Community 136"
Cohesion: 0.20
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.15
Nodes (6): customProfile(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 138 - "Community 138"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.14
Nodes (5): ListenerHandlers, listenForPeers(), Wire, wsWire(), ws

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (11): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+3 more)

### Community 142 - "Community 142"
Cohesion: 0.18
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 143 - "Community 143"
Cohesion: 0.12
Nodes (12): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+4 more)

### Community 144 - "Community 144"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 146 - "Community 146"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 147 - "Community 147"
Cohesion: 0.13
Nodes (17): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus, AuthStatusSchema (+9 more)

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 149 - "Community 149"
Cohesion: 0.11
Nodes (4): context(), setup(), FakeChild, service()

### Community 150 - "Community 150"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 152 - "Community 152"
Cohesion: 0.17
Nodes (8): ChatViewers, chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), ServerMessage

### Community 153 - "Community 153"
Cohesion: 0.18
Nodes (12): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+4 more)

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (7): Block, focusedBlock(), UserBlock, FocusState, MessageFocus, Props, Older

### Community 155 - "Community 155"
Cohesion: 0.18
Nodes (3): RunnerDeps, TurnRunner, McpReloadResult

### Community 156 - "Community 156"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (12): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), extensionOf() (+4 more)

### Community 158 - "Community 158"
Cohesion: 0.22
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 159 - "Community 159"
Cohesion: 0.37
Nodes (9): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 160 - "Community 160"
Cohesion: 0.15
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 165 - "Community 165"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 166 - "Community 166"
Cohesion: 0.23
Nodes (11): browserSocket(), messageOf(), BROWSER_WS_PATH, BrowserClientMessage, BrowserClientMessageSchema, BrowserServerMessage, coord, delta (+3 more)

### Community 167 - "Community 167"
Cohesion: 0.22
Nodes (10): submit(), submit(), Message, PasswordSection(), apply(), load(), remove(), submit() (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 169 - "Community 169"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 170 - "Community 170"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 171 - "Community 171"
Cohesion: 0.18
Nodes (8): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBodySchema, ExecResultSchema, ScreenText, ScreenTextSchema, TerminalInputBodySchema

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 173 - "Community 173"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 175 - "Community 175"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 176 - "Community 176"
Cohesion: 0.29
Nodes (5): ChatFiles, chatServices(), GitOutput, GitRun, runGit()

### Community 177 - "Community 177"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 178 - "Community 178"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.22
Nodes (4): BrowserTabs, Listener, eventsSocket(), toPush()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 184 - "Community 184"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 186 - "Community 186"
Cohesion: 0.22
Nodes (9): ArchiveBody, ForceQuery, IdParams, PreviewBody, CreateProfileBodySchema, ProfileBundleSchema, ProfileSchema, RenameProfileBodySchema (+1 more)

### Community 187 - "Community 187"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 190 - "Community 190"
Cohesion: 0.18
Nodes (10): CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema, SessionStatus, SessionStatusSchema (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 193 - "Community 193"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 195 - "Community 195"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 197 - "Community 197"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 199 - "Community 199"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 200 - "Community 200"
Cohesion: 0.31
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 202 - "Community 202"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 203 - "Community 203"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 204 - "Community 204"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 205 - "Community 205"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 206 - "Community 206"
Cohesion: 0.39
Nodes (3): PasswordHash, PasswordHasherPort, ScryptHasher

### Community 208 - "Community 208"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 209 - "Community 209"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 210 - "Community 210"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 211 - "Community 211"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 212 - "Community 212"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 219 - "Community 219"
Cohesion: 0.40
Nodes (5): Props, ChatState, ChatTask, Props, ChatUsage

### Community 225 - "Community 225"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 226 - "Community 226"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 229 - "Community 229"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1821 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 18` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 51`, `Community 53`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 61`, `Community 63`, `Community 66`, `Community 69`, `Community 70`, `Community 72`, `Community 74`, `Community 75`, `Community 77`, `Community 79`, `Community 81`, `Community 82`, `Community 86`, `Community 87`, `Community 88`, `Community 89`, `Community 90`, `Community 91`, `Community 93`, `Community 99`, `Community 100`, `Community 103`, `Community 106`, `Community 109`, `Community 112`, `Community 113`, `Community 115`, `Community 116`, `Community 118`, `Community 119`, `Community 121`, `Community 126`, `Community 128`, `Community 129`, `Community 136`, `Community 137`, `Community 140`, `Community 142`, `Community 147`, `Community 148`, `Community 149`, `Community 152`, `Community 153`, `Community 154`, `Community 156`, `Community 157`, `Community 158`, `Community 159`, `Community 164`, `Community 165`, `Community 166`, `Community 170`, `Community 172`, `Community 175`, `Community 177`, `Community 178`, `Community 181`, `Community 183`, `Community 184`, `Community 187`, `Community 192`, `Community 193`, `Community 202`, `Community 203`, `Community 204`, `Community 205`, `Community 208`, `Community 209`, `Community 210`, `Community 211`, `Community 222`, `Community 227`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03804412641621944 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 1`, `Community 2`, `Community 3`, `Community 6`, `Community 7`, `Community 11`, `Community 12`, `Community 141`, `Community 19`, `Community 23`, `Community 159`, `Community 32`, `Community 36`, `Community 167`, `Community 47`, `Community 56`, `Community 60`, `Community 77`, `Community 97`, `Community 109`, `Community 123`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.0375484496124031 - nodes in this community are weakly interconnected._
- **Why does `PlaywrightPage` connect `Community 92` to `Community 120`, `Community 185`, `Community 126`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03751803751803752 - nodes in this community are weakly interconnected._