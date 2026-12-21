# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7515 nodes · 21574 edges · 265 communities (191 shown, 74 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0cb23323`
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
- Community 225
- Community 226
- Community 227
- Community 229
- Community 243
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 342 edges
2. `useT()` - 268 edges
3. `react` - 167 edges
4. `Session` - 131 edges
5. `invalid()` - 128 edges
6. `Container` - 117 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `ChatEvent` - 91 edges
10. `createHarness()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts

## Import Cycles
- None detected.

## Communities (265 total, 74 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (81): App(), Dialog, openProfile(), ApprovalsBadge(), ApprovalsPanel(), useApprovals, LoginScreen(), Mode (+73 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (49): toInfo(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools() (+41 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (88): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+80 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (44): ChangesPanel(), Props, message(), useReview(), act(), ExplorerOptions(), Props, DEFAULT_PREFS (+36 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (85): MemoryApproval(), submit(), Props, SteerDialog(), show(), StopQueueDialog(), PairDialog(), ConfirmDelete() (+77 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (42): Attachments(), Props, coarse(), Composer, Props, host, Parent(), { rowRender } (+34 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (47): AccessView, ModePlates(), ChangeRow(), DiffView(), lineKind(), codeLetter(), AndroidBridge, downloadImage() (+39 more)

### Community 7 - "Community 7"
Cohesion: 0.09
Nodes (6): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), JsonModelStore

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (47): AgentToolsDeps, fakePython(), ON, service(), dirs, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS (+39 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (29): AgentConfig, AgentRun, AgentSpec, UserInput, IdleTimer, AppServer, CodexAppServerConnection, config (+21 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (31): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps (+23 more)

### Community 11 - "Community 11"
Cohesion: 0.12
Nodes (14): ChatBook, ChatEdits, ChatSender, ChatSettings, RunState, RetryPersistence, RuntimeDeps, TurnNotice (+6 more)

### Community 12 - "Community 12"
Cohesion: 0.12
Nodes (20): AutoCompactSchema, ChatConfigSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AssistantImageEventSchema, ChatEventSchema (+12 more)

### Community 13 - "Community 13"
Cohesion: 0.08
Nodes (20): SecureLink, Head, Mux, StreamHandler, FakeLink, text(), bridge(), PeerSocket (+12 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (18): Entry, ModelCatalog, setup(), FactoryDeps, CreateOptions, SessionManagerDeps, AccountLimit, AgentPort (+10 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (49): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+41 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (33): checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post (+25 more)

### Community 17 - "Community 17"
Cohesion: 0.16
Nodes (16): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+8 more)

### Community 18 - "Community 18"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 19 - "Community 19"
Cohesion: 0.09
Nodes (31): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (27): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession (+19 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (23): ShownCode, NetworkHooks, SocksAgent, dial(), TailnetRoute, answerQueries(), Beacon, broadcastTargets() (+15 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (13): chatReplay(), Origin, events, origin, Origin, replayPrompt(), RewindPlan, RewindRequest (+5 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (26): InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), ClaudeUsageAnswer, createClaudeDriver() (+18 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (43): LoginThrottle, Window, digest(), safeEqual(), SecurityOptions, aiClientAuthorized(), hash, token (+35 more)

### Community 25 - "Community 25"
Cohesion: 0.04
Nodes (36): isLoopback(), NetworkService, NetworkServiceDeps, key, setup(), Ask, PairingFlow, Open (+28 more)

### Community 27 - "Community 27"
Cohesion: 0.22
Nodes (13): AgentTools, registerBrowserTools(), connect(), buildMcpServer(), need(), registerMemoryTool(), pageItems(), pageText() (+5 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (19): GitReviewDeps, ChatFilesPort, GitReviewPort, ChatFiles, chatServices(), GitReviewCli, pathsOf(), RESTORE (+11 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (34): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, transcript(), useRunCommand() (+26 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (26): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+18 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (5): ChatRuntime, Deps, MemoryPrompt, ChatMessageOrigin, McpReloadResult

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (41): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+33 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (43): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery(), sink(), claude() (+35 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (23): runShell(), shellWaiting(), waiting, withShellOutput(), install(), chatApi, ApiError, errorBody() (+15 more)

### Community 35 - "Community 35"
Cohesion: 0.18
Nodes (15): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+7 more)

### Community 36 - "Community 36"
Cohesion: 0.11
Nodes (12): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+4 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (23): filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, FilesPort, RawFileEntry, WorktreePort, exitCodeOf() (+15 more)

### Community 38 - "Community 38"
Cohesion: 0.04
Nodes (37): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+29 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (23): AgentToolsService, service(), BrowserHarnessInstaller, fixture(), GraphifyInstaller, Skill, skillBody(), SkillCatalog (+15 more)

### Community 40 - "Community 40"
Cohesion: 0.11
Nodes (26): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+18 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (22): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+14 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (12): startPluginLogin(), killTree(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), isProot() (+4 more)

### Community 44 - "Community 44"
Cohesion: 0.13
Nodes (7): TestEmbedder, TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 46 - "Community 46"
Cohesion: 0.04
Nodes (30): DesktopUpdateService, Launch, PortAllocator, PortRange, DeckError, unavailable(), createAuth(), createOtp() (+22 more)

### Community 47 - "Community 47"
Cohesion: 0.11
Nodes (15): GitReviewService, aiClientApiRoutes(), aiClientChatRoutes(), CreateBody, DecisionBody, IdParams, MessageBody, app() (+7 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (13): newSession(), Origin, RuntimeFactory, SessionEdits, SessionManager, size(), withMeta(), Runtime (+5 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (18): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+10 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (24): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+16 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (11): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+3 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (5): agentSecretTools(), createAgentTools(), phone(), self(), shown()

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+24 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (18): guardedSink(), AgentSink, PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate() (+10 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (19): NoteHeader, NoteHeaderSchema, View, Props, MemoryRelations(), DRAG_TYPE, MemoryState, RootNode (+11 more)

### Community 58 - "Community 58"
Cohesion: 0.13
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 60 - "Community 60"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 61 - "Community 61"
Cohesion: 0.20
Nodes (9): setup(), many(), setup(), setup(), setup(), fakeSessions(), sessionOf(), chats (+1 more)

### Community 62 - "Community 62"
Cohesion: 0.03
Nodes (52): memoryBriefing(), Client, exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup() (+44 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (15): bookWith(), turn(), RewindResult, ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree() (+7 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 65 - "Community 65"
Cohesion: 0.21
Nodes (4): ExternalCommandRunner, ExternalExecAudit, ExternalExecAuditEntry, SqliteExternalExecAudit

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (10): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, tokenSavingWiring(), JsonTokenSavingStore (+2 more)

### Community 68 - "Community 68"
Cohesion: 0.14
Nodes (19): MemoryExplorer(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+11 more)

### Community 69 - "Community 69"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 71 - "Community 71"
Cohesion: 0.05
Nodes (49): agentMemory(), folderAt(), own(), AgentMemoryTools, MemoryFolderActions, addFolder(), chain(), changeFolder() (+41 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (6): opencode, LoginChild, LoginKind, setup(), FakeChild, service()

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (24): AGENT_GUIDE, agentGuide(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+16 more)

### Community 74 - "Community 74"
Cohesion: 0.27
Nodes (9): AccessSection(), BackToStatic(), CodeForm(), Props, OtpActive(), OtpPending(), useOtpSetup(), OtpPolicy() (+1 more)

### Community 75 - "Community 75"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (20): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+12 more)

### Community 78 - "Community 78"
Cohesion: 0.21
Nodes (15): ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold(), foldMapped(), matchesQuery() (+7 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (31): DevicesDialog(), NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SendProfileHost() (+23 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (23): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+15 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (26): Params, ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams (+18 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (8): OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, modelListing(), opencodeBinary(), opencodeModels()

### Community 85 - "Community 85"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (18): fold(), searchTools(), ToolEntry, ToolProgress, OFF, open(), RTK, Key (+10 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (14): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (11): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, ImageInput, QueuedMessage (+3 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 96 - "Community 96"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (6): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 98 - "Community 98"
Cohesion: 0.22
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 99 - "Community 99"
Cohesion: 0.08
Nodes (16): reader(), REPLIES, socks5Connect(), SocksProxy, servers, TailnetLinkStatus, TailscaleStatus, NetworkWiringOptions (+8 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 103 - "Community 103"
Cohesion: 0.12
Nodes (10): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+2 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (25): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), clip() (+17 more)

### Community 107 - "Community 107"
Cohesion: 0.18
Nodes (7): chatSupport(), defaultChatHome(), claude, createBuiltin(), codex, PROVIDERS, ChatFormat

### Community 108 - "Community 108"
Cohesion: 0.08
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+7 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (10): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command(), create() (+2 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 114 - "Community 114"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 116 - "Community 116"
Cohesion: 0.16
Nodes (12): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.25
Nodes (17): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+9 more)

### Community 118 - "Community 118"
Cohesion: 0.17
Nodes (15): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHealthCauseTracksListenerAndProxy(), TestHelperFailureIsVisibleAndClearsReadiness(), TestPipeCarriesBytesBothWays() (+7 more)

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 121 - "Community 121"
Cohesion: 0.46
Nodes (5): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 122 - "Community 122"
Cohesion: 0.04
Nodes (62): autoCompactId(), autoCompactOptions(), STEPS, ChatPane(), Props, useReportViewing(), useChat(), connectChat() (+54 more)

### Community 124 - "Community 124"
Cohesion: 0.26
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (6): ActivityMonitor, DesktopApplication, ReleaseUpdater, TrayController, WindowController, electron

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 128 - "Community 128"
Cohesion: 0.15
Nodes (6): BrowserHarnessDeps, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 129 - "Community 129"
Cohesion: 0.05
Nodes (36): mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env, EnvSchema (+28 more)

### Community 130 - "Community 130"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 131 - "Community 131"
Cohesion: 0.16
Nodes (3): ChatCompaction, Deps, AgentCapabilities

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (3): MuseTokenService, MuseTokenStore, FileMuseTokenStore

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.16
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+6 more)

### Community 137 - "Community 137"
Cohesion: 0.19
Nodes (10): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.12
Nodes (8): MemoryStore, OtpRefused, active(), AuthStorePort, StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 139 - "Community 139"
Cohesion: 0.10
Nodes (17): DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+9 more)

### Community 140 - "Community 140"
Cohesion: 0.13
Nodes (8): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AgentSetup, AuthCli, Props, AgentKind, SignInMethod

### Community 141 - "Community 141"
Cohesion: 0.05
Nodes (17): SessionDirectory, ChatSessions, WorkspaceDeps, GitPort, SessionStorePort, Deps, Message, Providers (+9 more)

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus (+9 more)

### Community 144 - "Community 144"
Cohesion: 0.37
Nodes (9): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (12): OrchestrationDeps, OrchestrationTools, registerChatTools(), registerGraphifyTool(), registerLuaPluginTools(), failure(), run(), runAsync() (+4 more)

### Community 146 - "Community 146"
Cohesion: 0.09
Nodes (21): existingDir(), resolveCwd(), ExternalExecResult, recoverDirectory(), defaultShell(), Env, pathKey(), prependToPath() (+13 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (12): button(), calls, click(), host, info(), manifest, mount(), ready() (+4 more)

### Community 149 - "Community 149"
Cohesion: 0.11
Nodes (10): PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari, FengariApi, LuaScriptSandbox (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+8 more)

### Community 151 - "Community 151"
Cohesion: 0.19
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 152 - "Community 152"
Cohesion: 0.15
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 154 - "Community 154"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 155 - "Community 155"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 160 - "Community 160"
Cohesion: 0.17
Nodes (10): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, Props (+2 more)

### Community 164 - "Community 164"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 165 - "Community 165"
Cohesion: 0.35
Nodes (3): asBadRequest(), BrowserService, PageInfo

### Community 166 - "Community 166"
Cohesion: 0.08
Nodes (5): ChatTuning, TuningDeps, Controls, runtimeControls(), runtimeWiring()

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 168 - "Community 168"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 170 - "Community 170"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 171 - "Community 171"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 172 - "Community 172"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 175 - "Community 175"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 176 - "Community 176"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 179 - "Community 179"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.14
Nodes (3): Provider, PluginAuthentication, LoginSupport

### Community 181 - "Community 181"
Cohesion: 0.12
Nodes (14): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+6 more)

### Community 182 - "Community 182"
Cohesion: 0.38
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 184 - "Community 184"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 190 - "Community 190"
Cohesion: 0.27
Nodes (10): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 193 - "Community 193"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 194 - "Community 194"
Cohesion: 0.13
Nodes (3): ChatWatch, createOrchestrationTools(), connect()

### Community 195 - "Community 195"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 197 - "Community 197"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 199 - "Community 199"
Cohesion: 0.31
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 201 - "Community 201"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 203 - "Community 203"
Cohesion: 0.06
Nodes (22): ChatViewers, ReplyLinks, MachinePort, ProfileBundles, ProviderStatusInfo, TEMPLATE_SKELETON, AgentDeps, Container (+14 more)

### Community 206 - "Community 206"
Cohesion: 0.18
Nodes (5): MemoryBranch(), Props, FolderProps, FolderNode, MemoryFolder

### Community 208 - "Community 208"
Cohesion: 0.04
Nodes (55): FolderRow(), NoteRow(), ArchivedChats(), Props, TitlesState, useChatTitles, IdsSchema, loadCollapsed() (+47 more)

### Community 209 - "Community 209"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 210 - "Community 210"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 211 - "Community 211"
Cohesion: 0.24
Nodes (8): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBodySchema, ExecResultSchema, ScreenText, ScreenTextSchema, TerminalInputBodySchema

### Community 214 - "Community 214"
Cohesion: 0.11
Nodes (11): runInstallCommand(), tail(), env, node(), textEncoding(), menu, screen, isLocalUrl() (+3 more)

### Community 215 - "Community 215"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 216 - "Community 216"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 217 - "Community 217"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 218 - "Community 218"
Cohesion: 0.20
Nodes (3): server, viteEntry, webRoot

### Community 219 - "Community 219"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 222 - "Community 222"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

### Community 229 - "Community 229"
Cohesion: 0.08
Nodes (29): fakePython(), ON, put(), registerErrorHandler(), externalExecRoutes(), makeApp(), servers, fsDirRoutes() (+21 more)

### Community 245 - "Community 245"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 246 - "Community 246"
Cohesion: 0.32
Nodes (6): chatTree(), walk(), list, of(), show(), TreeRow

### Community 251 - "Community 251"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 252 - "Community 252"
Cohesion: 0.53
Nodes (6): treeKey(), useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 256 - "Community 256"
Cohesion: 0.50
Nodes (3): ImportDialog(), branch(), flip()

## Knowledge Gaps
- **35 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1900 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 30` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 49`, `Community 50`, `Community 52`, `Community 54`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 68`, `Community 71`, `Community 72`, `Community 73`, `Community 75`, `Community 76`, `Community 77`, `Community 78`, `Community 79`, `Community 85`, `Community 86`, `Community 90`, `Community 96`, `Community 97`, `Community 99`, `Community 103`, `Community 104`, `Community 107`, `Community 108`, `Community 110`, `Community 113`, `Community 116`, `Community 117`, `Community 121`, `Community 122`, `Community 125`, `Community 128`, `Community 129`, `Community 130`, `Community 132`, `Community 133`, `Community 134`, `Community 137`, `Community 138`, `Community 139`, `Community 143`, `Community 144`, `Community 146`, `Community 147`, `Community 149`, `Community 151`, `Community 152`, `Community 153`, `Community 159`, `Community 160`, `Community 164`, `Community 168`, `Community 170`, `Community 171`, `Community 176`, `Community 177`, `Community 181`, `Community 182`, `Community 192`, `Community 197`, `Community 199`, `Community 201`, `Community 203`, `Community 208`, `Community 214`, `Community 219`, `Community 229`, `Community 245`, `Community 246`, `Community 251`, `Community 254`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03276402927849425 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 4` to `Community 0`, `Community 256`, `Community 2`, `Community 3`, `Community 5`, `Community 6`, `Community 144`, `Community 17`, `Community 29`, `Community 40`, `Community 182`, `Community 183`, `Community 57`, `Community 68`, `Community 196`, `Community 74`, `Community 77`, `Community 79`, `Community 208`, `Community 209`, `Community 85`, `Community 86`, `Community 117`, `Community 122`, `Community 252`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.07242063492063493 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 141` to `Community 0`, `Community 1`, `Community 8`, `Community 137`, `Community 10`, `Community 14`, `Community 16`, `Community 150`, `Community 28`, `Community 160`, `Community 37`, `Community 38`, `Community 42`, `Community 48`, `Community 49`, `Community 52`, `Community 181`, `Community 187`, `Community 189`, `Community 61`, `Community 63`, `Community 71`, `Community 78`, `Community 208`, `Community 90`, `Community 220`, `Community 108`, `Community 246`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.030335570469798658 - nodes in this community are weakly interconnected._