# Graph Report - ai-cli-deck  (2026-12-03)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6005 nodes · 17551 edges · 200 communities (163 shown, 37 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 875 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `133abecd`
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

## God Nodes (most connected - your core abstractions)
1. `useT()` - 238 edges
2. `vitest` - 223 edges
3. `react` - 128 edges
4. `Session` - 103 edges
5. `invalid()` - 92 edges
6. `notFound()` - 89 edges
7. `Json` - 86 edges
8. `Container` - 84 edges
9. `createHarness()` - 76 edges
10. `parseWith()` - 72 edges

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

## Communities (200 total, 37 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (53): Mode, Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf() (+45 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (72): createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), registerErrorHandler(), ByteRange, parseRange() (+64 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (51): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), AppBridge (+43 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (47): SendProfileState, useSendProfile, TitlesState, useChatTitles, forkChoices(), list, ForkDialog(), ForkHost() (+39 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (39): ApprovalNotifierDeps, ApprovalDeps, batteryName(), BatteryRule, checkBattery(), existingDir(), seeded(), setup() (+31 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (67): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+59 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (36): StoredAuthSchema, dirs, tree, FileSchema, FileSchema, Asset, MODEL, MODEL_FILE (+28 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (56): Attachments(), Props, ChatPane(), Props, useReportViewing(), useChat(), coarse(), Composer() (+48 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (50): ImportDialog(), branch(), flip(), Props, MemoryBranch(), Props, View, MemoryHost() (+42 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (23): PluginContext, LoginChild, context(), create(), binary(), setup(), claudeLimits(), deepseekCredits() (+15 more)

