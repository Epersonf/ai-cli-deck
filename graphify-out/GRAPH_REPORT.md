# Graph Report - ai-cli-deck  (2026-12-24)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8572 nodes · 24832 edges · 267 communities (193 shown, 74 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1277 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26b9ffe3`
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
- Community 265

## God Nodes (most connected - your core abstractions)
1. `vitest` - 422 edges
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
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (267 total, 74 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (105): Limits, Permission, Question, QueueList(), Queued, Props, StopQueueDialog(), DevicesDialog() (+97 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (42): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, ChatRetry, ChatRuntime, ChatSender (+34 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (95): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+87 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (82): fakePython(), ON, ExternalCommandRunner, ExternalRuntimeEvents, ReplyLinks, VoicePort, MachinePort, ProviderStatusInfo (+74 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (80): App(), Dialog, LoginScreen(), Mode, ChatHeader, ChatLimitsDialog(), ChatTasks(), stop() (+72 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (52): ChatCommandGate, gateOf(), ActiveBook, decrement(), buildSnapshot(), SnapshotInput, ChatOverloadSettings, GateWaiter (+44 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (80): ApprovalsBadge(), ApprovalsPanel(), useApprovals, onActivity(), SecretRequest, useSecretRequest, FIELD_KEYS, KNOWN (+72 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (47): AgentPairing, AskOutcome, Deps, node, other, setup(), Deps, TagPairing (+39 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (42): DEFAULT_AUTO_COMPACT, parseAutoCompact(), ChatServiceDeps, asLimits(), Limit, LimitBook, LimitStore, LimitProbe (+34 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (70): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+62 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (43): fakePython(), ON, service(), dirs, ExternalRuntimeEvent, readRecent(), celsius(), fs (+35 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (60): MemoryApproval(), working, ArchivedChats(), Props, named(), TitlesState, useChatTitles, chatTree() (+52 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (86): HelperOutput, HelperTerminal, nodeOf(), agentPairingRoutes(), confirm(), ApproveBody, AskBody, CodeBody (+78 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (34): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory (+26 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (38): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+30 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (54): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, coarse(), Composer (+46 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (33): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+25 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (51): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+43 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (38): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, dirs (+30 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (51): CacheWarning, cacheWarning(), now, ChatPane(), Props, useReportViewing(), connectChat(), dispatchMessage() (+43 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (44): established(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+36 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (29): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT, end (+21 more)

### Community 22 - "Community 22"
Cohesion: 0.09
Nodes (40): killTree(), locate(), antigravityAuth(), jsonList(), codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage() (+32 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (20): processCount(), LuaPlugins, PluginInfo, PortAllocator, PortRange, ChatUsage, ChatUsageSampler, UsagePoint (+12 more)

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (45): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+37 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (41): AgentToolsDeps, GraphifyDeps, covers(), isSecretPath(), DeckError, ErrorKind, forbidden(), notFound() (+33 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (11): AgentRun, PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+3 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (37): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+29 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (44): Attachments(), Props, attachmentImageUrl(), EntryIcon(), KINDS, Tool(), ToolProps, TreeTools() (+36 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (28): filterEntries(), stripAnsi(), decoder, TaskDeps, IGNORED, MAX_FILE_BYTES, entry(), setup() (+20 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (46): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+38 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (27): InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+19 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (25): AgentConfig, AgentSpec, AcpResponder, Permission, AppServer, CodexAppServerConnection, config, connect() (+17 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (45): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+37 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (27): fakeQuery(), sink(), claude(), dirs, input(), runs, setup(), spec() (+19 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (4): ChildProcessCard, PhoneAccessCard, SettingsActivity, Ui

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (32): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+24 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (10): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), start() (+2 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (28): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (35): openProfile(), { global, chat }, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props (+27 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (30): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+22 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (29): ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+21 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (14): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+6 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (29): ExternalClientTokenService, ExternalClientTokenStore, checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), FileExternalClientTokenStore, Asset (+21 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (36): open(), STATUS, ProviderInstall(), install(), StatusSchema, API_BASE, match, socketUrl() (+28 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (15): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+7 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (15): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, TailnetSelfCheck, DOWN, TailnetWatchdog (+7 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (34): ACCEPT, ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), SendButton(), show() (+26 more)

### Community 53 - "Community 53"
Cohesion: 0.11
Nodes (35): clip(), header(), sections(), origin, transcript(), TranscriptOrigin, ChatEntry, ChatFilesPort (+27 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (7): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, ProviderContext, FileBriefingStore

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (27): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+19 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (26): chatSupport(), defaultChatHome(), claude, createBuiltin(), codex, read(), readLegacyKey(), readSecret() (+18 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 58 - "Community 58"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (23): runSetup(), PluginRuntime, collectEntries(), walk(), zipStream(), inspectPluginArchive(), PluginArchive, BUILTIN_PLUGIN_ROOT (+15 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (11): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+3 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (14): guardedSink(), AgentCapabilities, AgentSink, RewindResult, Pending, codexArgs(), codexConfigArgs(), isProot() (+6 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (16): GitReviewService, WorkspaceService, ByteRange, parseRange(), aiClientWorkspaceRoutes(), gitRoutes(), id(), attachment() (+8 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (19): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), chatServices(), chatApi (+11 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (6): SinkHost, UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (8): UserInput, IdleTimer, CodexAppServerApproval, AppTurn, CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering, rollout

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+9 more)

### Community 67 - "Community 67"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (23): MemoryBranch(), Props, briefingUsed(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+15 more)

### Community 69 - "Community 69"
Cohesion: 0.12
Nodes (20): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+12 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AuthCli, LoginChild (+3 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (16): applyMemoryRequest(), PendingSecret, SecretBroker, defaultShell(), Env, pathKey(), prependToPath(), createMachine() (+8 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (12): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (12): setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema, WebhookStatus (+4 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (33): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.15
Nodes (24): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+16 more)

### Community 79 - "Community 79"
Cohesion: 0.10
Nodes (9): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, options(), TasksState (+1 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (10): LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari, FengariApi, LuaLibraries, LuaScriptSandbox (+2 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 84 - "Community 84"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (7): ChatSupport, PluginContext, PluginHooks, PluginInstallResult, context(), setup(), FakeChild

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (13): RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles() (+5 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (7): AgentToolsService, service(), SkillCatalog, tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (21): ClientRateLimiter, assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, isClientRequest(), markClientRequest(), requests (+13 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (5): MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryMarkdownCodec, MemoryTree

### Community 92 - "Community 92"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (11): RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, runRtkCommand(), JsonTokenSavingStore (+3 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 97 - "Community 97"
Cohesion: 0.10
Nodes (3): BundledBinaryIntegrity, ShareReceiverActivity, BundledBinaryIntegrityTest

### Community 99 - "Community 99"
Cohesion: 0.15
Nodes (17): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+9 more)

### Community 100 - "Community 100"
Cohesion: 0.08
Nodes (11): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+3 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (26): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+18 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (9): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, PhoneCapsTest (+1 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 107 - "Community 107"
Cohesion: 0.15
Nodes (16): ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, messagesOf(), fold(), foldMapped() (+8 more)

### Community 108 - "Community 108"
Cohesion: 0.13
Nodes (14): OtpAccess, OtpAccessDeps, OtpRefused, otpauthUri(), secondsLeft(), ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema (+6 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (21): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, fsDirRoutes(), Query (+13 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (8): GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 111 - "Community 111"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (3): SignInService, Provider, LoginSupport

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 115 - "Community 115"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (6): electron-updater@^6.7.3, ActivityMonitor, ReleaseUpdater, WindowController, electron, electron-updater

### Community 119 - "Community 119"
Cohesion: 0.17
Nodes (8): toConfigPatch(), invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 120 - "Community 120"
Cohesion: 0.17
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (9): GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ(), Props (+1 more)

### Community 122 - "Community 122"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (16): ChatParamsSchema, AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.12
Nodes (8): active(), Client, OtpThrottle, setup(), hasher, MemoryAuthStore, otpKit(), OTP

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (4): GrokConfig, GrokRpc, Pending, GrokSession

### Community 127 - "Community 127"
Cohesion: 0.20
Nodes (4): asBadRequest(), BrowserPages, BrowserService, PageInfo

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (11): cutText(), ChatList, ListOptions, ChatPage, pageChat(), PagedMessage, events, reply() (+3 more)

### Community 134 - "Community 134"
Cohesion: 0.11
Nodes (12): GitReviewDeps, GitReviewPort, GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiff, GitDiffSchema, GitPathBodySchema (+4 more)

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (4): AntigravityConfig, AntigravityRpc, Pending, AntigravitySession

### Community 136 - "Community 136"
Cohesion: 0.11
Nodes (12): agentChatMode(), ModeSource, AgentSetup, PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY (+4 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (10): AGENT_GUIDE, agentGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (6): PlaywrightEngine, ChatFiles, GitOutput, GitRun, runGit(), workspaceServices()

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (10): claudeCommand(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl(), sdkQuery() (+2 more)

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 141 - "Community 141"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 142 - "Community 142"
Cohesion: 0.14
Nodes (4): AndroidUpdateManifest, ExitReport, AndroidUpdateManifestTest, ExitReportTest

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (10): UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START, NONE (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (5): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 149 - "Community 149"
Cohesion: 0.11
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+9 more)

### Community 150 - "Community 150"
Cohesion: 0.17
Nodes (4): agentMemory(), folderAt(), own(), memoryBriefing()

### Community 151 - "Community 151"
Cohesion: 0.19
Nodes (7): Pending, ApprovalService, worktreePathFor(), conflict(), ApprovalsState, ApprovalDecision, ApprovalRequest

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (13): digest(), safeEqual(), aiClientAuthorized(), hash, token, FORWARDED, isLocalClient(), isLoopbackAddress() (+5 more)

### Community 154 - "Community 154"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 155 - "Community 155"
Cohesion: 0.13
Nodes (15): NoteHeader, NoteHeaderSchema, ApprovalRequestSchema, ApprovalStatus, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema (+7 more)

### Community 156 - "Community 156"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.17
Nodes (5): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, ChildProcessRestrictionTest

### Community 159 - "Community 159"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 160 - "Community 160"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 161 - "Community 161"
Cohesion: 0.16
Nodes (4): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture()

### Community 162 - "Community 162"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (3): MessageQueue, Queued, ChatOrigin

### Community 165 - "Community 165"
Cohesion: 0.19
Nodes (7): FULL_ROUTE_RULES, RULES, scopeOfRoute(), apkPath(), isApkPath(), aiClientScope(), app()

### Community 166 - "Community 166"
Cohesion: 0.23
Nodes (13): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), stepOf(), SECRET, RFC-6238 (+5 more)

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (8): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), ServerMessage

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (8): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, SessionChat

### Community 171 - "Community 171"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 173 - "Community 173"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 178 - "Community 178"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 180 - "Community 180"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.27
Nodes (8): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 183 - "Community 183"
Cohesion: 0.21
Nodes (10): centralRecord(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES, MAX_ZIP_ENTRIES, SKIPPED (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 187 - "Community 187"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 191 - "Community 191"
Cohesion: 0.22
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 192 - "Community 192"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 195 - "Community 195"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 196 - "Community 196"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 197 - "Community 197"
Cohesion: 0.25
Nodes (7): ChatParams, Message, Providers, Sessions, SETTINGS, AGENT_EFFORTS, AGENT_MODES

### Community 199 - "Community 199"
Cohesion: 0.31
Nodes (4): pinnedLookup(), PinnedPost, postPinned(), base

### Community 201 - "Community 201"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 202 - "Community 202"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 203 - "Community 203"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 204 - "Community 204"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 206 - "Community 206"
Cohesion: 0.43
Nodes (4): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 207 - "Community 207"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 208 - "Community 208"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 210 - "Community 210"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 211 - "Community 211"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 214 - "Community 214"
Cohesion: 0.43
Nodes (3): copy(), integrationPrompt(), tailnetSetup

### Community 215 - "Community 215"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 218 - "Community 218"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 223 - "Community 223"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 224 - "Community 224"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 229 - "Community 229"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 230 - "Community 230"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 231 - "Community 231"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 233 - "Community 233"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 239 - "Community 239"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-4648`, `DOWNLOAD` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2113 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **74 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 14` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 38`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 55`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 64`, `Community 65`, `Community 66`, `Community 68`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 76`, `Community 78`, `Community 82`, `Community 84`, `Community 85`, `Community 86`, `Community 90`, `Community 92`, `Community 93`, `Community 99`, `Community 100`, `Community 107`, `Community 109`, `Community 110`, `Community 111`, `Community 114`, `Community 115`, `Community 120`, `Community 121`, `Community 123`, `Community 124`, `Community 133`, `Community 136`, `Community 137`, `Community 139`, `Community 140`, `Community 141`, `Community 144`, `Community 146`, `Community 147`, `Community 150`, `Community 153`, `Community 154`, `Community 156`, `Community 161`, `Community 162`, `Community 165`, `Community 166`, `Community 167`, `Community 171`, `Community 173`, `Community 176`, `Community 178`, `Community 179`, `Community 181`, `Community 186`, `Community 189`, `Community 191`, `Community 199`, `Community 201`, `Community 206`, `Community 207`, `Community 208`, `Community 210`, `Community 211`, `Community 214`, `Community 215`, `Community 218`, `Community 223`, `Community 229`, `Community 236`, `Community 240`, `Community 246`?**
  _High betweenness centrality (0.191) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026175987636433883 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 2`, `Community 4`, `Community 6`, `Community 9`, `Community 11`, `Community 15`, `Community 17`, `Community 19`, `Community 28`, `Community 30`, `Community 41`, `Community 42`, `Community 48`, `Community 178`, `Community 52`, `Community 192`, `Community 68`, `Community 209`, `Community 92`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.028466771323914182 - nodes in this community are weakly interconnected._
- **Why does `notFound()` connect `Community 25` to `Community 3`, `Community 133`, `Community 134`, `Community 7`, `Community 8`, `Community 12`, `Community 13`, `Community 16`, `Community 18`, `Community 21`, `Community 150`, `Community 23`, `Community 151`, `Community 24`, `Community 27`, `Community 29`, `Community 38`, `Community 40`, `Community 170`, `Community 181`, `Community 55`, `Community 57`, `Community 59`, `Community 188`, `Community 62`, `Community 63`, `Community 197`, `Community 70`, `Community 74`, `Community 78`, `Community 79`, `Community 84`, `Community 86`, `Community 89`, `Community 109`, `Community 111`, `Community 113`, `Community 119`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.027493751420131787 - nodes in this community are weakly interconnected._