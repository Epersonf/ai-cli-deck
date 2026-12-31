# Graph Report - ai-cli-deck-listeners  (2026-12-31)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9386 nodes · 27552 edges · 307 communities (233 shown, 74 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1445 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `229bfe08`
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
- Community 285
- Community 286
- Community 287
- Community 288
- Community 289
- Community 305

## God Nodes (most connected - your core abstractions)
1. `vitest` - 464 edges
2. `useT()` - 324 edges
3. `react` - 208 edges
4. `invalid()` - 166 edges
5. `Container` - 162 edges
6. `notFound()` - 152 edges
7. `Session` - 136 edges
8. `startServer()` - 117 edges
9. `fastify` - 111 edges
10. `parseWith()` - 108 edges

## Surprising Connections (you probably didn't know these)
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts

## Import Cycles
- None detected.

## Communities (307 total, 74 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (78): { global, chat }, AndroidBridge, downloadImage(), ImageCard(), Props, ImportDialog(), branch(), flip() (+70 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (86): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+78 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (83): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, BackWindow, handlers, useAndroidBack(), View (+75 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (34): ChatBook, ChatCommandGate, ChatEdits, ChatSender, Deps, ChatSettings, RunState, chatSink() (+26 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (84): ChatHeader, Props, ChatPane(), Props, useReportViewing(), EMPTY, useChat(), useChats (+76 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (36): SessionDirectory, ChatActionsDeps, existingDir(), resolveCwd(), newSession(), Origin, ChatFinder, ChatFinderDeps (+28 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (35): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+27 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (37): AgentToolsDeps, fakePython(), ON, service(), dirs, dirs, processCount(), ExternalRuntimeEvent (+29 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (74): fakePython(), ON, nodeOf(), agentPairingRoutes(), confirm(), agentTagRoutes(), ApproveBody, TagParams (+66 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (63): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+55 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (26): RoutineChats, routineHeader(), RoutineInput, Deps, RoutineScheduler, EVERY_HALF_HOUR, Deps, RoutineService (+18 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (61): toInfo(), ServerErrorLog, grant, setup(), grant, setup(), agentOf(), grants (+53 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (25): walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT (+17 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (41): cutText(), ChatList, ChatSummary, DeepFound, DeepList, ListOptions, ChatOrchestration, ChatOrchestrationDeps (+33 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (45): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events (+37 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (27): Activity, ActivityTracker, clip(), summaryOf(), setup(), bookWith(), turn(), MessageQueue (+19 more)

