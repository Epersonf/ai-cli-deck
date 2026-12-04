# Graph Report - ai-cli-deck  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6303 nodes · 18419 edges · 209 communities (164 shown, 45 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 900 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `07efb084`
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
- Community 205

## God Nodes (most connected - your core abstractions)
1. `useT()` - 242 edges
2. `vitest` - 240 edges
3. `react` - 133 edges
4. `Session` - 104 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 88 edges
9. `createHarness()` - 78 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts
- `ProfileService` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/ProfileService.ts → packages/shared/src/profile.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `TemplateService` --references--> `ProfileTemplate`  [EXTRACTED]
  apps/server/src/application/TemplateService.ts → packages/shared/src/template.ts

## Import Cycles
- None detected.

## Communities (209 total, 45 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (74): FileSchema, McpSdkConfig, local, remote, Target, TARGETS, exportTemplate(), indent() (+66 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (40): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+32 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (67): ApprovalsPanel(), useApprovals, MemoryApproval(), SendProfileState, useSendProfile, MemoryHost(), MemoryPage(), useMemory (+59 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (36): ChatBook, closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), chatReplay() (+28 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (52): guardedSink(), AgentSink, UsageReading, InputChannel, claude(), feed(), assistantEvents(), Block (+44 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (40): killTree(), locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand() (+32 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (48): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifierDeps, batteryName(), BatteryRule (+40 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (27): SessionDirectory, ChatSessions, existingDir(), recoverDirectory(), RuntimeFactory, SessionEdits, SessionManager, size() (+19 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (62): Attachments(), Props, Props, coarse(), Composer(), heard(), interrupt(), onKey() (+54 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (52): StopQueueDialog(), DevicesDialog(), PairDialog(), Props, ConfirmDelete(), Props, FileActionDialog(), Props (+44 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (33): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+25 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (50): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+42 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (39): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps (+31 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (55): MicButton(), recordable(), ModeModelBar(), canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud() (+47 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (44): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+36 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (41): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+33 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (39): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+31 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (43): FlowStepper(), Props, KeyForm(), Props, LoginStartButton(), CLAUDE, CODEX, KEY_ONLY (+35 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (40): EntryIcon(), KINDS, MemoryBranch(), Props, View, MemoryExplorer(), DRAG_TYPE, FolderRow() (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (38): message(), useReview(), act(), ExplorerOptions(), Props, isTop(), norm(), parentOf() (+30 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (38): App(), Dialog, ApprovalsBadge(), LoginScreen(), Mode, ChatPane(), useReportViewing(), AppBridge (+30 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (23): AgentConfig, AgentSpec, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec() (+15 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (34): fakePython(), ON, ChatViewers, ReplyLinks, ProfileBundles, TEMPLATE_SKELETON, Container, Params (+26 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (47): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+39 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (9): AgentRun, PermissionAnswer, antigravityDriver, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun (+1 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (27): BriefingBook, BriefingSnapshot, BriefingStore, MIN_AUDIO_BYTES, VoiceStatus, FileBriefingStore, Asset, MODEL (+19 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (31): NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SharingSection(), apply() (+23 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (44): label(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), registerErrorHandler(), agentRoutes() (+36 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (35): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+27 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (29): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), NewSessionDialog() (+21 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (32): ModelFooter(), Props, Props, ProviderInstall(), install(), BrowserInput, BrowserStatus, BrowserStatusSchema (+24 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (38): AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, seconds(), Permission, PermissionCard() (+30 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (30): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+22 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (28): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), useChat(), ComposerRow() (+20 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (23): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), bridge() (+15 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (42): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT, devDependencies, eslint@^10.14.0 (+34 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (12): agentMemory(), folderAt(), own(), AgentMemoryDeps, MemoryFolderActions, defined(), MemoryNoteActions, MemoryService (+4 more)

### Community 38 - "Community 38"
Cohesion: 0.11
Nodes (6): applyInput(), asBadRequest(), BrowserService, PageDriver, PageInfo, browserRoutes()

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (19): NetworkState, NetworkStorePort, isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal(), machineName() (+11 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (21): IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, forbidden(), FilesPort, RawFileEntry (+13 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 44 - "Community 44"
Cohesion: 0.10
Nodes (27): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+19 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (19): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+11 more)

### Community 46 - "Community 46"
Cohesion: 0.11
Nodes (19): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+11 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (22): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), MachinePort, killTree(), runShell() (+14 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (15): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+7 more)

