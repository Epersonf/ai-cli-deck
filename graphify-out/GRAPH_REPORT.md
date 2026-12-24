# Graph Report - ai-cli-deck  (2026-12-24)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8577 nodes · 24840 edges · 280 communities (199 shown, 81 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1277 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e1fd4d4`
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
- Community 278

## God Nodes (most connected - your core abstractions)
1. `vitest` - 423 edges
2. `useT()` - 296 edges
3. `react` - 187 edges
4. `Container` - 143 edges
5. `invalid()` - 139 edges
6. `Session` - 134 edges
7. `notFound()` - 129 edges
8. `fastify` - 99 edges
9. `parseWith()` - 98 edges
10. `createHarness()` - 96 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts

## Import Cycles
- None detected.

## Communities (280 total, 81 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (53): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, chatReplay(), Origin, events (+45 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (126): fakePython(), ON, toInfo(), ReplyLinks, put(), service(), TokenSavingService, checkWav() (+118 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (57): ON, chatLabel(), HelperLog, HELPER_PATTERNS, processCount(), ExternalCommandRunner, ExternalRuntimeEvent, ExternalRuntimeEvents (+49 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (95): ChatHeader, ChatPane(), Props, useReportViewing(), ChatTasks(), stop(), coarse(), Composer (+87 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (56): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifierDeps, ApprovalDeps (+48 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (63): AgentPairing, AskOutcome, Deps, node, other, setup(), Deps, TagPairing (+55 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (77): ApprovalsBadge(), ApprovalsPanel(), useApprovals, onActivity(), SecretRequestDialog(), answer(), cancel(), submit() (+69 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (66): ChatLimitsDialog(), Limits, Permission, Question, QuestionCard(), answerOf(), skip(), submit() (+58 more)

