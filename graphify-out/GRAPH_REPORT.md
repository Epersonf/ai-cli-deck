# Graph Report - ai-cli-deck  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6392 nodes · 18661 edges · 213 communities (170 shown, 43 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f63aaa1`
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
- Community 209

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
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (213 total, 43 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (70): SendProfileState, useSendProfile, MemoryHost(), MemoryPage(), useMemory, onActivity(), working, TitlesState (+62 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (71): Permission, Question, StopQueueDialog(), DevicesDialog(), NearbyList(), PairDialog(), Props, SharingSection() (+63 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (44): agentMemory(), folderAt(), own(), AgentMemoryTools, Line, linesOf(), memoryBriefing(), MemoryFolderActions (+36 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (28): asLimits(), LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook, ModelState (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (37): Limit, local, remote, SLASH_FILES, SlashFile, script, createAuth(), JsonAuthStore (+29 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (38): Activity, clip(), summaryOf(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons() (+30 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (59): ApprovalsBadge(), useApprovals, ChatPane(), Props, useReportViewing(), useChat(), coarse(), Composer() (+51 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (49): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+41 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (20): AgentLauncher, LauncherDeps, SessionDirectory, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, ChatSessions (+12 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (47): RewindPlan, RewindRequest, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery() (+39 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (24): AgentCapabilities, AgentConfig, AgentPort, AgentSpec, RewindResult, UserInput, AppServer, CodexAppServerConnection (+16 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (43): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+35 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (35): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), closeDangling(), lastAnswer() (+27 more)

### Community 13 - "Community 13"
Cohesion: 0.09
Nodes (24): AgentRun, jsonList(), antigravityPromptUsage(), antigravityUsageUpdate(), num(), obj(), str(), todoEvents() (+16 more)

### Community 14 - "Community 14"
Cohesion: 0.07
Nodes (38): fakePython(), ON, put(), MachinePort, ProfileBundles, Container, registerErrorHandler(), clientKey() (+30 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (32): resolveCwd(), startWakeSignal(), PortAllocator, PortRange, SystemPort, createOtp(), ChatFiles, chatServices() (+24 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (35): App(), Dialog, ApprovalsPanel(), MemoryApproval(), LoginScreen(), Mode, AppBridge, DeckWindow (+27 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (32): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), AppTurn (+24 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (19): existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits, SessionManager, size() (+11 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (32): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+24 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (26): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+18 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (31): filterEntries(), GitReviewDeps, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+23 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (34): ConfirmDelete(), ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs() (+26 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (29): TemplateService, terminalIo, runInstallCommand(), env, node(), runRtkCommand(), dirs, withPlugin() (+21 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (29): runSetup(), PluginContext, PluginInstallResult, PluginRuntime, stringEnv(), inspectPluginArchive(), PluginArchive, pluginContext() (+21 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (45): exportPlugin(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools() (+37 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (37): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+29 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (46): Attachments(), Props, Attachment, MessageRow, Props, seconds(), Permission, PermissionCard() (+38 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (17): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+9 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (7): guardedSink(), PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (24): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, OtpThrottle, setup(), base32Decode() (+16 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (40): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+32 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (26): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+18 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (29): AndroidBridge, downloadImage(), ImageCard(), Props, Explorer, FilesPanel(), Props, FileViewer() (+21 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (21): registerNewProfile(), ProfileService, ProfileServiceDeps, addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest (+13 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (15): GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff(), parseBranch() (+7 more)

### Community 37 - "Community 37"
Cohesion: 0.10
Nodes (18): Entry, AgentSink, ModelListing, AcpResponder, Permission, Json, compactOpenCode(), OpenCodeConfig (+10 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (28): TemplateServiceDeps, TemplateStorePort, read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+20 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (15): IdleTimer, InputChannel, applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage() (+7 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (24): PairingFlow, assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal(), machineName() (+16 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (18): batteryName(), BatteryRule, checkBattery(), Ask, stripAnsi(), decoder, TaskDeps, DeckError (+10 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (21): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), activeProvider() (+13 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (23): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parentOf() (+15 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (26): ChatHeader(), Markdown, openLink(), Props, transcript(), useRunCommand(), copy(), previewable() (+18 more)

### Community 49 - "Community 49"
Cohesion: 0.14
Nodes (12): ChatBook, KEEP_EVENTS, RunState, runtimeControls(), RuntimeDeps, TurnNotice, RunnerDeps, config (+4 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (27): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+19 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (16): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, JsonAgentToolsStore (+8 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (4): ChatEdits, trimLog(), ChatRuntime, ImageInput

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (27): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+19 more)

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (12): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), root (+4 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (24): codexGuide(), CodexBin, resolveCodex(), cache, codexCapabilities(), codexDriver, codexLimits(), codexUsage() (+16 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (22): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+14 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (8): RtkHooks, service(), TokenSavingService, tokenSavingWiring(), JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (19): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+11 more)

### Community 61 - "Community 61"
Cohesion: 0.12
Nodes (11): killTree(), CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), SANDBOX, toml(), compactCodex() (+3 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (23): SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLoopbackAddress(), isLoopbackHostname(), LOOPBACK_ADDRESSES (+15 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (19): ModelDropdown(), choose(), RISKY, BarState, initial(), useBar, useBarOpen(), Dropdown() (+11 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (10): agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityAuth(), AntigravityConfig, antigravityDriver, antigravityCommand(), AntigravityRpc (+2 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.12
Nodes (11): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), setup(), connect(), setupAgents() (+3 more)

### Community 70 - "Community 70"
Cohesion: 0.15
Nodes (18): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), formatCode() (+10 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 72 - "Community 72"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.19
Nodes (19): AgentDeps, AgentTools, DeviceTools, registerBrowserTools(), connect(), registerDeviceTool(), failure(), run() (+11 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (16): fold(), searchTools(), ToolEntry, OFF, open(), RTK, Key, load() (+8 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (9): ActivityTracker, setup(), BrowserTabs, Listener, ChatViewers, liveServices(), label(), ReplyLinks (+1 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck, JsonNetworkStore

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (7): BoardDeps, Entry, TaskBoard, TaskService, setupTasks(), TasksState, Task

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (16): WorkspaceService, collectEntries(), walk(), zipStream(), zip(), ByteRange, parseRange(), attachment() (+8 more)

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
Cohesion: 0.08
Nodes (14): Props, message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema (+6 more)

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AgentSetup, AuthCli, LoginKind, chatSupport(), defaultChatHome() (+3 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (6): AccountLimit, Provider, ProviderUsageSnapshot, PluginHooks, LoginSupport, UsageCredit

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.11
Nodes (18): ProfileDialog(), Props, fieldTexts(), templateName(), AuthBanner(), Props, button(), calls (+10 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 93 - "Community 93"
Cohesion: 0.14
Nodes (7): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine

### Community 94 - "Community 94"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 95 - "Community 95"
Cohesion: 0.11
Nodes (7): AuthService, make(), digest(), safeEqual(), tokensMatch(), authRoutes(), tooMany()

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (5): NetworkService, NetworkNode, NetworkStore, NetworkStatus, parsePeerAddress()

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (18): install(), chatApi, ApiError, errorBody(), extensionOf(), failure(), Method, request() (+10 more)

### Community 99 - "Community 99"
Cohesion: 0.22
Nodes (7): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf(), parseBrowserClientMessage()

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 101 - "Community 101"
Cohesion: 0.09
Nodes (8): createDeviceTools(), terminal(), IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema (+9 more)

### Community 104 - "Community 104"
Cohesion: 0.24
Nodes (18): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+10 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (15): shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, CHAT_ID, ChatFormatSchema (+7 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (6): NetworkServiceDeps, Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 107 - "Community 107"
Cohesion: 0.12
Nodes (14): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket() (+6 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (6): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (5): context(), create(), binary(), setup(), FakeChild

### Community 112 - "Community 112"
Cohesion: 0.16
Nodes (14): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+6 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (12): Props, treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message() (+4 more)

### Community 114 - "Community 114"
Cohesion: 0.18
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+4 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (11): setup(), exportTemplate(), indent(), NOTES, setup(), BUILTIN_IDS, BUILTIN_TEMPLATES, TEMPLATE_SKELETON (+3 more)

### Community 116 - "Community 116"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (15): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request() (+7 more)

### Community 118 - "Community 118"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (10): MemoryExplorer(), Props, DRAG_TYPE, FolderRow(), briefingUsed(), MovePicker(), NamePrompt(), NoteEditor() (+2 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (16): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (11): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+3 more)

### Community 125 - "Community 125"
Cohesion: 0.22
Nodes (13): buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders(), walk() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.20
Nodes (12): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+4 more)

### Community 127 - "Community 127"
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (14): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+6 more)

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), replay()

### Community 131 - "Community 131"
Cohesion: 0.26
Nodes (12): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (12): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+4 more)

### Community 135 - "Community 135"
Cohesion: 0.33
Nodes (9): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (12): mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput, McpServerListSchema (+4 more)

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (14): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+6 more)

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (6): LoginThrottle, Window, app(), enable(), send(), LAN

### Community 141 - "Community 141"
Cohesion: 0.25
Nodes (3): SecureLink, Head, StreamHandler

### Community 142 - "Community 142"
Cohesion: 0.28
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 143 - "Community 143"
Cohesion: 0.20
Nodes (9): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_EFFORTS (+1 more)

### Community 144 - "Community 144"
Cohesion: 0.30
Nodes (7): MemoryBranch(), Props, View, FolderNode, RootNode, MemoryEntry, MemoryFolder

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (10): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), interpolate() (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.23
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (9): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ScreenText, ScreenTextSchema (+1 more)

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 151 - "Community 151"
Cohesion: 0.18
Nodes (5): customProfile(), claude, createBuiltin(), codex, PROVIDERS

### Community 152 - "Community 152"
Cohesion: 0.21
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 153 - "Community 153"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 156 - "Community 156"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 157 - "Community 157"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 159 - "Community 159"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 160 - "Community 160"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 161 - "Community 161"
Cohesion: 0.25
Nodes (4): firstLine(), setup(), TurnNotifier, TurnNotifierDeps

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 169 - "Community 169"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 171 - "Community 171"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 173 - "Community 173"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 175 - "Community 175"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 176 - "Community 176"
Cohesion: 0.28
Nodes (4): BrowserView(), typeLive(), isLead(), textChange()

### Community 177 - "Community 177"
Cohesion: 0.36
Nodes (5): NewTabMenu(), Props, PreviewTabs, TabKind, Props

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 179 - "Community 179"
Cohesion: 0.32
Nodes (4): removeProfile(), ProviderStatusInfo, sessionRoutes(), tasksTerminal()

### Community 181 - "Community 181"
Cohesion: 0.36
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 185 - "Community 185"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 191 - "Community 191"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 193 - "Community 193"
Cohesion: 0.29
Nodes (6): API_PREFIX, BROWSER_VIEWPORT, DEFAULT_PORT_RANGE, DEFAULT_SERVER_PORT, MCP_PATH, WS_PATH

### Community 194 - "Community 194"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 197 - "Community 197"
Cohesion: 0.47
Nodes (3): autoCompactId(), autoCompactOptions(), STEPS

### Community 200 - "Community 200"
Cohesion: 0.50
Nodes (3): ImportDialog(), branch(), flip()

### Community 202 - "Community 202"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 206 - "Community 206"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1603 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 4` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 38`, `Community 40`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 67`, `Community 69`, `Community 70`, `Community 75`, `Community 76`, `Community 77`, `Community 81`, `Community 86`, `Community 90`, `Community 92`, `Community 93`, `Community 103`, `Community 104`, `Community 106`, `Community 111`, `Community 112`, `Community 114`, `Community 115`, `Community 118`, `Community 120`, `Community 121`, `Community 123`, `Community 125`, `Community 126`, `Community 128`, `Community 131`, `Community 134`, `Community 135`, `Community 136`, `Community 137`, `Community 140`, `Community 142`, `Community 143`, `Community 145`, `Community 147`, `Community 151`, `Community 153`, `Community 156`, `Community 157`, `Community 158`, `Community 160`, `Community 161`, `Community 163`, `Community 175`, `Community 176`, `Community 185`, `Community 192`, `Community 194`, `Community 197`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.037615621788283655 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 6`, `Community 135`, `Community 136`, `Community 16`, `Community 145`, `Community 22`, `Community 26`, `Community 27`, `Community 34`, `Community 46`, `Community 47`, `Community 48`, `Community 176`, `Community 177`, `Community 51`, `Community 183`, `Community 55`, `Community 64`, `Community 70`, `Community 200`, `Community 76`, `Community 90`, `Community 92`, `Community 104`, `Community 113`, `Community 122`, `Community 125`, `Community 126`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04349456317960255 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 0`, `Community 6`, `Community 135`, `Community 136`, `Community 142`, `Community 16`, `Community 22`, `Community 26`, `Community 27`, `Community 158`, `Community 34`, `Community 163`, `Community 46`, `Community 47`, `Community 48`, `Community 175`, `Community 177`, `Community 51`, `Community 55`, `Community 63`, `Community 64`, `Community 70`, `Community 76`, `Community 85`, `Community 90`, `Community 92`, `Community 104`, `Community 112`, `Community 113`, `Community 118`, `Community 121`, `Community 122`, `Community 123`, `Community 126`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.05083655083655084 - nodes in this community are weakly interconnected._