### Community 50 - "Community 50"
Cohesion: 0.11
Nodes (6): UserInput, IdleTimer, AppTurn, CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 52 - "Community 52"
Cohesion: 0.13
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (7): SecureLink, Head, LinkPoolDeps, Mux, StreamHandler, text(), tunnelRequest()

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (24): approvalRoutes(), DecisionBody, IdParams, ListQuery, IdParams, TreeQuery, eventsSocket(), toPush() (+16 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (16): terminalIo, chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+8 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 59 - "Community 59"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (4): Queued, TurnRunner, ImageInput, McpReloadResult

### Community 61 - "Community 61"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 62 - "Community 62"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 63 - "Community 63"
Cohesion: 0.12
Nodes (17): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+9 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (17): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), cache (+9 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 70 - "Community 70"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (18): copy(), draftOf(), DraftState, useDraft, Markdown, openLink(), Props, useDraftText() (+10 more)

### Community 73 - "Community 73"
Cohesion: 0.18
Nodes (20): BrowserInstall(), PreviewPanel(), Props, currentUrl(), EMPTY, PreviewState, tabsOf(), usePreview (+12 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (3): ChatEdits, ChatRuntime, ChatPartial

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (14): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand(), Runner (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 78 - "Community 78"
Cohesion: 0.14
Nodes (6): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (20): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+12 more)

### Community 81 - "Community 81"
Cohesion: 0.21
Nodes (17): AgentDeps, AgentTools, registerBrowserTools(), connect(), failure(), run(), runAsync(), text() (+9 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (20): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, AgentKindSchema (+12 more)

### Community 83 - "Community 83"
Cohesion: 0.16
Nodes (7): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), walk(), inUse()

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 85 - "Community 85"
Cohesion: 0.14
Nodes (9): Pending, ApprovalDeps, ApprovalService, worktreePathFor(), WorktreePort, ApprovalsState, ApprovalDecision, ApprovalRequest (+1 more)

### Community 86 - "Community 86"
Cohesion: 0.15
Nodes (7): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, BROWSER_VIEWPORT

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (7): AgentCapabilities, RewindResult, ProcessHandle, ProcessSpec, killTree(), FakeAgentPort, FakeProcess

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (10): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+2 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (12): ImportDialog(), branch(), flip(), Props, treeKey(), EMPTY, useMemoryView(), message() (+4 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (15): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket() (+7 more)

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (8): dial(), PairedWith, PairingAsk, ListenerHandlers, listenForPeers(), Wire, wsWire(), ws

### Community 98 - "Community 98"
Cohesion: 0.14
Nodes (4): NetworkService, NetworkNode, NetworkStore, NetworkStatus

### Community 100 - "Community 100"
Cohesion: 0.16
Nodes (16): readEnv(), HELP, exists(), installSlashCommands(), addProfile(), ALIASES, configDir(), knownTemplates() (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (13): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), tunnelSocket(), wsPeerSocket(), escape() (+5 more)

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (13): DeviceDeps, deviceRouter(), DeviceRouter, request(), target(), HERE, plain(), Target (+5 more)

### Community 104 - "Community 104"
Cohesion: 0.19
Nodes (9): withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), ClaudeUsageAnswer, createClaudeDriver(), QueryFn (+1 more)

### Community 105 - "Community 105"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 106 - "Community 106"
Cohesion: 0.18
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 108 - "Community 108"
Cohesion: 0.17
Nodes (6): applyMemoryRequest(), setup(), connect(), setupAgents(), FakeBrowserEngine, memoryAccess()

### Community 109 - "Community 109"
Cohesion: 0.15
Nodes (5): NetworkServiceDeps, Open, PairingRequests, setup(), PairingRequest

### Community 110 - "Community 110"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 111 - "Community 111"
Cohesion: 0.19
Nodes (12): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (8): removeProfile(), put(), ProviderStatusInfo, ForceQuery, IdParams, PreviewBody, sessionRoutes(), tasksTerminal()

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (14): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+6 more)

### Community 115 - "Community 115"
Cohesion: 0.18
Nodes (13): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+5 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (9): JsonAgentToolsStore, AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema (+1 more)

### Community 119 - "Community 119"
Cohesion: 0.18
Nodes (6): Line, linesOf(), memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 120 - "Community 120"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (5): PreviewService, PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 123 - "Community 123"
Cohesion: 0.25
Nodes (5): McpServers, toSdk(), view(), McpServer, McpServerView

### Community 124 - "Community 124"
Cohesion: 0.17
Nodes (6): Ask, PairingFlow, FoundDeck, PendingAsk, PairResult, PairStart

### Community 125 - "Community 125"
Cohesion: 0.22
Nodes (7): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer()

### Community 126 - "Community 126"
Cohesion: 0.20
Nodes (12): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+4 more)

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (7): autoCompactId(), autoCompactOptions(), STEPS, RISKY, Effort, AGENT_EFFORTS, AGENT_MODES

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (6): BrowserView(), typeLive(), isLead(), textChange(), usePageGestures(), scroll()

### Community 129 - "Community 129"
Cohesion: 0.27
Nodes (3): merge(), PeerBook, PeerRecord

