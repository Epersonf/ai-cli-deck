# Graph Report - ai-cli-deck-codex-auto  (2026-12-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9168 nodes · 26997 edges · 282 communities (210 shown, 72 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1414 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c8909cd`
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
- Community 280

## God Nodes (most connected - your core abstractions)
1. `vitest` - 451 edges
2. `useT()` - 322 edges
3. `react` - 206 edges
4. `Container` - 156 edges
5. `invalid()` - 155 edges
6. `notFound()` - 143 edges
7. `Session` - 139 edges
8. `startServer()` - 116 edges
9. `fastify` - 109 edges
10. `parseWith()` - 106 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts

## Import Cycles
- None detected.

## Communities (282 total, 72 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (143): fakePython(), ON, removeProfile(), ReplyLinks, put(), service(), ServerErrorLog, TokenSavingService (+135 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (72): registry(), open(), AgentToolsDeps, fakePython(), ON, service(), dirs, chatLabel() (+64 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (99): ChatLimitsDialog(), Limits, Props, SteerDialog(), show(), Props, ConfirmDelete(), Props (+91 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (93): { global, chat }, AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer(), Props, TextBody() (+85 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (88): App(), Dialog, ChatHeader, Props, ChatTasks(), stop(), HeaderPopover(), Props (+80 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (97): autoCompactId(), autoCompactOptions(), STEPS, ChatPane(), Props, useReportViewing(), coarse(), Composer (+89 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (60): utf8Locale(), AgentCapabilities, AgentConfig, AgentRun, AgentSpec, RewindResult, UsageReading, ModeSource (+52 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (46): ChatCommandGate, gateOf(), ActiveBook, decrement(), buildSnapshot(), SnapshotInput, ChatOverloadSettings, GateWaiter (+38 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (49): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+41 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (34): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (55): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+47 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (70): Tool(), ToolProps, TreeTools(), FolderRow(), NoteRow(), PointMenu(), Props, ArchivedChats() (+62 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (52): AgentPairing, AskOutcome, Deps, node, other, setup(), Deps, TagPairing (+44 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (57): ChatParams, ChatParamsSchema, toConfigPatch(), quoteEvent(), DeckError, ErrorKind, forbidden(), invalid() (+49 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (27): ChatBook, bookWith(), turn(), ChatEdits, planRewind(), ChatSender, Deps, ChatSettings (+19 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (62): agentChatMode(), covers(), isSecretPath(), AgentTools, DeviceTools, OrchestrationDeps, OrchestrationTools, AgentMcpContext (+54 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (55): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+47 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (30): AgentSink, AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, Permission, AntigravitySession, antigravityPromptUsage() (+22 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (50): ApprovalsBadge(), ApprovalsPanel(), useApprovals, McpApproval(), MemoryApproval(), DevicesDialog(), NearbyList(), useNetwork (+42 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (32): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT (+24 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (48): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+40 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (28): PluginContext, PluginInstallResult, AGENT_GUIDE, agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand() (+20 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (39): RtkHooksDeps, Target, TARGETS, terminalIo, ProviderRegistry, chatSupport(), defaultChatHome(), runRtkCommand() (+31 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (55): ModePlates(), Attachments(), Props, ModelFooter(), OpenChatButton(), Props, show(), ChatInput (+47 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (15): guardedSink(), PermissionAnswer, ask(), AntigravityPermissions, AntigravityRun, ALWAYS_ASKS, AskOptions, ClaudePermissions (+7 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (27): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+19 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (40): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+32 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (16): AgentLauncher, setup(), LauncherDeps, launcherWith(), state, BriefingBook, BriefingSnapshot, BriefingStore (+8 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (5): ChildProcessCard, MainActivity, PhoneAccessCard, Cap, Ui

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (6): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig, start()

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (46): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, AgentGate, aiClientAuthorized(), hash, token (+38 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (25): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), seeded(), setup() (+17 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (43): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+35 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (47): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useChat() (+39 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (44): muse, grant, setup(), grant, setup(), agentOf(), grants, nodes (+36 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (30): IdleTimer, CodexAppServerApproval, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn() (+22 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (38): MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, treeKey(), briefingUsed() (+30 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (16): LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, applyMemoryRequest(), SecretEnvWriter, FileLuaPluginStore (+8 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (44): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+36 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (6): ChatCompaction, Deps, ChatRuntime, ChatTuning, TuningDeps, McpReloadResult

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (22): UserInput, AppServer, codexApproval(), CodexAppServerConnection, config, connect(), FakeServer, spec() (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (40): LoginScreen(), submit(), Mode, runShell(), shellWaiting(), waiting, withShellOutput(), Message (+32 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (34): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, blocks, Rows() (+26 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (17): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+9 more)

### Community 44 - "Community 44"
Cohesion: 0.05
Nodes (7): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, SettingsActivity, ShareReceiverActivity, ChildProcessRestrictionTest

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (24): TailnetSelfCheck, DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps (+16 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (31): Props, FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host (+23 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (26): MIN_AUDIO_BYTES, unavailable(), VoiceStatus, HttpPhoneBridge, phoneFromEnv(), Asset, MODEL, MODEL_FILE (+18 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+14 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+4 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (9): SinkHost, FactoryDeps, Runtime, sessionRetry(), UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore (+1 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (23): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, WorkspaceService (+15 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (16): ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatPage (+8 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (17): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+9 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (25): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+17 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 59 - "Community 59"
Cohesion: 0.13
Nodes (31): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+23 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (18): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+10 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (18): ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, fold(), foldMapped(), matchesQuery() (+10 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (12): agentMemory(), folderAt(), own(), MemoryFolderActions, defined(), MemoryNoteActions, MemoryDeps, MemoryService (+4 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (23): startPluginLogin(), killTree(), codexGuide(), resolveCodex(), compactCodex(), codexDriver, codexLimits(), codexUsage() (+15 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (11): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+3 more)

### Community 65 - "Community 65"
Cohesion: 0.14
Nodes (27): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+19 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (14): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), ProfileStorePort, HISTORY, profileBundles(), device() (+6 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (13): signalBody(), Deps, Subscriptions, subscriptionView(), Subscription, SubscriptionAction, SubscriptionActor, SubscriptionStore (+5 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (12): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (23): script, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), BUILTIN_PLUGIN_ROOT, bundledManifests() (+15 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (38): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.358, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+30 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (20): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell() (+12 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (11): IntegrationChatStore, SqlFile, SqliteIntegrationChatStore, Props, GENERAL_CHAT_TITLE, INTEGRATION_LABEL, IntegrationChat, IntegrationChatSchema (+3 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (20): deliverUrl(), Request, checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody() (+12 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (12): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link() (+4 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (20): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+12 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (33): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (29): NoteHeader, NoteHeaderSchema, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ActiveIntegration (+21 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (7): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (34): playwright-core@^1.64.1, dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16 (+26 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (13): SessionDirectory, ChatSessions, newSession(), Origin, withSharedCwd(), Deps, FakeStore, TreeRow (+5 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (8): MessageQueue, Queued, QueueStore, FileQueueStore, MemoryQueueStore, QueuedMessage, ChatOrigin, ChatOriginSchema

### Community 87 - "Community 87"
Cohesion: 0.09
Nodes (16): setup(), exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), conflict() (+8 more)

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (15): BoardDeps, Entry, TaskBoard, TasksState, NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, Task (+7 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (25): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompactSchema, ChatConfigSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, QueuedMessageSchema (+17 more)

### Community 90 - "Community 90"
Cohesion: 0.10
Nodes (13): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), clip(), header() (+5 more)

### Community 91 - "Community 91"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (7): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, opencodeModels()

### Community 94 - "Community 94"
Cohesion: 0.15
Nodes (5): SessionEdits, size(), withMeta(), SessionRegistry, META_LIMITS

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (13): FilesPort, RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES (+5 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (20): ChatService, shorten(), toInfo(), app(), apps, chatRoutes(), idOf(), IdParams (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (10): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock(), Options (+2 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (15): runSetup(), PluginRuntime, collectEntries(), walk(), zipStream(), inspectPluginArchive(), PluginArchive, exportPlugin() (+7 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (17): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), networks, text() (+9 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (3): appendLog(), PastExits, PhoneStatus

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (16): RemoteControlService, AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (14): addProfile(), ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues(), usage() (+6 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (9): engine(), go(), make(), shot(), BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl() (+1 more)

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (12): McpOAuthTokenExchange, McpOAuthState, mcpOAuthTokens(), TokenResponseSchema, CodeFlowSchema, DeviceFlowSchema, McpOAuthRecord, McpOAuthRecordSchema (+4 more)

### Community 114 - "Community 114"
Cohesion: 0.19
Nodes (12): isSafeMcpOAuthUrl(), ClientResponseSchema, McpOAuthClientRegistration, McpOAuthCodeFlow, AuthorizationMetadataSchema, discoverMcpOAuth(), McpAuthorizationServerMetadata, McpOAuthDiscoveryResult (+4 more)

### Community 115 - "Community 115"
Cohesion: 0.12
Nodes (10): setup(), WebhookService, WebhookServiceDeps, WebhookPayloadSchema, WebhookSettings, WebhookStatus, WebhookStatusSchema, WebhookTestResultSchema (+2 more)

### Community 116 - "Community 116"
Cohesion: 0.24
Nodes (18): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+10 more)

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (6): electron-updater@^6.7.3, ActivityMonitor, ReleaseUpdater, WindowController, electron, electron-updater

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (4): asBadRequest(), BrowserPages, BrowserService, PageInfo

### Community 122 - "Community 122"
Cohesion: 0.18
Nodes (3): Deps, IntegrationChats, open()

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (10): RemoteControlDeps, stripAnsi(), RemoteControlLauncher, RemoteControlProcess, RemoteControlStore, RemoteControlTarget, BLOCKED, ClaudeRemoteLauncher (+2 more)

### Community 124 - "Community 124"
Cohesion: 0.16
Nodes (7): CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml(), CodexMcpConfig

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (6): McpServers, toSdk(), Props, Props, McpServer, McpServerView

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (6): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess

### Community 128 - "Community 128"
Cohesion: 0.19
Nodes (3): ClockDays, PhoneClock, ClockDaysTest

### Community 130 - "Community 130"
Cohesion: 0.16
Nodes (9): Deps, RESERVED, SeenClients, SeenClientStore, CLIENT_NAME_HEADER, DEFAULT_CLIENT_NAME, SEEN_CLIENT_LIMITS, SeenClient (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (18): AgentKindSchema, CreateProfileBodySchema, isHttpUrl(), ProfileBundleSchema, RenameProfileBodySchema, SetProfileSecretBodySchema, template, ImportTemplateBodySchema (+10 more)

### Community 133 - "Community 133"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 138 - "Community 138"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 139 - "Community 139"
Cohesion: 0.14
Nodes (4): AndroidUpdateManifest, ExitReport, AndroidUpdateManifestTest, ExitReportTest

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (10): UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START, NONE (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (14): duet, owner, signal, copy(), integrationPrompt(), tailnetSetup, INTEGRATION_GUIDE, CHAT_EVENTS (+6 more)

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 143 - "Community 143"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 144 - "Community 144"
Cohesion: 0.25
Nodes (10): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), useOtpSetup() (+2 more)

### Community 145 - "Community 145"
Cohesion: 0.19
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 146 - "Community 146"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 152 - "Community 152"
Cohesion: 0.16
Nodes (5): opencode, LoginKind, setup(), FakeChild, service()

### Community 153 - "Community 153"
Cohesion: 0.19
Nodes (5): ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 154 - "Community 154"
Cohesion: 0.17
Nodes (14): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+6 more)

### Community 155 - "Community 155"
Cohesion: 0.20
Nodes (6): antigravityLimits(), parseAntigravityUsage(), slug(), antigravityAuth(), AntigravityRpc, Pending

### Community 156 - "Community 156"
Cohesion: 0.14
Nodes (16): LoginBody, LoginFailure, ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus, AuthStatusSchema, ChangePasswordBody (+8 more)

### Community 157 - "Community 157"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 158 - "Community 158"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 159 - "Community 159"
Cohesion: 0.19
Nodes (4): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 160 - "Community 160"
Cohesion: 0.20
Nodes (3): MemoryEmbedder, reject(), RESPONSE

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (11): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), submit() (+3 more)

### Community 162 - "Community 162"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 164 - "Community 164"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 165 - "Community 165"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 167 - "Community 167"
Cohesion: 0.24
Nodes (12): call(), Env, csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck (+4 more)

### Community 168 - "Community 168"
Cohesion: 0.21
Nodes (7): RULES, scopeOfRoute(), apkPath(), isApkPath(), aiClientScope(), installApkRoute(), app()

### Community 170 - "Community 170"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 171 - "Community 171"
Cohesion: 0.29
Nodes (9): readEnv(), HELP, exists(), installSlashCommands(), execute(), run(), show(), SLASH_FILES (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.16
Nodes (4): Active, LoginChild, Props, SignInFlow

### Community 177 - "Community 177"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 181 - "Community 181"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 182 - "Community 182"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 184 - "Community 184"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 185 - "Community 185"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 186 - "Community 186"
Cohesion: 0.22
Nodes (5): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AuthCli, SignInMethod

### Community 187 - "Community 187"
Cohesion: 0.18
Nodes (8): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatus, TokenSavingStatusSchema

### Community 188 - "Community 188"
Cohesion: 0.23
Nodes (8): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 189 - "Community 189"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 190 - "Community 190"
Cohesion: 0.29
Nodes (8): cutText(), messagesOf(), pageChat(), PagedMessage, events, reply(), user(), toMessage()

### Community 191 - "Community 191"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 192 - "Community 192"
Cohesion: 0.23
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 193 - "Community 193"
Cohesion: 0.35
Nodes (3): ChatEventHub, Deps, ChatSignal

### Community 194 - "Community 194"
Cohesion: 0.23
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 196 - "Community 196"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 199 - "Community 199"
Cohesion: 0.38
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 200 - "Community 200"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 201 - "Community 201"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 202 - "Community 202"
Cohesion: 0.31
Nodes (3): JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 203 - "Community 203"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 204 - "Community 204"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 206 - "Community 206"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 208 - "Community 208"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 209 - "Community 209"
Cohesion: 0.31
Nodes (3): AutoCompactTrigger, DECK_MANAGED, Turn

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (3): HelperOutput, HelperTerminal, aiClientLogRoute()

### Community 212 - "Community 212"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 214 - "Community 214"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 215 - "Community 215"
Cohesion: 0.39
Nodes (6): Command, option(), phoneCommand(), phoneHelp(), show(), formatPhoneStorageAccess()

### Community 218 - "Community 218"
Cohesion: 0.33
Nodes (6): Props, Suggestion, mentionMatches(), useMentions(), onKey(), pick()

### Community 219 - "Community 219"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 220 - "Community 220"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 221 - "Community 221"
Cohesion: 0.46
Nodes (6): command(), fail(), ok(), parseArgs(), Parsed, parseWifi()

### Community 222 - "Community 222"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 225 - "Community 225"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 226 - "Community 226"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 230 - "Community 230"
Cohesion: 0.52
Nodes (5): mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 231 - "Community 231"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (6): FsDirs, FsDirSchema, SetDefaultModelBodySchema, SignInInputBodySchema, SignInMethodSchema, StartSignInBodySchema

### Community 239 - "Community 239"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 242 - "Community 242"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 249 - "Community 249"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 252 - "Community 252"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 253 - "Community 253"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 254 - "Community 254"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 259 - "Community 259"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `DOWNLOAD`, `LAUNCH_INSTALLER`, `OPEN_PERMISSION`, `AUTO_START`, `NONE` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2218 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **72 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 72`, `Community 74`, `Community 75`, `Community 76`, `Community 79`, `Community 87`, `Community 89`, `Community 90`, `Community 92`, `Community 97`, `Community 98`, `Community 104`, `Community 105`, `Community 112`, `Community 116`, `Community 117`, `Community 124`, `Community 131`, `Community 137`, `Community 138`, `Community 141`, `Community 142`, `Community 146`, `Community 148`, `Community 152`, `Community 153`, `Community 154`, `Community 155`, `Community 158`, `Community 159`, `Community 161`, `Community 163`, `Community 165`, `Community 166`, `Community 167`, `Community 168`, `Community 170`, `Community 171`, `Community 177`, `Community 179`, `Community 180`, `Community 181`, `Community 182`, `Community 187`, `Community 188`, `Community 189`, `Community 190`, `Community 191`, `Community 192`, `Community 198`, `Community 199`, `Community 204`, `Community 209`, `Community 211`, `Community 212`, `Community 214`, `Community 215`, `Community 219`, `Community 220`, `Community 221`, `Community 224`, `Community 225`, `Community 226`, `Community 230`, `Community 231`, `Community 236`, `Community 239`, `Community 242`, `Community 247`, `Community 252`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **What connects `DOWNLOAD`, `LAUNCH_INSTALLER`, `OPEN_PERMISSION` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.025409373235460192 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 2` to `Community 3`, `Community 4`, `Community 5`, `Community 11`, `Community 144`, `Community 16`, `Community 18`, `Community 20`, `Community 23`, `Community 161`, `Community 33`, `Community 163`, `Community 36`, `Community 41`, `Community 42`, `Community 47`, `Community 181`, `Community 56`, `Community 199`, `Community 205`, `Community 116`, `Community 249`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02118863049095607 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.025212328401260618 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.026275007044237814 - nodes in this community are weakly interconnected._