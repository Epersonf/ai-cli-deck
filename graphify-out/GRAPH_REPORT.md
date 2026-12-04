# Graph Report - ai-cli-deck  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6361 nodes · 18621 edges · 205 communities (175 shown, 30 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6c3420c`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 248 edges
2. `useT()` - 246 edges
3. `react` - 135 edges
4. `Session` - 104 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 88 edges
9. `createHarness()` - 78 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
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

## Communities (205 total, 30 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (73): FakeStore, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), MemoryHost(), MemoryPage() (+65 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (60): StopQueueDialog(), SuggestList(), DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props, PairingRequestHost() (+52 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (38): locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand(), AntigravityRpc (+30 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (56): ChatHeader(), ChatPane(), Props, useReportViewing(), ChatTasks(), stop(), coarse(), Composer() (+48 more)

### Community 4 - "Community 4"
Cohesion: 0.06
Nodes (65): TEMPLATE_SKELETON, Container, createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), registerErrorHandler() (+57 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (49): AndroidBridge, downloadImage(), ImageCard(), Props, Props, DEFAULT_PREFS, displayName(), ExplorerPrefs (+41 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (34): Entry, ChatSupport, AgentSetup, ModelListing, Provider, PluginAuthentication, PluginHooks, LoginSupport (+26 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (24): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+16 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (48): runSetup(), terminalIo, PluginContext, PluginInstallResult, PluginRuntime, script, stringEnv(), centralRecord() (+40 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (51): copy(), draftOf(), DraftState, useDraft, Markdown, openLink(), Props, ModelFooter() (+43 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (30): ChatActionsDeps, SETTINGS, eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end (+22 more)

### Community 11 - "Community 11"
Cohesion: 0.07
Nodes (16): ChatBook, ChatEdits, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice (+8 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (29): UserInput, IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (22): local, remote, ChatFilesPort, StoredAuthSchema, ChatFiles, chatServices(), Deps, python (+14 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (28): fakeQuery(), InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), spec (+20 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (33): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+25 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (47): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+39 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (21): newSession(), Origin, removeProfile(), put(), RuntimeFactory, SessionEdits, SessionManager, CreateOptions (+13 more)

### Community 18 - "Community 18"
Cohesion: 0.08
Nodes (40): loadIdentity(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (19): create(), binary(), claudeCommand(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf() (+11 more)

### Community 20 - "Community 20"
Cohesion: 0.09
Nodes (40): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (35): ChatService, ChatServiceDeps, ChatSessions, shorten(), ChatEntry, ChatReader, ChatTurn, HANDOVER_START (+27 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+16 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (34): exportTemplate(), indent(), NOTES, TemplateServiceDeps, setup(), TemplateStorePort, read(), readLegacyKey() (+26 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (20): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+12 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (20): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, Pending, ApprovalDeps, ApprovalService (+12 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (9): ModelSource, ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), FactoryDeps (+1 more)

### Community 27 - "Community 27"
Cohesion: 0.09
Nodes (23): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+15 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (32): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+24 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (29): App(), Dialog, LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost() (+21 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (13): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+5 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (32): AuthBanner(), Props, FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click() (+24 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (12): AgentCapabilities, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, AskOptions (+4 more)

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (38): ModePlates(), Attachments(), Props, Attachment, Permission, PermissionCard(), EditView(), Tool (+30 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (23): OtpAccess, OtpAccessDeps, OtpRefused, active(), OtpThrottle, setup(), base32Decode(), base32Encode() (+15 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (21): TemplateService, ProviderRegistry, Deps, dirs, writeSecret(), createProfileService(), Deps, ensureHome() (+13 more)

### Community 37 - "Community 37"
Cohesion: 0.10
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (15): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, ProviderContext, runInstallCommand() (+7 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (22): AccountLimit, ProviderUsageSnapshot, killTree(), CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml() (+14 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (5): ChatRuntime, MessageQueue, Queued, ImageInput, McpReloadResult

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (17): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+9 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (9): dial(), LinkPool, LinkPoolDeps, Mux, PairedWith, PairingAsk, listenForPeers(), PeerNode (+1 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (18): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS (+10 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (19): IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService, FilesPort (+11 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (22): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+14 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (28): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+20 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (17): BrowserTabs, Listener, ChatViewers, liveServices(), label(), PreviewService, ReplyLinks, ProfileBundles (+9 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (17): createAgentPort(), engine(), exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand() (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.10
Nodes (27): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, rewriteText(), site (+19 more)

### Community 53 - "Community 53"
Cohesion: 0.13
Nodes (27): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+19 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (12): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+4 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (19): Open, PairingRequests, setup(), digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal() (+11 more)

### Community 57 - "Community 57"
Cohesion: 0.12
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (11): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, memoryServices(), Props (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (24): install(), StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE (+16 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (7): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (18): viaSelf(), bridge(), PeerSocket, Headers, TunnelRequest, TunnelResponse, headersOf(), ServedResponse (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (19): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+11 more)

### Community 67 - "Community 67"
Cohesion: 0.12
Nodes (13): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+5 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (19): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), mcpBody(), McpForm, parseArgs() (+11 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (7): parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore, dirs

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (15): Ask, PairingFlow, PendingAsk, none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema (+7 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (17): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), tunnelRequest() (+9 more)

### Community 73 - "Community 73"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (19): ChatActions, newBody(), turnsToEvents(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery (+11 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 78 - "Community 78"
Cohesion: 0.16
Nodes (17): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, OtpActive(), formatCode() (+9 more)

### Community 79 - "Community 79"
Cohesion: 0.17
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (19): Props, treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message() (+11 more)

### Community 81 - "Community 81"
Cohesion: 0.17
Nodes (20): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+12 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (12): MemoryBranch(), Props, View, DRAG_TYPE, FolderProps, FolderRow(), NoteProps, NoteRow() (+4 more)

### Community 83 - "Community 83"
Cohesion: 0.14
Nodes (20): MemoryExplorer(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+12 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (20): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket() (+12 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.14
Nodes (12): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), setup(), WAKE_MARKER (+4 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (8): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck, JsonNetworkStore

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (15): ModelDropdown(), choose(), RISKY, Dropdown(), choose(), close(), onListKey(), Props (+7 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (12): existingDir(), resolveCwd(), recoverDirectory(), SystemPort, machinePath(), Outgoing, readPath(), writePath() (+4 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (10): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+2 more)

### Community 99 - "Community 99"
Cohesion: 0.08
Nodes (17): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, TreeQuery, ApprovalDecisionSchema (+9 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (10): filterEntries(), PortAllocator, PortRange, DeckError, ErrorKind, STATUS, unavailable(), WrongPasswordError (+2 more)

### Community 103 - "Community 103"
Cohesion: 0.15
Nodes (19): assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+11 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (8): createDeviceTools(), terminal(), IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 105 - "Community 105"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (8): seeded(), setup(), MemoryStorePort, setup(), JsonMemoryStore, fakeMemory(), FakeMemoryStore, MemoryTree

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 110 - "Community 110"
Cohesion: 0.18
Nodes (14): forbidden(), invalid(), RawFileEntry, FileReader, kindOf(), Entry, isFolder(), listDirs() (+6 more)

### Community 113 - "Community 113"
Cohesion: 0.14
Nodes (11): sink(), dirs, input(), runs, setup(), spec(), dirs, input() (+3 more)

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (15): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+7 more)

### Community 115 - "Community 115"
Cohesion: 0.11
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.12
Nodes (10): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+2 more)

### Community 118 - "Community 118"
Cohesion: 0.24
Nodes (4): asBadRequest(), BrowserService, PageInfo, browserRoutes()

### Community 119 - "Community 119"
Cohesion: 0.18
Nodes (4): compactOpenCode(), OpenCodeRpc, Pending, OpenCodeSession

### Community 120 - "Community 120"
Cohesion: 0.17
Nodes (14): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.14
Nodes (16): AgentFeaturesSchema, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+8 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 124 - "Community 124"
Cohesion: 0.22
Nodes (15): call(), Env, readEnv(), HELP, option(), phoneCommand(), phoneHelp(), show() (+7 more)

### Community 125 - "Community 125"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (13): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+5 more)

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (10): defaultShell(), Env, pathKey(), prependToPath(), options(), createMachine(), killTree(), runShell() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (5): ProcessHandle, ProcessSpec, killTree(), FakeProcess, FakeProcessPort

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 130 - "Community 130"
Cohesion: 0.25
Nodes (13): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.14
Nodes (6): NewTabMenu(), Props, PreviewStore, PreviewTabs, TabKind, Props

### Community 132 - "Community 132"
Cohesion: 0.16
Nodes (6): Line, linesOf(), memoryBriefing(), Props, Props, MEMORY_LIMITS

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (14): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+6 more)

### Community 134 - "Community 134"
Cohesion: 0.25
Nodes (9): en, Messages, es, fr, it, ja, pt, ru (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 139 - "Community 139"
Cohesion: 0.19
Nodes (8): chatSocket(), eventsSocket(), toPush(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (11): MachinePort, IdParams, machineRoutes(), idOf(), ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema (+3 more)

### Community 141 - "Community 141"
Cohesion: 0.20
Nodes (11): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), extensionOf() (+3 more)

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (11): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog (+3 more)

### Community 143 - "Community 143"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 144 - "Community 144"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 145 - "Community 145"
Cohesion: 0.22
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 146 - "Community 146"
Cohesion: 0.21
Nodes (11): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+3 more)

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (11): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+3 more)

### Community 148 - "Community 148"
Cohesion: 0.27
Nodes (10): NewSessionDialog(), submit(), Props, BUILTIN, choices(), pickDefault(), PREFERRED, forgetFolder() (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 152 - "Community 152"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 155 - "Community 155"
Cohesion: 0.28
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 156 - "Community 156"
Cohesion: 0.20
Nodes (4): setup(), launcherWith(), state, createProviderRegistry()

### Community 157 - "Community 157"
Cohesion: 0.32
Nodes (7): providerRetry(), now, retryClock(), at(), Json, record(), retryTime()

### Community 158 - "Community 158"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 159 - "Community 159"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 161 - "Community 161"
Cohesion: 0.29
Nodes (3): setup(), setupAgents(), memoryAccess()

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), SignInMethod

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (10): PluginAuthMethodSchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema, SessionStatus, SessionStatusSchema (+2 more)

### Community 169 - "Community 169"
Cohesion: 0.27
Nodes (4): PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 170 - "Community 170"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 171 - "Community 171"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 175 - "Community 175"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 176 - "Community 176"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 177 - "Community 177"
Cohesion: 0.43
Nodes (5): command(), exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 178 - "Community 178"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 180 - "Community 180"
Cohesion: 0.36
Nodes (3): FolderPicker(), Props, useDirs()

### Community 182 - "Community 182"
Cohesion: 0.29
Nodes (3): message(), useLoginFlow(), signinApi

### Community 183 - "Community 183"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 184 - "Community 184"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 185 - "Community 185"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 188 - "Community 188"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 193 - "Community 193"
Cohesion: 0.50
Nodes (3): ImportDialog(), branch(), flip()

### Community 194 - "Community 194"
Cohesion: 0.60
Nodes (3): typeLive(), isLead(), textChange()

### Community 195 - "Community 195"
Cohesion: 0.60
Nodes (3): Props, ProviderPicker(), setupSpecFor()

### Community 196 - "Community 196"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 199 - "Community 199"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1585 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 27` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 28`, `Community 31`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 70`, `Community 72`, `Community 75`, `Community 78`, `Community 79`, `Community 81`, `Community 83`, `Community 90`, `Community 91`, `Community 95`, `Community 97`, `Community 98`, `Community 101`, `Community 103`, `Community 108`, `Community 110`, `Community 113`, `Community 115`, `Community 116`, `Community 120`, `Community 121`, `Community 123`, `Community 125`, `Community 126`, `Community 127`, `Community 129`, `Community 130`, `Community 132`, `Community 133`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 141`, `Community 142`, `Community 143`, `Community 145`, `Community 146`, `Community 152`, `Community 155`, `Community 156`, `Community 157`, `Community 158`, `Community 159`, `Community 160`, `Community 161`, `Community 162`, `Community 163`, `Community 164`, `Community 169`, `Community 175`, `Community 177`, `Community 178`, `Community 183`, `Community 184`, `Community 188`, `Community 194`, `Community 197`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03051454138702461 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 3`, `Community 132`, `Community 5`, `Community 131`, `Community 136`, `Community 9`, `Community 138`, `Community 142`, `Community 16`, `Community 147`, `Community 148`, `Community 28`, `Community 30`, `Community 32`, `Community 34`, `Community 49`, `Community 180`, `Community 181`, `Community 193`, `Community 66`, `Community 195`, `Community 78`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 96`, `Community 126`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04650152107779226 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 32` to `Community 0`, `Community 1`, `Community 129`, `Community 3`, `Community 132`, `Community 5`, `Community 131`, `Community 133`, `Community 136`, `Community 137`, `Community 9`, `Community 138`, `Community 16`, `Community 147`, `Community 148`, `Community 28`, `Community 30`, `Community 160`, `Community 34`, `Community 175`, `Community 49`, `Community 180`, `Community 182`, `Community 55`, `Community 66`, `Community 78`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 96`, `Community 111`, `Community 120`, `Community 125`, `Community 126`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.06900269541778976 - nodes in this community are weakly interconnected._