# Graph Report - ai-cli-deck-2  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7923 nodes · 22739 edges · 277 communities (196 shown, 81 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1183 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd510e93`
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
- Community 261
- Community 275

## God Nodes (most connected - your core abstractions)
1. `vitest` - 366 edges
2. `useT()` - 278 edges
3. `react` - 176 edges
4. `invalid()` - 135 edges
5. `Session` - 131 edges
6. `Container` - 124 edges
7. `notFound()` - 113 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `ChatEvent` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts

## Import Cycles
- None detected.

## Communities (277 total, 81 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (55): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer() (+47 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (105): Limits, { global, chat }, AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props (+97 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (112): ON, put(), service(), ProviderStatusInfo, Container, createApp(), LEVELS, logLevel() (+104 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (80): App(), OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, Explorer, FilesPanel() (+72 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (93): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments(), Props (+85 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (43): killTree(), locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand() (+35 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (51): DEFAULT_AUTO_COMPACT, parseAutoCompact(), RewindRequest, utf8Locale(), AgentCapabilities, AgentConfig, AgentSpec, RewindResult (+43 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (39): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+31 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (65): guardedSink(), AgentSink, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry() (+57 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (58): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+50 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (56): AgentMemoryDeps, AgentMemoryTools, AgentToolsDeps, ChatParams, ChatParamsSchema, toConfigPatch(), GraphifyDeps, PIP_TIMEOUT_MS (+48 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (35): AgentRun, fakeQuery(), InputChannel, claudeCommand(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window (+27 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (34): fakePython(), ON, service(), dirs, celsius(), fs, hostTemperatureC(), SensorFs (+26 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (46): Dialog, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList(), useNetwork, PairDialog() (+38 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (47): ClientRateLimiter, LoginThrottle, Window, digest(), safeEqual(), SecurityOptions, aiClientAuthorized(), hash (+39 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (44): runSetup(), PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk(), Done (+36 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (50): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+42 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (55): ModelFooter(), OpenChatButton(), Props, show(), ChatInput, ChatTarget, json(), Made (+47 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (41): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, HISTORY (+33 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (29): talked(), later, talked(), theChat, failed, failure, setup(), at() (+21 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (31): installCrashHandlers(), DesktopUpdateService, Launch, createAuth(), createOtp(), assertSecureBind(), isLoopbackHost(), LOOPBACK (+23 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (34): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+26 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (40): ExplorerOptions(), Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute() (+32 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (49): eventsToTurns(), chatReplay(), Origin, events, origin, Origin, replayPrompt(), RewindPlan (+41 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (52): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+44 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (43): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+35 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (12): PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS (+4 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (29): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+21 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (42): ACCEPT, useChat(), ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props (+34 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (22): NetworkHooks, SocksAgent, dial(), TailnetRoute, closers, listen(), proxyTo(), answerQueries() (+14 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (29): ChatActions, newBody(), SETTINGS, turnsToEvents(), ChatService, shorten(), toInfo(), aiClientChatRoutes() (+21 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (34): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+26 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (23): filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceService (+15 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (33): established(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+25 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (10): LuaPlugins, LuaPluginStorePort, LuaScriptPort, fengari, FengariApi, LuaApi, LuaLibraries, LuaScriptSandbox (+2 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (21): DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter(), SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS, SchedulingAlgorithm, ChatOverloadSettings (+13 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (32): FlowStepper(), copy(), KeyForm(), button(), calls, click(), host, info() (+24 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (28): resolveCwd(), ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, MachinePort, ExternalShellOptions, killTree(), retain() (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+7 more)

