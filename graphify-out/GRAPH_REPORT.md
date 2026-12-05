# Graph Report - ai-cli-deck  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6390 nodes · 18659 edges · 203 communities (165 shown, 38 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `83664184`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 252 edges
2. `useT()` - 246 edges
3. `react` - 135 edges
4. `Session` - 104 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 88 edges
9. `createHarness()` - 79 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (203 total, 38 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (68): ChatSessions, FakeStore, SendProfileState, useSendProfile, useAndroidBack(), working, TitlesState, useChatTitles (+60 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (65): Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf(), StopQueueDialog() (+57 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (64): draftOf(), DraftState, useDraft, AndroidBridge, downloadImage(), ImageCard(), Props, useDraftText() (+56 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (64): Attachments(), Props, ChatHeader(), ChatPane(), Props, useReportViewing(), ChatTasks(), stop() (+56 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (74): fakePython(), ON, MachinePort, DeviceRequest, ProfileBundles, ProviderStatusInfo, Container, createApp() (+66 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (17): ChatBook, ChatEdits, ChatSettings, RunState, chatSink(), SinkHost, Queued, runtimeControls() (+9 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (34): ChatActionsDeps, SETTINGS, ChatServiceDeps, asLimits(), LimitBook, LimitStore, LimitProbe, limit (+26 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (31): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooks (+23 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (64): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+56 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (55): KINDS, FolderRow(), NoteRow(), AuthBanner(), Props, FlowStepper(), KeyForm(), Props (+47 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (45): BrowserInstall(), BrowserView(), typeLive(), frameUrl(), FrameView(), Props, isLead(), textChange() (+37 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (30): AgentLauncher, setup(), launcherWith(), state, talked(), later, talked(), theChat (+22 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (35): existingDir(), filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+27 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (48): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+40 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (40): isWithin(), resolveInside(), tree, FileSchema, claudeProjectDir(), claudeRewind(), entryBefore(), restoreFiles() (+32 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (9): ChatRuntime, ChatTuning, TuningDeps, runtimeWiring(), TurnNotice, RunnerDeps, TurnRunner, ImageInput (+1 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (25): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+17 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (41): AgentCapabilities, UsageReading, isAuthLine(), fakeQuery(), sink(), claude(), feed(), spec (+33 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (27): startWakeSignal(), createAgentPort(), engine(), createAuth(), createOtp(), JsonAuthStore, StoredAuthSchema, assertSecureBind() (+19 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+24 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (41): runSetup(), PluginContext, PluginInstallResult, script, centralRecord(), collectEntries(), walk(), Done (+33 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (24): killTree(), AcpResponder, Permission, AppServer, CodexAppServerConnection, config, connect(), FakeServer (+16 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (36): jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), forwardHeaders(), HOP (+28 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (31): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+23 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (24): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch() (+16 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (32): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, TEMPLATE_SKELETON (+24 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (17): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+9 more)

### Community 28 - "Community 28"
Cohesion: 0.13
Nodes (25): locate(), antigravityAuth(), jsonList(), antigravityCommand(), antigravityPromptUsage(), antigravityUsageUpdate(), num(), obj() (+17 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (11): Limit, ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), memoryServices() (+3 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+14 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (13): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+5 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (32): useChat(), HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), ModelDropdown(), choose() (+24 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (13): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+5 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (11): AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, AskOptions, ClaudePermissions (+3 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (29): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+21 more)

### Community 37 - "Community 37"
Cohesion: 0.11
Nodes (31): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+23 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (22): PluginRuntime, Env, pathKey(), prependToPath(), dirs, withPlugin(), createProfileService(), Deps (+14 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (15): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+7 more)

### Community 40 - "Community 40"
Cohesion: 0.10
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 41 - "Community 41"
Cohesion: 0.12
Nodes (32): ChatEntry, ChatFilesPort, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+24 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (6): LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, ProviderContext, FileBriefingStore

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (25): eventsToTurns(), turnsToEvents(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog() (+17 more)

### Community 44 - "Community 44"
Cohesion: 0.11
Nodes (8): put(), SessionEdits, SessionManager, size(), withMeta(), SessionRegistry, sessionRoutes(), tasksTerminal()

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 48 - "Community 48"
Cohesion: 0.10
Nodes (28): AUTH_MARKER, isAuthFailure(), markAuth(), AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage() (+20 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (26): dial(), b64(), bytesOf(), hangUp(), inbox(), Msg, askPairing(), nameOf() (+18 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (30): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+22 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (28): parseAutoCompact(), AgentSetup, AgentKind, AutoCompact, AutoCompactSchema, ChatEventSchema, Effort, EffortSchema (+20 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (21): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), mcpBody() (+13 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (18): ephemeralKey(), publicOf(), SigningKey, verifySignature(), Me, ListenerHandlers, acceptLink(), deriveKeys() (+10 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (28): Markdown, openLink(), Props, ModelFooter(), isTop(), norm(), parentOf(), parts() (+20 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (16): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+8 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (20): ChatActions, newBody(), ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (23): terminalIo, chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+15 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (23): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+15 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 61 - "Community 61"
Cohesion: 0.17
Nodes (24): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+16 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (20): PortRange, DeckError, ErrorKind, forbidden(), STATUS, unavailable(), WrongPasswordError, HttpPhoneBridge (+12 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (22): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+14 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 68 - "Community 68"
Cohesion: 0.14
Nodes (19): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+11 more)

### Community 69 - "Community 69"
Cohesion: 0.12
Nodes (17): digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+9 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (5): SignInFlows, SignInService, Provider, signInRoutes(), idOf()

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 77 - "Community 77"
Cohesion: 0.17
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInDeps, AuthCli, LoginChild, LoginKind, LoginSupport (+1 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (16): fold(), searchTools(), ToolEntry, OFF, open(), RTK, Key, load() (+8 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+1 more)

### Community 82 - "Community 82"
Cohesion: 0.13
Nodes (7): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 88 - "Community 88"
Cohesion: 0.09
Nodes (11): createDeviceTools(), terminal(), peer(), setup(), text(), IdParams, SendProfileBody, NetworkSettingsBodySchema (+3 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 92 - "Community 92"
Cohesion: 0.11
Nodes (10): MemoryBranch(), Props, View, FolderProps, NoteProps, FolderNode, RootNode, Props (+2 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (14): withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher, idsOf() (+6 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 96 - "Community 96"
Cohesion: 0.15
Nodes (4): UserInput, CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (19): runShell(), shellWaiting(), waiting, withShellOutput(), install(), ApiError, errorBody(), extensionOf() (+11 more)

### Community 98 - "Community 98"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 100 - "Community 100"
Cohesion: 0.15
Nodes (9): applyMemoryRequest(), PreviewService, PreviewTarget, connect(), setupAgents(), memoryAccess(), isLocalUrl(), LOCAL_HOSTS (+1 more)

### Community 101 - "Community 101"
Cohesion: 0.11
Nodes (13): killTree(), runShell(), ShellOptions, IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema (+5 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (9): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+1 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (22): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+14 more)

### Community 104 - "Community 104"
Cohesion: 0.16
Nodes (5): grokAuth(), GrokConfig, GrokRpc, Pending, GrokSession

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (4): AntigravityConfig, AntigravityRpc, Pending, AntigravitySession

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (16): machinePath(), Outgoing, readPath(), writePath(), ReadQuery, WriteQuery, exists(), freeName() (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (15): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema, ChangePasswordBody (+7 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (14): socketUrl(), getToken(), initToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, memoryPush(), openEventsSocket() (+6 more)

### Community 112 - "Community 112"
Cohesion: 0.20
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 113 - "Community 113"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 114 - "Community 114"
Cohesion: 0.17
Nodes (9): AGENT_GUIDE, agentGuide(), codexGuide(), opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary() (+1 more)

### Community 115 - "Community 115"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (13): chatApi, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ForkSessionBody, MemoryRequestSchema (+5 more)

### Community 117 - "Community 117"
Cohesion: 0.12
Nodes (12): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+4 more)

### Community 118 - "Community 118"
Cohesion: 0.21
Nodes (10): CATALOG, en, Messages, es, fr, it, ja, pt (+2 more)

### Community 119 - "Community 119"
Cohesion: 0.19
Nodes (6): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 124 - "Community 124"
Cohesion: 0.17
Nodes (7): MemoryStorePort, JsonMemoryStore, CreateMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryTree, MemoryTreeSchema

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (4): context(), setup(), FakeChild, service()

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 128 - "Community 128"
Cohesion: 0.11
Nodes (11): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, TreeQuery, CreateMemoryFolderBodySchema (+3 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (4): agentMemory(), folderAt(), own(), MemoryDeps

### Community 131 - "Community 131"
Cohesion: 0.35
Nodes (4): asBadRequest(), BrowserService, PageInfo, browserRoutes()

### Community 132 - "Community 132"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 134 - "Community 134"
Cohesion: 0.19
Nodes (10): Draft, Moving, Naming, EMPTY, useMemoryView(), message(), moveFolder(), moveNote() (+2 more)

### Community 135 - "Community 135"
Cohesion: 0.23
Nodes (6): resolveCwd(), ChatFiles, chatServices(), GitOutput, GitRun, runGit()

### Community 136 - "Community 136"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (9): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (12): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+4 more)

### Community 140 - "Community 140"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (5): acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 142 - "Community 142"
Cohesion: 0.30
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 143 - "Community 143"
Cohesion: 0.20
Nodes (11): submit(), submit(), Message, PasswordSection(), apply(), load(), remove(), submit() (+3 more)

### Community 144 - "Community 144"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 145 - "Community 145"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (5): claudeCommand(), deepseekCredits(), create(), create(), binary()

### Community 148 - "Community 148"
Cohesion: 0.22
Nodes (10): DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog, interpolate() (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.32
Nodes (7): providerRetry(), now, retryClock(), at(), Json, record(), retryTime()

### Community 150 - "Community 150"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 151 - "Community 151"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 152 - "Community 152"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 155 - "Community 155"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 156 - "Community 156"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 157 - "Community 157"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 164 - "Community 164"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 168 - "Community 168"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 171 - "Community 171"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 172 - "Community 172"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 174 - "Community 174"
Cohesion: 0.36
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 178 - "Community 178"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 179 - "Community 179"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 181 - "Community 181"
Cohesion: 0.38
Nodes (3): Line, linesOf(), memoryBriefing()

### Community 183 - "Community 183"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 187 - "Community 187"
Cohesion: 0.53
Nodes (5): browserSocket(), messageOf(), BrowserServerMessage, parseBrowserClientMessage(), sessionOfPreviewKey()

### Community 189 - "Community 189"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 191 - "Community 191"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 193 - "Community 193"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 197 - "Community 197"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1603 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 11` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 31`, `Community 33`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 43`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 68`, `Community 69`, `Community 73`, `Community 77`, `Community 78`, `Community 79`, `Community 87`, `Community 88`, `Community 94`, `Community 95`, `Community 97`, `Community 100`, `Community 102`, `Community 109`, `Community 110`, `Community 112`, `Community 114`, `Community 115`, `Community 118`, `Community 119`, `Community 120`, `Community 122`, `Community 125`, `Community 126`, `Community 132`, `Community 136`, `Community 137`, `Community 140`, `Community 141`, `Community 142`, `Community 144`, `Community 145`, `Community 149`, `Community 150`, `Community 151`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 162`, `Community 163`, `Community 164`, `Community 171`, `Community 172`, `Community 178`, `Community 181`, `Community 183`, `Community 195`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03492857887602961 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 2`, `Community 3`, `Community 132`, `Community 5`, `Community 134`, `Community 8`, `Community 9`, `Community 10`, `Community 13`, `Community 143`, `Community 144`, `Community 148`, `Community 33`, `Community 176`, `Community 50`, `Community 54`, `Community 189`, `Community 63`, `Community 68`, `Community 77`, `Community 79`, `Community 91`, `Community 95`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04668240230789405 - nodes in this community are weakly interconnected._
- **Why does `createAgentTools()` connect `Community 65` to `Community 128`, `Community 129`, `Community 100`, `Community 37`, `Community 4`, `Community 103`, `Community 11`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03292236824278553 - nodes in this community are weakly interconnected._