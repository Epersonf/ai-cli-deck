# Graph Report - ai-cli-deck  (2026-12-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9451 nodes · 27806 edges · 302 communities (223 shown, 79 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1439 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35c0edc2`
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
- Community 267
- Community 268
- Community 269
- Community 270
- Community 271
- Community 272
- Community 273
- Community 274
- Community 275
- Community 276
- Community 277
- Community 278
- Community 279
- Community 280
- Community 281
- Community 282
- Community 283
- Community 284
- Community 300

## God Nodes (most connected - your core abstractions)
1. `vitest` - 463 edges
2. `useT()` - 324 edges
3. `react` - 208 edges
4. `invalid()` - 164 edges
5. `Container` - 162 edges
6. `notFound()` - 150 edges
7. `Session` - 139 edges
8. `startServer()` - 117 edges
9. `fastify` - 111 edges
10. `parseWith()` - 108 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (302 total, 79 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (184): fakePython(), ON, forbidden(), ProfileBundles, ProviderStatusInfo, Container, grant, setup() (+176 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (114): ChatLimitsDialog(), Limits, { global, chat }, Permission, Question, Props, SteerDialog(), show() (+106 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (67): AgentMemoryTools, AgentToolsDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup() (+59 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (46): fakePython(), ON, service(), dirs, dirs, processCount(), celsius(), fs (+38 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (77): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, McpApproval(), MemoryApproval(), ChatPane() (+69 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (85): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, fromReplay(), CacheWarning (+77 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (69): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), exportTemplate(), indent(), NOTES (+61 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (68): openProfile(), SendProfileState, Tool(), ToolProps, TreeTools(), FolderRow(), NoteRow(), ArchivedChats() (+60 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (71): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Block (+63 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (32): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginContext, PluginHooks, PluginInstallResult (+24 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (46): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+38 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (60): AGENT_SCOPES, AgentPairing, AgentPairingSchema, AgentScope, NodeSchema, ScopesSchema, AgentPairingPanel(), mount() (+52 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (56): SuggestList(), groupTitle(), coarse(), IntegrationComposer(), onKey(), send(), Props, IntegrationPane() (+48 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (59): resolveCwd(), LoginThrottle, Window, ServerErrorLog, WrongPasswordError, machinePath(), Outgoing, readPath() (+51 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (39): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, applyMemoryRequest(), PendingSecret, SecretBroker, defaultShell(), Env (+31 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (26): McpAdditions, McpOAuthService, mcpRequestedByUser(), server, describeMcpServer(), FileSchema, McpSdkConfig, McpServers (+18 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (32): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ChatSignal, chatSignalNotification() (+24 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (56): ACCEPT, useChat(), ComposerRow(), MicButton(), recordable(), ModelDropdown(), choose(), ModeModelBar() (+48 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (48): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, ExplorerOptions(), Props (+40 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (29): antigravityLimits(), parseAntigravityUsage(), slug(), antigravityAuth(), ask(), AntigravityConfig, AntigravityMap, jsonList() (+21 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (26): AgentPairing, AskOutcome, Deps, node, other, setup(), AgentAsk, AgentGrant (+18 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (34): InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher (+26 more)

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (48): LoginScreen(), submit(), Mode, Attachment, MessageOrigin, ModelFooter(), Props, UserMessage() (+40 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (18): ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), PortAllocator, PortRange (+10 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (44): runSetup(), PluginRuntime, stringEnv(), centralRecord(), collectEntries(), walk(), Done, dosTime() (+36 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (5): ChildProcessCard, MainActivity, PhoneAccessCard, Cap, Ui

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (6): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig, start()

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (11): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, trimLog(), ChatRuntime, ChatSender (+3 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (39): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+31 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (41): FlowStepper(), copy(), KeyForm(), Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo (+33 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (47): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+39 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (26): chatLabel(), ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), RemoteControlDeps, RemoteControlService, put(), RuntimeFactory (+18 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (16): ChatSettings, ModelSource, RunState, runtimeControls(), RuntimeDeps, Host, AgentPort, antigravityDriver (+8 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (25): AgentConfig, UserInput, AppServer, codexApproval(), CodexAppServerConnection, config, connect(), FakeServer (+17 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (28): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+20 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (37): established(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+29 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (49): Attachments(), Props, OpenChatButton(), Props, show(), ChatInput, ChatTarget, json() (+41 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (28): filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+20 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (12): agentChatTools(), profile(), relay(), sourceName(), target(), view(), agentPluginTools(), requireService() (+4 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (26): IdleTimer, CodexAppServerApproval, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+18 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (32): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+24 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (35): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+27 more)

### Community 43 - "Community 43"
Cohesion: 0.11
Nodes (31): RoutineToolOperations, AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool() (+23 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (14): ChatActionsDeps, existingDir(), newSession(), Origin, setup(), SessionEdits, CreateOptions, size() (+6 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (25): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT, end (+17 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (11): PermissionAnswer, AntigravityRun, ALWAYS_ASKS, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup() (+3 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (7): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, SettingsActivity, ShareReceiverActivity, ChildProcessRestrictionTest

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (23): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+15 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (11): guardedSink(), AgentCapabilities, AgentSink, AgentSpec, RewindResult, Pending, McpAgentServers, spec (+3 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (14): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (15): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, TailnetSelfCheck, DOWN, TailnetWatchdog (+7 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (14): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+6 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (26): ExternalShellOptions, killTree(), retain(), runExternalShell(), options, jsonCall(), jsonOf(), parse() (+18 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (11): LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari, FengariApi (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (14): SessionDirectory, ChatSessions, ChatWatchDeps, OrchestrationSessions, SessionStorePort, FileSchema, JsonSessionStore, FakeStore (+6 more)

### Community 60 - "Community 60"
Cohesion: 0.13
Nodes (27): ChatParams, ChatParamsSchema, covers(), isSecretPath(), folderAllowed(), AgentMcpContext, agentMcpServer(), agentOrigin() (+19 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (12): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Cache (+4 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (15): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, decoder, TaskDeps (+7 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (21): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (21): isSafeMcpOAuthUrl(), ClientResponseSchema, McpOAuthClientRegistration, McpOAuthCodeFlow, AuthorizationMetadataSchema, discoverMcpOAuth(), McpAuthorizationServerMetadata, McpOAuthDiscoveryResult (+13 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (25): make(), chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+17 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (11): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+3 more)

### Community 67 - "Community 67"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 68 - "Community 68"
Cohesion: 0.08
Nodes (16): Deps, TagPairing, laptop, setup(), vm, TagGrant, TagGrantStore, TailnetIdentity (+8 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (21): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+13 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (23): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+15 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (28): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), cache (+20 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (12): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.07
Nodes (23): MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE (+15 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (17): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, AsyncTtlCache, Entry, Env (+9 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (10): agentMemory(), folderAt(), own(), MemoryFolderActions, defined(), MemoryNoteActions, MemoryDeps, MemoryService (+2 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (14): createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, webhookRoutes(), WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (5): LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (13): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatWatch, setup(), setup() (+5 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (16): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), compactCodex(), watchCodexStream(), grokAuth() (+8 more)

### Community 80 - "Community 80"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (10): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, ImageInput, QueuedMessage (+2 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+9 more)

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (21): fold(), searchTools(), ToolEntry, ToolGroup, ToolProgress, ToolRow(), OFF, open() (+13 more)

### Community 84 - "Community 84"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 85 - "Community 85"
Cohesion: 0.10
Nodes (10): memoryBriefing(), memoryListing(), MemoryPage, titles(), MemoryStorePort, JsonMemoryStore, FakeMemoryStore, Props (+2 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 87 - "Community 87"
Cohesion: 0.09
Nodes (7): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (20): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+12 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (17): toConfigPatch(), ChatService, ChatServiceDeps, shorten(), toInfo(), Message, Providers, Sessions (+9 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (7): RunnerDeps, run, runnerOn(), TurnRunner, begin(), AgentRun, McpReloadResult

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (13): deliverUrl(), signalBody(), Deps, Subscriptions, duet, owner, signal, subscriptionView() (+5 more)

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (14): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, NoteProps, FolderNode, RootNode (+6 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (31): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.358, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+23 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 98 - "Community 98"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (5): ChatCommandGate, readTemperature(), usageOf(), TurnSlot, CommandGate

### Community 100 - "Community 100"
Cohesion: 0.15
Nodes (6): McpOAuthRefresh, McpOAuthTokenExchange, McpOAuthState, McpOAuthTokens, mcpOAuthTokens(), TokenResponseSchema

### Community 101 - "Community 101"
Cohesion: 0.08
Nodes (17): IdParams, SendProfileBody, none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema (+9 more)

### Community 102 - "Community 102"
Cohesion: 0.13
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (11): Entry, ModelListing, OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, modelListing() (+3 more)

### Community 108 - "Community 108"
Cohesion: 0.07
Nodes (26): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+18 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 110 - "Community 110"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (26): typescript@^6.0.3, devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15 (+18 more)

### Community 112 - "Community 112"
Cohesion: 0.19
Nodes (20): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+12 more)

### Community 113 - "Community 113"
Cohesion: 0.22
Nodes (24): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+16 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (15): Props, MemoryRelations(), DRAG_TYPE, treeKey(), NoteEditor(), Draft, Moving, Naming (+7 more)

### Community 115 - "Community 115"
Cohesion: 0.10
Nodes (3): appendLog(), PastExits, PhoneStatus

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (7): ChatActions, newBody(), SETTINGS, turnsToEvents(), chatApi, ForkSessionBody, OpenChatBody

### Community 117 - "Community 117"
Cohesion: 0.15
Nodes (12): RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles() (+4 more)

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (11): Deps, RESERVED, SeenClients, registry(), open(), SeenClientStore, JsonSeenClientStore, CLIENT_NAME_HEADER (+3 more)

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (18): MemoryExplorer(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (3): Deps, IntegrationChats, open()

### Community 123 - "Community 123"
Cohesion: 0.18
Nodes (11): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+3 more)

### Community 125 - "Community 125"
Cohesion: 0.21
Nodes (16): Actor, OVERLOAD_LIMITS, OverloadSettings, ceiling(), restoreSettings(), within(), inRange(), validateChatPatch() (+8 more)

### Community 126 - "Community 126"
Cohesion: 0.16
Nodes (7): CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml(), CodexMcpConfig

### Community 127 - "Community 127"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus (+9 more)

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (22): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, main (+14 more)

### Community 129 - "Community 129"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (8): stripAnsi(), RemoteControlProcess, RemoteControlStore, RemoteControlTarget, BLOCKED, JsonRemoteControlStore, trustFolder(), claudeCommand()

### Community 133 - "Community 133"
Cohesion: 0.12
Nodes (6): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess

### Community 134 - "Community 134"
Cohesion: 0.26
Nodes (17): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+9 more)

### Community 135 - "Community 135"
Cohesion: 0.19
Nodes (3): ClockDays, PhoneClock, ClockDaysTest

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 138 - "Community 138"
Cohesion: 0.16
Nodes (6): gateOf(), buildSnapshot(), SnapshotInput, HostLoad, ThermalSnapshot, turn()

### Community 141 - "Community 141"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 144 - "Community 144"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (13): eventsToTurns(), Origin, RewindPlan, RewindRequest, handoverPrompt(), clip(), header(), sections() (+5 more)

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (4): ChatOverloadSettings, OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (7): EligibilityInput, isEligible(), ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (14): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, ipv4(), KEPT_LOCAL, keptLocal() (+6 more)

### Community 150 - "Community 150"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 152 - "Community 152"
Cohesion: 0.14
Nodes (4): AndroidUpdateManifest, ExitReport, AndroidUpdateManifestTest, ExitReportTest

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (10): UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START, NONE (+2 more)

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (9): ActiveBook, decrement(), GateWaiter, nextLane(), DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter() (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (10): IntegrationChatStore, Props, GENERAL_CHAT_TITLE, INTEGRATION_GUIDE, INTEGRATION_LABEL, IntegrationChat, IntegrationChatSchema, IntegrationMessage (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 159 - "Community 159"
Cohesion: 0.12
Nodes (11): copy(), integrationPrompt(), tailnetSetup, SubscriptionsState, CHAT_EVENTS, ChatEventNameSchema, fields, SUBSCRIPTION_GUIDE (+3 more)

### Community 160 - "Community 160"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 162 - "Community 162"
Cohesion: 0.14
Nodes (5): BrowserPages, engine(), go(), make(), shot()

### Community 163 - "Community 163"
Cohesion: 0.29
Nodes (10): Client, LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 164 - "Community 164"
Cohesion: 0.20
Nodes (9): Post, signBody(), payload, sender(), settings(), WebhookSender, WebhookSenderDeps, WebhookPayload (+1 more)

### Community 165 - "Community 165"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 166 - "Community 166"
Cohesion: 0.18
Nodes (3): AgentToolsService, service(), SkillCatalog

### Community 167 - "Community 167"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 169 - "Community 169"
Cohesion: 0.24
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInDeps, AuthCli, LoginKind, SignInFlow

### Community 171 - "Community 171"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 172 - "Community 172"
Cohesion: 0.17
Nodes (7): AutoCompactTrigger, DECK_MANAGED, Turn, agentChatMode(), ModeSource, AgentSetup, AgentKind

### Community 173 - "Community 173"
Cohesion: 0.16
Nodes (5): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 175 - "Community 175"
Cohesion: 0.13
Nodes (11): EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, McpServerViewSchema, MemoryRequestSchema, MemoryScopeSchema (+3 more)

### Community 176 - "Community 176"
Cohesion: 0.15
Nodes (13): ImageInputSchema, PartialSchema, ClientMessageSchema, parseClientMessage(), ServerMessageSchema, ChatUsageSchema, TurnUsageSchema, UsageCache (+5 more)

### Community 177 - "Community 177"
Cohesion: 0.21
Nodes (4): skillBody(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 179 - "Community 179"
Cohesion: 0.14
Nodes (13): CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema, RemoteControlInfoSchema, RenameSessionBodySchema, SessionSchema (+5 more)

### Community 180 - "Community 180"
Cohesion: 0.23
Nodes (3): Deps, RoutineScheduler, RoutineRun

### Community 181 - "Community 181"
Cohesion: 0.26
Nodes (9): Request, checkTarget(), internalV4(), inV4(), isInternalAddress(), Resolve, resolveHost(), vetTarget() (+1 more)

### Community 182 - "Community 182"
Cohesion: 0.25
Nodes (6): Subscription, SubscriptionAction, SubscriptionStore, SqliteSubscriptionStore, IntegrationSender, ChatEventName

### Community 183 - "Community 183"
Cohesion: 0.20
Nodes (9): checkWav(), VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery, voiceRoutes() (+1 more)

### Community 184 - "Community 184"
Cohesion: 0.20
Nodes (3): RoutineStore, MemoryRoutineStore, Routine

### Community 187 - "Community 187"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 189 - "Community 189"
Cohesion: 0.21
Nodes (3): ReleaseUpdater, AuthStatusSchema, electron

### Community 191 - "Community 191"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 195 - "Community 195"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 196 - "Community 196"
Cohesion: 0.24
Nodes (9): Effort, ModelChoiceSchema, AssistantImageEventSchema, ChatEvent, ChatEventSchema, ChatMessageOrigin, ChatMessageOriginSchema, ChatRetrySchema (+1 more)

### Community 198 - "Community 198"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 199 - "Community 199"
Cohesion: 0.32
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 200 - "Community 200"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 201 - "Community 201"
Cohesion: 0.24
Nodes (3): RoutineService, next(), RoutineView

### Community 202 - "Community 202"
Cohesion: 0.23
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 203 - "Community 203"
Cohesion: 0.22
Nodes (7): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate

### Community 204 - "Community 204"
Cohesion: 0.44
Nodes (3): asBadRequest(), BrowserService, PageInfo

### Community 205 - "Community 205"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 207 - "Community 207"
Cohesion: 0.17
Nodes (11): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpOAuthLoginSchema, McpOAuthStatusSchema, McpReloadResultSchema (+3 more)

### Community 208 - "Community 208"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 209 - "Community 209"
Cohesion: 0.25
Nodes (4): ChatFilesPort, ChatFiles, GitOutput, GitRun

### Community 210 - "Community 210"
Cohesion: 0.24
Nodes (9): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.38
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 212 - "Community 212"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 213 - "Community 213"
Cohesion: 0.25
Nodes (7): BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 214 - "Community 214"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 216 - "Community 216"
Cohesion: 0.27
Nodes (5): at(), chat(), ChatEntry, ChatReader, FakeChatReader

### Community 219 - "Community 219"
Cohesion: 0.36
Nodes (6): isAgentTag(), toAgentTag(), one(), readNode(), sameSecret(), good

### Community 220 - "Community 220"
Cohesion: 0.42
Nodes (6): RoutinesDialog(), row, RoutinesHost(), useRoutines, routineApi, RunResultSchema

### Community 221 - "Community 221"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.22
Nodes (8): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, ImportTemplateBodySchema, ProfileTemplateSchema, TemplateField, TemplateFieldSchema

### Community 223 - "Community 223"
Cohesion: 0.20
Nodes (9): CHAT_ID, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema, OpenChatBodySchema, RestartSessionBody, RestartSessionBodySchema (+1 more)

### Community 224 - "Community 224"
Cohesion: 0.20
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 225 - "Community 225"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 226 - "Community 226"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 227 - "Community 227"
Cohesion: 0.33
Nodes (3): HelperOutput, HelperTerminal, aiClientLogRoute()

### Community 228 - "Community 228"
Cohesion: 0.31
Nodes (3): ExternalExecAuditEntry, SqliteExternalExecAudit, sql.js

### Community 229 - "Community 229"
Cohesion: 0.31
Nodes (5): Skill, SkillFiles, skillList(), caveman, grill

### Community 230 - "Community 230"
Cohesion: 0.42
Nodes (3): AgentAudit, AgentAuditEvent, FileAgentAudit

### Community 232 - "Community 232"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 233 - "Community 233"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 234 - "Community 234"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 235 - "Community 235"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 237 - "Community 237"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 239 - "Community 239"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 240 - "Community 240"
Cohesion: 0.48
Nodes (3): isWithin(), stricter(), Limit

### Community 243 - "Community 243"
Cohesion: 0.52
Nodes (5): mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (6): OwnerTimeZoneSchema, ROUTINE_LIMITS, RoutineListSchema, RoutineRunSchema, RoutineSchema, RoutineViewSchema

### Community 245 - "Community 245"
Cohesion: 0.40
Nodes (3): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompactSchema

### Community 247 - "Community 247"
Cohesion: 0.47
Nodes (3): EVERY_HALF_HOUR, createRoutineKit(), restartScheduler()

### Community 249 - "Community 249"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 254 - "Community 254"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 260 - "Community 260"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 261 - "Community 261"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 264 - "Community 264"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 265 - "Community 265"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 266 - "Community 266"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 268 - "Community 268"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 278 - "Community 278"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `RFC-4648`, `DOWNLOAD`, `LAUNCH_INSTALLER`, `OPEN_PERMISSION`, `AUTO_START` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2319 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **79 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 3` to `Community 0`, `Community 1`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 50`, `Community 51`, `Community 53`, `Community 54`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 61`, `Community 63`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 70`, `Community 71`, `Community 72`, `Community 74`, `Community 76`, `Community 78`, `Community 79`, `Community 82`, `Community 83`, `Community 85`, `Community 89`, `Community 91`, `Community 93`, `Community 97`, `Community 99`, `Community 102`, `Community 111`, `Community 112`, `Community 114`, `Community 117`, `Community 119`, `Community 120`, `Community 126`, `Community 127`, `Community 134`, `Community 138`, `Community 146`, `Community 148`, `Community 150`, `Community 151`, `Community 159`, `Community 160`, `Community 162`, `Community 163`, `Community 164`, `Community 167`, `Community 168`, `Community 172`, `Community 173`, `Community 176`, `Community 178`, `Community 179`, `Community 181`, `Community 183`, `Community 187`, `Community 191`, `Community 195`, `Community 199`, `Community 201`, `Community 202`, `Community 203`, `Community 205`, `Community 211`, `Community 212`, `Community 213`, `Community 216`, `Community 217`, `Community 219`, `Community 220`, `Community 227`, `Community 229`, `Community 232`, `Community 233`, `Community 234`, `Community 237`, `Community 239`, `Community 240`, `Community 243`, `Community 245`, `Community 247`, `Community 249`, `Community 254`, `Community 255`, `Community 264`, `Community 270`, `Community 273`, `Community 275`, `Community 279`, `Community 281`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `DOWNLOAD`, `LAUNCH_INSTALLER` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.022343670564311132 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 4`, `Community 5`, `Community 134`, `Community 7`, `Community 8`, `Community 261`, `Community 11`, `Community 12`, `Community 17`, `Community 18`, `Community 22`, `Community 28`, `Community 29`, `Community 163`, `Community 36`, `Community 42`, `Community 203`, `Community 211`, `Community 83`, `Community 85`, `Community 89`, `Community 220`, `Community 238`, `Community 114`, `Community 120`, `Community 123`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.025144138372837924 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 2` to `Community 0`, `Community 130`, `Community 131`, `Community 3`, `Community 259`, `Community 6`, `Community 10`, `Community 13`, `Community 14`, `Community 146`, `Community 23`, `Community 24`, `Community 27`, `Community 31`, `Community 32`, `Community 166`, `Community 39`, `Community 169`, `Community 43`, `Community 45`, `Community 46`, `Community 50`, `Community 52`, `Community 181`, `Community 183`, `Community 58`, `Community 60`, `Community 68`, `Community 69`, `Community 70`, `Community 199`, `Community 200`, `Community 201`, `Community 75`, `Community 204`, `Community 78`, `Community 210`, `Community 85`, `Community 90`, `Community 93`, `Community 95`, `Community 112`, `Community 116`, `Community 117`, `Community 121`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.028690263984381632 - nodes in this community are weakly interconnected._