### Community 10 - "Community 10"
Cohesion: 0.07
Nodes (24): ChatBook, ChatEdits, ChatSettings, RunState, RetryPersistence, retryPlan(), now, usage (+16 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (53): ModePlates(), ToolGlyph(), EntryIcon(), KINDS, ProfileDialog(), Props, fieldTexts(), templateName() (+45 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (47): draftOf(), DraftState, useDraft, Markdown, openLink(), Props, ModelFooter(), useDraftText() (+39 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (18): AgentLauncher, LauncherDeps, SessionDirectory, BriefingBook, ChatSessions, withSharedCwd(), WorkspaceDeps, ChatFilesPort (+10 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (28): GitPort, createAgentPort(), engine(), createAuth(), createOtp(), JsonAuthStore, assertSecureBind(), isLoopbackHost() (+20 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (27): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), closeDangling(), KEEP_EVENTS (+19 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (22): AgentToolsDeps, AgentToolsService, RtkHooks, RtkHooksDeps, Target, TARGETS, TokenSavingService, ProviderContext (+14 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (31): UsageReading, fakeQuery(), sink(), dirs, input(), runs, setup(), spec() (+23 more)

### Community 18 - "Community 18"
Cohesion: 0.08
Nodes (19): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityRpc, Pending, AntigravitySession, Json (+11 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (26): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), TemplateServiceDeps, addProfile(), ALIASES (+18 more)

### Community 20 - "Community 20"
Cohesion: 0.09
Nodes (37): killTree(), codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem(), itemType (+29 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (17): AgentCapabilities, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, Permission (+9 more)

### Community 22 - "Community 22"
Cohesion: 0.08
Nodes (40): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+32 more)

### Community 23 - "Community 23"
Cohesion: 0.09
Nodes (26): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+18 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (21): AccountLimit, ChatSupport, AgentSetup, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult (+13 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (19): SecureLink, dial(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler, bridge() (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (41): PortRange, DeckError, ErrorKind, notFound(), STATUS, WrongPasswordError, Entry, isFolder() (+33 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (29): BrowserInstall(), BrowserView(), typeLive(), isLead(), textChange(), PreviewPanel(), Props, currentUrl() (+21 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (37): LoginThrottle, Window, digest(), safeEqual(), SecurityOptions, clientKey(), FORWARDED, hostnameOf() (+29 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (34): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+26 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (33): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+25 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (27): BrowserTabs, Listener, ChatViewers, liveServices(), label(), ReplyLinks, checkWav(), MIN_AUDIO_BYTES (+19 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (5): ChatRuntime, MessageQueue, Queued, TurnRunner, ImageInput

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (24): ConfirmDelete(), ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs() (+16 more)

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (7): applyInput(), asBadRequest(), BrowserPages, BrowserService, PageDriver, PageInfo, browserRoutes()

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (10): chatSink(), SinkHost, LimitBook, LimitProbe, limit, setup(), UsageHistoryStore, Cache (+2 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (19): terminalIo, ProviderRegistry, Deps, dirs, createProfileService(), Deps, ensureHome(), Env (+11 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (13): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+5 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 41 - "Community 41"
Cohesion: 0.12
Nodes (30): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+22 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (30): AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer(), Props, TextBody(), Props (+22 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (20): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+12 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (27): ComposerRow(), OptionsToggle(), RISKY, mainAction(), Props, SendButton(), show(), BarState (+19 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (16): BriefingSnapshot, BriefingStore, resolveCwd(), utf8Locale(), ChatFiles, chatServices(), Deps, defaultShell() (+8 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 50 - "Community 50"
Cohesion: 0.11
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, Controls, runtimeControls()

### Community 51 - "Community 51"
Cohesion: 0.16
Nodes (29): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+21 more)

### Community 52 - "Community 52"
Cohesion: 0.11
Nodes (8): newSession(), Origin, SessionEdits, size(), withMeta(), SessionRegistry, sessionRetry(), CreateSessionBody

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (25): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), cache (+17 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.11
Nodes (12): AgentConfig, CodexAppServerConnection, codexAppServerInput(), CodexAppServerError, CodexAppServerProcess, Context, codexAppServerTurnParams(), openCodexThread() (+4 more)

### Community 57 - "Community 57"
Cohesion: 0.11
Nodes (6): UserInput, IdleTimer, AppTurn, CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (9): BoardDeps, Entry, TaskBoard, TaskService, options(), createTaskService(), setupTasks(), TasksState (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 61 - "Community 61"
Cohesion: 0.15
Nodes (23): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+15 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (12): ApprovalNotifier, Pending, buttons(), request, setup(), tokenOf(), ApprovalService, worktreePathFor() (+4 more)

### Community 63 - "Community 63"
Cohesion: 0.12
Nodes (13): GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit(), newFileDiff(), parseBranch() (+5 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (11): AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS, antigravityDriver (+3 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (22): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+14 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (16): peerIdOf(), rawOf(), SigningKey, signingKey(), SPKI, deck(), Me, pc (+8 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (10): grokAuth(), GrokConfig, grokCommand(), GrokRpc, Pending, GrokSession, cliModels(), grokModels() (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (19): clamp(), PageState, streamUrl(), useBrowserStream(), match, socketUrl(), getToken(), ChatSocket (+11 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (13): exportTemplate(), indent(), NOTES, TemplateService, setup(), walk(), TEMPLATE_SKELETON, IdParams (+5 more)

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
Cohesion: 0.13
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, Props, CreateMemoryBody (+2 more)

### Community 79 - "Community 79"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (18): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, CHAT_ID (+10 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 85 - "Community 85"
Cohesion: 0.17
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (11): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+3 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (16): FolderPicker(), Props, useDirs(), NewSessionDialog(), submit(), Props, BUILTIN, choices() (+8 more)

### Community 88 - "Community 88"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (9): asLimits(), Limit, LimitStore, ModelState, ModelStore, memoryServices(), JsonLimitStore, FileSchema (+1 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (12): InputChannel, applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage(), isRoot() (+4 more)

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (7): GitReviewDeps, GitReviewService, GitReviewPort, gitRoutes(), id(), GitDiff, GitReview

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (20): IdParams, TreeQuery, eventsSocket(), toPush(), ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema (+12 more)

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (18): install(), LoginFailure, chatApi, ApiError, errorBody(), extensionOf(), failure(), Method (+10 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (12): removeProfile(), SessionManager, ForceQuery, IdParams, PreviewBody, sessionRoutes(), tasksTerminal(), CreateProfileBodySchema (+4 more)

### Community 99 - "Community 99"
Cohesion: 0.18
Nodes (13): AgentMemoryTools, findPath(), folderPath(), subtree(), ensurePath(), importInto(), ImportJob, importRequest() (+5 more)

### Community 100 - "Community 100"
Cohesion: 0.16
Nodes (7): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 103 - "Community 103"
Cohesion: 0.23
Nodes (12): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), SecretView() (+4 more)

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (14): parseAutoCompact(), AutoCompactSchema, ChatConfigSchema, ChatEventSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+6 more)

### Community 105 - "Community 105"
Cohesion: 0.20
Nodes (10): forbidden(), invalid(), FilesPort, RawFileEntry, FileReader, kindOf(), isWithin(), resolveBrowse() (+2 more)

### Community 106 - "Community 106"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 107 - "Community 107"
Cohesion: 0.17
Nodes (13): MicButton(), recordable(), VoiceToggles(), StatusSchema, voiceApi, VoiceStatus, load(), Prefs (+5 more)

### Community 109 - "Community 109"
Cohesion: 0.15
Nodes (5): ListenerHandlers, listenForPeers(), Wire, wsWire(), ws

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+9 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (7): MemoryStore, OtpRefused, active(), StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (5): PreviewService, PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (10): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), DeviceRequest (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.26
Nodes (13): LiveCode(), CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+5 more)

### Community 118 - "Community 118"
Cohesion: 0.19
Nodes (13): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState (+5 more)

### Community 120 - "Community 120"
Cohesion: 0.22
Nodes (5): filterEntries(), entry(), setup(), WorkspaceService, workspaceRoutes()

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (8): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), ServerMessage, @fastify/websocket

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (4): MemoryStorePort, JsonMemoryStore, MemoryState, MemoryTree

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (16): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+8 more)

### Community 126 - "Community 126"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 127 - "Community 127"
Cohesion: 0.18
Nodes (5): VoiceStatus, engine(), settled(), createVoice(), WhisperEngine

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (11): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+3 more)

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (15): LoginBody, ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema (+7 more)

### Community 130 - "Community 130"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 131 - "Community 131"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (12): FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 135 - "Community 135"
Cohesion: 0.23
Nodes (5): applyMemoryRequest(), setup(), connect(), setupAgents(), memoryAccess()

### Community 138 - "Community 138"
Cohesion: 0.25
Nodes (4): agentMemory(), folderAt(), own(), AgentMemoryDeps

### Community 139 - "Community 139"
Cohesion: 0.35
Nodes (10): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf(), heightBelow() (+2 more)

### Community 140 - "Community 140"
Cohesion: 0.23
Nodes (4): Active, SignInFlows, LoginKind, SignInFlow

### Community 141 - "Community 141"
Cohesion: 0.23
Nodes (11): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+3 more)

### Community 143 - "Community 143"
Cohesion: 0.22
Nodes (11): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+3 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 145 - "Community 145"
Cohesion: 0.30
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 146 - "Community 146"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 148 - "Community 148"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 149 - "Community 149"
Cohesion: 0.22
Nodes (5): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AuthCli, SignInMethod

### Community 150 - "Community 150"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 151 - "Community 151"
Cohesion: 0.27
Nodes (8): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery, IdParams

### Community 152 - "Community 152"
Cohesion: 0.19
Nodes (10): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ExecResultSchema, ScreenText (+2 more)

### Community 153 - "Community 153"
Cohesion: 0.27
Nodes (5): Activity, ActivityTracker, clip(), summaryOf(), setup()

### Community 154 - "Community 154"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 155 - "Community 155"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 156 - "Community 156"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 159 - "Community 159"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 160 - "Community 160"
Cohesion: 0.40
Nodes (8): canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud(), apply(), saved(), useLocale

### Community 161 - "Community 161"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 162 - "Community 162"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 164 - "Community 164"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 167 - "Community 167"
Cohesion: 0.33
Nodes (3): unavailable(), HttpPhoneBridge, phoneFromEnv()

### Community 168 - "Community 168"
Cohesion: 0.31
Nodes (4): Line, linesOf(), memoryBriefing(), MEMORY_LIMITS

### Community 169 - "Community 169"
Cohesion: 0.36
Nodes (6): Entry, ModelListing, endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 170 - "Community 170"
Cohesion: 0.47
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 173 - "Community 173"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 174 - "Community 174"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 176 - "Community 176"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 178 - "Community 178"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 181 - "Community 181"
Cohesion: 0.29
Nodes (6): FileContentSchema, FileEntrySchema, FindResponseSchema, GitStatusSchema, TreeResponse, TreeResponseSchema

### Community 184 - "Community 184"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 185 - "Community 185"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 188 - "Community 188"
Cohesion: 0.70
Nodes (3): antigravityModels(), parseAntigravityModels(), antigravityCommand()

### Community 189 - "Community 189"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 192 - "Community 192"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 194 - "Community 194"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `host`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1469 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 23` to `Community 0`, `Community 1`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 15`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 41`, `Community 42`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 53`, `Community 54`, `Community 55`, `Community 58`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 68`, `Community 73`, `Community 74`, `Community 84`, `Community 85`, `Community 86`, `Community 95`, `Community 100`, `Community 104`, `Community 106`, `Community 110`, `Community 112`, `Community 113`, `Community 114`, `Community 117`, `Community 118`, `Community 120`, `Community 121`, `Community 126`, `Community 128`, `Community 131`, `Community 132`, `Community 135`, `Community 139`, `Community 141`, `Community 143`, `Community 145`, `Community 146`, `Community 148`, `Community 151`, `Community 153`, `Community 154`, `Community 155`, `Community 156`, `Community 159`, `Community 160`, `Community 161`, `Community 167`, `Community 168`, `Community 169`, `Community 170`, `Community 173`, `Community 176`, `Community 185`, `Community 187`, `Community 188`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **What connects `host`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05079850492694529 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 2`, `Community 3`, `Community 5`, `Community 7`, `Community 8`, `Community 11`, `Community 12`, `Community 145`, `Community 146`, `Community 147`, `Community 27`, `Community 156`, `Community 160`, `Community 161`, `Community 35`, `Community 170`, `Community 42`, `Community 173`, `Community 46`, `Community 47`, `Community 180`, `Community 61`, `Community 70`, `Community 84`, `Community 87`, `Community 97`, `Community 103`, `Community 106`, `Community 107`, `Community 110`, `Community 117`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.051446321102698506 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 13` to `Community 2`, `Community 3`, `Community 4`, `Community 58`, `Community 6`, `Community 5`, `Community 41`, `Community 14`, `Community 15`, `Community 48`, `Community 111`, `Community 83`, `Community 52`, `Community 23`, `Community 151`, `Community 26`, `Community 92`, `Community 63`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04452690166975881 - nodes in this community are weakly interconnected._