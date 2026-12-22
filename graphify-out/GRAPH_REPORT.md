# Graph Report - ai-cli-deck-3  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8192 nodes · 23286 edges · 284 communities (210 shown, 74 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1237 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `08d70196`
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
- Community 224
- Community 225
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 247
- Community 248
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253
- Community 254
- Community 255
- Community 256
- Community 257
- Community 258
- Community 259
- Community 260
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 282

## God Nodes (most connected - your core abstractions)
1. `vitest` - 381 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 135 edges
5. `Container` - 124 edges
6. `notFound()` - 113 edges
7. `Session` - 104 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `parseWith()` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts

## Import Cycles
- None detected.

## Communities (284 total, 74 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (97): SessionDirectory, ChatSessions, FakeStore, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), { global, chat } (+89 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (85): ChatLimitsDialog(), Limits, Permission, Question, QuestionCard(), answerOf(), skip(), submit() (+77 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (86): CacheWarning, cacheWarning(), now, ChatHeader, Props, ChatPane(), Props, useReportViewing() (+78 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (86): ChatParams, ChatParamsSchema, FileSchema, McpSdkConfig, Message, Providers, Sessions, SETTINGS (+78 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (56): App(), Dialog, LoginScreen(), AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), ConfirmRequest (+48 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (51): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+43 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (56): ModePlates(), Attachments(), Props, AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter() (+48 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (38): PermissionAnswer, InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), ClaudeUsageAnswer (+30 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (57): ImportDialog(), branch(), flip(), Props, View, MemoryHost(), MemoryPage(), MemoryExplorer() (+49 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (27): asLimits(), LimitBook, LimitProbe, limit, setup(), ModelBook, ModelState, ModelStore (+19 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (32): ON, dirs, celsius(), fs, hostTemperatureC(), SensorFs, local, remote (+24 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (70): createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes(), tools() (+62 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (44): agentMemory(), folderAt(), own(), AgentMemoryTools, memoryBriefing(), MemoryFolderActions, addFolder(), chain() (+36 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (47): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatServiceDeps, handoverPrompt() (+39 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (35): Origin, planRewind(), filterEntries(), Ask, Open, PortRange, IGNORED, MAX_FILE_BYTES (+27 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (4): MainActivity, PhoneAccessCard, SettingsActivity, Ui

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (23): AgentConfig, UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect(), spec() (+15 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (31): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+23 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (44): fakePython(), ON, ProfileBundles, Container, isClientRequest(), requests, registerErrorHandler(), apps (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (31): Activity, ActivityTracker, clip(), summaryOf(), setup(), ApprovalNotifierDeps, seeded(), setup() (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (24): killTree(), locate(), antigravityAuth(), AntigravityConfig, AcpResponder, Permission, antigravityCommand(), AntigravityRpc (+16 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (32): ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), startWakeSignal(), folder(), createAuth(), createOtp(), chatServices() (+24 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (43): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope() (+35 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (48): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useChat() (+40 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (38): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+30 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (51): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+43 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (27): AgentMemoryDeps, Pending, ApprovalDeps, ApprovalService, worktreePathFor(), existingDir(), applyMemoryRequest(), newSession() (+19 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (10): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), start() (+2 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (15): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+7 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (43): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+35 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (25): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff() (+17 more)

### Community 32 - "Community 32"
Cohesion: 0.11
Nodes (14): AgentSink, AgentSpec, AntigravityMap, jsonList(), AntigravityPermissions, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+6 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (26): terminalIo, PluginRuntime, Env, pathKey(), prependToPath(), runRtkCommand(), dirs, withPlugin() (+18 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (8): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, ChatRuntime, RuntimeDeps, withoutImageData()

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (17): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+9 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (24): Host, autoCompactId(), autoCompactOptions(), STEPS, PartialText, ChatsState, ModelDropdown(), choose() (+16 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (29): viaSelf(), forwardHeaders(), HOP, responseHeaders(), inside(), refused(), text(), bridge() (+21 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (37): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+29 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (27): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, BUILTIN_IDS (+19 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (14): chatReplay(), Origin, events, origin, replayPrompt(), ChatSettings, RunState, ChatTuning (+6 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (21): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+13 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (21): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, HISTORY (+13 more)

### Community 43 - "Community 43"
Cohesion: 0.12
Nodes (29): AgentTools, DeviceTools, PHONE_READINGS, PhoneReading, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool() (+21 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (12): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+4 more)

### Community 46 - "Community 46"
Cohesion: 0.10
Nodes (7): RuntimeFactory, SessionEdits, SessionManager, withMeta(), SessionRegistry, sessionRetry(), SessionStorePort

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (24): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+16 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingStore, utf8Locale(), ProviderContext (+2 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (21): fakeQuery(), sink(), claude(), dirs, input(), runs, setup(), spec() (+13 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (9): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, agentPluginTools() (+1 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (31): FlowStepper(), copy(), KeyForm(), button(), calls, click(), host, info() (+23 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (26): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, MachinePort, ExternalShellOptions, killTree(), retain(), runExternalShell() (+18 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (28): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+20 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (19): toConfigPatch(), resolveCwd(), invalid(), Entry, isFolder(), listDirs(), resolveInput(), roots() (+11 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (10): isLoopback(), NetworkService, NetworkServiceDeps, PairingRequests, setup(), NetworkNode, viaLink(), NetworkStore (+2 more)

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (13): MarkdownMemoryStore, MemoryMarkdownCodec, NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, NoteProps, FolderNode (+5 more)

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (29): RewindPlan, RewindRequest, UsageReading, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), eventForTurn(), execItem() (+21 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (22): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+14 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (20): openProfile(), FilesPanel(), useLayout, View, SidePane(), LoginStartButton(), PaneTabs(), Props (+12 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (4): guardedSink(), AgentRun, AntigravityRun, GrokRun

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 66 - "Community 66"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (10): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+2 more)

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (11): gateOf(), buildSnapshot(), SnapshotInput, GateWaiter, HostLoad, gateWith(), OverloadSettings, readTemperature() (+3 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (17): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, script, BUILTIN_PLUGIN_ROOT (+9 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (10): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command(), create() (+2 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (21): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+13 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (5): BundledBinaryIntegrity, RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (14): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+6 more)

### Community 75 - "Community 75"
Cohesion: 0.08
Nodes (10): TaskService, ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), createTaskService(), Deps (+2 more)

### Community 77 - "Community 77"
Cohesion: 0.10
Nodes (17): entry(), setup(), WorkspaceService, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo() (+9 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (13): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AgentSetup, AuthCli, LoginChild (+5 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (18): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), loadIdentity() (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (31): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+23 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (21): newestFirst(), ChatUsageCharts(), Usage, Audit, resourceCache, Status, { status, entries }, Audit (+13 more)

### Community 82 - "Community 82"
Cohesion: 0.13
Nodes (10): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+2 more)

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 84 - "Community 84"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN, choices() (+10 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (19): socketUrl(), ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch() (+11 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (9): BrowserHarnessDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, InstallProgressTracker, PlannedStep, Step, plan (+1 more)

### Community 93 - "Community 93"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (12): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+4 more)

### Community 95 - "Community 95"
Cohesion: 0.16
Nodes (17): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, OtpActive(), OtpPending() (+9 more)

### Community 96 - "Community 96"
Cohesion: 0.11
Nodes (11): launcherWith(), state, AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, createProviderRegistry() (+3 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 100 - "Community 100"
Cohesion: 0.11
Nodes (6): AgentToolsService, service(), BrowserHarnessInstaller, fixture(), SkillCatalog, AgentToolsStatus

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (19): OtpRefused, active(), Client, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret() (+11 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (20): OpenChatButton(), show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard() (+12 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (4): Controls, runtimeControls(), TurnRunner, begin()

### Community 106 - "Community 106"
Cohesion: 0.18
Nodes (17): Actor, OVERLOAD_LIMITS, OVERLOAD_MESSAGES, restoreSettings(), within(), integerIn(), validateOverloadSettings(), DEFAULT_SCHEDULING_ALGORITHM (+9 more)

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (11): MessageList(), { rowRender }, OlderButton(), Props, show(), Options, Box(), mount() (+3 more)

### Community 108 - "Community 108"
Cohesion: 0.17
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (15): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+7 more)

### Community 110 - "Community 110"
Cohesion: 0.17
Nodes (15): CATALOG, en, Messages, es, fr, it, ja, pt (+7 more)

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (20): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+12 more)

### Community 113 - "Community 113"
Cohesion: 0.11
Nodes (17): ChatService, shorten(), toInfo(), IdParams, ListQuery, CHAT_ID, CHAT_META, ChatFormatSchema (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.16
Nodes (4): SignInFlows, SignInService, signInRoutes(), idOf()

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 120 - "Community 120"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 122 - "Community 122"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 123 - "Community 123"
Cohesion: 0.14
Nodes (18): install(), StatusSchema, API_BASE, ApiError, errorBody(), extensionOf(), failure(), Method (+10 more)

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 127 - "Community 127"
Cohesion: 0.15
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.13
Nodes (14): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ClientStatus, LinkStatus (+6 more)

### Community 130 - "Community 130"
Cohesion: 0.18
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 131 - "Community 131"
Cohesion: 0.11
Nodes (5): Limit, LimitStore, UsageMeter, JsonLimitStore, UsageCredit

### Community 132 - "Community 132"
Cohesion: 0.10
Nodes (17): PairingFlow, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+9 more)

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (14): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+6 more)

### Community 135 - "Community 135"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (5): OverloadConfig, OverloadFile, ResourceAuditEntry, inRange(), validateChatPatch()

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (13): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, submit(), AndroidBridge (+5 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (4): ChatCommandGate, turn(), TurnSlot, CommandGate

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 144 - "Community 144"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 145 - "Community 145"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 146 - "Community 146"
Cohesion: 0.24
Nodes (12): CodeBar(), submit(), Mode, formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+4 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (6): McpServers, toSdk(), view(), Props, McpServer, McpServerView

### Community 149 - "Community 149"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (16): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema, ChangePasswordBody (+8 more)

### Community 152 - "Community 152"
Cohesion: 0.22
Nodes (4): MessageQueue, Queued, ImageInput, ChatOrigin

### Community 153 - "Community 153"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 154 - "Community 154"
Cohesion: 0.20
Nodes (11): Block, Props, MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX, authFailed() (+3 more)

### Community 155 - "Community 155"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 156 - "Community 156"
Cohesion: 0.18
Nodes (9): AgentToolsDeps, fakePython(), service(), GraphifyDeps, JsonAgentToolsStore, fakePython(), OFF, service() (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.12
Nodes (3): ChatOrchestrationDeps, ChatWatchDeps, OrchestrationSessions

### Community 158 - "Community 158"
Cohesion: 0.15
Nodes (12): IdParams, useDirs(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 159 - "Community 159"
Cohesion: 0.23
Nodes (6): CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml()

### Community 162 - "Community 162"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 164 - "Community 164"
Cohesion: 0.19
Nodes (3): FileQueueStore, MemoryQueueStore, QueuedMessage

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (3): ChatSender, Deps, MemoryPrompt

### Community 166 - "Community 166"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 167 - "Community 167"
Cohesion: 0.16
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 168 - "Community 168"
Cohesion: 0.17
Nodes (3): MemoryStorePort, JsonMemoryStore, FakeMemoryStore

### Community 169 - "Community 169"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 171 - "Community 171"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (5): ApprovalNotifier, buttons(), request, setup(), tokenOf()

### Community 176 - "Community 176"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 177 - "Community 177"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (7): RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, TokenSavingStatus

### Community 179 - "Community 179"
Cohesion: 0.14
Nodes (3): Provider, PluginAuthentication, LoginSupport

### Community 181 - "Community 181"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 182 - "Community 182"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 184 - "Community 184"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 187 - "Community 187"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 189 - "Community 189"
Cohesion: 0.26
Nodes (5): ChatOverloadSettings, EligibilityInput, isEligible(), ChatUsage, ChatUsageSource

### Community 190 - "Community 190"
Cohesion: 0.23
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 191 - "Community 191"
Cohesion: 0.29
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 192 - "Community 192"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 193 - "Community 193"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 194 - "Community 194"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 195 - "Community 195"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 197 - "Community 197"
Cohesion: 0.29
Nodes (5): ActiveBook, decrement(), nextLane(), orderCandidates(), rotateAfter()

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 199 - "Community 199"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 200 - "Community 200"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 201 - "Community 201"
Cohesion: 0.25
Nodes (7): EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), PushMessage

### Community 202 - "Community 202"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 203 - "Community 203"
Cohesion: 0.31
Nodes (3): HelperLog, HELPER_PATTERNS, HelperWarning

### Community 205 - "Community 205"
Cohesion: 0.27
Nodes (3): ChatUsageSampler, UsagePoint, UsageReader

### Community 206 - "Community 206"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 207 - "Community 207"
Cohesion: 0.29
Nodes (7): Props, ChatInput, ChatTarget, json(), Made, orchestrationTarget(), Sent

### Community 208 - "Community 208"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 209 - "Community 209"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 210 - "Community 210"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 212 - "Community 212"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 214 - "Community 214"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 215 - "Community 215"
Cohesion: 0.22
Nodes (3): MemoryStore, StoredAuth, MemoryAuthStore

### Community 219 - "Community 219"
Cohesion: 0.31
Nodes (8): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal()

### Community 221 - "Community 221"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 222 - "Community 222"
Cohesion: 0.33
Nodes (8): Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken(), AuthStatus

### Community 223 - "Community 223"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 224 - "Community 224"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 227 - "Community 227"
Cohesion: 0.46
Nodes (5): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 228 - "Community 228"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 229 - "Community 229"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 230 - "Community 230"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 231 - "Community 231"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 235 - "Community 235"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 238 - "Community 238"
Cohesion: 0.47
Nodes (3): AgentCapabilities, RewindResult, FakeAgentPort

### Community 240 - "Community 240"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 243 - "Community 243"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 250 - "Community 250"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 252 - "Community 252"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 253 - "Community 253"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 254 - "Community 254"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 256 - "Community 256"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 262 - "Community 262"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `HIGH` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2073 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 17` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 45`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 68`, `Community 69`, `Community 71`, `Community 73`, `Community 74`, `Community 75`, `Community 77`, `Community 78`, `Community 79`, `Community 81`, `Community 82`, `Community 86`, `Community 87`, `Community 88`, `Community 91`, `Community 92`, `Community 93`, `Community 94`, `Community 95`, `Community 96`, `Community 101`, `Community 104`, `Community 107`, `Community 108`, `Community 109`, `Community 110`, `Community 117`, `Community 118`, `Community 127`, `Community 128`, `Community 130`, `Community 134`, `Community 138`, `Community 139`, `Community 140`, `Community 141`, `Community 142`, `Community 143`, `Community 146`, `Community 147`, `Community 149`, `Community 150`, `Community 154`, `Community 159`, `Community 164`, `Community 165`, `Community 166`, `Community 171`, `Community 175`, `Community 176`, `Community 177`, `Community 178`, `Community 181`, `Community 182`, `Community 190`, `Community 191`, `Community 192`, `Community 193`, `Community 194`, `Community 198`, `Community 200`, `Community 203`, `Community 204`, `Community 205`, `Community 207`, `Community 209`, `Community 217`, `Community 218`, `Community 221`, `Community 223`, `Community 227`, `Community 228`, `Community 229`, `Community 230`, `Community 231`, `Community 235`, `Community 237`, `Community 240`, `Community 243`, `Community 252`, `Community 257`, `Community 258`, `Community 263`, `Community 264`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.022313213102686788 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 128`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 8`, `Community 139`, `Community 146`, `Community 23`, `Community 24`, `Community 154`, `Community 36`, `Community 51`, `Community 182`, `Community 61`, `Community 200`, `Community 207`, `Community 208`, `Community 81`, `Community 87`, `Community 222`, `Community 95`, `Community 104`, `Community 107`, `Community 110`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.031755341432760785 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 54` to `Community 3`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 143`, `Community 18`, `Community 19`, `Community 21`, `Community 151`, `Community 26`, `Community 156`, `Community 31`, `Community 34`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 46`, `Community 48`, `Community 176`, `Community 50`, `Community 52`, `Community 53`, `Community 55`, `Community 186`, `Community 187`, `Community 65`, `Community 71`, `Community 73`, `Community 78`, `Community 88`, `Community 219`, `Community 93`, `Community 100`, `Community 101`, `Community 108`, `Community 113`, `Community 116`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03505572441742655 - nodes in this community are weakly interconnected._