### Community 130 - "Community 130"
Cohesion: 0.26
Nodes (6): opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary(), env()

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 132 - "Community 132"
Cohesion: 0.24
Nodes (8): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), ServerMessage

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (13): AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.20
Nodes (5): ApprovalNotifier, buttons(), request, setup(), tokenOf()

### Community 136 - "Community 136"
Cohesion: 0.16
Nodes (10): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiff, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.24
Nodes (4): deepseekCredits(), create(), create(), binary()

### Community 138 - "Community 138"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 141 - "Community 141"
Cohesion: 0.30
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 144 - "Community 144"
Cohesion: 0.18
Nodes (5): AgentToolsDeps, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS

### Community 145 - "Community 145"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 146 - "Community 146"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 148 - "Community 148"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 149 - "Community 149"
Cohesion: 0.26
Nodes (5): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 150 - "Community 150"
Cohesion: 0.32
Nodes (10): call(), Env, option(), phoneCommand(), phoneHelp(), show(), option(), percent() (+2 more)

### Community 151 - "Community 151"
Cohesion: 0.23
Nodes (8): PREFS, BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 152 - "Community 152"
Cohesion: 0.18
Nodes (6): toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, OpenChatBodySchema

### Community 153 - "Community 153"
Cohesion: 0.18
Nodes (9): AppConfig, AppConfigSchema, Env, EnvSchema, API_PREFIX, DEFAULT_PORT_RANGE, DEFAULT_SERVER_PORT, WS_PATH (+1 more)

### Community 154 - "Community 154"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 156 - "Community 156"
Cohesion: 0.18
Nodes (6): IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 157 - "Community 157"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 158 - "Community 158"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 159 - "Community 159"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.18
Nodes (10): AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBody (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (8): command(), DEVICE_USAGE, Command, fail(), ok(), parseArgs(), Parsed, parseWifi()

### Community 164 - "Community 164"
Cohesion: 0.31
Nodes (4): PasswordHash, PasswordHasherPort, createAuth(), ScryptHasher

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 169 - "Community 169"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 170 - "Community 170"
Cohesion: 0.39
Nodes (3): AgentToolsService, service(), tokenSavingWiring()

### Community 171 - "Community 171"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 177 - "Community 177"
Cohesion: 0.32
Nodes (4): TemplateService, setup(), templateRoutes(), TemplateInfo

### Community 178 - "Community 178"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 181 - "Community 181"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 182 - "Community 182"
Cohesion: 0.25
Nodes (7): CreateProfileBodySchema, isHttpUrl(), ProfileBundleSchema, profileIdFor(), ProfileSchema, RenameProfileBodySchema, SetProfileSecretBodySchema

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 184 - "Community 184"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 186 - "Community 186"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 192 - "Community 192"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 194 - "Community 194"
Cohesion: 0.33
Nodes (5): McpNameSchema, McpReloadResultSchema, McpServerViewSchema, Pairs, Text

### Community 195 - "Community 195"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 198 - "Community 198"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 199 - "Community 199"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 202 - "Community 202"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-6238`, `RFC-4226`, `RFC-4648`, `RFC-6238`, `RFC-4648` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1574 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 10` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 25`, `Community 27`, `Community 28`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 39`, `Community 40`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 52`, `Community 57`, `Community 59`, `Community 61`, `Community 63`, `Community 68`, `Community 72`, `Community 73`, `Community 76`, `Community 80`, `Community 81`, `Community 82`, `Community 86`, `Community 87`, `Community 89`, `Community 105`, `Community 106`, `Community 108`, `Community 109`, `Community 110`, `Community 112`, `Community 114`, `Community 115`, `Community 120`, `Community 121`, `Community 126`, `Community 127`, `Community 128`, `Community 132`, `Community 135`, `Community 141`, `Community 142`, `Community 147`, `Community 148`, `Community 151`, `Community 154`, `Community 157`, `Community 158`, `Community 163`, `Community 175`, `Community 178`, `Community 181`, `Community 186`, `Community 187`, `Community 191`, `Community 192`, `Community 195`, `Community 198`, `Community 205`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4226`, `RFC-4648` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026910781749491425 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 26` to `Community 2`, `Community 8`, `Community 9`, `Community 11`, `Community 141`, `Community 14`, `Community 13`, `Community 15`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 154`, `Community 30`, `Community 31`, `Community 32`, `Community 158`, `Community 34`, `Community 47`, `Community 59`, `Community 72`, `Community 73`, `Community 80`, `Community 82`, `Community 90`, `Community 96`, `Community 105`, `Community 106`, `Community 111`, `Community 114`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02786377708978328 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 9` to `Community 128`, `Community 2`, `Community 8`, `Community 11`, `Community 13`, `Community 14`, `Community 15`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 151`, `Community 26`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 180`, `Community 59`, `Community 72`, `Community 73`, `Community 82`, `Community 85`, `Community 90`, `Community 127`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03939458995276943 - nodes in this community are weakly interconnected._