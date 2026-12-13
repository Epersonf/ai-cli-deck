# Graph Report - ai-cli-deck  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6587 nodes · 19094 edges · 226 communities (178 shown, 48 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 947 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd6d3657`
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
- Community 215
- Community 216
- Community 217
- Community 218
- Community 219
- Community 220
- Community 222

## God Nodes (most connected - your core abstractions)
1. `vitest` - 268 edges
2. `useT()` - 256 edges
3. `react` - 142 edges
4. `Session` - 107 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 91 edges
9. `createHarness()` - 82 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `Queued` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/MessageQueue.ts → packages/shared/src/agent.ts
- `get()` --calls--> `proxyHost()`  [EXTRACTED]
  apps/server/src/interface/http/routes/previewProxy.test.ts → packages/shared/src/proxyHost.ts

## Import Cycles
- None detected.

## Communities (226 total, 48 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (84): Props, ModePlates(), Permission, Question, Props, SteerDialog(), show(), StopQueueDialog() (+76 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (102): ON, toInfo(), notFound(), ProfileBundles, ProviderStatusInfo, TEMPLATE_SKELETON, Container, createApp() (+94 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (71): SessionDirectory, ChatSessions, RemoteBadge(), FolderRow(), NoteRow(), working, ArchivedChats(), Props (+63 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (33): asLimits(), LimitBook, LimitStore, LimitProbe, limit, setup(), Entry, ModelCatalog (+25 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (71): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+63 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (38): Limit, script, depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP (+30 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (66): CacheWarning, cacheWarning(), now, ChatPane(), Props, useReportViewing(), useChat(), ChatTasks() (+58 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (39): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifierDeps, ApprovalDeps (+31 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (67): AccessSection(), BackToStatic(), CodeForm(), LiveCode(), AccessView, OtpActive(), formatCode(), formatSecret() (+59 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (49): ShownCode, FoundDeck, established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener() (+41 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (32): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+24 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (42): App(), Dialog, openProfile(), LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications() (+34 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (49): UsageReading, fakeQuery(), sink(), claude(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window (+41 more)

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (20): AgentSink, antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityPermissions, Permission, AntigravityRpc (+12 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (21): PermissionAnswer, IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv() (+13 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (39): draftOf(), DraftState, useDraft, useDraftText(), ConfirmDelete(), Props, isTop(), norm() (+31 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (31): setup(), exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort (+23 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (21): ChatActionsDeps, existingDir(), newSession(), Origin, recoverDirectory(), removeProfile(), put(), RuntimeFactory (+13 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (23): AgentCapabilities, AgentConfig, AgentSpec, RewindResult, UserInput, AppServer, CodexAppServerConnection, config (+15 more)

### Community 19 - "Community 19"
Cohesion: 0.10
Nodes (37): killTree(), codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem(), itemType (+29 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (41): runSetup(), PluginRuntime, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+33 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (9): guardedSink(), AgentRun, AntigravityMap, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num(), GrokRun (+1 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (45): AndroidBridge, downloadImage(), ImageCard(), Props, runShell(), shellWaiting(), waiting, withShellOutput() (+37 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (25): startWakeSignal(), createAgentPort(), engine(), createAuth(), ChatFiles, chatServices(), defaultShell(), Env (+17 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (24): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch() (+16 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (5): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start(), ShareReceiverActivity

### Community 27 - "Community 27"
Cohesion: 0.09
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (35): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+27 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (23): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), bridge() (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (23): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), addProfile(), ALIASES, configDir(), parseProfileArgs() (+15 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (34): Attachments(), Props, ModelFooter(), ToolGlyph(), ToolKind, previewUrl(), EntryIcon(), KINDS (+26 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (15): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, runInstallCommand(), env (+7 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (8): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (22): ProviderContext, PluginContext, PluginInstallResult, chatSupport(), defaultChatHome(), AGENT_GUIDE, agentGuide(), claude (+14 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (21): filterEntries(), PortAllocator, PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+13 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (21): NetworkService, NetworkNode, assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal() (+13 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (24): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+16 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (29): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+21 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (8): bookWith(), turn(), FileChatLog, FakeChatLog, HarnessOptions, ChatsState, config, ChatEvent

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (27): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+19 more)

### Community 42 - "Community 42"
Cohesion: 0.11
Nodes (10): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+2 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (3): ChatEdits, ChatRuntime, MessageQueue

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (17): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, dirs, Env, findExecutable() (+9 more)

### Community 45 - "Community 45"
Cohesion: 0.13
Nodes (27): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+19 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (23): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), DRAG_TYPE (+15 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (16): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, JsonAgentToolsStore (+8 more)

### Community 48 - "Community 48"
Cohesion: 0.15
Nodes (10): ChatBook, ChatSettings, RunState, RetryPersistence, RuntimeDeps, TurnNotice, RunnerDeps, Props (+2 more)

### Community 49 - "Community 49"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (12): SETTINGS, ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatFilesPort, ChatReader, ChatTurn (+4 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (22): createDeviceTools(), terminal(), IdParams, networkRoutes(), idOf(), SendProfileBody, none, DeckNameSchema (+14 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (6): NetworkHooks, LinkPool, LinkPoolDeps, PairedWith, PairingAsk, PeerNode

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (12): create(), binary(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl(), sdkQuery() (+4 more)

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (22): MemoryBranch(), Props, View, briefingUsed(), build(), byName(), byTitle(), canMoveFolder() (+14 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (18): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, VoiceStatus, audio(), engine() (+10 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (21): dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+13 more)

### Community 60 - "Community 60"
Cohesion: 0.12
Nodes (7): SecureLink, Head, Mux, StreamHandler, FakeLink, show(), Demo()

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (18): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+10 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (6): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), JsonModelStore

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (3): SessionChats, setup(), ImageInput

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 65 - "Community 65"
Cohesion: 0.15
Nodes (23): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+15 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (22): ChatHeader(), Markdown, openLink(), Props, transcript(), useRunCommand(), copy(), showSidePane() (+14 more)

### Community 67 - "Community 67"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 68 - "Community 68"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (30): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+22 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (11): ApprovalNotifier, Pending, buttons(), request, setup(), tokenOf(), ApprovalService, worktreePathFor() (+3 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (20): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), MachinePort, killTree(), runShell() (+12 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, setup() (+3 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (8): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, modelListing(), opencodeModels()

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (9): OtpAccess, OtpAccessDeps, OtpRefused, Client, OtpThrottle, setup(), createOtp(), OtpSetup (+1 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (14): WorkspaceService, RawFileEntry, FileReader, kindOf(), resolveBrowse(), workspaceRoutes(), FileContent, FileContentSchema (+6 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (18): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), onActivity(), BatteryManager, inApk(), isSaving() (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.17
Nodes (21): BrowserInstall(), FrameView(), PreviewPanel(), Props, currentUrl(), EMPTY, PreviewState, tabsOf() (+13 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 82 - "Community 82"
Cohesion: 0.14
Nodes (17): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+9 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 84 - "Community 84"
Cohesion: 0.12
Nodes (18): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, MemoryScope

### Community 89 - "Community 89"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.11
Nodes (18): ProfileDialog(), Props, fieldTexts(), templateName(), AuthBanner(), Props, button(), calls (+10 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 94 - "Community 94"
Cohesion: 0.16
Nodes (17): AgentMemoryTools, Line, linesOf(), memoryBriefing(), findPath(), folderPath(), subtree(), ensurePath() (+9 more)

### Community 95 - "Community 95"
Cohesion: 0.14
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (19): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), initToken(), ChatSocket (+11 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (21): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+13 more)

### Community 98 - "Community 98"
Cohesion: 0.14
Nodes (7): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine

### Community 99 - "Community 99"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (6): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (6): BoardDeps, Entry, TaskBoard, options(), TasksState, Task

### Community 103 - "Community 103"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 104 - "Community 104"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 106 - "Community 106"
Cohesion: 0.15
Nodes (16): Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified(), hashFile() (+8 more)

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 109 - "Community 109"
Cohesion: 0.16
Nodes (12): PairingFlow, Open, conflict(), DeckError, ErrorKind, forbidden(), STATUS, unavailable() (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, deviceRouter(), DeviceRouter (+8 more)

### Community 111 - "Community 111"
Cohesion: 0.16
Nodes (3): AppTurn, CodexAppServerRun, CodexAppServerRunControl

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.17
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 116 - "Community 116"
Cohesion: 0.26
Nodes (6): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf()

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (14): ChatActions, newBody(), turnsToEvents(), CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema (+6 more)

### Community 118 - "Community 118"
Cohesion: 0.19
Nodes (14): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+6 more)

### Community 119 - "Community 119"
Cohesion: 0.17
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 120 - "Community 120"
Cohesion: 0.20
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 123 - "Community 123"
Cohesion: 0.22
Nodes (11): en, Messages, es, fr, it, ja, pt, ru (+3 more)

### Community 124 - "Community 124"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 127 - "Community 127"
Cohesion: 0.18
Nodes (11): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage() (+3 more)

### Community 128 - "Community 128"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 131 - "Community 131"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 134 - "Community 134"
Cohesion: 0.19
Nodes (3): Actions, TrayController, electron

### Community 135 - "Community 135"
Cohesion: 0.22
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 136 - "Community 136"
Cohesion: 0.17
Nodes (3): NetworkServiceDeps, PairingRequests, setup()

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (11): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), extensionOf() (+3 more)

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (5): CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml()

### Community 139 - "Community 139"
Cohesion: 0.32
Nodes (10): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf(), heightBelow() (+2 more)

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (10): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.18
Nodes (10): CreateMemoryBody, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryRequest, MemoryTreeSchema (+2 more)

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 147 - "Community 147"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 148 - "Community 148"
Cohesion: 0.14
Nodes (11): chatApi, ForkSessionBody, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema, SessionSchema, SessionStatus (+3 more)

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (9): EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, EVENTS_WS_PATH, PushMessage (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.27
Nodes (3): agentMemory(), folderAt(), own()

### Community 152 - "Community 152"
Cohesion: 0.22
Nodes (5): PreviewService, PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 156 - "Community 156"
Cohesion: 0.29
Nodes (3): MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 157 - "Community 157"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 159 - "Community 159"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 160 - "Community 160"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 163 - "Community 163"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 164 - "Community 164"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 165 - "Community 165"
Cohesion: 0.27
Nodes (8): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LOCALES, translateNow(), interpolate(), makeTranslator()

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.24
Nodes (9): BROWSER_SIZE, BrowserClientMessageSchema, BrowserServerMessageSchema, coord, delta, parseBrowserClientMessage(), PREVIEW_TABS_MAX, previewKey() (+1 more)

### Community 168 - "Community 168"
Cohesion: 0.27
Nodes (4): active(), hasher, MemoryAuthStore, otpKit()

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 171 - "Community 171"
Cohesion: 0.24
Nodes (4): Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 172 - "Community 172"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 174 - "Community 174"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 176 - "Community 176"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 179 - "Community 179"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 180 - "Community 180"
Cohesion: 0.36
Nodes (5): NewTabMenu(), Props, PreviewTabs, TabKind, Props

### Community 183 - "Community 183"
Cohesion: 0.21
Nodes (4): Ask, PendingAsk, showing(), show()

### Community 185 - "Community 185"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 187 - "Community 187"
Cohesion: 0.36
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 188 - "Community 188"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 189 - "Community 189"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 193 - "Community 193"
Cohesion: 0.43
Nodes (3): PasswordHash, PasswordHasherPort, ScryptHasher

### Community 197 - "Community 197"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 200 - "Community 200"
Cohesion: 0.40
Nodes (5): cleanup, get(), port(), proxy(), site()

### Community 202 - "Community 202"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 205 - "Community 205"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 208 - "Community 208"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 209 - "Community 209"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 212 - "Community 212"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `HIGH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1653 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 5` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 25`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 41`, `Community 42`, `Community 44`, `Community 45`, `Community 54`, `Community 55`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 71`, `Community 72`, `Community 73`, `Community 74`, `Community 77`, `Community 79`, `Community 80`, `Community 82`, `Community 84`, `Community 89`, `Community 92`, `Community 97`, `Community 98`, `Community 103`, `Community 105`, `Community 106`, `Community 107`, `Community 118`, `Community 119`, `Community 120`, `Community 127`, `Community 128`, `Community 131`, `Community 135`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 147`, `Community 149`, `Community 152`, `Community 153`, `Community 157`, `Community 158`, `Community 159`, `Community 161`, `Community 163`, `Community 164`, `Community 165`, `Community 167`, `Community 168`, `Community 169`, `Community 172`, `Community 179`, `Community 182`, `Community 184`, `Community 185`, `Community 188`, `Community 189`, `Community 195`, `Community 197`, `Community 200`, `Community 210`, `Community 219`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.035550628233555065 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 2`, `Community 4`, `Community 6`, `Community 8`, `Community 11`, `Community 15`, `Community 147`, `Community 22`, `Community 28`, `Community 31`, `Community 37`, `Community 165`, `Community 46`, `Community 180`, `Community 65`, `Community 66`, `Community 67`, `Community 202`, `Community 79`, `Community 80`, `Community 92`, `Community 95`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.040264900662251656 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 128`, `Community 2`, `Community 4`, `Community 6`, `Community 8`, `Community 11`, `Community 15`, `Community 147`, `Community 22`, `Community 153`, `Community 28`, `Community 157`, `Community 31`, `Community 164`, `Community 37`, `Community 171`, `Community 46`, `Community 179`, `Community 180`, `Community 57`, `Community 65`, `Community 66`, `Community 67`, `Community 79`, `Community 80`, `Community 92`, `Community 95`, `Community 96`, `Community 112`, `Community 122`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03373843642300018 - nodes in this community are weakly interconnected._