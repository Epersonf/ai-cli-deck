# Graph Report - ai-cli-deck  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6593 nodes · 19084 edges · 236 communities (188 shown, 48 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 947 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `369ae257`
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
- Community 219
- Community 220
- Community 221
- Community 222
- Community 223
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231

## God Nodes (most connected - your core abstractions)
1. `vitest` - 268 edges
2. `useT()` - 256 edges
3. `react` - 142 edges
4. `Session` - 96 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 91 edges
9. `createHarness()` - 82 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `get()` --calls--> `proxyHost()`  [EXTRACTED]
  apps/server/src/interface/http/routes/previewProxy.test.ts → packages/shared/src/proxyHost.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (236 total, 48 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (44): AgentLauncher, LauncherDeps, AgentMemoryDeps, AgentMemoryTools, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, ChatServiceDeps (+36 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (73): Dialog, Props, SteerDialog(), show(), AppBridge, DeckWindow, useChatNotifications(), DevicesDialog() (+65 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (96): fakePython(), ON, toInfo(), label(), put(), MachinePort, ProfileBundles, ProviderStatusInfo (+88 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (69): RemoteBadge(), Tool(), ToolProps, TreeTools(), BackWindow, handlers, useAndroidBack(), FolderRow() (+61 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (36): ApprovalDeps, SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), resolveCwd(), newSession(), Origin (+28 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (77): autoCompactId(), autoCompactOptions(), STEPS, useChat(), coarse(), Composer(), heard(), interrupt() (+69 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (43): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+35 more)

### Community 7 - "Community 7"
Cohesion: 0.08
Nodes (49): AgentConfig, UserInput, jsonList(), AcpResponder, Permission, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+41 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (35): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifier, ApprovalNotifierDeps, Pending (+27 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (58): Attachments(), Props, ToolGlyph(), ToolKind, previewUrl(), KINDS, Props, FlowStepper() (+50 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (67): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+59 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (34): fakeQuery(), IdleTimer, InputChannel, claudeCommand(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window (+26 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (46): python, killTree(), locate(), configOptions, send(), update(), codexModels(), configModel() (+38 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (52): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+44 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (54): CacheWarning, cacheWarning(), now, ChatHeader(), Props, ChatState, EMPTY, config (+46 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (36): chatSupport(), defaultChatHome(), runRtkCommand(), dirs, withPlugin(), claude, createBuiltin(), codex (+28 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (38): filterEntries(), importRequest(), TemplateService, setup(), IGNORED, MAX_FILE_BYTES, TreeOptions, conflict() (+30 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (53): ModelFooter(), FileViewer(), Props, TextBody(), Props, TransferDialog(), Props, Props (+45 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (23): startWakeSignal(), PortAllocator, PortRange, createAgentPort(), engine(), createAuth(), chatServices(), defaultShell() (+15 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (37): Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+29 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (39): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+31 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (28): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+20 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (30): App(), LoginScreen(), Mode, ChatPane(), Props, useReportViewing(), connectChat(), loadOlder() (+22 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (41): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+33 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (38): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, ComposerRow() (+30 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (10): guardedSink(), AntigravityMap, AntigravityRun, dirs, input(), runs, setup(), spec() (+2 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (5): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start(), ShareReceiverActivity

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (23): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, BUILTIN_IDS (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (20): viaLink(), viaSelf(), Mux, text(), bridge(), PeerSocket, Headers, TunnelRequest (+12 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (7): bookWith(), turn(), ChatEdits, ChatRuntime, MessageQueue, Queued, ImageInput

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (12): AgentCapabilities, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, AskOptions (+4 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (9): MemoryPage, MemoryService, ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema (+1 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (19): ChatActions, newBody(), SETTINGS, turnsToEvents(), ChatService, shorten(), ChatFilesPort, ChatFiles (+11 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (28): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+20 more)

### Community 36 - "Community 36"
Cohesion: 0.10
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (12): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+4 more)

### Community 39 - "Community 39"
Cohesion: 0.14
Nodes (11): ChatBook, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice, RunnerDeps (+3 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (22): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.10
Nodes (15): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+7 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (12): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginChild, LoginKind (+4 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (21): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+13 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (18): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request() (+10 more)

### Community 48 - "Community 48"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 49 - "Community 49"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 50 - "Community 50"
Cohesion: 0.11
Nodes (25): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+17 more)

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.12
Nodes (24): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+16 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (18): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+10 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 55 - "Community 55"
Cohesion: 0.12
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 57 - "Community 57"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 58 - "Community 58"
Cohesion: 0.12
Nodes (11): grokAuth(), GrokConfig, grokDriver, grokCommand(), GrokRpc, Pending, GrokSession, cliModels() (+3 more)

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 61 - "Community 61"
Cohesion: 0.11
Nodes (9): antigravityModels(), parseAntigravityModels(), antigravityAuth(), AntigravityConfig, antigravityDriver, antigravityCommand(), AntigravityRpc, Pending (+1 more)

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (8): ListenerHandlers, listenForPeers(), tunnel(), memoryWires(), make(), Wire, wsWire(), ws

### Community 64 - "Community 64"
Cohesion: 0.13
Nodes (18): ImportDialog(), branch(), flip(), Props, View, MemoryHost(), MemoryPage(), treeKey() (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.11
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (12): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, ProcessPort (+4 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 68 - "Community 68"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 70 - "Community 70"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (18): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), onActivity(), BatteryManager, inApk(), isSaving() (+10 more)

### Community 72 - "Community 72"
Cohesion: 0.13
Nodes (10): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), memoryAccess(), isLocalUrl() (+2 more)

### Community 73 - "Community 73"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (26): typescript@^6.0.3, devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15 (+18 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 78 - "Community 78"
Cohesion: 0.16
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (8): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 80 - "Community 80"
Cohesion: 0.14
Nodes (11): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+3 more)

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (17): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+9 more)

### Community 82 - "Community 82"
Cohesion: 0.14
Nodes (16): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+8 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (7): config, connect(), FakeServer, spec(), CodexAppServerError, CodexAppServerProcess, isMissingThread()

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (7): MemoryFolderActions, defined(), MemoryNoteActions, Props, MemoryState, CreateMemoryBody, MemoryScope

### Community 86 - "Community 86"
Cohesion: 0.14
Nodes (17): MIN_AUDIO_BYTES, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+9 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (5): PluginContext, create(), binary(), create(), command()

### Community 88 - "Community 88"
Cohesion: 0.14
Nodes (3): CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering

### Community 89 - "Community 89"
Cohesion: 0.16
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 91 - "Community 91"
Cohesion: 0.19
Nodes (17): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+9 more)

### Community 92 - "Community 92"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 93 - "Community 93"
Cohesion: 0.15
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+6 more)

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 95 - "Community 95"
Cohesion: 0.11
Nodes (13): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+5 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (20): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.24
Nodes (5): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket()

### Community 99 - "Community 99"
Cohesion: 0.16
Nodes (18): digest(), safeEqual(), SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLoopbackAddress() (+10 more)

### Community 100 - "Community 100"
Cohesion: 0.19
Nodes (17): Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), asRecord(), EditPart (+9 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (22): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, main (+14 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 105 - "Community 105"
Cohesion: 0.12
Nodes (10): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, parseJsonc(), removeTrailingCommas() (+2 more)

### Community 106 - "Community 106"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (9): runSetup(), PluginRuntime, script, BUILTIN_PLUGIN_ROOT, bundledManifests(), testPlugin(), runPluginCommand(), ProviderPlugins (+1 more)

### Community 109 - "Community 109"
Cohesion: 0.17
Nodes (12): fold(), ToolEntry, Key, load(), useChatTools(), entry(), load(), useRtkTool() (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.16
Nodes (6): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (17): messageOf(), clamp(), PageState, streamUrl(), useBrowserStream(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+9 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (15): socketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), ApprovalDecisionSchema (+7 more)

### Community 113 - "Community 113"
Cohesion: 0.18
Nodes (11): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), PluginAuthentication, claudeAuthStatus() (+3 more)

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.24
Nodes (15): call(), Env, readEnv(), option(), phoneCommand(), phoneHelp(), show(), knownTemplates() (+7 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (7): unavailable(), VoiceStatus, asset(), engine(), settled(), sha(), WhisperEngine

### Community 118 - "Community 118"
Cohesion: 0.15
Nodes (16): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+8 more)

### Community 119 - "Community 119"
Cohesion: 0.20
Nodes (13): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 123 - "Community 123"
Cohesion: 0.19
Nodes (14): assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices() (+6 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (15): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, AuthInfoSchema, FsDirs (+7 more)

### Community 125 - "Community 125"
Cohesion: 0.14
Nodes (6): NewTabMenu(), Props, PreviewStore, PreviewTabs, TabKind, Props

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (3): Actions, TrayController, electron

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 128 - "Community 128"
Cohesion: 0.23
Nodes (9): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+1 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (12): Attachment, AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props, seconds() (+4 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.26
Nodes (12): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+4 more)

### Community 133 - "Community 133"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 134 - "Community 134"
Cohesion: 0.21
Nodes (6): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 135 - "Community 135"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 136 - "Community 136"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.22
Nodes (3): BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 138 - "Community 138"
Cohesion: 0.17
Nodes (8): JsonAgentToolsStore, times, AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStatusSchema

### Community 139 - "Community 139"
Cohesion: 0.23
Nodes (5): OtpAccess, OtpAccessDeps, createOtp(), OtpSetup, SetAuthModeBody

### Community 141 - "Community 141"
Cohesion: 0.21
Nodes (8): GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 142 - "Community 142"
Cohesion: 0.20
Nodes (5): deepseekCredits(), create(), sdkQuery(), create(), binary()

### Community 143 - "Community 143"
Cohesion: 0.17
Nodes (8): HttpPhoneBridge, phoneFromEnv(), cleanup, get(), port(), proxy(), site(), cleanup

### Community 144 - "Community 144"
Cohesion: 0.13
Nodes (13): AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+5 more)

### Community 145 - "Community 145"
Cohesion: 0.23
Nodes (7): MemoryBranch(), Props, FolderNode, RootNode, Props, MemoryEntry, MemoryFolder

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (6): BrowserView(), typeLive(), isLead(), textChange(), usePageGestures(), scroll()

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (13): AgentKindSchema, isHttpUrl(), template, ImportTemplateBodySchema, ProfileTemplateSchema, TemplateFieldSchema, fieldProblem(), fieldVars() (+5 more)

### Community 149 - "Community 149"
Cohesion: 0.24
Nodes (4): MemoryStorePort, JsonMemoryStore, tree, MemoryTree

### Community 150 - "Community 150"
Cohesion: 0.23
Nodes (8): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 153 - "Community 153"
Cohesion: 0.24
Nodes (5): agentMemory(), folderAt(), own(), memoryListing(), titles()

### Community 154 - "Community 154"
Cohesion: 0.20
Nodes (5): AgentToolsDeps, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS

### Community 156 - "Community 156"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 159 - "Community 159"
Cohesion: 0.22
Nodes (9): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_EFFORTS (+1 more)

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (6): MessageList(), Props, OlderButton(), Props, show(), useStickToBottom()

### Community 161 - "Community 161"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 162 - "Community 162"
Cohesion: 0.27
Nodes (4): AgentToolsService, service(), tokenSavingWiring(), AgentToolsStatus

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 164 - "Community 164"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 165 - "Community 165"
Cohesion: 0.26
Nodes (8): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore

### Community 166 - "Community 166"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 167 - "Community 167"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 168 - "Community 168"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 169 - "Community 169"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 170 - "Community 170"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 171 - "Community 171"
Cohesion: 0.32
Nodes (8): Block, TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 173 - "Community 173"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 174 - "Community 174"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 175 - "Community 175"
Cohesion: 0.33
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 176 - "Community 176"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 177 - "Community 177"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 178 - "Community 178"
Cohesion: 0.33
Nodes (7): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, deck

### Community 179 - "Community 179"
Cohesion: 0.24
Nodes (4): MemoryStore, StoredAuth, JsonAuthStore, StoredAuthSchema

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 181 - "Community 181"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 182 - "Community 182"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 183 - "Community 183"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 184 - "Community 184"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 186 - "Community 186"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 188 - "Community 188"
Cohesion: 0.28
Nodes (7): Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf()

### Community 189 - "Community 189"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 191 - "Community 191"
Cohesion: 0.31
Nodes (6): AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand(), fold(), user

### Community 192 - "Community 192"
Cohesion: 0.22
Nodes (8): CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryTreeSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 194 - "Community 194"
Cohesion: 0.36
Nodes (4): Line, linesOf(), memoryBriefing(), folderPath()

### Community 196 - "Community 196"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 198 - "Community 198"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 201 - "Community 201"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 202 - "Community 202"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 207 - "Community 207"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 208 - "Community 208"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 210 - "Community 210"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 212 - "Community 212"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 214 - "Community 214"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 219 - "Community 219"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 220 - "Community 220"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 223 - "Community 223"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1657 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 29`, `Community 30`, `Community 31`, `Community 35`, `Community 36`, `Community 37`, `Community 41`, `Community 42`, `Community 45`, `Community 46`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 63`, `Community 71`, `Community 72`, `Community 76`, `Community 78`, `Community 79`, `Community 80`, `Community 81`, `Community 83`, `Community 86`, `Community 89`, `Community 90`, `Community 91`, `Community 95`, `Community 99`, `Community 100`, `Community 105`, `Community 108`, `Community 111`, `Community 113`, `Community 115`, `Community 117`, `Community 118`, `Community 119`, `Community 121`, `Community 124`, `Community 128`, `Community 129`, `Community 130`, `Community 131`, `Community 133`, `Community 136`, `Community 138`, `Community 141`, `Community 143`, `Community 144`, `Community 146`, `Community 147`, `Community 149`, `Community 150`, `Community 156`, `Community 159`, `Community 160`, `Community 161`, `Community 164`, `Community 165`, `Community 166`, `Community 169`, `Community 170`, `Community 171`, `Community 173`, `Community 175`, `Community 176`, `Community 178`, `Community 180`, `Community 182`, `Community 189`, `Community 191`, `Community 193`, `Community 194`, `Community 195`, `Community 196`, `Community 201`, `Community 207`, `Community 208`, `Community 210`, `Community 212`, `Community 213`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02873900293255132 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 129`, `Community 3`, `Community 5`, `Community 9`, `Community 10`, `Community 14`, `Community 17`, `Community 19`, `Community 22`, `Community 25`, `Community 160`, `Community 161`, `Community 166`, `Community 40`, `Community 42`, `Community 171`, `Community 176`, `Community 49`, `Community 51`, `Community 52`, `Community 188`, `Community 189`, `Community 64`, `Community 71`, `Community 82`, `Community 100`, `Community 109`, `Community 111`, `Community 119`, `Community 125`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.038458315877670714 - nodes in this community are weakly interconnected._
- **Why does `SessionChats` connect `Community 56` to `Community 90`, `Community 4`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04326824254881809 - nodes in this community are weakly interconnected._