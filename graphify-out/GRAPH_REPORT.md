# Graph Report - ai-cli-deck  (2026-12-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7029 nodes · 20335 edges · 228 communities (181 shown, 47 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 996 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `359e4577`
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
- Community 222
- Community 223

## God Nodes (most connected - your core abstractions)
1. `vitest` - 293 edges
2. `useT()` - 268 edges
3. `react` - 147 edges
4. `Session` - 130 edges
5. `invalid()` - 108 edges
6. `notFound()` - 98 edges
7. `Container` - 96 edges
8. `Json` - 93 edges
9. `ChatEvent` - 84 edges
10. `createHarness()` - 84 edges

## Surprising Connections (you probably didn't know these)
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (228 total, 47 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (78): Props, ChatTarget, Permission, Question, QueueList(), Queued, Props, StopQueueDialog() (+70 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (73): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+65 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (29): asLimits(), LimitBook, LimitStore, ModelBook, ModelState, ModelStore, ModelCatalog, setup() (+21 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (62): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), AppBridge, DeckWindow (+54 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (77): ON, toInfo(), ProfileBundles, ProviderStatusInfo, Container, createApp(), LEVELS, logLevel() (+69 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (43): cutText(), liveServices(), ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList (+35 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (54): ChatHeader(), Props, ChatPane(), Props, useReportViewing(), ChatTasks(), stop(), connectChat() (+46 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (42): Limit, Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, python (+34 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (28): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, Pending, ApprovalDeps (+20 more)

### Community 9 - "Community 9"
Cohesion: 0.07
Nodes (30): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+22 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (51): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), OtpActive(), formatCode(), formatSecret() (+43 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (19): SessionDirectory, newSession(), Origin, SessionEdits, SessionManager, SessionRegistry, withSharedCwd(), SessionStorePort (+11 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (34): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+26 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (44): AccessView, ModePlates(), FlowStepper(), copy(), KeyForm(), Props, CLAUDE, CODEX (+36 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (40): BrowserInstall(), BrowserView(), typeLive(), frameUrl(), FrameView(), isLead(), textChange(), NewTabMenu() (+32 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (33): checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post (+25 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (47): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+39 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (41): established(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+33 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (26): ApprovalService, worktreePathFor(), planRewind(), existingDir(), recoverDirectory(), removeProfile(), size(), withMeta() (+18 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (31): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), fakePython(), service(), GraphifyDeps (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (15): AntigravityConfig, AcpResponder, Permission, Pending, AntigravitySession, AppServer, CodexAppServerConnection, connect() (+7 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (22): LimitProbe, limit, setup(), Entry, AccountLimit, ChatSupport, ModelListing, Provider (+14 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (27): startWakeSignal(), PortAllocator, PortRange, ChatFilesPort, SystemPort, createOtp(), ChatFiles, chatServices() (+19 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (26): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+18 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (20): PermissionAnswer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+12 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (29): NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SendProfileHost(), SendProfileState (+21 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (15): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+7 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (27): TemplateService, setup(), terminalIo, PluginRuntime, dirs, withPlugin(), profileBundles(), device() (+19 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (38): runSetup(), script, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+30 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (23): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (40): Markdown, openLink(), Props, MessageList(), MessageRow, Props, seconds(), OlderButton() (+32 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (19): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+11 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (24): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch() (+16 more)

### Community 33 - "Community 33"
Cohesion: 0.13
Nodes (22): AgentConfig, AgentSink, AgentSpec, UserInput, jsonList(), AntigravityPermissions, config, spec() (+14 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (28): TitlesState, useChatTitles, SessionGroup, ProfileList(), ProfileRow(), Props, RowProps, ProfileRename() (+20 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (13): ChatSettings, RunState, chatSink(), ChatTuning, TuningDeps, Controls, runtimeControls(), RuntimeDeps (+5 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (24): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), addProfile(), ALIASES, configDir(), parseProfileArgs() (+16 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (40): Props, clamp(), PageState, streamUrl(), useBrowserStream(), Box, open(), STATUS (+32 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (9): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity (+1 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (8): guardedSink(), AntigravityMap, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num(), GrokRun, OpenCodeRun

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (35): View, MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle() (+27 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (7): ChatEdits, ChatRuntime, MessageQueue, Queued, originPrompt(), ImageInput, ChatOrigin

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (37): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+29 more)

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (23): killTree(), locate(), antigravityAuth(), antigravityCommand(), AntigravityRpc, eventForTurn(), CodexAppServerError, Pending (+15 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (35): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+27 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (4): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start()

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+8 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (15): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, runInstallCommand() (+7 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (32): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+24 more)

### Community 51 - "Community 51"
Cohesion: 0.12
Nodes (28): AgentDeps, AgentTools, DeviceTools, OrchestrationDeps, OrchestrationTools, registerBrowserTools(), connect(), registerDeviceTool() (+20 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (24): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+16 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (28): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerTurnUsage() (+20 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (26): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parts() (+18 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (9): BootReceiver, DeckDiagnostics, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm (+1 more)

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (27): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, AgentFeaturesSchema, AgentKindSchema (+19 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (12): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+4 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (13): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+5 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (21): customProfile(), chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (12): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AgentSetup, AuthCli, LoginChild (+4 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (20): ReplyLinks, checkWav(), WavCheck, wavHeader(), VoicePort, audio(), Body, notifyReplyRoutes() (+12 more)

### Community 66 - "Community 66"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (7): IdleTimer, codexAppServerNotification(), codexAppServerTurnEvent(), execItem(), CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (18): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+10 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (13): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), loadIdentity() (+5 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 72 - "Community 72"
Cohesion: 0.15
Nodes (23): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+15 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (18): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+10 more)

### Community 75 - "Community 75"
Cohesion: 0.14
Nodes (13): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf() (+5 more)

### Community 77 - "Community 77"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 78 - "Community 78"
Cohesion: 0.13
Nodes (16): AgentMemoryTools, Line, linesOf(), memoryBriefing(), findPath(), folderPath(), subtree(), ensurePath() (+8 more)

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (8): create(), binary(), setup(), sdkQuery(), create(), binary(), create(), command()

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (6): ChatCompaction, Deps, AgentCapabilities, AgentPort, RewindResult, FakeAgentPort

### Community 84 - "Community 84"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (6): ChatBook, bookWith(), turn(), walkBack(), TurnNotice, RunnerDeps

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 90 - "Community 90"
Cohesion: 0.11
Nodes (13): ChatViewers, chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram (+5 more)

### Community 91 - "Community 91"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (21): ChatEventSchema, Effort, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AssistantImageEventSchema (+13 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 97 - "Community 97"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (10): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+2 more)

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (22): SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLoopbackAddress(), isLoopbackHostname(), LOOPBACK_ADDRESSES (+14 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (9): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf(), BROWSER_WS_PATH, BrowserServerMessage (+1 more)

### Community 101 - "Community 101"
Cohesion: 0.10
Nodes (3): TurnRunner, AgentRun, McpReloadResult

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (15): IdParams, TreeQuery, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema (+7 more)

### Community 103 - "Community 103"
Cohesion: 0.13
Nodes (12): fromReplay(), EMPTY, config, useChats, olderBlocks(), runningCount(), TaskEvent, tasksFrom() (+4 more)

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 106 - "Community 106"
Cohesion: 0.17
Nodes (18): OpenChatButton(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), asRecord() (+10 more)

### Community 107 - "Community 107"
Cohesion: 0.15
Nodes (7): BrowserPages, BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 108 - "Community 108"
Cohesion: 0.12
Nodes (8): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), CreateOptions, OpenChatBody, CreateSessionBody

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (17): eventsToTurns(), chatReplay(), Origin, events, origin, Origin, replayPrompt(), RewindPlan (+9 more)

### Community 110 - "Community 110"
Cohesion: 0.09
Nodes (8): createDeviceTools(), terminal(), IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (15): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery (+7 more)

### Community 113 - "Community 113"
Cohesion: 0.17
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (11): fakeQuery(), claudeProjectDir(), spec, ClaudeUsageAnswer, createClaudeDriver(), QueryFn, spec, claudeRewind() (+3 more)

### Community 115 - "Community 115"
Cohesion: 0.09
Nodes (22): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+14 more)

### Community 116 - "Community 116"
Cohesion: 0.16
Nodes (12): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (15): CacheWarning, cacheWarning(), now, useChat(), OptionsToggle(), RISKY, BarState, initial() (+7 more)

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (16): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (9): defined(), MemorySource, Props, MemoryState, treeKey(), CreateMemoryBody, MemoryEntrySchema, MemoryFolderSchema (+1 more)

### Community 125 - "Community 125"
Cohesion: 0.14
Nodes (11): OtpAccess, OtpAccessDeps, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, OtpSetup, OtpSetupSchema (+3 more)

### Community 126 - "Community 126"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 127 - "Community 127"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 128 - "Community 128"
Cohesion: 0.20
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (8): ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatReader, ChatTurn, FakeChatReader, SessionChat

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (15): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+7 more)

### Community 131 - "Community 131"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 132 - "Community 132"
Cohesion: 0.21
Nodes (10): CATALOG, en, Messages, es, fr, it, ja, pt (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 135 - "Community 135"
Cohesion: 0.15
Nodes (5): MemoryBranch(), Props, FolderProps, Props, MemoryFolder

### Community 136 - "Community 136"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (10): withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher, idsOf() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.22
Nodes (11): matchCommands(), activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey() (+3 more)

### Community 140 - "Community 140"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 141 - "Community 141"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 142 - "Community 142"
Cohesion: 0.15
Nodes (3): QueryLike, cutRun(), stopAnswer()

### Community 143 - "Community 143"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 144 - "Community 144"
Cohesion: 0.23
Nodes (5): applyMemoryRequest(), setup(), connect(), setupAgents(), memoryAccess()

### Community 145 - "Community 145"
Cohesion: 0.23
Nodes (4): MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 146 - "Community 146"
Cohesion: 0.15
Nodes (10): MachinePort, IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResultSchema, ScreenText (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (12): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+4 more)

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (10): Command, commandOf(), COMMANDS, parseCommand(), config, context(), run(), MessageKey (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 154 - "Community 154"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (10): chatTree(), walk(), list, of(), show(), TreeRow, at(), makeSession() (+2 more)

### Community 156 - "Community 156"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 157 - "Community 157"
Cohesion: 0.19
Nodes (5): BrowserTabs, Listener, browserTabsRoutes(), eventsSocket(), toPush()

### Community 158 - "Community 158"
Cohesion: 0.28
Nodes (3): agentMemory(), folderAt(), own()

### Community 159 - "Community 159"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 160 - "Community 160"
Cohesion: 0.22
Nodes (5): PreviewService, PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 161 - "Community 161"
Cohesion: 0.26
Nodes (6): sink(), dirs, input(), runs, setup(), spec()

### Community 162 - "Community 162"
Cohesion: 0.17
Nodes (9): IdParams, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (10): DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog, interpolate() (+2 more)

### Community 165 - "Community 165"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 169 - "Community 169"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 171 - "Community 171"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 172 - "Community 172"
Cohesion: 0.31
Nodes (6): PasswordHash, createAuth(), ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 173 - "Community 173"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 174 - "Community 174"
Cohesion: 0.31
Nodes (6): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 182 - "Community 182"
Cohesion: 0.20
Nodes (9): CHAT_ID, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema, OpenChatBodySchema, RestartSessionBody, RestartSessionBodySchema (+1 more)

### Community 184 - "Community 184"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 187 - "Community 187"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 190 - "Community 190"
Cohesion: 0.43
Nodes (7): ToolGlyph(), ToolKind, SearchIcon(), TerminalIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 191 - "Community 191"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 193 - "Community 193"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 194 - "Community 194"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 195 - "Community 195"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 198 - "Community 198"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 199 - "Community 199"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 210 - "Community 210"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 213 - "Community 213"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 214 - "Community 214"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 219 - "Community 219"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `host`, `RFC-6238`, `RFC-4648`, `RFC-6238` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1779 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 43`, `Community 44`, `Community 45`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 69`, `Community 72`, `Community 74`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 84`, `Community 86`, `Community 90`, `Community 92`, `Community 95`, `Community 98`, `Community 99`, `Community 103`, `Community 106`, `Community 107`, `Community 109`, `Community 111`, `Community 112`, `Community 113`, `Community 114`, `Community 117`, `Community 122`, `Community 128`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 137`, `Community 138`, `Community 140`, `Community 141`, `Community 142`, `Community 143`, `Community 144`, `Community 147`, `Community 148`, `Community 149`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 159`, `Community 160`, `Community 161`, `Community 163`, `Community 167`, `Community 169`, `Community 171`, `Community 173`, `Community 174`, `Community 178`, `Community 186`, `Community 187`, `Community 191`, `Community 193`, `Community 194`, `Community 198`, `Community 199`, `Community 203`, `Community 207`, `Community 217`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `host`, `RFC-6238` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03692647871752349 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 1`, `Community 3`, `Community 6`, `Community 10`, `Community 138`, `Community 13`, `Community 14`, `Community 16`, `Community 25`, `Community 30`, `Community 34`, `Community 164`, `Community 38`, `Community 41`, `Community 45`, `Community 174`, `Community 180`, `Community 54`, `Community 192`, `Community 72`, `Community 82`, `Community 106`, `Community 116`, `Community 117`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.032 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 25` to `Community 0`, `Community 1`, `Community 3`, `Community 131`, `Community 6`, `Community 10`, `Community 138`, `Community 13`, `Community 14`, `Community 16`, `Community 149`, `Community 154`, `Community 30`, `Community 34`, `Community 163`, `Community 38`, `Community 41`, `Community 45`, `Community 54`, `Community 187`, `Community 61`, `Community 66`, `Community 72`, `Community 203`, `Community 82`, `Community 106`, `Community 116`, `Community 117`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03406451612903226 - nodes in this community are weakly interconnected._