### Community 8 - "Community 8"
Cohesion: 0.06
Nodes (41): isAuthFailure(), markAuth(), locate(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder (+33 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (34): ChatCommandGate, gateOf(), celsius(), fs, hostTemperatureC(), SensorFs, ActiveBook, decrement() (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (57): agentMetaTools(), internal(), AgentDeps, agentSkillTools(), AgentTools, apkPath(), DEVICE_ACTIONS, DeviceAction (+49 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (65): ChatParams, ChatParamsSchema, toConfigPatch(), PortRange, agentChatMode(), covers(), isSecretPath(), DeckError (+57 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (56): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+48 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (58): ClientRateLimiter, LoginThrottle, Window, RULES, scopeOfRoute(), digest(), safeEqual(), machinePath() (+50 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (66): ModePlates(), Attachments(), Props, Attachment, MessageOrigin, AndroidBridge, downloadImage(), ImageCard() (+58 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (48): ConfirmDelete(), Props, ExplorerOptions(), Props, isTop(), norm(), parentOf(), parts() (+40 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (23): SessionDirectory, ChatActionsDeps, existingDir(), newSession(), Origin, recoverDirectory(), SessionEdits, SessionManager (+15 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (55): ComposerRow(), MicButton(), recordable(), ModelDropdown(), choose(), ModeModelBar(), OptionsToggle(), RISKY (+47 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (27): resolveCwd(), LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, applyMemoryRequest(), PendingSecret (+19 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (44): TitlesState, useChatTitles, chatTree(), walk(), list, of(), show(), TreeRow (+36 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (29): key, setup(), Ask, PairingFlow, Open, PairingRequests, setup(), merge() (+21 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (39): launcherWith(), state, ModeSource, ChatSupport, AgentSetup, Provider, chatSupport(), defaultChatHome() (+31 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (23): AgentConfig, UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect(), FakeServer (+15 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (36): TailnetSelfCheck, viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+28 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (34): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceService, FilesPort (+26 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (43): guardedSink(), AgentSink, isAuthLine(), providerRetry(), now, retryClock(), at(), Json (+35 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (42): MemoryApproval(), RemoteBadge(), ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage() (+34 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (39): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+31 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (29): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+21 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (32): AgentSpec, UsageReading, fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window (+24 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (41): MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, treeKey(), briefingUsed() (+33 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (19): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+11 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (12): AgentRun, PermissionAnswer, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup(), Waiting (+4 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (34): App(), Dialog, openProfile(), LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications() (+26 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (38): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+30 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (6): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack, HomeWidgets

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (4): ChildProcessCard, PhoneAccessCard, SettingsActivity, Ui

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (23): InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+15 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (34): { global, chat }, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, chat() (+26 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (12): ChatCompaction, Deps, AgentCapabilities, RewindResult, ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter (+4 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (14): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+6 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (22): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, HISTORY (+14 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (29): ChatOverloadSettings, isWithin(), stricter(), Limit, Actor, OverloadConfig, OverloadFile, OVERLOAD_LIMITS (+21 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (30): runSetup(), PluginRuntime, script, collectEntries(), walk(), zipStream(), inspectPluginArchive(), PluginArchive (+22 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (22): killTree(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), isProot(), SANDBOX (+14 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (14): agentMemory(), folderAt(), own(), memoryBriefing(), MemoryFolderActions, defined(), MemoryNoteActions, MemorySource (+6 more)

### Community 49 - "Community 49"
Cohesion: 0.06
Nodes (5): BundledBinaryIntegrity, Env, Installer, PersistentDeckConfig, BundledBinaryIntegrityTest

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (20): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, TaskService, setupTasks() (+12 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (24): ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, SqliteExternalExecAudit, agentSecretTools(), SecretDestination, ExternalExecRouteDeps, externalExecRoutes() (+16 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (35): AUTH_MARKER, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem(), itemType (+27 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, appendLog(), DeckNotification, DeckService, PastExits

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (19): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+11 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (17): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+9 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (24): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+16 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (14): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link() (+6 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (24): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+16 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (24): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, BackWindow, handlers, useAndroidBack(), sessionRange() (+16 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (26): AuthBanner(), Props, FlowStepper(), copy(), button(), calls, click(), host (+18 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (12): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 66 - "Community 66"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 68 - "Community 68"
Cohesion: 0.14
Nodes (12): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, BUILTIN_IDS (+4 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (23): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+15 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (13): ApprovalNotifier, Pending, buttons(), request, setup(), tokenOf(), ApprovalService, worktreePathFor() (+5 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (13): createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema (+5 more)

### Community 72 - "Community 72"
Cohesion: 0.07
Nodes (31): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateProfileBodySchema, isHttpUrl(), ProfileBundleSchema, ProfileSchema (+23 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 74 - "Community 74"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 76 - "Community 76"
Cohesion: 0.14
Nodes (25): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+17 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (5): SecureLink, Head, Mux, StreamHandler, FakeLink

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (24): runShell(), shellWaiting(), waiting, withShellOutput(), install(), StatusSchema, API_BASE, ApiError (+16 more)

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (20): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+12 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.358, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 83 - "Community 83"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (8): AgentToolsService, service(), SkillCatalog, runRtkCommand(), tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (5): MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryMarkdownCodec, MemoryTree

### Community 87 - "Community 87"
Cohesion: 0.10
Nodes (6): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NetworkStatus

### Community 88 - "Community 88"
Cohesion: 0.15
Nodes (18): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), SecretView() (+10 more)

### Community 89 - "Community 89"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (18): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+10 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (13): battery(), device(), notify(), start(), audit(), basic(), fail(), handle() (+5 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (13): invalid(), Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, agentChatTools() (+5 more)

### Community 98 - "Community 98"
Cohesion: 0.15
Nodes (17): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+9 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 101 - "Community 101"
Cohesion: 0.23
Nodes (24): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+16 more)

### Community 102 - "Community 102"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 103 - "Community 103"
Cohesion: 0.15
Nodes (16): ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, messagesOf(), fold(), foldMapped() (+8 more)

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (18): OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri() (+10 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (15): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, loadConfig(), mergeConfig(), Paths (+7 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (5): compactOpenCode(), OpenCodeConfig, OpenCodeRpc, Pending, OpenCodeSession

### Community 107 - "Community 107"
Cohesion: 0.16
Nodes (14): applyModes(), SavedModes, secretOf(), hasher, AuthSource, chooseAuthSource(), AuthMode, DEFAULT_PASSWORD (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, LoginSupport, service() (+1 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 110 - "Community 110"
Cohesion: 0.08
Nodes (23): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.14
Nodes (7): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), OpenChatBody

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (9): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), acquireWakeLock(), listen(), Props (+1 more)

### Community 113 - "Community 113"
Cohesion: 0.12
Nodes (6): MessageQueue, Queued, FileQueueStore, QueuedMessage, ChatOrigin, ChatOriginSchema

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 115 - "Community 115"
Cohesion: 0.09
Nodes (5): PluginAuthentication, PluginHooks, PluginInstallResult, LoginChild, PluginAuthMethod

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (14): peerIdOf(), rawOf(), SigningKey, signingKey(), SPKI, deck(), networks, Me (+6 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 121 - "Community 121"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 122 - "Community 122"
Cohesion: 0.12
Nodes (6): electron-updater@^6.7.3, ActivityMonitor, ReleaseUpdater, WindowController, electron, electron-updater

### Community 123 - "Community 123"
Cohesion: 0.14
Nodes (6): AntigravityRun, dirs, input(), runs, setup(), spec()

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (11): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver (+3 more)

### Community 127 - "Community 127"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 128 - "Community 128"
Cohesion: 0.14
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 129 - "Community 129"
Cohesion: 0.22
Nodes (14): LiveCode(), formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), CodeBar(), formatClock() (+6 more)

### Community 131 - "Community 131"
Cohesion: 0.20
Nodes (4): asBadRequest(), BrowserPages, BrowserService, PageInfo

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (13): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT, end (+5 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (8): ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatReader, ChatTurn, FakeChatReader, SessionChat

### Community 138 - "Community 138"
Cohesion: 0.16
Nodes (11): cutText(), ChatList, ListOptions, ChatPage, pageChat(), PagedMessage, events, reply() (+3 more)

### Community 139 - "Community 139"
Cohesion: 0.10
Nodes (5): retryPlan(), now, usage, ChatsState, ChatUsage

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
Cohesion: 0.13
Nodes (15): socketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), ApprovalDecisionSchema (+7 more)

### Community 144 - "Community 144"
Cohesion: 0.14
Nodes (4): AuthChange, AuthDeps, AuthService, make()

### Community 145 - "Community 145"
Cohesion: 0.16
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 146 - "Community 146"
Cohesion: 0.20
Nodes (5): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (7): PluginContext, antigravityModels(), parseAntigravityModels(), antigravityDriver, create(), binary(), setup()

### Community 149 - "Community 149"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 150 - "Community 150"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.13
Nodes (10): AgentToolsDeps, fakePython(), service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, fakePython() (+2 more)

### Community 152 - "Community 152"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (17): none, DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema (+9 more)

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 156 - "Community 156"
Cohesion: 0.17
Nodes (5): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, ChildProcessRestrictionTest

### Community 157 - "Community 157"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 158 - "Community 158"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 159 - "Community 159"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 160 - "Community 160"
Cohesion: 0.17
Nodes (3): RollbackPolicy, PhoneCapsTest, RollbackPolicyTest

### Community 161 - "Community 161"
Cohesion: 0.16
Nodes (4): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture()

### Community 163 - "Community 163"
Cohesion: 0.12
Nodes (13): chatApi, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema (+5 more)

### Community 166 - "Community 166"
Cohesion: 0.18
Nodes (6): MemoryStore, AuthStorePort, StoredAuth, JsonAuthStore, StoredAuthSchema, MemoryAuthStore

### Community 167 - "Community 167"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 169 - "Community 169"
Cohesion: 0.14
Nodes (3): CodexAppServerApproval, Pending, sinkFor()

### Community 172 - "Community 172"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 173 - "Community 173"
Cohesion: 0.16
Nodes (8): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingState, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 174 - "Community 174"
Cohesion: 0.24
Nodes (7): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 176 - "Community 176"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 178 - "Community 178"
Cohesion: 0.26
Nodes (8): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 183 - "Community 183"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 184 - "Community 184"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 185 - "Community 185"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 187 - "Community 187"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 190 - "Community 190"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 191 - "Community 191"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.18
Nodes (10): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema (+2 more)

### Community 194 - "Community 194"
Cohesion: 0.22
Nodes (8): NoteHeader, NoteHeaderSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 195 - "Community 195"
Cohesion: 0.29
Nodes (4): connect(), fakeDeck(), session, text()

### Community 196 - "Community 196"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 200 - "Community 200"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 201 - "Community 201"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (3): HelperOutput, HelperTerminal, aiClientLogRoute()

### Community 204 - "Community 204"
Cohesion: 0.33
Nodes (6): clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 205 - "Community 205"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 206 - "Community 206"
Cohesion: 0.31
Nodes (9): submit(), submit(), PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+1 more)

### Community 208 - "Community 208"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 209 - "Community 209"
Cohesion: 0.44
Nodes (6): KeyForm(), Disclosure(), FieldRow(), InlineField(), EyeIcon(), EyeOffIcon()

### Community 210 - "Community 210"
Cohesion: 0.25
Nodes (6): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor()

### Community 211 - "Community 211"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 212 - "Community 212"
Cohesion: 0.36
Nodes (6): ExternalShellOptions, killTree(), retain(), runExternalShell(), options, ExecResult

### Community 215 - "Community 215"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 216 - "Community 216"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 218 - "Community 218"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 219 - "Community 219"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 223 - "Community 223"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 224 - "Community 224"
Cohesion: 0.43
Nodes (3): copy(), integrationPrompt(), tailnetSetup

### Community 229 - "Community 229"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 235 - "Community 235"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 241 - "Community 241"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 247 - "Community 247"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 248 - "Community 248"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 249 - "Community 249"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 251 - "Community 251"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 256 - "Community 256"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `HIGH` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2119 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **81 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 28` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 42`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 52`, `Community 53`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 65`, `Community 68`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 76`, `Community 77`, `Community 78`, `Community 79`, `Community 83`, `Community 88`, `Community 89`, `Community 90`, `Community 98`, `Community 103`, `Community 104`, `Community 105`, `Community 107`, `Community 108`, `Community 109`, `Community 112`, `Community 117`, `Community 118`, `Community 123`, `Community 124`, `Community 128`, `Community 129`, `Community 136`, `Community 138`, `Community 139`, `Community 140`, `Community 142`, `Community 145`, `Community 146`, `Community 148`, `Community 152`, `Community 154`, `Community 158`, `Community 161`, `Community 162`, `Community 167`, `Community 169`, `Community 173`, `Community 174`, `Community 177`, `Community 178`, `Community 181`, `Community 183`, `Community 184`, `Community 185`, `Community 186`, `Community 189`, `Community 193`, `Community 195`, `Community 203`, `Community 204`, `Community 205`, `Community 208`, `Community 210`, `Community 212`, `Community 215`, `Community 216`, `Community 218`, `Community 219`, `Community 223`, `Community 224`, `Community 229`, `Community 230`, `Community 235`, `Community 238`, `Community 239`, `Community 242`, `Community 243`, `Community 247`, `Community 254`, `Community 257`, `Community 258`, `Community 259`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.023846842812360054 - nodes in this community are weakly interconnected._
- **Why does `createAgentTools()` connect `Community 59` to `Community 97`, `Community 1`, `Community 10`, `Community 110`, `Community 48`, `Community 18`, `Community 52`, `Community 28`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.029701535786728486 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 7` to `Community 129`, `Community 3`, `Community 6`, `Community 12`, `Community 14`, `Community 15`, `Community 17`, `Community 19`, `Community 26`, `Community 27`, `Community 30`, `Community 33`, `Community 40`, `Community 50`, `Community 62`, `Community 63`, `Community 69`, `Community 206`, `Community 79`, `Community 209`, `Community 88`, `Community 217`, `Community 89`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02473165526332308 - nodes in this community are weakly interconnected._