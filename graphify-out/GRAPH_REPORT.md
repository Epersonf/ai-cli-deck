# Graph Report - ai-cli-deck  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6528 nodes · 18922 edges · 221 communities (177 shown, 44 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 915 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e18e1357`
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
- Community 216

## God Nodes (most connected - your core abstractions)
1. `vitest` - 266 edges
2. `useT()` - 252 edges
3. `react` - 142 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 88 edges
8. `createHarness()` - 82 edges
9. `Session` - 81 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (221 total, 44 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (65): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+57 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (70): autoCompactId(), ChatHeader(), ChatPane(), Props, useReportViewing(), useChat(), ChatTasks(), stop() (+62 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (57): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+49 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (54): NoteRow(), TitlesState, useChatTitles, forkChoices(), list, ForkDialog(), ForkHost(), ForkState (+46 more)

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (38): locate(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, Permission, antigravityCommand() (+30 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (49): Props, SendChoice, SteerDialog(), show(), DevicesDialog(), NearbyList(), useNetwork, PairDialog() (+41 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (40): local, remote, script, StoredAuthSchema, python, dirs, FileSchema, tree (+32 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (49): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+41 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (32): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooks (+24 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (36): createAuth(), createOtp(), JsonAuthStore, assertSecureBind(), isLoopbackHost(), LOOPBACK, defaultShell(), Env (+28 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (48): runSetup(), terminalIo, PluginContext, PluginInstallResult, PluginRuntime, stringEnv(), centralRecord(), collectEntries() (+40 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (45): ImportDialog(), branch(), flip(), Props, ProfileDialog(), Props, ProfilesState, useProfiles (+37 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (27): UsageReading, fakeQuery(), InputChannel, withIdleQuery(), Window, WINDOWS, claudeModels(), spec (+19 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (23): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), removeProfile(), put(), RuntimeFactory (+15 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (22): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelCatalog (+14 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (41): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+33 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (14): AgentRun, PermissionAnswer, AntigravityRun, dirs, input(), runs, setup(), spec() (+6 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (40): PreviewService, PreviewTarget, DeckError, ErrorKind, STATUS, WrongPasswordError, AgentDeps, AgentTools (+32 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (42): copy(), Props, dispatchMessage(), Markdown, openLink(), Props, ChatTask, ConfirmHost() (+34 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (47): Attachments(), Props, MessageList(), MessageRow, seconds(), OlderButton(), Props, show() (+39 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (42): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), sink(), claude(), FileChatLog, feed() (+34 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (27): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+19 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (24): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, ipv4() (+16 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (21): SecureLink, viaSelf(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler, bridge() (+13 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (28): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, dirs (+20 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (43): notFound(), machinePath(), Outgoing, readPath(), writePath(), walk(), createApp(), LEVELS (+35 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (29): ChatService, ChatServiceDeps, ChatSessions, shorten(), toInfo(), ChatEntry, ChatFilesPort, ChatReader (+21 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (30): fakePython(), ON, ReplyLinks, DeviceRequest, ProfileBundles, ProviderStatusInfo, TEMPLATE_SKELETON, Container (+22 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (26): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin (+18 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (36): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+28 more)

### Community 31 - "Community 31"
Cohesion: 0.10
Nodes (20): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+12 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (30): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (16): UserInput, IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+8 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (17): Activity, ActivityTracker, clip(), summaryOf(), setup(), BrowserTabs, Listener, ChatViewers (+9 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (8): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext, FileBriefingStore

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (21): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), MemoryStore (+13 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (14): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+6 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (14): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+6 more)

### Community 39 - "Community 39"
Cohesion: 0.12
Nodes (27): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+19 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 43 - "Community 43"
Cohesion: 0.11
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (9): guardedSink(), AgentCapabilities, AgentPort, AgentSink, AgentSpec, RewindResult, antigravityDriver, AntigravityPermissions (+1 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (21): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+13 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (24): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), NameParams, Params, ForceQuery (+16 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (14): Entry, AccountLimit, ChatSupport, ModelListing, Provider, ProviderUsageSnapshot, PluginHooks, LoginSupport (+6 more)

### Community 48 - "Community 48"
Cohesion: 0.10
Nodes (21): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parentOf() (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.11
Nodes (23): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+15 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (14): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+6 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (17): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, Props, message(), useLoginFlow(), AuthInfoSchema, FsDirs (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 53 - "Community 53"
Cohesion: 0.14
Nodes (27): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), EMPTY, PreviewState (+19 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (19): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+11 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (19): DecisionBody, IdParams, ListQuery, cleanup, chatSocket(), eventsSocket(), toPush(), acceptInput() (+11 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (5): ChatBook, bookWith(), turn(), walkBack(), ChatEdits

### Community 61 - "Community 61"
Cohesion: 0.13
Nodes (8): ChatSettings, RunState, Queued, runtimeControls(), RuntimeDeps, Props, AgentFeatures, ChatConfig

### Community 62 - "Community 62"
Cohesion: 0.15
Nodes (21): Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom(), dropFolder() (+13 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (11): AgentConfig, Context, compactOpenCode(), OpenCodeConfig, OpenCodeRpc, Pending, OpenCodeSession, opencodeModels() (+3 more)

### Community 66 - "Community 66"
Cohesion: 0.11
Nodes (12): Pending, ApprovalDeps, ApprovalService, SessionDirectory, setup(), worktreePathFor(), conflict(), WorktreePort (+4 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (20): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), clip() (+12 more)

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (17): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+9 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (19): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+11 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 71 - "Community 71"
Cohesion: 0.13
Nodes (19): OtpAccess, OtpAccessDeps, OtpRefused, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret() (+11 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (8): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (12): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+4 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (8): startPluginLogin(), killTree(), CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml(), compactCodex()

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (11): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), end, trimLog(), ChatSnapshot (+3 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (13): GitReviewService, gitRoutes(), id(), IdParams, GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema (+5 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (16): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), tunnelRequest() (+8 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (21): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+13 more)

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
Cohesion: 0.10
Nodes (18): socketUrl(), getToken(), initToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush() (+10 more)

### Community 90 - "Community 90"
Cohesion: 0.14
Nodes (20): CodexBin, resolveCodex(), codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits() (+12 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (8): Active, opencode, AuthCli, LoginChild, LoginKind, setup(), FakeChild, service()

### Community 95 - "Community 95"
Cohesion: 0.16
Nodes (6): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 96 - "Community 96"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 97 - "Community 97"
Cohesion: 0.09
Nodes (19): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+11 more)

### Community 98 - "Community 98"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 99 - "Community 99"
Cohesion: 0.13
Nodes (8): claudeLimits(), deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 100 - "Community 100"
Cohesion: 0.23
Nodes (19): autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft() (+11 more)

### Community 102 - "Community 102"
Cohesion: 0.09
Nodes (8): createDeviceTools(), terminal(), IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 103 - "Community 103"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (4): RunnerDeps, TurnRunner, ImageInput, McpReloadResult

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (17): install(), chatApi, ApiError, errorBody(), extensionOf(), failure(), Method, request() (+9 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (9): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles() (+1 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 111 - "Community 111"
Cohesion: 0.16
Nodes (9): MemoryBranch(), Props, View, NoteProps, FolderNode, RootNode, Props, MemoryEntry (+1 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (17): ChatEventSchema, ChatPartial, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessage (+9 more)

### Community 113 - "Community 113"
Cohesion: 0.19
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 114 - "Community 114"
Cohesion: 0.13
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (10): MemoryStorePort, JsonMemoryStore, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryTree, MemoryTreeSchema (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (12): AgentSetup, PluginAuthentication, chatSupport(), defaultChatHome(), Props, CLAUDE, CODEX, KEY_ONLY (+4 more)

### Community 118 - "Community 118"
Cohesion: 0.17
Nodes (4): create(), binary(), create(), binary()

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (16): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+8 more)

### Community 120 - "Community 120"
Cohesion: 0.10
Nodes (14): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, TreeQuery, AGENT_PATH (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (13): none, DeckNameSchema, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema (+5 more)

### Community 122 - "Community 122"
Cohesion: 0.28
Nodes (6): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf()

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 124 - "Community 124"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 125 - "Community 125"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (11): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+3 more)

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 130 - "Community 130"
Cohesion: 0.17
Nodes (10): fromReplay(), EMPTY, config, config, useChats, olderBlocks(), runningCount(), TaskEvent (+2 more)

### Community 131 - "Community 131"
Cohesion: 0.14
Nodes (8): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (16): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+8 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+8 more)

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (13): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState (+5 more)

### Community 138 - "Community 138"
Cohesion: 0.15
Nodes (4): AuthService, digest(), safeEqual(), status()

### Community 139 - "Community 139"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 140 - "Community 140"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (11): treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message(), moveFolder() (+3 more)

### Community 142 - "Community 142"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (4): active(), OtpThrottle, setup(), otpKit()

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (6): BrowserView(), typeLive(), isLead(), textChange(), usePageGestures(), scroll()

### Community 145 - "Community 145"
Cohesion: 0.14
Nodes (4): NewTabMenu(), Props, PreviewStore, TabKind

### Community 146 - "Community 146"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 147 - "Community 147"
Cohesion: 0.22
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 148 - "Community 148"
Cohesion: 0.23
Nodes (7): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer()

### Community 149 - "Community 149"
Cohesion: 0.26
Nodes (9): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), useShortcuts(), onKey(), runBang() (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 152 - "Community 152"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 153 - "Community 153"
Cohesion: 0.30
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 154 - "Community 154"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (8): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBodySchema, ExecResultSchema, ScreenText, ScreenTextSchema, TerminalInputBodySchema

### Community 158 - "Community 158"
Cohesion: 0.22
Nodes (10): Block, ChatState, Props, Props, doneCount(), record(), stateOf(), Todo (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 161 - "Community 161"
Cohesion: 0.27
Nodes (4): applyMemoryRequest(), setup(), setupAgents(), memoryAccess()

### Community 162 - "Community 162"
Cohesion: 0.27
Nodes (5): seeded(), setup(), setup(), fakeMemory(), FakeMemoryStore

### Community 164 - "Community 164"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 165 - "Community 165"
Cohesion: 0.33
Nodes (9): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 167 - "Community 167"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 168 - "Community 168"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 172 - "Community 172"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 173 - "Community 173"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 178 - "Community 178"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 179 - "Community 179"
Cohesion: 0.31
Nodes (6): CacheWarning, cacheWarning(), now, Props, request(), ChatUsage

### Community 181 - "Community 181"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 182 - "Community 182"
Cohesion: 0.31
Nodes (6): AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand(), fold(), user

### Community 183 - "Community 183"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 184 - "Community 184"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 186 - "Community 186"
Cohesion: 0.25
Nodes (6): Command, FIELD_KEYS, KNOWN, Translate, MessageKey, TemplateField

### Community 188 - "Community 188"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 189 - "Community 189"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 194 - "Community 194"
Cohesion: 0.43
Nodes (4): runShell(), shellWaiting(), waiting, withShellOutput()

### Community 196 - "Community 196"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 197 - "Community 197"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 204 - "Community 204"
Cohesion: 0.40
Nodes (3): filesMayHaveChanged(), TickState, timers

### Community 206 - "Community 206"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 208 - "Community 208"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 209 - "Community 209"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 213 - "Community 213"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `host`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1665 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 24`, `Community 25`, `Community 27`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 43`, `Community 44`, `Community 45`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 53`, `Community 54`, `Community 55`, `Community 57`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 71`, `Community 73`, `Community 74`, `Community 75`, `Community 78`, `Community 81`, `Community 83`, `Community 84`, `Community 90`, `Community 94`, `Community 97`, `Community 100`, `Community 112`, `Community 113`, `Community 117`, `Community 123`, `Community 125`, `Community 129`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 136`, `Community 139`, `Community 140`, `Community 143`, `Community 144`, `Community 146`, `Community 147`, `Community 149`, `Community 151`, `Community 153`, `Community 154`, `Community 155`, `Community 158`, `Community 160`, `Community 161`, `Community 162`, `Community 164`, `Community 165`, `Community 166`, `Community 167`, `Community 168`, `Community 169`, `Community 172`, `Community 173`, `Community 179`, `Community 181`, `Community 182`, `Community 184`, `Community 188`, `Community 194`, `Community 195`, `Community 196`, `Community 197`, `Community 198`, `Community 203`, `Community 204`, `Community 208`, `Community 212`, `Community 216`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **What connects `host`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03418803418803419 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 5` to `Community 0`, `Community 1`, `Community 3`, `Community 132`, `Community 133`, `Community 7`, `Community 139`, `Community 11`, `Community 141`, `Community 18`, `Community 19`, `Community 149`, `Community 153`, `Community 154`, `Community 30`, `Community 160`, `Community 164`, `Community 39`, `Community 48`, `Community 49`, `Community 51`, `Community 181`, `Community 53`, `Community 54`, `Community 59`, `Community 195`, `Community 79`, `Community 212`, `Community 100`, `Community 107`, `Community 125`, `Community 126`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.036329762459245456 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 3` to `Community 66`, `Community 35`, `Community 2`, `Community 6`, `Community 7`, `Community 135`, `Community 9`, `Community 74`, `Community 13`, `Community 110`, `Community 17`, `Community 82`, `Community 211`, `Community 18`, `Community 25`, `Community 26`, `Community 29`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03651866151866152 - nodes in this community are weakly interconnected._