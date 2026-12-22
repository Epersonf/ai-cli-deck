# Graph Report - ai-cli-deck-2  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8189 nodes · 23276 edges · 275 communities (208 shown, 67 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1236 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e76e52b6`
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
- Community 273

## God Nodes (most connected - your core abstractions)
1. `vitest` - 380 edges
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
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts

## Import Cycles
- None detected.

## Communities (275 total, 67 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (75): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+67 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (79): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+71 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (58): ChatSessions, FakeStore, ArchivedChats(), Props, named(), TitlesState, useChatTitles, chatTree() (+50 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (20): ChatBook, ChatSettings, RunState, chatSink(), SinkHost, ChatTuning, TuningDeps, Controls (+12 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (50): AgentMemoryDeps, fakePython(), ON, ReplyLinks, put(), PendingSecret, SecretBroker, MachinePort (+42 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (26): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+18 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (37): killTree(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+29 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (19): guardedSink(), AgentCapabilities, AgentRun, AgentSink, PermissionAnswer, RewindResult, AntigravityMap, AntigravityPermissions (+11 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (48): { global, chat }, AndroidBridge, downloadImage(), ImageCard(), Props, SecretRequestDialog(), answer(), cancel() (+40 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (56): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, DevicesDialog(), NearbyList(), useNetwork, PairDialog() (+48 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (39): fakeQuery(), IdleTimer, InputChannel, claudeProjectDir(), withIdleQuery(), Window, WINDOWS, claudeModels() (+31 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (35): fakePython(), ON, service(), dirs, dirs, ExternalExecAuditEntry, folders, Reading (+27 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (32): DesktopUpdateService, Launch, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), startWakeSignal(), ProcUsageReader, createAgentPort() (+24 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (58): Attachments(), Props, ToolGlyph(), attachmentImageUrl(), EntryIcon(), KINDS, FolderRow(), NoteRow() (+50 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (28): PluginContext, AGENT_GUIDE, agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), create(), binary() (+20 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (48): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+40 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (25): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+17 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (46): runSetup(), terminalIo, PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk() (+38 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (30): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+22 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (23): AgentConfig, AgentSpec, UserInput, AppServer, CodexAppServerConnection, config, connect(), FakeServer (+15 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (50): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+42 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (18): existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits, SessionManager, size() (+10 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (44): ChatLimitsDialog(), Limits, Permission, Question, QuestionCard(), answerOf(), submit(), questionsOf() (+36 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (4): MainActivity, PhoneAccessCard, SettingsActivity, Ui

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (41): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope() (+33 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (34): openProfile(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, MessageList() (+26 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (36): AgentToolsDeps, GitReviewService, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, ErrorKind, notFound(), STATUS (+28 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (7): ChatCompaction, Deps, ChatEdits, ChatRuntime, ChatSender, Deps, RuntimeDeps

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (24): ChatActionsDeps, ChatService, ChatServiceDeps, Entry, AccountLimit, ChatFilesPort, ChatReader, ChatSupport (+16 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (25): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+17 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (49): createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes(), tools() (+41 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (17): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, Command, CommandContext, commandOf() (+9 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (37): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelRequest, DEVICE_ACTIONS, DeviceAction (+29 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (40): ModelFooter(), ImportPluginDialog(), select(), ImportTemplateDialog(), submit(), Props, AndroidBridge, checkTemplateText() (+32 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (8): bookWith(), turn(), ChatLogPort, FileChatLog, FakeChatLog, HarnessOptions, ChatsState, ChatEvent

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (36): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+28 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (18): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+10 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (26): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+18 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (28): RtkHooksDeps, Target, TARGETS, ProviderContext, ProviderRegistry, Deps, runRtkCommand(), dirs (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (29): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations() (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (14): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+6 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (37): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+29 more)

### Community 44 - "Community 44"
Cohesion: 0.11
Nodes (31): AgentTools, DeviceTools, OrchestrationDeps, OrchestrationTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool() (+23 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+8 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (15): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+7 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (22): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+14 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (31): UsageReading, sink(), claude(), feed(), assistantEvents(), Block, outputText(), resultEvents() (+23 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (28): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), bridge() (+20 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (26): coarse(), Composer, Props, host, Parent(), { rowRender }, textareaSizer, draftOf() (+18 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (36): ChatParams, ChatParamsSchema, Message, Providers, Sessions, SETTINGS, DecisionBody, IdParams (+28 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (21): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+13 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (16): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+8 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (20): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (8): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), PhoneConfirm, BroadcastReceiver

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (33): stop(), connectChat(), dispatchMessage(), loadOlder(), retryPending(), sendChat(), sendTimers, sockets (+25 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (19): RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles() (+11 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (26): socketUrl(), ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch() (+18 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (18): BriefingSnapshot, BriefingStore, utf8Locale(), defaultShell(), Env, pathKey(), prependToPath(), Env (+10 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (18): antigravityDriver, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml(), CodexBin, resolveCodex() (+10 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (19): SETTINGS, eventsToTurns(), chatReplay(), Origin, events, origin, Origin, planRewind() (+11 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (24): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+16 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (6): agentSecretTools(), createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (24): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), RISKY, BarState (+16 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (22): MemoryBranch(), Props, View, briefingUsed(), build(), byName(), byTitle(), canMoveFolder() (+14 more)

### Community 72 - "Community 72"
Cohesion: 0.15
Nodes (29): ChatEntry, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine() (+21 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (13): Activity, ActivityTracker, clip(), summaryOf(), setup(), State, setup(), WAKE_MARKER (+5 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (9): isLoopback(), NetworkService, NetworkServiceDeps, FoundDeck, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus (+1 more)

### Community 75 - "Community 75"
Cohesion: 0.12
Nodes (12): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), setup(), setup(), fakeSessions() (+4 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (8): AgentToolsService, service(), GraphifyInstaller, SkillCatalog, tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 80 - "Community 80"
Cohesion: 0.16
Nodes (9): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, CreateProfileBody (+1 more)

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (18): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+10 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (5): SecureLink, Head, Mux, StreamHandler, FakeLink

### Community 84 - "Community 84"
Cohesion: 0.11
Nodes (13): chatLabel(), createWebhook(), setup(), WebhookService, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema (+5 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (8): LuaScriptPort, fengari, FengariApi, LuaApi, LuaLibraries, LuaScriptSandbox, LuaState, OpenLibrary

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (4): DeckBridge, Lang, ContextWrapper, NotifyReplyReceiver

### Community 90 - "Community 90"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (21): ChatActions, newBody(), turnsToEvents(), shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+13 more)

### Community 92 - "Community 92"
Cohesion: 0.16
Nodes (22): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+14 more)

### Community 93 - "Community 93"
Cohesion: 0.13
Nodes (6): gateOf(), HostLoad, gateWith(), turn(), ThermalExecutionGate, thermalRoutes()

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (12): Pending, ApprovalDeps, ApprovalService, SessionDirectory, setup(), worktreePathFor(), conflict(), WorktreePort (+4 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (7): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, ModelChoice

### Community 98 - "Community 98"
Cohesion: 0.14
Nodes (23): show(), ChatInput, json(), Made, orchestrationTarget(), Sent, Permission, PermissionCard() (+15 more)

### Community 99 - "Community 99"
Cohesion: 0.13
Nodes (11): applyMemoryRequest(), folder(), createMachine(), killTree(), runShell(), ShellOptions, SecretEnvWriter, setup() (+3 more)

### Community 100 - "Community 100"
Cohesion: 0.11
Nodes (15): chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig (+7 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (17): SnapshotInput, ChatOverloadSettings, Actor, OVERLOAD_LIMITS, OVERLOAD_MESSAGES, OverloadSettings, restoreSettings(), within() (+9 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (26): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+18 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.12
Nodes (16): isAllowedOrigin(), tokensMatch(), chatSocket(), openLongChat(), turn(), eventsSocket(), toPush(), acceptInput() (+8 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (4): LuaPlugins, PluginInfo, LuaPluginStorePort, MemoryPrompt

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (6): memoryBriefing(), MemoryDeps, MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (20): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+12 more)

### Community 113 - "Community 113"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (4): RtkHooks, service(), TokenSavingService, TokenSavingStatus

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (13): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), selfUrl(), viaLink(), viaSelf() (+5 more)

### Community 117 - "Community 117"
Cohesion: 0.17
Nodes (13): applyModes(), AuthChange, SavedModes, secretOf(), hasher, AuthSource, chooseAuthSource(), AuthMode (+5 more)

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (17): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), ReadQuery, WriteQuery, exists() (+9 more)

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (11): Ask, PairingFlow, DeckError, forbidden(), unavailable(), PendingAsk, HttpPhoneBridge, phoneFromEnv() (+3 more)

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (4): RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 125 - "Community 125"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (5): ChatViewers, liveServices(), ChatSettle, setup(), ChatWatch

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (9): TemplateService, setup(), profileBundles(), device(), work, walk(), TEMPLATE_SKELETON, ProfilesState (+1 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (7): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess, FakeProcessPort

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (6): MarkdownMemoryStore, MemoryMarkdownCodec, NoteHeader, NoteHeaderSchema, MemoryEntrySchema, MemoryFolderSchema

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (11): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, ComposerRow() (+3 more)

### Community 132 - "Community 132"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (7): MessageQueue, Queued, CreateOptions, ImageInput, ChatOrigin, ChatOriginSchema, CreateSessionBody

### Community 134 - "Community 134"
Cohesion: 0.16
Nodes (9): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 138 - "Community 138"
Cohesion: 0.21
Nodes (8): toConfigPatch(), invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (7): EligibilityInput, isEligible(), ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 143 - "Community 143"
Cohesion: 0.14
Nodes (4): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore, directories

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (17): varsFor(), CreateProfileBodySchema, isHttpUrl(), ProfileBundle, ProfileBundleSchema, profileIdFor(), ProfileSchema, RenameProfileBodySchema (+9 more)

### Community 147 - "Community 147"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (12): MicButton(), recordable(), VoiceToggles(), StatusSchema, voiceApi, VoiceStatus, load(), Prefs (+4 more)

### Community 150 - "Community 150"
Cohesion: 0.11
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+9 more)

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (6): ActiveBook, decrement(), buildSnapshot(), GateWaiter, nextLane(), readTemperature()

### Community 155 - "Community 155"
Cohesion: 0.22
Nodes (3): OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 156 - "Community 156"
Cohesion: 0.18
Nodes (8): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, ProfileTemplate, ProfileTemplateSchema

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (12): mainAction(), Props, SendButton(), show(), base, DownIcon(), HistoryIcon(), Props (+4 more)

### Community 158 - "Community 158"
Cohesion: 0.25
Nodes (9): en, Messages, es, fr, it, ja, pt, ru (+1 more)

### Community 159 - "Community 159"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 160 - "Community 160"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 161 - "Community 161"
Cohesion: 0.16
Nodes (15): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+7 more)

### Community 162 - "Community 162"
Cohesion: 0.20
Nodes (12): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState, translateNow() (+4 more)

### Community 164 - "Community 164"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 165 - "Community 165"
Cohesion: 0.15
Nodes (9): Props, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 168 - "Community 168"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 169 - "Community 169"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (11): DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter(), SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS, definedOnly(), chatPatchSchema (+3 more)

### Community 174 - "Community 174"
Cohesion: 0.19
Nodes (6): AuthDeps, MemoryStore, AuthStorePort, StoredAuth, JsonAuthStore, StoredAuthSchema

### Community 175 - "Community 175"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 176 - "Community 176"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 177 - "Community 177"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 179 - "Community 179"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 181 - "Community 181"
Cohesion: 0.28
Nodes (3): agentMemory(), folderAt(), own()

### Community 182 - "Community 182"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 184 - "Community 184"
Cohesion: 0.19
Nodes (3): ChatCommandGate, TurnSlot, CommandGate

### Community 185 - "Community 185"
Cohesion: 0.24
Nodes (5): seeded(), setup(), setup(), fakeMemory(), FakeMemoryStore

### Community 186 - "Community 186"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 187 - "Community 187"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 189 - "Community 189"
Cohesion: 0.15
Nodes (12): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, MIN_PASSWORD_LENGTH (+4 more)

### Community 190 - "Community 190"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 193 - "Community 193"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (8): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingState, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 195 - "Community 195"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 196 - "Community 196"
Cohesion: 0.17
Nodes (11): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResult, McpReloadResultSchema, McpServerListSchema (+3 more)

### Community 197 - "Community 197"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 200 - "Community 200"
Cohesion: 0.27
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 201 - "Community 201"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 202 - "Community 202"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 203 - "Community 203"
Cohesion: 0.22
Nodes (6): host, show(), Demo(), useCacheSend(), request(), ChatConfigSchema

### Community 204 - "Community 204"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 205 - "Community 205"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 207 - "Community 207"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 208 - "Community 208"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 212 - "Community 212"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 214 - "Community 214"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 215 - "Community 215"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 216 - "Community 216"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 217 - "Community 217"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 220 - "Community 220"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 221 - "Community 221"
Cohesion: 0.64
Nodes (5): canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud()

### Community 222 - "Community 222"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 223 - "Community 223"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 228 - "Community 228"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 231 - "Community 231"
Cohesion: 0.40
Nodes (3): filesMayHaveChanged(), TickState, timers

### Community 235 - "Community 235"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 236 - "Community 236"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 237 - "Community 237"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 241 - "Community 241"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 242 - "Community 242"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 243 - "Community 243"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 244 - "Community 244"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 246 - "Community 246"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 253 - "Community 253"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `host`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2073 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 18` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 68`, `Community 71`, `Community 72`, `Community 73`, `Community 74`, `Community 75`, `Community 76`, `Community 79`, `Community 80`, `Community 81`, `Community 82`, `Community 84`, `Community 85`, `Community 87`, `Community 92`, `Community 93`, `Community 95`, `Community 98`, `Community 99`, `Community 100`, `Community 108`, `Community 109`, `Community 110`, `Community 113`, `Community 117`, `Community 118`, `Community 119`, `Community 120`, `Community 121`, `Community 127`, `Community 130`, `Community 134`, `Community 139`, `Community 140`, `Community 142`, `Community 143`, `Community 144`, `Community 146`, `Community 148`, `Community 151`, `Community 153`, `Community 156`, `Community 157`, `Community 160`, `Community 162`, `Community 164`, `Community 165`, `Community 168`, `Community 169`, `Community 175`, `Community 176`, `Community 177`, `Community 185`, `Community 187`, `Community 193`, `Community 194`, `Community 195`, `Community 199`, `Community 200`, `Community 201`, `Community 202`, `Community 203`, `Community 204`, `Community 214`, `Community 215`, `Community 216`, `Community 220`, `Community 221`, `Community 222`, `Community 223`, `Community 228`, `Community 231`, `Community 235`, `Community 236`, `Community 238`, `Community 241`, `Community 242`, `Community 247`, `Community 251`, `Community 254`, `Community 255`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `host`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03429316932252353 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 20` to `Community 0`, `Community 1`, `Community 130`, `Community 2`, `Community 8`, `Community 9`, `Community 13`, `Community 149`, `Community 22`, `Community 153`, `Community 25`, `Community 157`, `Community 34`, `Community 162`, `Community 41`, `Community 51`, `Community 52`, `Community 59`, `Community 68`, `Community 71`, `Community 203`, `Community 87`, `Community 98`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.028908833254605575 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 25` to `Community 0`, `Community 1`, `Community 130`, `Community 2`, `Community 8`, `Community 137`, `Community 9`, `Community 140`, `Community 141`, `Community 142`, `Community 13`, `Community 20`, `Community 149`, `Community 22`, `Community 148`, `Community 153`, `Community 157`, `Community 34`, `Community 36`, `Community 41`, `Community 51`, `Community 52`, `Community 59`, `Community 60`, `Community 68`, `Community 203`, `Community 204`, `Community 207`, `Community 87`, `Community 216`, `Community 221`, `Community 98`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03081563073695253 - nodes in this community are weakly interconnected._