### Community 42 - "Community 42"
Cohesion: 0.10
Nodes (19): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), conflict(), ProfileStorePort (+11 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (32): reason(), open(), STATUS, WebhookDialog(), test(), ProviderInstall(), install(), socketUrl() (+24 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (4): Env, Installer, PersistentDeckConfig, start()

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (24): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations() (+16 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 49 - "Community 49"
Cohesion: 0.11
Nodes (7): RuntimeFactory, SessionEdits, SessionManager, withMeta(), SessionRegistry, sessionRetry(), tasksTerminal()

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (15): ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatWatch (+7 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (18): ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, fold(), foldMapped(), matchesQuery() (+10 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (27): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, briefingUsed(), buildTree(), build(), byName() (+19 more)

### Community 53 - "Community 53"
Cohesion: 0.12
Nodes (29): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), backspace(), BoxEdit, DIGITS (+21 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (22): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+14 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (19): terminalIo, defaultShell(), Env, pathKey(), prependToPath(), dirs, AGENT_GUIDE, Env (+11 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (22): ChatActionsDeps, existingDir(), newSession(), Origin, CreateOptions, size(), Runtime, withSharedCwd() (+14 more)

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (21): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+13 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (25): Attachment, MessageOrigin, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props (+17 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (21): fold(), searchTools(), ToolEntry, ToolGroup, ToolProgress, ToolRow(), OFF, open() (+13 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (12): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+4 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (21): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+13 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (18): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+10 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 71 - "Community 71"
Cohesion: 0.13
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (33): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+25 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (12): pc, phone, showing(), show(), ListenerHandlers, listenForPeers(), pc, phone (+4 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (3): appendLog(), DeckNotification, DeckService

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (11): SessionDirectory, ChatSessions, WorkspaceDeps, SessionStorePort, FakeStore, TreeRow, ForkState, Props (+3 more)

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (12): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+4 more)

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (6): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (10): AgentLauncher, setup(), launcherWith(), state, claude, createBuiltin(), codex, createProviderRegistry() (+2 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (13): Pending, buttons(), request, tokenOf(), ApprovalDeps, ApprovalService, setup(), worktreePathFor() (+5 more)

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (8): memoryBriefing(), ImportJob, MemoryDeps, MemoryStorePort, JsonMemoryStore, ImportMemoryBody, MemoryTree, MemoryTreeSchema

### Community 86 - "Community 86"
Cohesion: 0.14
Nodes (5): applyInput(), asBadRequest(), BrowserService, PageDriver, PageInfo

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+1 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (26): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+18 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 96 - "Community 96"
Cohesion: 0.19
Nodes (20): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+12 more)

### Community 97 - "Community 97"
Cohesion: 0.13
Nodes (7): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (10): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+2 more)

### Community 99 - "Community 99"
Cohesion: 0.17
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (8): ChatViewers, liveServices(), startWakeSignal(), ReplyLinks, setup(), WAKE_MARKER, WakeDeps, WakeSignal

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (7): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), Deps, FakeProcess

### Community 103 - "Community 103"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 105 - "Community 105"
Cohesion: 0.12
Nodes (6): GraphifyInstaller, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 106 - "Community 106"
Cohesion: 0.16
Nodes (14): CodexBin, resolveCodex(), cache, codexCapabilities(), compactCodex(), dirs, codexDriver, codexLimits() (+6 more)

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (18): IdParams, RelatedQuery, TreeQuery, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema (+10 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 109 - "Community 109"
Cohesion: 0.19
Nodes (18): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+10 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (7): Activity, ActivityTracker, clip(), summaryOf(), setup(), ChatSettle, setup()

### Community 112 - "Community 112"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.15
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (11): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+3 more)

### Community 118 - "Community 118"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (4): LoginChild, context(), setup(), FakeChild

### Community 120 - "Community 120"
Cohesion: 0.18
Nodes (14): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 122 - "Community 122"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (4): BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (19): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+11 more)

### Community 127 - "Community 127"
Cohesion: 0.19
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, SignInMethod

### Community 128 - "Community 128"
Cohesion: 0.28
Nodes (16): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+8 more)

### Community 129 - "Community 129"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 130 - "Community 130"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 132 - "Community 132"
Cohesion: 0.19
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (8): GitPort, ChatFiles, chatServices(), GitOutput, GitRun, runGit(), Deps, workspaceServices()

### Community 136 - "Community 136"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 137 - "Community 137"
Cohesion: 0.19
Nodes (13): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), selfUrl(), loadIdentity(), peerIdOf() (+5 more)

### Community 139 - "Community 139"
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 142 - "Community 142"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (15): ChatConfigSchema, ImageInputSchema, PartialSchema, PermissionModeSchema, ClientMessageSchema, parseClientMessage(), ServerMessageSchema, ChatUsageSchema (+7 more)

### Community 146 - "Community 146"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 147 - "Community 147"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 148 - "Community 148"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 151 - "Community 151"
Cohesion: 0.20
Nodes (6): Target, TARGETS, ProviderContext, runRtkCommand(), JsonTokenSavingStore, TokenSavingState

### Community 152 - "Community 152"
Cohesion: 0.23
Nodes (7): firstText(), opencodeAccounts(), opencodeAuth(), v2, create(), binary(), env()

### Community 153 - "Community 153"
Cohesion: 0.23
Nodes (11): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState, translateNow() (+3 more)

### Community 154 - "Community 154"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (12): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, FsDirs, FsDirSchema (+4 more)

### Community 163 - "Community 163"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 165 - "Community 165"
Cohesion: 0.19
Nodes (5): PendingSecret, SecretBroker, Body, EXTERNAL_SECRET_SCOPE, ExternalSecretDeps

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 167 - "Community 167"
Cohesion: 0.25
Nodes (9): machinePath(), Outgoing, readPath(), writePath(), isClientRequest(), requests, fileRoutes(), ReadQuery (+1 more)

### Community 169 - "Community 169"
Cohesion: 0.22
Nodes (9): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 170 - "Community 170"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 171 - "Community 171"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 174 - "Community 174"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 175 - "Community 175"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 176 - "Community 176"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 177 - "Community 177"
Cohesion: 0.19
Nodes (7): reader(), REPLIES, socks5Connect(), SocksProxy, servers, RFC-1928, RFC-1929

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 180 - "Community 180"
Cohesion: 0.27
Nodes (5): seeded(), setup(), setup(), fakeMemory(), FakeMemoryStore

### Community 181 - "Community 181"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 182 - "Community 182"
Cohesion: 0.23
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 183 - "Community 183"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 184 - "Community 184"
Cohesion: 0.25
Nodes (3): ApprovalNotifier, ApprovalNotifierDeps, setup()

### Community 185 - "Community 185"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 186 - "Community 186"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 187 - "Community 187"
Cohesion: 0.35
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 190 - "Community 190"
Cohesion: 0.18
Nodes (10): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.31
Nodes (3): JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 193 - "Community 193"
Cohesion: 0.24
Nodes (4): MemoryStore, StoredAuth, JsonAuthStore, StoredAuthSchema

### Community 194 - "Community 194"
Cohesion: 0.24
Nodes (4): MemoryQueueStore, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 195 - "Community 195"
Cohesion: 0.31
Nodes (7): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType()

### Community 197 - "Community 197"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 201 - "Community 201"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.33
Nodes (6): ModelChoiceSchema, AssistantImageEventSchema, ChatEventSchema, ChatMessageOriginSchema, ChatRetrySchema, RetryHintSchema

### Community 203 - "Community 203"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 204 - "Community 204"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 208 - "Community 208"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 209 - "Community 209"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 210 - "Community 210"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 211 - "Community 211"
Cohesion: 0.25
Nodes (3): Queue, setup(), DeckEvent

### Community 213 - "Community 213"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 214 - "Community 214"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 216 - "Community 216"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 217 - "Community 217"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 218 - "Community 218"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 221 - "Community 221"
Cohesion: 0.48
Nodes (4): readReleaseInfo(), ReleaseInfo, VersionDeps, versionRoutes()

### Community 223 - "Community 223"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 225 - "Community 225"
Cohesion: 0.33
Nodes (6): scripts, build, build:main, build:server, dist:win, typecheck

### Community 226 - "Community 226"
Cohesion: 0.40
Nodes (3): ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent()

### Community 229 - "Community 229"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 232 - "Community 232"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 236 - "Community 236"
Cohesion: 0.47
Nodes (4): ConnectionView, connectionView(), Reading, base

### Community 239 - "Community 239"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 243 - "Community 243"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 246 - "Community 246"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 247 - "Community 247"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 249 - "Community 249"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 253 - "Community 253"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `RFC-1928` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1980 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **81 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 19` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 29`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 42`, `Community 43`, `Community 45`, `Community 47`, `Community 48`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 56`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 67`, `Community 71`, `Community 74`, `Community 78`, `Community 79`, `Community 80`, `Community 83`, `Community 84`, `Community 85`, `Community 87`, `Community 96`, `Community 98`, `Community 99`, `Community 101`, `Community 105`, `Community 106`, `Community 108`, `Community 110`, `Community 113`, `Community 114`, `Community 120`, `Community 127`, `Community 128`, `Community 129`, `Community 133`, `Community 136`, `Community 137`, `Community 143`, `Community 146`, `Community 147`, `Community 148`, `Community 150`, `Community 152`, `Community 153`, `Community 163`, `Community 165`, `Community 166`, `Community 167`, `Community 169`, `Community 170`, `Community 171`, `Community 176`, `Community 177`, `Community 178`, `Community 180`, `Community 181`, `Community 182`, `Community 185`, `Community 186`, `Community 194`, `Community 195`, `Community 197`, `Community 208`, `Community 209`, `Community 211`, `Community 213`, `Community 214`, `Community 216`, `Community 217`, `Community 218`, `Community 223`, `Community 229`, `Community 232`, `Community 236`, `Community 240`, `Community 241`, `Community 251`, `Community 254`, `Community 257`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.024642857142857143 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 3`, `Community 4`, `Community 9`, `Community 13`, `Community 16`, `Community 17`, `Community 148`, `Community 22`, `Community 28`, `Community 32`, `Community 38`, `Community 43`, `Community 47`, `Community 48`, `Community 178`, `Community 53`, `Community 56`, `Community 61`, `Community 62`, `Community 67`, `Community 198`, `Community 208`, `Community 96`, `Community 123`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.026061015422717552 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 10` to `Community 0`, `Community 128`, `Community 2`, `Community 129`, `Community 132`, `Community 6`, `Community 141`, `Community 144`, `Community 18`, `Community 147`, `Community 23`, `Community 25`, `Community 27`, `Community 157`, `Community 31`, `Community 33`, `Community 35`, `Community 164`, `Community 165`, `Community 37`, `Community 167`, `Community 40`, `Community 42`, `Community 46`, `Community 175`, `Community 49`, `Community 50`, `Community 51`, `Community 59`, `Community 60`, `Community 78`, `Community 80`, `Community 85`, `Community 86`, `Community 92`, `Community 99`, `Community 117`, `Community 118`, `Community 125`, `Community 127`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.036542422430403294 - nodes in this community are weakly interconnected._