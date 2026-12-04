# Graph Report - ai-cli-deck  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6368 nodes · 18639 edges · 200 communities (159 shown, 41 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae035a4b`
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
- Community 195
- Community 196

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
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `ChatRetry` --references--> `ChatRetry`  [EXTRACTED]
  apps/server/src/application/ChatRetry.ts → packages/shared/src/retry.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (200 total, 41 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (105): SessionDirectory, ChatSessions, FakeStore, App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals (+97 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (45): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+37 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (108): fakePython(), ON, ReplyLinks, MachinePort, ProfileBundles, ProviderStatusInfo, Container, createApp() (+100 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (64): Permission, Question, DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props, PairingRequestHost() (+56 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (43): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifier, ApprovalNotifierDeps, buttons() (+35 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (63): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), chatReplay() (+55 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (31): state, ChatBook, ChatSettings, RunState, chatSink(), Queued, RetryPersistence, retryPlan() (+23 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (35): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooks (+27 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (37): local, remote, SLASH_FILES, SlashFile, StoredAuthSchema, Entry, isFolder(), listDirs() (+29 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (50): runSetup(), terminalIo, PluginContext, PluginInstallResult, PluginRuntime, script, stringEnv(), centralRecord() (+42 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (9): ChatEdits, ChatRetry, ChatRuntime, MessageQueue, RetryDeps, RetryTask, RetryTimer, ChatPartial (+1 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (42): BrowserTabs, Listener, BrowserInstall(), frameUrl(), FrameView(), Props, NewTabMenu(), Props (+34 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (55): copy(), coarse(), Composer(), heard(), interrupt(), onKey(), send(), stop() (+47 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (53): exportTemplate(), indent(), NOTES, TemplateServiceDeps, addProfile(), ALIASES, configDir(), parseProfileArgs() (+45 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (22): guardedSink(), AgentSink, PermissionAnswer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact() (+14 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (45): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+37 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (19): ChatActionsDeps, SETTINGS, ChatServiceDeps, existingDir(), newSession(), Origin, recoverDirectory(), SessionEdits (+11 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (31): AUTH_MARKER, isAuthFailure(), markAuth(), IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage() (+23 more)

### Community 18 - "Community 18"
Cohesion: 0.11
Nodes (22): antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+14 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (27): setup(), launcherWith(), talked(), later, talked(), theChat, Queue, setup() (+19 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (45): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+37 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (21): AgentConfig, AgentSpec, RewindResult, UserInput, AppServer, CodexAppServerConnection, config, connect() (+13 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (34): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, VoiceStatus, Asset, MODEL (+26 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (40): ComposerRow(), MicButton(), recordable(), ModelFooter(), OptionsToggle(), mainAction(), Props, SendButton() (+32 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (33): resolveCwd(), defaultShell(), Env, pathKey(), prependToPath(), machinePath(), Outgoing, readPath() (+25 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (35): draftOf(), DraftState, useDraft, useDraftText(), Explorer, FilesPanel(), Props, FileViewer() (+27 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (45): AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props, seconds(), Permission (+37 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (37): ProfileDialog(), Props, fieldTexts(), templateName(), FlowStepper(), KeyForm(), button(), calls (+29 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (20): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), TemplateService, setup() (+12 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (30): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+22 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+2 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (41): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+33 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (15): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+7 more)

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (17): SecureLink, Head, Mux, StreamHandler, bridge(), PeerSocket, Headers, TunnelResponse (+9 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (29): startPluginLogin(), killTree(), codexArgs(), codexConfigArgs(), SANDBOX, toml(), CodexBin, resolveCodex() (+21 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (25): ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), EntryIcon() (+17 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (27): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), RISKY, BarState (+19 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (30): HeaderPopover(), Props, RetryBanner(), action(), host, show(), state, CacheDetails() (+22 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (12): Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck (+4 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (5): AgentRun, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 44 - "Community 44"
Cohesion: 0.10
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+14 more)

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (14): LoginScreen(), submit(), Mode, Message, PasswordSection(), apply(), load(), remove() (+6 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (11): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, TaskService, options() (+3 more)

### Community 47 - "Community 47"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 48 - "Community 48"
Cohesion: 0.10
Nodes (19): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+11 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 50 - "Community 50"
Cohesion: 0.14
Nodes (23): Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom(), dropFolder() (+15 more)

### Community 51 - "Community 51"
Cohesion: 0.12
Nodes (21): MemorySource, MemoryExplorer(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+13 more)

### Community 52 - "Community 52"
Cohesion: 0.10
Nodes (20): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), NewSessionDialog() (+12 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (14): Props, MemoryBranch(), Props, View, DRAG_TYPE, FolderProps, NoteProps, NoteRow() (+6 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInDeps, AuthCli, LoginChild, Props, message() (+3 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (11): grokAuth(), GrokConfig, grokDriver, grokCommand(), GrokRpc, Pending, GrokSession, cliModels() (+3 more)

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (7): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (24): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf() (+16 more)

### Community 63 - "Community 63"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 64 - "Community 64"
Cohesion: 0.15
Nodes (18): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (8): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, modelListing(), opencodeModels()

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 71 - "Community 71"
Cohesion: 0.19
Nodes (18): AgentDeps, AgentTools, registerBrowserTools(), connect(), registerDeviceTool(), failure(), run(), runAsync() (+10 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (14): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+6 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (17): IdParams, SendProfileBody, none, DeckNameSchema, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema (+9 more)

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 76 - "Community 76"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 77 - "Community 77"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (21): clamp(), PageState, streamUrl(), useBrowserStream(), match, socketUrl(), getToken(), ChatSocket (+13 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+20 more)

### Community 80 - "Community 80"
Cohesion: 0.13
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemoryService, Props, MemoryState, CreateMemoryBody, MemoryScope

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (15): read(), readLegacyKey(), readSecret(), writeSecret(), createProfileService(), Deps, ensureHome(), ProviderStatusResolver (+7 more)

### Community 82 - "Community 82"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 84 - "Community 84"
Cohesion: 0.15
Nodes (11): Pending, ApprovalDeps, ApprovalService, setup(), worktreePathFor(), notFound(), WorktreePort, ApprovalsState (+3 more)

### Community 85 - "Community 85"
Cohesion: 0.16
Nodes (16): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+8 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (13): filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, FilesPort, FileContentSchema, FileEntry (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (10): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), memoryAccess(), isLocalUrl() (+2 more)

### Community 88 - "Community 88"
Cohesion: 0.15
Nodes (15): forbidden(), RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES (+7 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 90 - "Community 90"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 91 - "Community 91"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (14): handoverPrompt(), clip(), header(), sections(), origin, transcript(), TranscriptOrigin, ChatEntry (+6 more)

### Community 93 - "Community 93"
Cohesion: 0.14
Nodes (17): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+9 more)

### Community 94 - "Community 94"
Cohesion: 0.15
Nodes (15): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+7 more)

### Community 95 - "Community 95"
Cohesion: 0.11
Nodes (20): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AssistantImageEventSchema (+12 more)

### Community 97 - "Community 97"
Cohesion: 0.17
Nodes (5): asBadRequest(), BrowserPages, BrowserService, BrowserStatus, browserRoutes()

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (17): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+9 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema (+9 more)

### Community 100 - "Community 100"
Cohesion: 0.17
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 101 - "Community 101"
Cohesion: 0.17
Nodes (9): GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ(), Props (+1 more)

### Community 102 - "Community 102"
Cohesion: 0.15
Nodes (13): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, rewriteText(), site (+5 more)

### Community 104 - "Community 104"
Cohesion: 0.11
Nodes (12): GitReviewDeps, GitReviewPort, GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiff, GitDiffSchema, GitPathBodySchema (+4 more)

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (8): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles()

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (5): AuthService, make(), authRoutes(), tooMany(), status()

### Community 108 - "Community 108"
Cohesion: 0.17
Nodes (9): AGENT_GUIDE, agentGuide(), codexGuide(), opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary() (+1 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (14): IdParams, TreeQuery, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema (+6 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (9): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (5): LoginKind, context(), setup(), FakeChild, service()

### Community 113 - "Community 113"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (12): treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message(), moveFolder() (+4 more)

### Community 115 - "Community 115"
Cohesion: 0.20
Nodes (8): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), McpServer, McpServerSchema, McpServerView

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 117 - "Community 117"
Cohesion: 0.20
Nodes (6): BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 119 - "Community 119"
Cohesion: 0.16
Nodes (5): MemoryStorePort, JsonMemoryStore, FakeMemoryStore, MemoryTree, MemoryTreeSchema

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 121 - "Community 121"
Cohesion: 0.16
Nodes (13): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+5 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (10): acceptInput(), lastSeen, histogram, loopLagMs(), SocketHandlers, API_PREFIX, DEFAULT_PORT_RANGE, MCP_PATH (+2 more)

### Community 123 - "Community 123"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 124 - "Community 124"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 125 - "Community 125"
Cohesion: 0.12
Nodes (12): IdParams, ListQuery, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema (+4 more)

### Community 126 - "Community 126"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 129 - "Community 129"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (10): PluginAuthentication, Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor() (+2 more)

### Community 131 - "Community 131"
Cohesion: 0.16
Nodes (7): ChatFiles, chatServices(), GitOutput, GitRun, runGit(), Deps, workspaceServices()

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (11): mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput, McpServerListSchema (+3 more)

### Community 133 - "Community 133"
Cohesion: 0.21
Nodes (6): PageInfo, browserSocket(), messageOf(), BROWSER_WS_PATH, BrowserServerMessage, parseBrowserClientMessage()

### Community 134 - "Community 134"
Cohesion: 0.23
Nodes (7): ChatActions, newBody(), turnsToEvents(), toInfo(), chatRoutes(), idOf(), OpenChatBody

### Community 135 - "Community 135"
Cohesion: 0.16
Nodes (6): LoginThrottle, Window, app(), enable(), send(), LAN

### Community 136 - "Community 136"
Cohesion: 0.28
Nodes (4): entry(), setup(), WorkspaceService, workspaceRoutes()

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (7): runCommand(), Runner, Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (7): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (13): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+5 more)

### Community 141 - "Community 141"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 145 - "Community 145"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 146 - "Community 146"
Cohesion: 0.17
Nodes (3): ListenerHandlers, listenForPeers(), wsWire()

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (11): API_BASE, ApiError, errorBody(), extensionOf(), failure(), Method, requestHere(), send() (+3 more)

### Community 148 - "Community 148"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 149 - "Community 149"
Cohesion: 0.24
Nodes (9): detectLocale(), isLocale(), LocaleCode, LOCALES, apply(), LocaleState, saved(), tellApk() (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 151 - "Community 151"
Cohesion: 0.25
Nodes (6): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState

### Community 152 - "Community 152"
Cohesion: 0.25
Nodes (7): BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 153 - "Community 153"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (7): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, deck

### Community 155 - "Community 155"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 159 - "Community 159"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 160 - "Community 160"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 162 - "Community 162"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 163 - "Community 163"
Cohesion: 0.31
Nodes (3): ChatService, shorten(), SessionChat

### Community 166 - "Community 166"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 168 - "Community 168"
Cohesion: 0.32
Nodes (5): previewProxyRoutes(), cleanup, port(), proxy(), site()

### Community 169 - "Community 169"
Cohesion: 0.64
Nodes (5): canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud()

### Community 172 - "Community 172"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 173 - "Community 173"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 174 - "Community 174"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 175 - "Community 175"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 182 - "Community 182"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (3): chatApi, ForkSessionBody, SessionSchema

### Community 187 - "Community 187"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 188 - "Community 188"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 192 - "Community 192"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST`, `DECK_PASSWORD` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1590 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 44`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 59`, `Community 60`, `Community 62`, `Community 64`, `Community 65`, `Community 71`, `Community 72`, `Community 84`, `Community 85`, `Community 86`, `Community 87`, `Community 88`, `Community 92`, `Community 93`, `Community 95`, `Community 99`, `Community 100`, `Community 101`, `Community 102`, `Community 108`, `Community 110`, `Community 111`, `Community 113`, `Community 116`, `Community 117`, `Community 121`, `Community 122`, `Community 123`, `Community 129`, `Community 130`, `Community 132`, `Community 135`, `Community 136`, `Community 137`, `Community 139`, `Community 142`, `Community 148`, `Community 150`, `Community 152`, `Community 154`, `Community 157`, `Community 159`, `Community 166`, `Community 168`, `Community 169`, `Community 172`, `Community 173`, `Community 182`, `Community 184`, `Community 190`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **What connects `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026134055517941773 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 129`, `Community 6`, `Community 11`, `Community 12`, `Community 20`, `Community 149`, `Community 23`, `Community 25`, `Community 26`, `Community 27`, `Community 30`, `Community 36`, `Community 37`, `Community 38`, `Community 170`, `Community 45`, `Community 51`, `Community 52`, `Community 55`, `Community 64`, `Community 65`, `Community 85`, `Community 114`, `Community 123`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02536379708962328 - nodes in this community are weakly interconnected._
- **Why does `sendChat()` connect `Community 12` to `Community 0`, `Community 3`, `Community 37`, `Community 38`, `Community 20`, `Community 26`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.035341365461847386 - nodes in this community are weakly interconnected._