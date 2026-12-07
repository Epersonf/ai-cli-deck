# Graph Report - ai-cli-deck  (2026-12-07)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6458 nodes · 18757 edges · 205 communities (170 shown, 35 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 906 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f3e6024`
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
- Community 199
- Community 200

## God Nodes (most connected - your core abstractions)
1. `vitest` - 259 edges
2. `useT()` - 250 edges
3. `react` - 139 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 87 edges
8. `Session` - 82 edges
9. `createHarness()` - 80 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `UsageMeter` --references--> `UsageHistory`  [EXTRACTED]
  apps/server/src/application/UsageMeter.ts → packages/shared/src/usage.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (205 total, 35 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (76): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), ConfirmRequest, ConfirmState, useConfirm, RemoteBadge() (+68 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (91): Attachments(), Props, ChatHeader(), Props, ChatPane(), Props, useReportViewing(), ChatState (+83 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (43): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+35 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (62): Props, SteerDialog(), show(), DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props (+54 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (63): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+55 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (29): AgentMemoryDeps, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+21 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (34): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession (+26 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (40): local, remote, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES (+32 more)

### Community 8 - "Community 8"
Cohesion: 0.06
Nodes (34): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+26 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (48): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), Origin, ChatService (+40 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (19): LauncherDeps, SessionDirectory, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, ChatSessions, utf8Locale() (+11 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (37): fakePython(), ON, ReplyLinks, put(), MachinePort, DeviceRequest, ProfileBundles, Container (+29 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (56): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+48 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (30): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+22 more)

### Community 14 - "Community 14"
Cohesion: 0.07
Nodes (26): AgentConfig, AgentSpec, UserInput, AppServer, CodexAppServerConnection, config, connect(), spec() (+18 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (28): PortAllocator, PortRange, createAgentPort(), engine(), createAuth(), chatServices(), defaultShell(), Env (+20 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (24): SecureLink, dial(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler, bridge() (+16 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (27): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), runSetup(), TemplateStorePort (+19 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (40): FlowStepper(), copy(), Props, KeyForm(), Props, CLAUDE, CODEX, KEY_ONLY (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (19): ChatServiceDeps, existingDir(), resolveCwd(), newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits (+11 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (21): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, TurnNotifierDeps (+13 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (26): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+18 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (19): PluginContext, create(), binary(), deepseekCredits(), create(), create(), binary(), create() (+11 more)

### Community 23 - "Community 23"
Cohesion: 0.09
Nodes (40): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+32 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+16 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (22): Activity, ActivityTracker, clip(), summaryOf(), setup(), BrowserTabs, Listener, ChatViewers (+14 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (38): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+30 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (35): draftOf(), DraftState, useDraft, Markdown, openLink(), Props, useDraftText(), isTop() (+27 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (28): App(), Dialog, LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost() (+20 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (25): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, OtpThrottle, setup(), base32Decode() (+17 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (23): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), hangUp() (+15 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (27): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+19 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (25): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, FilesPort (+17 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (6): AgentRun, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 35 - "Community 35"
Cohesion: 0.10
Nodes (31): DeckError, ErrorKind, STATUS, WrongPasswordError, AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction (+23 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (22): GitReviewDeps, GitReviewPort, ChatFiles, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff() (+14 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (12): guardedSink(), AgentCapabilities, AgentSink, PermissionAnswer, RewindResult, AskOptions, ClaudePermissions, Waiting (+4 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (31): AccessView, ModePlates(), ModelFooter(), ToolGlyph(), UserMessage(), save(), KINDS, FolderRow() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.14
Nodes (25): AgentMemoryTools, Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom() (+17 more)

### Community 40 - "Community 40"
Cohesion: 0.11
Nodes (38): label(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools() (+30 more)

### Community 41 - "Community 41"
Cohesion: 0.10
Nodes (31): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+23 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (12): Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck (+4 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (16): removeProfile(), BoardDeps, Entry, TaskBoard, conflict(), ProviderStatusInfo, ForceQuery, IdParams (+8 more)

### Community 47 - "Community 47"
Cohesion: 0.10
Nodes (15): IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+7 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (15): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+7 more)

### Community 50 - "Community 50"
Cohesion: 0.14
Nodes (20): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), OtpActive(), OtpPending(), SecretView() (+12 more)

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (24): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+16 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (11): closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), RewindPlan, RewindRequest (+3 more)

### Community 53 - "Community 53"
Cohesion: 0.13
Nodes (8): ChatRetry, RetryDeps, RetryPersistence, RetryTask, RetryTimer, state, ImageInput, ChatRetry

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (26): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+18 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (17): Target, TARGETS, terminalIo, ProviderContext, dirs, Env, findExecutable(), ProviderStatusResolver (+9 more)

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
Cohesion: 0.08
Nodes (6): ChatEdits, planRewind(), ChatSettings, ModelSource, RuntimeDeps, AgentFeatures

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (21): MIN_AUDIO_BYTES, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (22): b64(), bytesOf(), askPairing(), nameOf(), PAIR_ATTEMPTS, PAIR_TTL_MS, PairedWith, PairingAsk (+14 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (26): submit(), submit(), PasswordSection(), apply(), load(), remove(), submit(), LoginBody (+18 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (7): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (23): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+15 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.11
Nodes (11): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), FakeBrowserEngine, memoryAccess() (+3 more)

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (20): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), clip() (+12 more)

### Community 71 - "Community 71"
Cohesion: 0.16
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (10): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+2 more)

### Community 74 - "Community 74"
Cohesion: 0.13
Nodes (11): killTree(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), SANDBOX, toml() (+3 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (21): streamUrl(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush() (+13 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (16): fold(), searchTools(), ToolEntry, OFF, open(), RTK, Key, load() (+8 more)

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (4): ChatCompaction, Deps, Controls, runtimeControls()

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemoryService, Props, MemoryState, CreateMemoryBody, MemoryScope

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
Cohesion: 0.13
Nodes (6): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (23): notFound(), Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, resolveBrowse() (+15 more)

### Community 88 - "Community 88"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (16): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+8 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (15): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), treeKey(), useMemory (+7 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (10): MemoryBranch(), Props, View, FolderProps, NoteProps, FolderNode, RootNode, Props (+2 more)

### Community 95 - "Community 95"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (14): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), McpNameSchema, McpReloadResultSchema, McpServer (+6 more)

### Community 97 - "Community 97"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (17): AutoCompactSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessage (+9 more)

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (10): ImportJob, MemoryDeps, MemoryStorePort, JsonMemoryStore, CreateMemoryBodySchema, ImportMemoryBody, MemoryEntrySchema, MemoryFolderSchema (+2 more)

### Community 100 - "Community 100"
Cohesion: 0.12
Nodes (10): chatSupport(), defaultChatHome(), AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, PROVIDERS (+2 more)

### Community 103 - "Community 103"
Cohesion: 0.19
Nodes (5): ChatBook, RunState, chatSink(), TurnNotice, RunnerDeps

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), tunnelSocket(), wsPeerSocket() (+6 more)

### Community 106 - "Community 106"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 107 - "Community 107"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.13
Nodes (18): runShell(), shellWaiting(), waiting, withShellOutput(), install(), ApiError, errorBody(), extensionOf() (+10 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (11): service(), TokenSavingService, JsonTokenSavingStore, AgentToolsSettingsSchema, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingState (+3 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (5): Host, ChatsState, config, Props, ChatConfig

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (14): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal() (+6 more)

### Community 113 - "Community 113"
Cohesion: 0.17
Nodes (9): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+1 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (12): loadIdentity(), peerIdOf(), ephemeralKey(), publicOf(), rawOf(), SigningKey, signingKey(), SPKI (+4 more)

### Community 115 - "Community 115"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 116 - "Community 116"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 117 - "Community 117"
Cohesion: 0.12
Nodes (12): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+4 more)

### Community 118 - "Community 118"
Cohesion: 0.19
Nodes (6): AgentToolsService, service(), tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 119 - "Community 119"
Cohesion: 0.29
Nodes (6): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf()

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (14): toInfo(), IdParams, ListQuery, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema (+6 more)

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 123 - "Community 123"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 125 - "Community 125"
Cohesion: 0.18
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 127 - "Community 127"
Cohesion: 0.14
Nodes (16): clamp(), PageState, useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage, BrowserClientMessageSchema (+8 more)

### Community 128 - "Community 128"
Cohesion: 0.22
Nodes (6): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, BROWSER_VIEWPORT

### Community 129 - "Community 129"
Cohesion: 0.20
Nodes (12): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+4 more)

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+8 more)

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (7): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 132 - "Community 132"
Cohesion: 0.20
Nodes (3): RtkHooks, RtkHooksDeps, unavailable()

### Community 133 - "Community 133"
Cohesion: 0.26
Nodes (12): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+4 more)

### Community 135 - "Community 135"
Cohesion: 0.23
Nodes (4): GitReviewService, gitRoutes(), id(), GitReview

### Community 136 - "Community 136"
Cohesion: 0.23
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.14
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 139 - "Community 139"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 142 - "Community 142"
Cohesion: 0.15
Nodes (10): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ExecResultSchema, ScreenText (+2 more)

### Community 143 - "Community 143"
Cohesion: 0.18
Nodes (9): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, request() (+1 more)

### Community 144 - "Community 144"
Cohesion: 0.21
Nodes (4): VoiceStatus, engine(), settled(), WhisperEngine

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (9): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.25
Nodes (4): agentMemory(), folderAt(), own(), memoryListing()

### Community 148 - "Community 148"
Cohesion: 0.20
Nodes (5): AgentToolsDeps, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS

### Community 149 - "Community 149"
Cohesion: 0.23
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 152 - "Community 152"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 153 - "Community 153"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 154 - "Community 154"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 155 - "Community 155"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 156 - "Community 156"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 157 - "Community 157"
Cohesion: 0.33
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 158 - "Community 158"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 159 - "Community 159"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.29
Nodes (5): PageDiagnosis, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 163 - "Community 163"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 164 - "Community 164"
Cohesion: 0.40
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 168 - "Community 168"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 170 - "Community 170"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 172 - "Community 172"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 173 - "Community 173"
Cohesion: 0.28
Nodes (4): BrowserView(), typeLive(), isLead(), textChange()

### Community 174 - "Community 174"
Cohesion: 0.36
Nodes (5): NewTabMenu(), Props, PreviewTabs, TabKind, Props

### Community 175 - "Community 175"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 176 - "Community 176"
Cohesion: 0.32
Nodes (6): chatReplay(), Origin, events, origin, replayPrompt(), replay()

### Community 177 - "Community 177"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 179 - "Community 179"
Cohesion: 0.39
Nodes (4): runInstallCommand(), env, node(), runRtkCommand()

### Community 182 - "Community 182"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 184 - "Community 184"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 187 - "Community 187"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 188 - "Community 188"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (3): chatApi, ForkSessionBody, SessionSchema

### Community 193 - "Community 193"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 194 - "Community 194"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 196 - "Community 196"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST`, `DECK_PASSWORD` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 39`, `Community 40`, `Community 41`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 58`, `Community 59`, `Community 63`, `Community 64`, `Community 65`, `Community 69`, `Community 70`, `Community 71`, `Community 73`, `Community 74`, `Community 79`, `Community 86`, `Community 87`, `Community 88`, `Community 91`, `Community 98`, `Community 100`, `Community 106`, `Community 108`, `Community 111`, `Community 113`, `Community 114`, `Community 116`, `Community 122`, `Community 123`, `Community 126`, `Community 127`, `Community 128`, `Community 129`, `Community 131`, `Community 133`, `Community 136`, `Community 137`, `Community 140`, `Community 143`, `Community 145`, `Community 149`, `Community 150`, `Community 152`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 158`, `Community 162`, `Community 163`, `Community 164`, `Community 172`, `Community 173`, `Community 176`, `Community 177`, `Community 179`, `Community 182`, `Community 187`, `Community 188`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.035055187637969096 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 1`, `Community 129`, `Community 4`, `Community 137`, `Community 12`, `Community 140`, `Community 18`, `Community 27`, `Community 29`, `Community 164`, `Community 38`, `Community 39`, `Community 41`, `Community 173`, `Community 174`, `Community 50`, `Community 51`, `Community 181`, `Community 65`, `Community 71`, `Community 79`, `Community 91`, `Community 92`, `Community 93`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02913907284768212 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 10` to `Community 32`, `Community 33`, `Community 1`, `Community 0`, `Community 36`, `Community 130`, `Community 135`, `Community 7`, `Community 9`, `Community 136`, `Community 11`, `Community 46`, `Community 15`, `Community 49`, `Community 19`, `Community 25`, `Community 29`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.032061912658927584 - nodes in this community are weakly interconnected._