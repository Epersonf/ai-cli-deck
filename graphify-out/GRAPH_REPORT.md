# Graph Report - ai-cli-deck  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6372 nodes · 18644 edges · 207 communities (162 shown, 45 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c7eaa7c`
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
- Community 202
- Community 203

## God Nodes (most connected - your core abstractions)
1. `vitest` - 249 edges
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
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (207 total, 45 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (91): SessionDirectory, FakeStore, App(), Dialog, ApprovalsPanel(), MemoryApproval(), LoginScreen(), Props (+83 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (116): fakePython(), ON, ReplyLinks, checkWav(), WavCheck, VoicePort, MachinePort, ProviderStatusInfo (+108 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (68): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), exportTemplate(), indent() (+60 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (79): useApprovals, ChatHeader(), ChatPane(), Props, useReportViewing(), coarse(), Composer(), heard() (+71 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (68): ConfirmDelete(), Props, ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs() (+60 more)

### Community 5 - "Community 5"
Cohesion: 0.07
Nodes (36): UserInput, AntigravityMap, jsonList(), AcpResponder, Permission, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+28 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (42): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+34 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (50): existingDir(), resolveCwd(), filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps (+42 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (28): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Entry (+20 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (34): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifier, ApprovalNotifierDeps, Pending (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (49): killTree(), runShell(), ShellOptions, jsonCall(), jsonOf(), parse(), text(), DEVICE_ACTIONS (+41 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (30): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, depth() (+22 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (51): Mode, applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId() (+43 more)

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (48): AgentSink, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now (+40 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (46): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+38 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (55): ModePlates(), AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, seconds(), ModelFooter() (+47 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (43): ApprovalsBadge(), host, DevicesDialog(), NearbyList(), useNetwork, PairDialog(), PairingRequestHost(), PeerList() (+35 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (46): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+38 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (31): startWakeSignal(), PortAllocator, PortRange, createAgentPort(), engine(), createOtp(), chatServices(), defaultShell() (+23 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (29): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+21 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (29): IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+21 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (51): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+43 more)

### Community 22 - "Community 22"
Cohesion: 0.08
Nodes (33): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+25 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (25): killTree(), locate(), claudeCommand(), CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), SANDBOX (+17 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (26): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+18 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (40): ComposerRow(), MicButton(), recordable(), OptionsToggle(), RISKY, mainAction(), Props, SendButton() (+32 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (8): guardedSink(), PermissionAnswer, AntigravityPermissions, AntigravityRun, ClaudePermissions, Waiting, GrokRun, OpenCodeRun

### Community 27 - "Community 27"
Cohesion: 0.10
Nodes (33): View, MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle() (+25 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (9): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+1 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (30): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+22 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (33): FolderRow(), AuthBanner(), Props, FlowStepper(), KeyForm(), button(), calls, click() (+25 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (16): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+8 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (9): SecureLink, dial(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler, listenForPeers() (+1 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (26): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+18 more)

### Community 35 - "Community 35"
Cohesion: 0.12
Nodes (11): ChatBook, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, AgentPort, config (+3 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (16): closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), chatReplay(), Origin (+8 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (10): NetworkService, NetworkServiceDeps, Ask, FoundDeck, NetworkNode, PendingAsk, NetworkStore, NearbyDeck (+2 more)

### Community 41 - "Community 41"
Cohesion: 0.13
Nodes (25): AgentMemoryTools, Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom() (+17 more)

### Community 42 - "Community 42"
Cohesion: 0.10
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+14 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (16): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, JsonAgentToolsStore (+8 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (21): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand(), Runner (+13 more)

### Community 46 - "Community 46"
Cohesion: 0.10
Nodes (25): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+17 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (17): PairingFlow, digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices() (+9 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (20): ChatActions, newBody(), turnsToEvents(), shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+12 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, newFileDiff() (+5 more)

### Community 51 - "Community 51"
Cohesion: 0.12
Nodes (7): SessionEdits, size(), withMeta(), Runtime, SessionRegistry, withSharedCwd(), CHAT_META

### Community 52 - "Community 52"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (14): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, TurnNotifierDeps (+6 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (6): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), JsonModelStore

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (15): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginHooks, LoginSupport, ChatUsageSchema, TurnUsageSchema (+7 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (11): AgentCapabilities, AgentRun, AgentSpec, RewindResult, dirs, input(), runs, setup() (+3 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (17): ChatActionsDeps, SETTINGS, eventsToTurns(), Origin, RewindPlan, RewindRequest, handoverPrompt(), newSession() (+9 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (15): BoardDeps, Entry, TaskBoard, TasksState, NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, Task (+7 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (3): ChatEdits, ChatRuntime, ChatPartial

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemoryDeps, MemoryService, Props, MemoryState, MemoryScope (+1 more)

### Community 63 - "Community 63"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 64 - "Community 64"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.15
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (17): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), McpNameSchema (+9 more)

### Community 67 - "Community 67"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 68 - "Community 68"
Cohesion: 0.15
Nodes (18): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, OtpActive(), formatCode() (+10 more)

### Community 69 - "Community 69"
Cohesion: 0.11
Nodes (19): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+11 more)

### Community 70 - "Community 70"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (9): antigravityModels(), parseAntigravityModels(), antigravityAuth(), AntigravityConfig, antigravityDriver, antigravityCommand(), AntigravityRpc, Pending (+1 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.17
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 76 - "Community 76"
Cohesion: 0.08
Nodes (14): Props, message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 81 - "Community 81"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (10): chatSupport(), defaultChatHome(), dirs, claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS (+2 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 85 - "Community 85"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (7): GitReviewService, entry(), setup(), WorkspaceService, gitRoutes(), id(), workspaceRoutes()

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (11): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+3 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (14): Props, none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema (+6 more)

### Community 90 - "Community 90"
Cohesion: 0.24
Nodes (17): AgentDeps, AgentTools, registerBrowserTools(), registerDeviceTool(), failure(), run(), runAsync(), text() (+9 more)

### Community 91 - "Community 91"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (8): ChatServiceDeps, ChatSessions, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, ChatFiles, FakeChatReader

### Community 95 - "Community 95"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 96 - "Community 96"
Cohesion: 0.11
Nodes (6): context(), create(), binary(), setup(), FakeChild, ProviderInfoSchema

### Community 97 - "Community 97"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (23): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+15 more)

### Community 99 - "Community 99"
Cohesion: 0.17
Nodes (3): SignInFlows, SignInService, SignInFlow

### Community 100 - "Community 100"
Cohesion: 0.12
Nodes (15): IdParams, TreeQuery, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema, CreateMemoryFolderBodySchema (+7 more)

### Community 102 - "Community 102"
Cohesion: 0.17
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), PluginAuthentication, PluginInstallResult (+4 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (3): RunnerDeps, TurnRunner, McpReloadResult

### Community 106 - "Community 106"
Cohesion: 0.17
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AuthCli, LoginKind, service(), AgentKind

### Community 107 - "Community 107"
Cohesion: 0.16
Nodes (14): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 109 - "Community 109"
Cohesion: 0.18
Nodes (12): Queued, ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 111 - "Community 111"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (13): clamp(), PageState, streamUrl(), useBrowserStream(), API_BASE, match, socketUrl(), ChatSocket (+5 more)

### Community 113 - "Community 113"
Cohesion: 0.10
Nodes (16): chatApi, AgentFeaturesSchema, AgentKindSchema, ForkSessionBody, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS (+8 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (12): InputChannel, isOwnAnswer(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage() (+4 more)

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 117 - "Community 117"
Cohesion: 0.17
Nodes (14): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, Effort, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+6 more)

### Community 118 - "Community 118"
Cohesion: 0.22
Nodes (6): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, BROWSER_VIEWPORT

### Community 119 - "Community 119"
Cohesion: 0.23
Nodes (4): asBadRequest(), BrowserPages, BrowserService, browserRoutes()

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 121 - "Community 121"
Cohesion: 0.20
Nodes (7): PluginContext, opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary(), env()

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (11): collectEntries(), walk(), python, zipStream(), inspectPluginArchive(), PluginArchive, installPlugin(), MODULES (+3 more)

### Community 124 - "Community 124"
Cohesion: 0.26
Nodes (12): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+4 more)

### Community 126 - "Community 126"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 127 - "Community 127"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.24
Nodes (11): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+3 more)

### Community 129 - "Community 129"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 130 - "Community 130"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 131 - "Community 131"
Cohesion: 0.18
Nodes (10): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (9): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, ChatState, request() (+1 more)

### Community 133 - "Community 133"
Cohesion: 0.22
Nodes (5): AGENT_GUIDE, agentGuide(), codexGuide(), create(), binary()

### Community 134 - "Community 134"
Cohesion: 0.21
Nodes (12): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (3): MemoryStorePort, JsonMemoryStore, MemoryTreeSchema

### Community 138 - "Community 138"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 140 - "Community 140"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 142 - "Community 142"
Cohesion: 0.24
Nodes (4): agentMemory(), folderAt(), own(), AgentMemoryDeps

### Community 143 - "Community 143"
Cohesion: 0.28
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.22
Nodes (10): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+2 more)

### Community 145 - "Community 145"
Cohesion: 0.21
Nodes (8): runShell(), shellWaiting(), waiting, install(), request(), modelApi, installProvider(), ExecResultSchema

### Community 146 - "Community 146"
Cohesion: 0.27
Nodes (11): ApiError, errorBody(), extensionOf(), failure(), Method, requestHere(), send(), sendRaw() (+3 more)

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (4): MemorySource, CreateMemoryBody, MemoryEntrySchema, MemoryFolderSchema

### Community 148 - "Community 148"
Cohesion: 0.23
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 150 - "Community 150"
Cohesion: 0.29
Nodes (4): runSetup(), exportPlugin(), removePlugin(), ProviderPlugins

### Community 151 - "Community 151"
Cohesion: 0.29
Nodes (6): NewTabMenu(), Props, PreviewTabs, TabKind, PreviewTabsBar(), Props

### Community 152 - "Community 152"
Cohesion: 0.25
Nodes (6): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 154 - "Community 154"
Cohesion: 0.25
Nodes (7): EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), PushMessage

### Community 155 - "Community 155"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.24
Nodes (4): Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 161 - "Community 161"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 162 - "Community 162"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 169 - "Community 169"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 171 - "Community 171"
Cohesion: 0.28
Nodes (4): BrowserView(), typeLive(), isLead(), textChange()

### Community 175 - "Community 175"
Cohesion: 0.43
Nodes (5): codexModels(), configModel(), parseCatalog(), Row, RunCodex

### Community 178 - "Community 178"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 179 - "Community 179"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 181 - "Community 181"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 183 - "Community 183"
Cohesion: 0.48
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 187 - "Community 187"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 189 - "Community 189"
Cohesion: 0.53
Nodes (6): treeKey(), useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 190 - "Community 190"
Cohesion: 0.67
Nodes (4): mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 193 - "Community 193"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 194 - "Community 194"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 195 - "Community 195"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 199 - "Community 199"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST`, `DECK_PASSWORD` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1591 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 41`, `Community 42`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 50`, `Community 56`, `Community 59`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 71`, `Community 72`, `Community 75`, `Community 82`, `Community 86`, `Community 87`, `Community 88`, `Community 90`, `Community 96`, `Community 97`, `Community 102`, `Community 106`, `Community 109`, `Community 111`, `Community 114`, `Community 116`, `Community 117`, `Community 118`, `Community 122`, `Community 124`, `Community 126`, `Community 127`, `Community 128`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 134`, `Community 138`, `Community 140`, `Community 143`, `Community 145`, `Community 149`, `Community 157`, `Community 161`, `Community 169`, `Community 171`, `Community 172`, `Community 175`, `Community 178`, `Community 179`, `Community 186`, `Community 187`, `Community 190`, `Community 193`, `Community 197`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026168831168831168 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 16` to `Community 0`, `Community 128`, `Community 130`, `Community 3`, `Community 4`, `Community 12`, `Community 15`, `Community 144`, `Community 151`, `Community 25`, `Community 27`, `Community 30`, `Community 31`, `Community 171`, `Community 176`, `Community 189`, `Community 64`, `Community 68`, `Community 69`, `Community 75`, `Community 85`, `Community 89`, `Community 107`, `Community 109`, `Community 126`, `Community 127`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03322038402763936 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 16` to `Community 0`, `Community 128`, `Community 3`, `Community 4`, `Community 12`, `Community 15`, `Community 144`, `Community 151`, `Community 25`, `Community 27`, `Community 30`, `Community 31`, `Community 160`, `Community 169`, `Community 44`, `Community 46`, `Community 64`, `Community 68`, `Community 69`, `Community 75`, `Community 76`, `Community 85`, `Community 89`, `Community 93`, `Community 107`, `Community 109`, `Community 111`, `Community 112`, `Community 126`, `Community 127`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03388161134640008 - nodes in this community are weakly interconnected._