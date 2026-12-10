# Graph Report - ai-cli-deck  (2026-12-10)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6541 nodes · 18962 edges · 226 communities (180 shown, 46 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 918 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c0643aca`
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
- Community 214
- Community 215
- Community 216
- Community 217
- Community 218
- Community 221

## God Nodes (most connected - your core abstractions)
1. `vitest` - 267 edges
2. `useT()` - 252 edges
3. `react` - 141 edges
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
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `UsageMeter` --references--> `UsageHistory`  [EXTRACTED]
  apps/server/src/application/UsageMeter.ts → packages/shared/src/usage.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (226 total, 46 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (106): fakePython(), ON, RtkHooksDeps, service(), TokenSavingService, checkWav(), WavCheck, VoicePort (+98 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (68): SessionDirectory, ChatSessions, FakeStore, MemoryApproval(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm (+60 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (53): agentMemory(), folderAt(), own(), AgentMemoryTools, Line, linesOf(), memoryBriefing(), MemoryFolderActions (+45 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (28): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (62): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, LoginScreen(), Mode, AppBridge (+54 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (41): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+33 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (42): AgentToolsDeps, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, FileSchema, McpSdkConfig, local, remote (+34 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (37): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifierDeps, Pending (+29 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (54): Markdown, openLink(), Props, ConfirmDelete(), Props, FileActionDialog(), Props, copy() (+46 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (48): ImportDialog(), branch(), flip(), Props, MemoryBranch(), Props, View, MemoryExplorer() (+40 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (47): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, withPlugin() (+39 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (39): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+31 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (50): ChatHeader(), ChatPane(), Props, useReportViewing(), useChat(), ChatTasks(), stop(), coarse() (+42 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (45): runSetup(), PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk(), Done (+37 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (18): AgentConfig, UserInput, IdleTimer, AppServer, CodexAppServerConnection, codexAppServerInput(), AppTurn, codexAppServerUsage() (+10 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (30): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+22 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (41): Origin, RewindPlan, RewindRequest, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude() (+33 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (46): ModePlates(), Attachments(), Props, ToolGlyph(), previewUrl(), KINDS, FlowStepper(), KeyForm() (+38 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+24 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (19): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+11 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (40): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (41): MessageList(), MessageRow, Props, seconds(), OlderButton(), Props, show(), Permission (+33 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (26): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), ChatService, shorten(), toInfo() (+18 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+16 more)

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (40): ComposerRow(), MicButton(), recordable(), OptionsToggle(), RISKY, mainAction(), Props, SendButton() (+32 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (21): Entry, AccountLimit, ChatSupport, AgentSetup, ModelListing, Provider, ProviderUsageSnapshot, PluginAuthentication (+13 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (31): DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props, PairingRequestHost(), PeerList(), PeerRow() (+23 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (32): BrowserInstall(), frameUrl(), FrameView(), Props, NewTabMenu(), Props, PreviewPanel(), Props (+24 more)

### Community 28 - "Community 28"
Cohesion: 0.13
Nodes (21): AgentCapabilities, AgentSink, AgentSpec, RewindResult, AntigravityConfig, jsonList(), AntigravityPermissions, AntigravitySession (+13 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (22): jsonCall(), jsonOf(), parse(), text(), Mux, StreamHandler, text(), bridge() (+14 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (19): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun (+11 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (19): batteryName(), BatteryRule, checkBattery(), put(), RuntimeFactory, SessionManager, sessionRetry(), stripAnsi() (+11 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (32): UsageReading, providerRetry(), now, retryClock(), at(), Json, record(), retryTime() (+24 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (18): PermissionAnswer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+10 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (5): AgentRun, AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (30): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), FileViewer(), Props, TextBody() (+22 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (8): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (18): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), config, connect(), spec() (+10 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (11): PluginContext, LoginChild, create(), binary(), create(), command(), create(), binary() (+3 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (26): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message() (+18 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (22): existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), size(), withMeta(), Runtime (+14 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (13): Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (21): terminalIo, defaultShell(), Env, pathKey(), prependToPath(), options(), createMachine(), killTree() (+13 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (23): ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), EntryIcon() (+15 more)

### Community 45 - "Community 45"
Cohesion: 0.12
Nodes (9): ChatBook, ChatSettings, RunState, TurnNotice, RunnerDeps, AgentPort, Props, AgentFeatures (+1 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (24): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+16 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (14): AcpResponder, Permission, FakeServer, Json, compactOpenCode(), OpenCodeConfig, values(), opencodeCommand() (+6 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (12): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+4 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (17): NetworkService, NetworkNode, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+9 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+14 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (11): ApprovalNotifier, buttons(), request, setup(), tokenOf(), BrowserTabs, Listener, ChatViewers (+3 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (3): ChatEdits, ChatRuntime, RuntimeDeps

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 61 - "Community 61"
Cohesion: 0.14
Nodes (18): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, OtpActive(), formatCode() (+10 more)

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 63 - "Community 63"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 64 - "Community 64"
Cohesion: 0.12
Nodes (16): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+8 more)

### Community 65 - "Community 65"
Cohesion: 0.13
Nodes (18): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (15): Props, message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema (+7 more)

### Community 67 - "Community 67"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (8): PortAllocator, PortRange, createAuth(), SystemAdapter, FileQueueStore, FileUsageHistoryStore, createVoice(), main()

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (18): IdParams, SendProfileBody, none, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema (+10 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (9): GrokConfig, grokDriver, GrokRpc, Pending, GrokSession, cliModels(), grokModels(), grokSessionModels() (+1 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (5): guardedSink(), antigravityAuth(), antigravityDriver, AntigravityRpc, Pending

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (14): BoardDeps, Entry, TaskBoard, NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, Task, TaskKind (+6 more)

### Community 76 - "Community 76"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 77 - "Community 77"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (17): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+9 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 82 - "Community 82"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+5 more)

### Community 84 - "Community 84"
Cohesion: 0.23
Nodes (24): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+16 more)

### Community 85 - "Community 85"
Cohesion: 0.13
Nodes (10): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+2 more)

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (11): claudeCommand(), claudeLimits(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl() (+3 more)

### Community 87 - "Community 87"
Cohesion: 0.19
Nodes (5): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes()

### Community 88 - "Community 88"
Cohesion: 0.21
Nodes (19): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+11 more)

### Community 89 - "Community 89"
Cohesion: 0.08
Nodes (3): root, clearToken(), initToken()

### Community 90 - "Community 90"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (6): opencode, context(), setup(), FakeChild, service(), ProviderInfoSchema

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+6 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (17): chatApi, EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), ApprovalDecisionSchema (+9 more)

### Community 95 - "Community 95"
Cohesion: 0.16
Nodes (15): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), codexDriver (+7 more)

### Community 96 - "Community 96"
Cohesion: 0.11
Nodes (23): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+15 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (12): autoCompactId(), autoCompactOptions(), STEPS, BarState, initial(), useBar, useBarOpen(), AutoCompactSchema (+4 more)

### Community 99 - "Community 99"
Cohesion: 0.13
Nodes (3): chatSink(), SinkHost, UsageMeter

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (5): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat

### Community 101 - "Community 101"
Cohesion: 0.26
Nodes (16): AgentTools, registerBrowserTools(), registerDeviceTool(), failure(), run(), runAsync(), text(), TextResult (+8 more)

### Community 103 - "Community 103"
Cohesion: 0.13
Nodes (4): runtimeControls(), TurnRunner, ImageInput, McpReloadResult

### Community 104 - "Community 104"
Cohesion: 0.13
Nodes (6): NetworkServiceDeps, Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 106 - "Community 106"
Cohesion: 0.17
Nodes (3): SignInFlows, SignInService, createSignIn()

### Community 107 - "Community 107"
Cohesion: 0.16
Nodes (14): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.17
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 109 - "Community 109"
Cohesion: 0.22
Nodes (13): Client, CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+5 more)

### Community 110 - "Community 110"
Cohesion: 0.22
Nodes (15): call(), Env, readEnv(), HELP, option(), phoneCommand(), phoneHelp(), show() (+7 more)

### Community 111 - "Community 111"
Cohesion: 0.17
Nodes (11): proxyCookie(), rewriteText(), site, textEncoding(), isLocalClient(), isDeck(), NO_BODY, previewProxyRoutes() (+3 more)

### Community 112 - "Community 112"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 113 - "Community 113"
Cohesion: 0.11
Nodes (14): LoginBody, LoginFailure, ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus, AuthStatusSchema, ChangePasswordBody (+6 more)

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (15): AgentFeaturesSchema, ChatConfigSchema, ChatEventSchema, ChatPartial, ImageInputSchema, ModelChoiceSchema, PartialSchema, QueuedMessage (+7 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 118 - "Community 118"
Cohesion: 0.18
Nodes (15): install(), ApiError, errorBody(), extensionOf(), failure(), Method, request(), requestHere() (+7 more)

### Community 121 - "Community 121"
Cohesion: 0.19
Nodes (12): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+4 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 124 - "Community 124"
Cohesion: 0.24
Nodes (6): BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (7): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), end, trimLog()

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (3): createDeviceTools(), terminal(), createDeviceTransfer()

### Community 127 - "Community 127"
Cohesion: 0.23
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (14): AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema (+6 more)

### Community 130 - "Community 130"
Cohesion: 0.25
Nodes (5): McpServers, toSdk(), view(), McpServer, McpServerView

### Community 131 - "Community 131"
Cohesion: 0.22
Nodes (13): assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, hostnameOf(), isAllowedHost(), isLoopbackHostname(), LOCAL_ONLY_PREFIXES (+5 more)

### Community 132 - "Community 132"
Cohesion: 0.19
Nodes (12): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+4 more)

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (12): Attachment, Block, Props, ChatState, Props, ChatTask, Props, AUTH_PREFIX (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.17
Nodes (13): clamp(), PageState, streamUrl(), useBrowserStream(), Box, socketUrl(), BROWSER_SIZE, BrowserClientMessage (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.19
Nodes (9): digest(), safeEqual(), FORWARDED, isAllowedOrigin(), isLoopbackAddress(), LOOPBACK_ADDRESSES, LOOPBACK_HOSTNAMES, tokensMatch() (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (7): runCommand(), Runner, Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 138 - "Community 138"
Cohesion: 0.23
Nodes (8): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 139 - "Community 139"
Cohesion: 0.21
Nodes (6): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 140 - "Community 140"
Cohesion: 0.26
Nodes (9): fromReplay(), EMPTY, config, useChats, olderBlocks(), runningCount(), TaskEvent, tasksFrom() (+1 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (13): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+5 more)

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 144 - "Community 144"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 146 - "Community 146"
Cohesion: 0.26
Nodes (4): AgentToolsService, service(), tokenSavingWiring(), JsonAgentToolsStore

### Community 147 - "Community 147"
Cohesion: 0.21
Nodes (8): AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 148 - "Community 148"
Cohesion: 0.24
Nodes (8): eventsToTurns(), handoverPrompt(), clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 150 - "Community 150"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 151 - "Community 151"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 152 - "Community 152"
Cohesion: 0.26
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 153 - "Community 153"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 154 - "Community 154"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 155 - "Community 155"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 156 - "Community 156"
Cohesion: 0.33
Nodes (5): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, FakeChatReader

### Community 158 - "Community 158"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 159 - "Community 159"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 160 - "Community 160"
Cohesion: 0.35
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 164 - "Community 164"
Cohesion: 0.27
Nodes (8): CATALOG, en, DEFAULT_LOCALE, translateNow(), Catalog, interpolate(), makeTranslator(), Params

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.29
Nodes (5): PageDiagnosis, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 168 - "Community 168"
Cohesion: 0.24
Nodes (7): chatReplay(), Origin, events, origin, planRewind(), replayPrompt(), replay()

### Community 170 - "Community 170"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 171 - "Community 171"
Cohesion: 0.22
Nodes (8): EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ExecResultSchema, ScreenText, ScreenTextSchema, TerminalInputBodySchema

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 175 - "Community 175"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (6): FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy()

### Community 179 - "Community 179"
Cohesion: 0.31
Nodes (7): DeviceDeps, deviceRouter(), request(), target(), HERE, plain(), Target

### Community 180 - "Community 180"
Cohesion: 0.50
Nodes (7): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold()

### Community 183 - "Community 183"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 184 - "Community 184"
Cohesion: 0.22
Nodes (8): McpNameSchema, McpReloadResultSchema, McpServerInput, McpServerListSchema, McpServerSchema, McpServerViewSchema, Pairs, Text

### Community 186 - "Community 186"
Cohesion: 0.43
Nodes (5): command(), exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 187 - "Community 187"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 189 - "Community 189"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 191 - "Community 191"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (4): cleanup, port(), proxy(), site()

### Community 194 - "Community 194"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 196 - "Community 196"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 197 - "Community 197"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 202 - "Community 202"
Cohesion: 0.53
Nodes (5): browserSocket(), messageOf(), BROWSER_WS_PATH, parseBrowserClientMessage(), sessionOfPreviewKey()

### Community 205 - "Community 205"
Cohesion: 0.40
Nodes (3): filesMayHaveChanged(), TickState, timers

### Community 207 - "Community 207"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 209 - "Community 209"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 212 - "Community 212"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 213 - "Community 213"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 214 - "Community 214"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 215 - "Community 215"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 218 - "Community 218"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `host`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1670 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 5` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 31`, `Community 33`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 49`, `Community 51`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 68`, `Community 69`, `Community 72`, `Community 74`, `Community 79`, `Community 83`, `Community 85`, `Community 86`, `Community 88`, `Community 91`, `Community 95`, `Community 97`, `Community 100`, `Community 101`, `Community 104`, `Community 108`, `Community 109`, `Community 111`, `Community 112`, `Community 113`, `Community 116`, `Community 121`, `Community 122`, `Community 124`, `Community 125`, `Community 127`, `Community 132`, `Community 133`, `Community 135`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 144`, `Community 148`, `Community 150`, `Community 151`, `Community 152`, `Community 154`, `Community 155`, `Community 158`, `Community 159`, `Community 161`, `Community 162`, `Community 164`, `Community 168`, `Community 169`, `Community 178`, `Community 180`, `Community 183`, `Community 186`, `Community 187`, `Community 189`, `Community 193`, `Community 194`, `Community 196`, `Community 197`, `Community 203`, `Community 204`, `Community 205`, `Community 206`, `Community 207`, `Community 208`, `Community 213`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `host`, `CLAUDE_CONFIG_DIR` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03364699173082407 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 26` to `Community 1`, `Community 4`, `Community 134`, `Community 8`, `Community 9`, `Community 12`, `Community 144`, `Community 17`, `Community 21`, `Community 151`, `Community 24`, `Community 27`, `Community 161`, `Community 162`, `Community 36`, `Community 40`, `Community 44`, `Community 54`, `Community 183`, `Community 61`, `Community 63`, `Community 65`, `Community 66`, `Community 204`, `Community 82`, `Community 88`, `Community 89`, `Community 107`, `Community 108`, `Community 109`, `Community 112`, `Community 127`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02936563262460788 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 24` to `Community 1`, `Community 4`, `Community 8`, `Community 9`, `Community 12`, `Community 144`, `Community 17`, `Community 21`, `Community 26`, `Community 27`, `Community 161`, `Community 36`, `Community 164`, `Community 40`, `Community 44`, `Community 61`, `Community 63`, `Community 65`, `Community 209`, `Community 82`, `Community 212`, `Community 88`, `Community 97`, `Community 107`, `Community 109`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.046694214876033056 - nodes in this community are weakly interconnected._