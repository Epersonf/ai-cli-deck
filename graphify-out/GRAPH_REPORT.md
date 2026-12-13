# Graph Report - ai-cli-deck  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6568 nodes · 19203 edges · 216 communities (170 shown, 46 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 924 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1019d5b0`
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
- Community 211

## God Nodes (most connected - your core abstractions)
1. `vitest` - 268 edges
2. `useT()` - 256 edges
3. `react` - 142 edges
4. `Session` - 107 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 91 edges
9. `createHarness()` - 82 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Provider` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (216 total, 46 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (71): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), ChatHeader(), ChatPane() (+63 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (48): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+40 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (43): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+35 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (29): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+21 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (52): fakePython(), ON, LoginThrottle, Window, ReplyLinks, put(), MachinePort, Container (+44 more)

### Community 5 - "Community 5"
Cohesion: 0.07
Nodes (35): killTree(), locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand() (+27 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (46): filterEntries(), PortAllocator, PortRange, RtkHooksDeps, Target, TARGETS, IGNORED, MAX_FILE_BYTES (+38 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (47): useChat(), ChatTasks(), Permission, Question, QuestionCard(), answerOf(), skip(), submit() (+39 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (56): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink(), claude() (+48 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (17): AgentCapabilities, AgentPort, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityMap (+9 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (49): ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), FileList() (+41 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (45): ArchivedChats(), Props, TitlesState, useChatTitles, forkChoices(), list, groupSessions(), SessionGroup (+37 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (60): Attachments(), Props, AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props (+52 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (19): LauncherDeps, SessionDirectory, BriefingBook, BriefingSnapshot, BriefingStore, ChatSessions, utf8Locale(), SessionStorePort (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (47): runSetup(), terminalIo, PluginRuntime, stringEnv(), centralRecord(), collectEntries(), walk(), Done (+39 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (45): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+37 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (62): label(), notFound(), machinePath(), Outgoing, readPath(), writePath(), createApp(), LEVELS (+54 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (40): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+32 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (24): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+16 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (41): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+33 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (46): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+38 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (33): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+25 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (19): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits, SessionManager (+11 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (20): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+12 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (25): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff() (+17 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (38): copy(), draftOf(), DraftState, useDraft, Markdown, openLink(), Props, transcript() (+30 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (25): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+17 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (21): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps (+13 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (23): startWakeSignal(), createOtp(), chatServices(), defaultShell(), Env, pathKey(), prependToPath(), runCommand() (+15 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (20): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+12 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (25): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, HISTORY (+17 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (28): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), bridge(), PeerSocket (+20 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 34 - "Community 34"
Cohesion: 0.11
Nodes (12): ChatBook, ChatEdits, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice (+4 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (32): AuthBanner(), Props, FlowStepper(), KeyForm(), button(), calls, click(), host (+24 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (16): RtkHooks, service(), TokenSavingService, runInstallCommand(), env, node(), runRtkCommand(), JsonTokenSavingStore (+8 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (19): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+11 more)

### Community 38 - "Community 38"
Cohesion: 0.10
Nodes (24): NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SharingSection(), apply() (+16 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (10): SecureLink, Head, LinkPoolDeps, Mux, StreamHandler, FakeLink, text(), tunnelRequest() (+2 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (13): Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck (+5 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (19): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind (+11 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (29): stop(), coarse(), Composer(), heard(), interrupt(), onKey(), send(), stop() (+21 more)

### Community 46 - "Community 46"
Cohesion: 0.10
Nodes (14): UserInput, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+6 more)

### Community 47 - "Community 47"
Cohesion: 0.14
Nodes (24): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+16 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (21): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (15): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+7 more)

### Community 50 - "Community 50"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (24): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), clip() (+16 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (19): script, StoredAuthSchema, Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP (+11 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 54 - "Community 54"
Cohesion: 0.13
Nodes (20): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+12 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (21): ModelDropdown(), choose(), ModeModelBar(), RISKY, BarState, initial(), useBar, useBarOpen() (+13 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (12): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, tokenSavingWiring() (+4 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (5): root, host(), trackViewport(), Viewport, ViewportHost

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 62 - "Community 62"
Cohesion: 0.12
Nodes (8): PluginContext, create(), command(), create(), binary(), create(), binary(), env()

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (7): PageDiagnosis, VIEWPORT, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (18): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 67 - "Community 67"
Cohesion: 0.15
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 69 - "Community 69"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (20): ImportDialog(), branch(), flip(), Props, MemoryExplorer(), briefingUsed(), buildTree(), build() (+12 more)

### Community 71 - "Community 71"
Cohesion: 0.14
Nodes (20): MemoryBranch(), Props, View, DRAG_TYPE, treeKey(), countNotes(), FolderNode, RootNode (+12 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (4): SignInFlows, SignInService, Provider, LoginSupport

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (20): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), clearToken(), getToken(), initToken() (+12 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (11): Queued, TurnRunner, ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment() (+3 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (25): eventsSocket(), toPush(), AgentFeaturesSchema, AgentKindSchema, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema (+17 more)

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+1 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (9): Entry, AccountLimit, ModelListing, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult, LoginChild (+1 more)

### Community 82 - "Community 82"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 85 - "Community 85"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (17): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+9 more)

### Community 89 - "Community 89"
Cohesion: 0.14
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 90 - "Community 90"
Cohesion: 0.19
Nodes (5): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes()

### Community 91 - "Community 91"
Cohesion: 0.18
Nodes (18): frameUrl(), NewTabMenu(), Props, EMPTY, PreviewState, activeTab(), addTab(), browserNumbers() (+10 more)

### Community 92 - "Community 92"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (5): NetworkService, NetworkNode, NetworkStore, NetworkStatus, parsePeerAddress()

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (11): ChatSupport, chatSupport(), defaultChatHome(), dirs, AGENT_GUIDE, claude, createBuiltin(), codex (+3 more)

### Community 96 - "Community 96"
Cohesion: 0.14
Nodes (11): claudeCommand(), claudeLimits(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl() (+3 more)

### Community 97 - "Community 97"
Cohesion: 0.10
Nodes (18): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+10 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (18): install(), chatApi, ApiError, errorBody(), extensionOf(), failure(), Method, request() (+10 more)

### Community 100 - "Community 100"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 101 - "Community 101"
Cohesion: 0.11
Nodes (11): Env, findExecutable(), ProviderStatusInfo, ProviderStatusResolver, READY, StatusDeps, deps(), resolver() (+3 more)

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (23): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+15 more)

### Community 104 - "Community 104"
Cohesion: 0.12
Nodes (6): NetworkServiceDeps, Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (19): assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+11 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, deviceRouter(), DeviceRouter (+8 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (12): LoginScreen(), Mode, MessageList(), Props, OlderButton(), Props, show(), useStickToBottom() (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (5): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage

### Community 111 - "Community 111"
Cohesion: 0.27
Nodes (17): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+9 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (17): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+9 more)

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (5): compactOpenCode(), OpenCodeConfig, values(), Pending, OpenCodeSession

### Community 114 - "Community 114"
Cohesion: 0.17
Nodes (12): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+4 more)

### Community 115 - "Community 115"
Cohesion: 0.12
Nodes (13): none, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.19
Nodes (11): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+3 more)

### Community 117 - "Community 117"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (16): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+8 more)

### Community 119 - "Community 119"
Cohesion: 0.30
Nodes (13): AgentDeps, AgentTools, registerBrowserTools(), registerDeviceTool(), runAsync(), buildMcpServer(), need(), registerMemoryTool() (+5 more)

### Community 120 - "Community 120"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 122 - "Community 122"
Cohesion: 0.19
Nodes (5): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 127 - "Community 127"
Cohesion: 0.19
Nodes (13): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+5 more)

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 130 - "Community 130"
Cohesion: 0.18
Nodes (13): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.12
Nodes (13): IdParams, ListQuery, CHAT_ID, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema, OpenChatBody (+5 more)

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 133 - "Community 133"
Cohesion: 0.18
Nodes (12): digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.19
Nodes (13): cleanup, get(), port(), proxy(), site(), fromBase32(), proxyHost(), proxyTarget() (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.22
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 136 - "Community 136"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 139 - "Community 139"
Cohesion: 0.23
Nodes (3): agentMemory(), folderAt(), own()

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (6): Line, linesOf(), memoryBriefing(), NoteEditor(), Props, MEMORY_LIMITS

### Community 143 - "Community 143"
Cohesion: 0.24
Nodes (6): antigravityModels(), parseAntigravityModels(), antigravityDriver, create(), binary(), setup()

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (9): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, request() (+1 more)

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (9): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ScreenText, ScreenTextSchema (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.25
Nodes (7): agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 149 - "Community 149"
Cohesion: 0.22
Nodes (11): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+3 more)

### Community 150 - "Community 150"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (8): CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryTreeSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 152 - "Community 152"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 155 - "Community 155"
Cohesion: 0.29
Nodes (3): MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 156 - "Community 156"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 159 - "Community 159"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 160 - "Community 160"
Cohesion: 0.18
Nodes (6): IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 168 - "Community 168"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 169 - "Community 169"
Cohesion: 0.24
Nodes (4): Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 173 - "Community 173"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 175 - "Community 175"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 176 - "Community 176"
Cohesion: 0.28
Nodes (4): BrowserView(), typeLive(), isLead(), textChange()

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 180 - "Community 180"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 183 - "Community 183"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 184 - "Community 184"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 185 - "Community 185"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 187 - "Community 187"
Cohesion: 0.38
Nodes (3): asset(), sha(), cleanup

### Community 188 - "Community 188"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 189 - "Community 189"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 193 - "Community 193"
Cohesion: 0.47
Nodes (3): autoCompactId(), autoCompactOptions(), STEPS

### Community 198 - "Community 198"
Cohesion: 0.70
Nodes (4): failure(), run(), text(), TextResult

### Community 201 - "Community 201"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 202 - "Community 202"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 207 - "Community 207"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1659 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 1` to `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 44`, `Community 45`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 58`, `Community 59`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 78`, `Community 85`, `Community 88`, `Community 91`, `Community 94`, `Community 95`, `Community 96`, `Community 97`, `Community 100`, `Community 101`, `Community 104`, `Community 105`, `Community 107`, `Community 111`, `Community 112`, `Community 116`, `Community 118`, `Community 119`, `Community 120`, `Community 121`, `Community 122`, `Community 125`, `Community 126`, `Community 127`, `Community 128`, `Community 130`, `Community 134`, `Community 135`, `Community 138`, `Community 141`, `Community 142`, `Community 143`, `Community 145`, `Community 147`, `Community 149`, `Community 152`, `Community 154`, `Community 156`, `Community 158`, `Community 159`, `Community 161`, `Community 165`, `Community 166`, `Community 167`, `Community 168`, `Community 175`, `Community 176`, `Community 180`, `Community 183`, `Community 184`, `Community 187`, `Community 188`, `Community 189`, `Community 193`, `Community 194`, `Community 197`, `Community 205`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03751284686536485 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 7` to `Community 0`, `Community 138`, `Community 10`, `Community 12`, `Community 141`, `Community 11`, `Community 17`, `Community 19`, `Community 20`, `Community 25`, `Community 35`, `Community 38`, `Community 45`, `Community 176`, `Community 54`, `Community 182`, `Community 57`, `Community 66`, `Community 70`, `Community 71`, `Community 201`, `Community 89`, `Community 91`, `Community 107`, `Community 111`, `Community 114`, `Community 127`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.042270695027774016 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 13` to `Community 0`, `Community 33`, `Community 2`, `Community 3`, `Community 130`, `Community 1`, `Community 6`, `Community 135`, `Community 11`, `Community 79`, `Community 16`, `Community 177`, `Community 19`, `Community 22`, `Community 24`, `Community 27`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.035636679704476315 - nodes in this community are weakly interconnected._