### Community 16 - "Community 16"
Cohesion: 0.08
Nodes (31): AgentSink, ask(), AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions, Permission, antigravityPromptUsage() (+23 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (51): copy(), ChatLimitsDialog(), Limits, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+43 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (44): ReplyLinks, put(), PendingSecret, SecretBroker, StorageInspector, ProviderStatusInfo, Container, AgentGate (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (46): ApprovalsBadge(), ApprovalsPanel(), useApprovals, McpApproval(), MemoryApproval(), AGENT_SCOPES, AgentPairing, AgentScope (+38 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (22): Deps, IntegrationChats, muse, IntegrationChatStore, mentionsIn(), SqlFile, SqliteIntegrationChatStore, SqliteRoutineStore (+14 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (48): openProfile(), FocusState, useMessageFocus, Props, ChatTarget, IntegrationRow(), remove(), save() (+40 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (39): App(), Dialog, retryPending(), messageTime(), AppBridge, DeckWindow, useChatNotifications(), UserMessage() (+31 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (46): RoutineToolOperations, agentSecretTools(), SecretDestination, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape (+38 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (29): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), exportTemplate(), indent() (+21 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (31): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), Mux, StreamHandler (+23 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (29): key, setup(), Ask, PairingFlow, Open, PairingRequests, setup(), merge() (+21 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (4): ChildProcessCard, PhoneAccessCard, SettingsActivity, Ui

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (49): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+41 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (27): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+19 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (45): LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope(), markClientRequest() (+37 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (52): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+44 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (21): LuaPlugins, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, defaultShell(), Env, pathKey(), prependToPath() (+13 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (42): quoteEvent(), agentChatMode(), covers(), isSecretPath(), ErrorKind, forbidden(), STATUS, folderAllowed() (+34 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (38): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+30 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (45): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+37 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (32): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, FilesPort, GitPort (+24 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (45): runSetup(), PluginRuntime, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+37 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (42): loadIdentity(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+34 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (25): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+17 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (40): Attachments(), Props, attachmentImageUrl(), EntryIcon(), KINDS, FlowStepper(), KeyForm(), button() (+32 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (18): UserInput, IdleTimer, CodexAppServerApproval, CodexAppServerConnection, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage() (+10 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (27): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+19 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (6): AgentRun, PermissionAnswer, AntigravityRun, GrokRun, OpenCodeRun, FakeRun

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (21): terminalIo, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin() (+13 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (30): AgentMemoryTools, MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree() (+22 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (39): AIClientConnection(), copyCurrentToken(), delayed(), reconnect(), refresh(), ClientStatus, LinkStatus, AIClientLogDialog() (+31 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (6): BundledBinaryIntegrity, DeckDiagnostics, Env, Installer, PastExits, PersistentDeckConfig

### Community 49 - "Community 49"
Cohesion: 0.06
Nodes (14): chatLabel(), startWakeSignal(), RemoteControlService, ProcUsageReader, createWebhook(), createAgentPort(), engine(), TemporaryFileCleaner (+6 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (30): RemoteBadge(), groupTitle(), IntegrationMessageList(), IntegrationPane(), sent, IntegrationSection(), chat, IntegrationState (+22 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (24): runInstallCommand(), tail(), env, node(), runRtkCommand(), dirs, withPlugin(), AsyncTtlCache (+16 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, MemoryRagService, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort (+4 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (4): ChatCompaction, Deps, ChatRuntime, McpReloadResult

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (10): agentMetaTools(), internal(), AgentDeps, agentSkillTools(), createAgentTools(), phone(), self(), shown() (+2 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (20): AppServer, codexApproval(), config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (35): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompactTrigger, DECK_MANAGED, Turn, AutoCompact, AutoCompactSchema, ImageInputSchema (+27 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (24): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, deck(), NetworkStore, DeckNameSchema, NearbyDeck (+16 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (15): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTimer, state (+7 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (26): FolderPicker(), Props, useDirs(), forkChoices(), list, ForkDialog(), ForkHost(), useFork (+18 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (7): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore, dirs

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (8): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneClock, PhoneInstall

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (25): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), TunnelResponse (+17 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (27): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+19 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (17): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, ModeSource, AgentSetup, PluginContext (+9 more)

### Community 68 - "Community 68"
Cohesion: 0.08
Nodes (15): fakeQuery(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), spec, ClaudeUsageAnswer (+7 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (14): SinkHost, UsageHistoryStore, Cache, UsageMeter, UsageReading, TurnUsage, TurnUsageSchema, UsageCache (+6 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (11): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, decoder, TaskService (+3 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (22): ChatParams, ChatParamsSchema, toConfigPatch(), invalid(), Entry, isFolder(), listDirs(), resolveInput() (+14 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (28): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), cache (+20 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (20): deliverUrl(), Request, Deps, checkTarget(), internalV4(), inV4(), isInternalAddress(), Post (+12 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (21): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+13 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (23): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, MachinePort, ExternalShellOptions, killTree(), retain(), runExternalShell() (+15 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (9): guardedSink(), antigravityLimits(), parseAntigravityUsage(), slug(), antigravityAuth(), AntigravityConfig, AntigravityRpc, Pending (+1 more)

### Community 78 - "Community 78"
Cohesion: 0.12
Nodes (26): SnapshotInput, isWithin(), stricter(), Limit, Actor, OVERLOAD_LIMITS, OverloadSettings, ceiling() (+18 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (14): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, newFileDiff() (+6 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (12): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link() (+4 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (24): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), RISKY, BarState (+16 more)

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (20): WorkspaceService, ByteRange, parseRange(), aiClientApiRoutes(), aiClientWorkspaceRoutes(), FileQuery, IdParams, TreeQuery (+12 more)

### Community 85 - "Community 85"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.11
Nodes (8): create(), binary(), deepseekCredits(), create(), create(), binary(), create(), command()

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (24): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+16 more)

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 89 - "Community 89"
Cohesion: 0.15
Nodes (23): RetryBanner(), action(), host, show(), state, CacheDetails(), HistoryDetails(), band() (+15 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 91 - "Community 91"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.358, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (18): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+10 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (10): BrowserPages, engine(), go(), make(), shot(), BrowserEngine, BrowserInput, BrowserStatus (+2 more)

### Community 94 - "Community 94"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (10): InputChannel, claudeUserMessage(), ALWAYS_ASKS, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup() (+2 more)

### Community 96 - "Community 96"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 97 - "Community 97"
Cohesion: 0.10
Nodes (11): setup(), WebhookService, WebhookServiceDeps, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema, WebhookStatus, WebhookStatusSchema (+3 more)

### Community 98 - "Community 98"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 99 - "Community 99"
Cohesion: 0.14
Nodes (7): ChatObserverSubscriptions, Deps, Subscriptions, subscriptionView(), Subscription, SubscriptionActor, open()

### Community 100 - "Community 100"
Cohesion: 0.11
Nodes (16): sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir(), claudeRewind() (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (7): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, opencodeModels()

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (13): battery(), device(), notify(), start(), audit(), basic(), fail(), handle() (+5 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (9): setup(), launcherWith(), state, make(), claude, createBuiltin(), codex, createProviderRegistry() (+1 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 108 - "Community 108"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 110 - "Community 110"
Cohesion: 0.10
Nodes (12): MessageList(), Props, { rowRender }, OlderButton(), Props, show(), Options, Box() (+4 more)

### Community 111 - "Community 111"
Cohesion: 0.14
Nodes (12): Deps, RESERVED, SeenClients, registry(), open(), SeenClientStore, JsonSeenClientStore, CLIENT_NAME_HEADER (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.12
Nodes (11): RemoteControlDeps, stripAnsi(), RemoteControlLauncher, RemoteControlProcess, RemoteControlStore, RemoteControlTarget, BLOCKED, ClaudeRemoteLauncher (+3 more)

### Community 113 - "Community 113"
Cohesion: 0.12
Nodes (5): NetworkHooks, LinkPool, PairedWith, PairingAsk, PeerNode

### Community 114 - "Community 114"
Cohesion: 0.13
Nodes (10): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+2 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (17): clip(), itemEvents(), mapCodexLine(), resultOf(), TOOL_TYPES, toolOf(), CodexState, newCodexState() (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.16
Nodes (19): OpenChatButton(), show(), Permission, PermissionCard(), EditView(), Tool, ToolCard(), asRecord() (+11 more)

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 119 - "Community 119"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 120 - "Community 120"
Cohesion: 0.10
Nodes (21): mcpBody(), McpForm, parseArgs(), parsePairs(), ApprovalDecisionSchema, ApprovalStatus, ApprovalStatusSchema, ActiveIntegration (+13 more)

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (4): gateOf(), HostLoad, turn(), ThermalExecutionGate

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (4): SignInFlows, SignInService, createSignIn(), SignInFlow

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (14): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+6 more)

### Community 124 - "Community 124"
Cohesion: 0.12
Nodes (6): GraphifyInstaller, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 125 - "Community 125"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 127 - "Community 127"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (6): electron-updater@^6.7.3, ActivityMonitor, ReleaseUpdater, WindowController, electron, electron-updater

### Community 129 - "Community 129"
Cohesion: 0.14
Nodes (9): AgentCapabilities, RewindResult, openLongChat(), turn(), FakeAgentPort, FakeChatLog, FakeProcessPort, FakeChatFiles (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.18
Nodes (7): McpOAuthRefresh, McpOAuthTokenExchange, McpOAuthState, mcpOAuthTokens(), TokenResponseSchema, McpOAuthRecord, MemoryMcpOAuthStore

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (6): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (9): PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, PortAllocator, PortRange, DeckError, unavailable(), WrongPasswordError, HttpPhoneBridge (+1 more)

### Community 141 - "Community 141"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 142 - "Community 142"
Cohesion: 0.15
Nodes (6): agentMemory(), folderAt(), own(), Props, MemoryState, MemoryScope

### Community 143 - "Community 143"
Cohesion: 0.21
Nodes (4): AgentPairing, Deps, AgentAsk, setup()

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 145 - "Community 145"
Cohesion: 0.16
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, tree, MemoryTree

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (8): RelatedMemory, MemoryBranch(), Props, NoteProps, FolderNode, RootNode, Props, MemoryEntry

### Community 147 - "Community 147"
Cohesion: 0.15
Nodes (6): ActiveBook, decrement(), buildSnapshot(), GateWaiter, nextLane(), readTemperature()

### Community 148 - "Community 148"
Cohesion: 0.20
Nodes (4): ChatOverloadSettings, OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (7): EligibilityInput, isEligible(), ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 150 - "Community 150"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 152 - "Community 152"
Cohesion: 0.14
Nodes (4): AndroidUpdateManifest, ClockDays, AndroidUpdateManifestTest, ClockDaysTest

### Community 153 - "Community 153"
Cohesion: 0.17
Nodes (3): RollbackPolicy, BundledBinaryIntegrityTest, RollbackPolicyTest

### Community 154 - "Community 154"
Cohesion: 0.16
Nodes (10): UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START, NONE (+2 more)

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (6): ClientRateLimiter, signalBody(), ChatSignal, SubscriptionAction, IntegrationSender, ChatEventName

### Community 156 - "Community 156"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 157 - "Community 157"
Cohesion: 0.10
Nodes (16): Params, ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, RelatedQuery (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.16
Nodes (10): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), SocketHandlers, parseClientMessage() (+2 more)

### Community 159 - "Community 159"
Cohesion: 0.19
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 161 - "Community 161"
Cohesion: 0.18
Nodes (6): AskOutcome, AgentAudit, AgentAuditEvent, AskLimiter, AskRefused, codeMatches()

### Community 162 - "Community 162"
Cohesion: 0.25
Nodes (8): isSafeMcpOAuthUrl(), AuthorizationMetadataSchema, discoverMcpOAuth(), McpAuthorizationServerMetadata, McpOAuthDiscoveryResult, DeviceResponseSchema, McpOAuthLoginResult, mcpOAuthResourceMetadataUrl()

### Community 163 - "Community 163"
Cohesion: 0.21
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 165 - "Community 165"
Cohesion: 0.17
Nodes (13): blocks, Rows(), MessageRow, Props, seconds(), Permission, Question, QuestionCard() (+5 more)

### Community 166 - "Community 166"
Cohesion: 0.17
Nodes (5): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, ChildProcessRestrictionTest

### Community 167 - "Community 167"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 168 - "Community 168"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 169 - "Community 169"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 170 - "Community 170"
Cohesion: 0.16
Nodes (8): RtkHooksDeps, Target, TARGETS, ProviderContext, AGENT_GUIDE, agentGuide(), antigravityDriver, codexGuide()

### Community 171 - "Community 171"
Cohesion: 0.18
Nodes (9): AGENT_SCOPES, scopeOfRoute(), AgentAccess, DENIED, signed(), tagged(), tagSetup(), AgentDecision (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.21
Nodes (14): applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), commandHooks(), enter(), input() (+6 more)

### Community 173 - "Community 173"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 174 - "Community 174"
Cohesion: 0.16
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneCapsTest

### Community 175 - "Community 175"
Cohesion: 0.19
Nodes (3): TagPairing, setup(), TailnetIdentity

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (7): Deps, laptop, vm, TagGrant, TagGrantStore, TagNode, TailnetNode

### Community 178 - "Community 178"
Cohesion: 0.28
Nodes (3): asBadRequest(), BrowserService, PageInfo

### Community 180 - "Community 180"
Cohesion: 0.23
Nodes (5): McpServers, mcpServerRoutes(), profile(), NameParams, Params

### Community 181 - "Community 181"
Cohesion: 0.21
Nodes (5): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 182 - "Community 182"
Cohesion: 0.23
Nodes (6): AgentScope, RULES, connect(), fakeDeck(), session, text()

### Community 183 - "Community 183"
Cohesion: 0.23
Nodes (7): codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml(), compactCodex(), CodexMcpConfig

### Community 184 - "Community 184"
Cohesion: 0.18
Nodes (3): appendLog(), ExitReport, ExitReportTest

### Community 187 - "Community 187"
Cohesion: 0.20
Nodes (6): AgentMemoryDeps, seeded(), setup(), setup(), fakeMemory(), FakeMemoryStore

### Community 188 - "Community 188"
Cohesion: 0.21
Nodes (5): skillBody(), SkillFiles, JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 189 - "Community 189"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 192 - "Community 192"
Cohesion: 0.21
Nodes (7): PasswordHash, createAuth(), JsonAuthStore, ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 193 - "Community 193"
Cohesion: 0.22
Nodes (9): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery, FinishedQuery (+1 more)

### Community 195 - "Community 195"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 198 - "Community 198"
Cohesion: 0.16
Nodes (8): PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 199 - "Community 199"
Cohesion: 0.19
Nodes (4): PlaywrightEngine, chatServices(), runGit(), workspaceServices()

### Community 202 - "Community 202"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 204 - "Community 204"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 206 - "Community 206"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 207 - "Community 207"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 208 - "Community 208"
Cohesion: 0.18
Nodes (5): duet, owner, signal, SubscriptionStore, SqliteSubscriptionStore

### Community 209 - "Community 209"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 210 - "Community 210"
Cohesion: 0.26
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 211 - "Community 211"
Cohesion: 0.17
Nodes (11): NoteHeader, NoteHeaderSchema, CreateMemoryBody, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema (+3 more)

### Community 212 - "Community 212"
Cohesion: 0.15
Nodes (8): SubscriptionsState, CHAT_EVENTS, CHAT_OBSERVER_GUIDE, ChatEventNameSchema, fields, SUBSCRIPTION_LIMITS, SubscriptionFieldsSchema, SubscriptionView

### Community 213 - "Community 213"
Cohesion: 0.23
Nodes (5): node, other, setup(), AgentGrant, GrantStore

### Community 214 - "Community 214"
Cohesion: 0.23
Nodes (7): ClientResponseSchema, CodeFlowSchema, DeviceFlowSchema, McpOAuthRecordSchema, OAuthClientSchema, OAuthMetadataSchema, OAuthTokensSchema

### Community 216 - "Community 216"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 217 - "Community 217"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 218 - "Community 218"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 221 - "Community 221"
Cohesion: 0.20
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 224 - "Community 224"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (6): Block, focusedBlock(), UserBlock, MessageFocus, Older, useFocusMessage()

### Community 226 - "Community 226"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 227 - "Community 227"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 228 - "Community 228"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 229 - "Community 229"
Cohesion: 0.18
Nodes (10): AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBody (+2 more)

### Community 230 - "Community 230"
Cohesion: 0.31
Nodes (3): PluginInfo, agentPluginTools(), requireService()

### Community 231 - "Community 231"
Cohesion: 0.36
Nodes (6): isAgentTag(), toAgentTag(), one(), readNode(), sameSecret(), good

### Community 232 - "Community 232"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 233 - "Community 233"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 234 - "Community 234"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 236 - "Community 236"
Cohesion: 0.33
Nodes (3): HelperOutput, HelperTerminal, aiClientLogRoute()

### Community 237 - "Community 237"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 238 - "Community 238"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 240 - "Community 240"
Cohesion: 0.42
Nodes (7): ToolGlyph(), SearchIcon(), TerminalIcon(), MessageIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 241 - "Community 241"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 242 - "Community 242"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 244 - "Community 244"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 245 - "Community 245"
Cohesion: 0.43
Nodes (4): McpOAuthClientRegistration, McpOAuthCodeFlow, McpOAuthFlow, McpOAuthStore

### Community 246 - "Community 246"
Cohesion: 0.29
Nodes (3): OtpRefused, active(), otpKit()

### Community 248 - "Community 248"
Cohesion: 0.32
Nodes (6): chatTree(), walk(), list, of(), show(), TreeRow

### Community 249 - "Community 249"
Cohesion: 0.36
Nodes (4): copy(), integrationPrompt(), tailnetSetup, SUBSCRIPTION_GUIDE

### Community 250 - "Community 250"
Cohesion: 0.32
Nodes (5): AUTH_PREFIX, authFailed(), isAuthText(), fold(), user

### Community 251 - "Community 251"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 254 - "Community 254"
Cohesion: 0.38
Nodes (4): Skill, skillList(), caveman, grill

### Community 258 - "Community 258"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 259 - "Community 259"
Cohesion: 0.33
Nodes (3): Props, Props, McpServerView

### Community 260 - "Community 260"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 264 - "Community 264"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 269 - "Community 269"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 274 - "Community 274"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 275 - "Community 275"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 276 - "Community 276"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 277 - "Community 277"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 279 - "Community 279"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 284 - "Community 284"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `DOWNLOAD`, `LAUNCH_INSTALLER`, `OPEN_PERMISSION`, `AUTO_START`, `NONE` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2313 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 29` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 43`, `Community 45`, `Community 46`, `Community 47`, `Community 50`, `Community 51`, `Community 53`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 71`, `Community 73`, `Community 74`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 80`, `Community 81`, `Community 82`, `Community 83`, `Community 84`, `Community 87`, `Community 89`, `Community 92`, `Community 93`, `Community 94`, `Community 95`, `Community 96`, `Community 100`, `Community 103`, `Community 110`, `Community 111`, `Community 114`, `Community 115`, `Community 116`, `Community 119`, `Community 120`, `Community 121`, `Community 123`, `Community 124`, `Community 125`, `Community 129`, `Community 132`, `Community 137`, `Community 144`, `Community 145`, `Community 147`, `Community 149`, `Community 150`, `Community 151`, `Community 155`, `Community 156`, `Community 158`, `Community 163`, `Community 165`, `Community 168`, `Community 169`, `Community 170`, `Community 171`, `Community 172`, `Community 176`, `Community 180`, `Community 182`, `Community 183`, `Community 187`, `Community 189`, `Community 193`, `Community 195`, `Community 198`, `Community 202`, `Community 207`, `Community 208`, `Community 210`, `Community 213`, `Community 216`, `Community 217`, `Community 218`, `Community 219`, `Community 224`, `Community 225`, `Community 226`, `Community 227`, `Community 231`, `Community 236`, `Community 237`, `Community 238`, `Community 241`, `Community 242`, `Community 246`, `Community 247`, `Community 248`, `Community 249`, `Community 250`, `Community 251`, `Community 254`, `Community 258`, `Community 260`, `Community 264`, `Community 270`, `Community 274`, `Community 275`, `Community 280`, `Community 282`, `Community 285`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `DOWNLOAD`, `LAUNCH_INSTALLER`, `OPEN_PERMISSION` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.022857142857142857 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 28` to `Community 0`, `Community 1`, `Community 2`, `Community 4`, `Community 9`, `Community 17`, `Community 19`, `Community 21`, `Community 22`, `Community 34`, `Community 165`, `Community 40`, `Community 47`, `Community 50`, `Community 61`, `Community 62`, `Community 66`, `Community 82`, `Community 89`, `Community 226`, `Community 110`, `Community 116`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.025720620842572064 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 5` to `Community 0`, `Community 129`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 13`, `Community 14`, `Community 15`, `Community 21`, `Community 23`, `Community 36`, `Community 39`, `Community 49`, `Community 58`, `Community 61`, `Community 63`, `Community 71`, `Community 199`, `Community 72`, `Community 80`, `Community 220`, `Community 223`, `Community 97`, `Community 248`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.028755663994423145 - nodes in this community are weakly interconnected._