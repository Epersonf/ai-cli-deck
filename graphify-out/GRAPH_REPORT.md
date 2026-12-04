# Graph Report - ai-cli-deck  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6271 nodes · 18363 edges · 205 communities (166 shown, 39 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 898 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c88ccb48`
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
1. `useT()` - 242 edges
2. `vitest` - 237 edges
3. `react` - 133 edges
4. `Session` - 104 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 88 edges
8. `Json` - 87 edges
9. `createHarness()` - 78 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (205 total, 39 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (70): AccessSection(), AccessView, ModePlates(), ChatTasks(), Permission, Question, QuestionCard(), answerOf() (+62 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (55): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, BackWindow, handlers, useAndroidBack(), working (+47 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (55): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+47 more)

### Community 3 - "Community 3"
Cohesion: 0.06
Nodes (67): inspectPluginArchive(), installPlugin(), Container, createApp(), LEVELS, logLevel(), serveStatic(), parseWith() (+59 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (43): setup(), exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), runSetup() (+35 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (35): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+27 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (24): asLimits(), LimitBook, LimitProbe, limit, setup(), ModelBook, ModelState, ModelStore (+16 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (66): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+58 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (34): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS (+26 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (25): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInFlows, SignInDeps, SignInService, AuthCli, LoginChild (+17 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (55): ChatPane(), Props, useReportViewing(), useChat(), stop(), coarse(), Composer(), heard() (+47 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (40): AndroidBridge, downloadImage(), ImageCard(), Props, ExplorerOptions(), loadPrefs(), savePrefs(), Explorer (+32 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (21): AgentConfig, AgentSpec, UserInput, CodexAppServerConnection, codexAppServerInput(), AppTurn, CodexAppServerError, CodexAppServerProcess (+13 more)

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (40): RewindRequest, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), FileChatLog, feed() (+32 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (44): Attachments(), Props, ToolGlyph(), ToolKind, previewUrl(), Props, DEFAULT_PREFS, displayName() (+36 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (23): SLASH_FILES, SlashFile, isWithin(), resolveInside(), tree, FileSchema, FileSchema, claudeChats (+15 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (23): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, Queue, ChatViewers (+15 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (39): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+31 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (25): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+17 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (9): guardedSink(), AntigravityMap, AntigravityPermissions, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num(), GrokRun (+1 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (13): AgentSink, antigravityAuth(), AntigravityConfig, AcpResponder, AntigravityRpc, Pending, AntigravitySession, Json (+5 more)

### Community 21 - "Community 21"
Cohesion: 0.10
Nodes (37): jsonList(), Permission, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+29 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (35): LoginThrottle, Window, digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions (+27 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (22): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), existingDir(), resolveCwd(), newSession() (+14 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (29): BrowserInstall(), BrowserView(), typeLive(), isLead(), textChange(), PreviewPanel(), Props, currentUrl() (+21 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (17): PluginContext, deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command() (+9 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (23): filterEntries(), startWakeSignal(), PortAllocator, PortRange, createOtp(), defaultShell(), Env, pathKey() (+15 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (17): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+9 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (18): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+10 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (28): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), bridge(), PeerSocket (+20 more)

### Community 32 - "Community 32"
Cohesion: 0.10
Nodes (34): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+26 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (8): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (31): BackToStatic(), FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host (+23 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (31): DeckError, ErrorKind, notFound(), STATUS, WrongPasswordError, Entry, isFolder(), listDirs() (+23 more)

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (11): put(), RuntimeFactory, SessionEdits, SessionManager, size(), withMeta(), SessionRegistry, sessionRetry() (+3 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (32): ChatHeader(), Markdown, openLink(), Props, transcript(), useRunCommand(), copy(), showSidePane() (+24 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (15): SessionDirectory, ChatSessions, Runtime, withSharedCwd(), WorkspaceDeps, SessionStorePort, JsonSessionStore, Deps (+7 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (6): ChatRuntime, MessageQueue, Queued, TurnRunner, ImageInput, McpReloadResult

### Community 40 - "Community 40"
Cohesion: 0.12
Nodes (11): ChatBook, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, config, Props (+3 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (15): ChatSupport, AgentSetup, Provider, ProviderContext, LoginSupport, chatSupport(), defaultChatHome(), AGENT_GUIDE (+7 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (22): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+14 more)

### Community 43 - "Community 43"
Cohesion: 0.13
Nodes (25): Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom(), dropFolder() (+17 more)

### Community 44 - "Community 44"
Cohesion: 0.10
Nodes (30): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+22 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (28): Client, CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+20 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (19): fakeQuery(), sink(), claudeCommand(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS (+11 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (11): UsageReading, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+3 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (15): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+7 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (16): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), AccountLimit, ProviderUsageSnapshot (+8 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (9): AgentCapabilities, AgentRun, PermissionAnswer, RewindResult, AskOptions, ClaudePermissions, Waiting, FakeAgentPort (+1 more)

### Community 55 - "Community 55"
Cohesion: 0.16
Nodes (29): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+21 more)

### Community 56 - "Community 56"
Cohesion: 0.11
Nodes (20): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (19): Ask, PairingFlow, FoundDeck, PendingAsk, ipv4(), KEPT_LOCAL, keptLocal(), machineName() (+11 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (20): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parentOf() (+12 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (20): script, dirs, input(), runs, setup(), spec(), dirs, dirs (+12 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (8): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress(), PeerInfo

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (26): addProfile(), ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues(), usage() (+18 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (24): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+16 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (19): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), Origin (+11 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (18): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, CHAT_ID (+10 more)

### Community 71 - "Community 71"
Cohesion: 0.17
Nodes (9): registerNewProfile(), ProfileService, ProfileServiceDeps, removeProfile(), customProfile(), conflict(), ProfileStorePort, CreateProfileBody (+1 more)

### Community 72 - "Community 72"
Cohesion: 0.16
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (26): AgentFeaturesSchema, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+18 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 76 - "Community 76"
Cohesion: 0.14
Nodes (11): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin() (+3 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 78 - "Community 78"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (18): label(), MachinePort, killTree(), runShell(), ShellOptions, IdParams, machineRoutes(), idOf() (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (21): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+13 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (16): fold(), searchTools(), ToolEntry, OFF, open(), RTK, Key, load() (+8 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (5): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice, RunnerDeps

### Community 84 - "Community 84"
Cohesion: 0.14
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 85 - "Community 85"
Cohesion: 0.10
Nodes (11): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), showing() (+3 more)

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
Cohesion: 0.13
Nodes (11): GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit(), newFileDiff(), parseBranch() (+3 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 93 - "Community 93"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (18): ModelDropdown(), choose(), claude, codex, mcpApi, Dropdown(), choose(), close() (+10 more)

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (20): runShell(), shellWaiting(), waiting, withShellOutput(), install(), StatusSchema, API_BASE, ApiError (+12 more)

### Community 96 - "Community 96"
Cohesion: 0.14
Nodes (16): FolderPicker(), Props, useDirs(), NewSessionDialog(), submit(), Props, BUILTIN, choices() (+8 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (7): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (11): MemoryStorePort, JsonMemoryStore, CreateMemoryBody, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryTree (+3 more)

### Community 99 - "Community 99"
Cohesion: 0.09
Nodes (10): createDeviceTools(), terminal(), IdParams, networkRoutes(), idOf(), SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema (+2 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (15): CodeForm(), Props, LiveCode(), OtpActive(), formatCode(), formatSecret(), qrPath(), QUIET (+7 more)

### Community 101 - "Community 101"
Cohesion: 0.14
Nodes (17): Props, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+9 more)

### Community 102 - "Community 102"
Cohesion: 0.15
Nodes (15): Props, DRAG_TYPE, MemoryState, treeKey(), Draft, Moving, Naming, EMPTY (+7 more)

### Community 103 - "Community 103"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (6): SecureLink, Head, Mux, StreamHandler, text(), tunnelRequest()

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (9): IGNORED, MAX_FILE_BYTES, TreeOptions, FilesPort, RawFileEntry, FileReader, kindOf(), resolveBrowse() (+1 more)

### Community 107 - "Community 107"
Cohesion: 0.12
Nodes (12): dirs, Env, findExecutable(), ProviderStatusResolver, READY, realStatusDeps(), StatusDeps, deps() (+4 more)

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 109 - "Community 109"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (18): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), clearToken(), getToken(), initToken() (+10 more)

### Community 112 - "Community 112"
Cohesion: 0.19
Nodes (18): call(), Env, readEnv(), HELP, exists(), installSlashCommands(), Command, option() (+10 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (9): agentMemory(), folderAt(), own(), AgentMemoryTools, memoryListing(), MemoryPage, titles(), forbidden() (+1 more)

### Community 116 - "Community 116"
Cohesion: 0.17
Nodes (10): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), McpServer (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (9): MemoryBranch(), Props, View, NoteProps, FolderNode, RootNode, Props, MemoryEntry (+1 more)

### Community 118 - "Community 118"
Cohesion: 0.18
Nodes (4): MemoryFolderActions, defined(), MemoryNoteActions, MemoryService

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 120 - "Community 120"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 121 - "Community 121"
Cohesion: 0.28
Nodes (4): asBadRequest(), BrowserService, PageInfo, browserRoutes()

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (11): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+3 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 127 - "Community 127"
Cohesion: 0.21
Nodes (12): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+4 more)

### Community 128 - "Community 128"
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 129 - "Community 129"
Cohesion: 0.11
Nodes (14): chatApi, AgentKindSchema, ForkSessionBody, PluginAuthMethodSchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+6 more)

### Community 131 - "Community 131"
Cohesion: 0.19
Nodes (8): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), Runner, GitStatus

### Community 132 - "Community 132"
Cohesion: 0.21
Nodes (7): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand(), create(), binary(), setup()

### Community 133 - "Community 133"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (10): ChatSocket, SocketHandlers, API_PREFIX, BROWSER_VIEWPORT, DEFAULT_SERVER_PORT, MCP_PATH, TOKEN_QUERY, WS_PATH (+2 more)

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (6): GitReviewDeps, GitReviewPort, Props, GitChange, GitDiff, GitReview

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (9): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, TreeQuery, AGENT_PATH (+1 more)

### Community 137 - "Community 137"
Cohesion: 0.17
Nodes (11): mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput, McpServerListSchema (+3 more)

### Community 138 - "Community 138"
Cohesion: 0.21
Nodes (11): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+3 more)

### Community 139 - "Community 139"
Cohesion: 0.22
Nodes (8): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), parseClientMessage(), ServerMessage

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (10): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), interpolate() (+2 more)

### Community 142 - "Community 142"
Cohesion: 0.23
Nodes (8): command(), DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 143 - "Community 143"
Cohesion: 0.22
Nodes (11): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+3 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 145 - "Community 145"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 147 - "Community 147"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 148 - "Community 148"
Cohesion: 0.29
Nodes (4): entry(), setup(), WorkspaceService, workspaceRoutes()

### Community 149 - "Community 149"
Cohesion: 0.23
Nodes (8): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_EFFORTS

### Community 151 - "Community 151"
Cohesion: 0.32
Nodes (7): providerRetry(), now, retryClock(), at(), Json, record(), retryTime()

### Community 152 - "Community 152"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 153 - "Community 153"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 155 - "Community 155"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (7): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType()

### Community 162 - "Community 162"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 165 - "Community 165"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 166 - "Community 166"
Cohesion: 0.31
Nodes (3): Limit, LimitStore, JsonLimitStore

### Community 167 - "Community 167"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 168 - "Community 168"
Cohesion: 0.39
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 170 - "Community 170"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 173 - "Community 173"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 175 - "Community 175"
Cohesion: 0.43
Nodes (3): newCodexState(), fixture(), run()

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (6): Command, FIELD_KEYS, KNOWN, Translate, MessageKey, TemplateField

### Community 179 - "Community 179"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 180 - "Community 180"
Cohesion: 0.25
Nodes (7): FileContentSchema, FileEntry, FileEntrySchema, FindResponseSchema, GitStatusSchema, TreeResponse, TreeResponseSchema

### Community 181 - "Community 181"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 182 - "Community 182"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 186 - "Community 186"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 191 - "Community 191"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (3): VoiceStatus, Prefs, VoiceState

### Community 195 - "Community 195"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 196 - "Community 196"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 199 - "Community 199"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST`, `DECK_PASSWORD` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1558 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 60` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 27`, `Community 28`, `Community 32`, `Community 33`, `Community 34`, `Community 37`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 50`, `Community 52`, `Community 53`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 61`, `Community 66`, `Community 67`, `Community 69`, `Community 71`, `Community 72`, `Community 75`, `Community 80`, `Community 81`, `Community 90`, `Community 93`, `Community 94`, `Community 95`, `Community 97`, `Community 100`, `Community 101`, `Community 107`, `Community 108`, `Community 116`, `Community 119`, `Community 120`, `Community 124`, `Community 127`, `Community 131`, `Community 132`, `Community 133`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 142`, `Community 143`, `Community 145`, `Community 148`, `Community 149`, `Community 151`, `Community 152`, `Community 153`, `Community 154`, `Community 155`, `Community 160`, `Community 161`, `Community 162`, `Community 166`, `Community 170`, `Community 171`, `Community 173`, `Community 175`, `Community 179`, `Community 186`, `Community 187`, `Community 191`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **What connects `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03902708678828082 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 1`, `Community 2`, `Community 133`, `Community 7`, `Community 10`, `Community 11`, `Community 140`, `Community 14`, `Community 24`, `Community 34`, `Community 37`, `Community 44`, `Community 46`, `Community 178`, `Community 58`, `Community 195`, `Community 197`, `Community 72`, `Community 81`, `Community 93`, `Community 94`, `Community 96`, `Community 100`, `Community 101`, `Community 102`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04067691352274492 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 34` to `Community 0`, `Community 1`, `Community 2`, `Community 133`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 14`, `Community 24`, `Community 153`, `Community 37`, `Community 170`, `Community 44`, `Community 46`, `Community 58`, `Community 61`, `Community 197`, `Community 72`, `Community 80`, `Community 81`, `Community 93`, `Community 94`, `Community 96`, `Community 100`, `Community 101`, `Community 102`, `Community 110`, `Community 113`, `Community 120`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0421277421859833 - nodes in this community are weakly interconnected._