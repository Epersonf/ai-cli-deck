# Graph Report - ai-cli-deck  (2026-12-23)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8469 nodes · 23932 edges · 296 communities (229 shown, 67 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1263 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae02cf6d`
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
- Community 294

## God Nodes (most connected - your core abstractions)
1. `vitest` - 406 edges
2. `useT()` - 286 edges
3. `react` - 182 edges
4. `invalid()` - 137 edges
5. `Container` - 131 edges
6. `notFound()` - 119 edges
7. `createHarness()` - 96 edges
8. `parseWith()` - 95 edges
9. `Json` - 93 edges
10. `fastify` - 93 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts

## Import Cycles
- None detected.

## Communities (296 total, 67 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (86): ChatLimitsDialog(), Limits, { global, chat }, Permission, Question, Props, SteerDialog(), show() (+78 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (94): ChatHeader, ChatPane(), Props, useReportViewing(), ChatTasks(), stop(), coarse(), Composer (+86 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (63): ChatViewers, put(), SecretBroker, AgentDeps, Container, registerErrorHandler(), Params, ImportBody (+55 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (42): fakePython(), ON, service(), dirs, dirs, Limit, NO_LIMITS, Reading (+34 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (53): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+45 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (18): ChatBook, walkBack(), ChatSettings, RunState, ChatSnapshot, RetryPersistence, TurnNotice, RunnerDeps (+10 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (50): useChat(), OptionsToggle(), BarState, initial(), useBar, useBarOpen(), Tool(), ToolProps (+42 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (37): SecureLink, forwardHeaders(), HOP, responseHeaders(), Head, loopbackTarget(), inside(), refused() (+29 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (53): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), RemoteBadge(), BackWindow (+45 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (47): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+39 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (14): ChatCompaction, Deps, ChatEdits, ChatRuntime, ChatSender, Deps, ChatTuning, TuningDeps (+6 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (4): MainActivity, PhoneAccessCard, SettingsActivity, Ui

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (29): AgentPairing, AskOutcome, Deps, node, other, setup(), ClientRateLimiter, AgentAsk (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (51): HelperOutput, HelperTerminal, agentPairingRoutes(), createApp(), LEVELS, logLevel(), serveStatic(), apps (+43 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (58): Attachments(), Props, Attachment, MessageOrigin, MessageRow, Props, seconds(), messageTime() (+50 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (50): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+42 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (28): NetworkHooks, SocksAgent, dial(), TailnetRoute, closers, listen(), proxyTo(), answerQueries() (+20 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (45): LoginThrottle, Window, SecurityOptions, AgentGate, aiClientAuthorized(), aiClientScope(), isClientRequest(), markClientRequest() (+37 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (40): Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (46): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+38 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (30): chatLabel(), ExternalCommandRunner, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), startWakeSignal(), ProcUsageReader, createWebhook() (+22 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (26): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, Pending, ApprovalDeps (+18 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (43): runSetup(), terminalIo, PluginRuntime, stringEnv(), centralRecord(), collectEntries(), walk(), Done (+35 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (43): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), onActivity(), SecretRequestDialog(), answer(), cancel() (+35 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (10): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), start() (+2 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (30): filterEntries(), Open, PortRange, IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, DeckError (+22 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (27): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+19 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (31): MIN_AUDIO_BYTES, base, VoiceStatus, reader(), REPLIES, socks5Connect(), servers, HttpPhoneBridge (+23 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (23): AgentSpec, RewindResult, AppServer, CodexAppServerConnection, config, connect(), spec(), codexAppServerInput() (+15 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (7): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PastExits, PersistentDeckConfig

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (17): existingDir(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory, SessionEdits, size() (+9 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (35): toConfigPatch(), PendingSecret, invalid(), Entry, isFolder(), listDirs(), resolveInput(), roots() (+27 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (14): ModelSource, ModelBook, ModelState, ModelStore, Entry, ModelCatalog, setup(), modelSource() (+6 more)

### Community 34 - "Community 34"
Cohesion: 0.12
Nodes (27): killTree(), locate(), jsonList(), antigravityPromptUsage(), antigravityUsageUpdate(), num(), compactCodex(), obj() (+19 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (30): ChatActionsDeps, SETTINGS, eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+22 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (14): antigravityAuth(), AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer (+6 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (16): asLimits(), LimitBook, LimitStore, LimitProbe, limit, setup(), QueueStore, SessionManagerDeps (+8 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (30): show(), named(), at(), menuOf(), newestFirst(), ChatUsageCharts(), Usage, Audit (+22 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (32): MemoryExplorer(), Props, DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle() (+24 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (17): RtkHooksDeps, Target, TARGETS, AccountLimit, AgentPort, ChatSupport, AgentSetup, Provider (+9 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (23): runInstallCommand(), tail(), env, node(), runRtkCommand(), dirs, withPlugin(), read() (+15 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (22): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+14 more)

### Community 46 - "Community 46"
Cohesion: 0.13
Nodes (28): AgentTools, PHONE_READINGS, PhoneReading, registerBrowserTools(), registerChatTools(), connect(), registerGraphifyTool(), registerLuaPluginTools() (+20 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (20): DesktopUpdateService, Launch, GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo() (+12 more)

### Community 48 - "Community 48"
Cohesion: 0.12
Nodes (32): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, HANDOVER_START, ChatFiles, chatTitle() (+24 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (32): DEFAULT_AUTO_COMPACT, parseAutoCompact(), ChatParams, ChatParamsSchema, utf8Locale(), AutoCompact, AutoCompactSchema, Effort (+24 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (12): bookWith(), turn(), UsageReading, ChatWindow, chat, ChatLogPort, newMapState(), collect() (+4 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (11): UserInput, IdleTimer, AppTurn, codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), CodexAppServerRun, THREAD_RECREATED (+3 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (10): guardedSink(), AgentSink, PermissionAnswer, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup() (+2 more)

### Community 53 - "Community 53"
Cohesion: 0.12
Nodes (5): AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (14): PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, SecretEnvWriter, FileLuaPluginStore, fengari (+6 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (23): PairingFlow, PairingRequests, setup(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices() (+15 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (32): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), feed(), assistantEvents(), Block, outputText() (+24 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (14): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, ChatsState, ChatState (+6 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (25): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerNotification() (+17 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (6): createAgentTools(), phone(), self(), shown(), apkPath(), isApkPath()

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (12): key, setup(), Ask, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord (+4 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (18): fakeQuery(), claudeCommand(), claudeChats, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+10 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (13): confirmLink(), starting, UNSETTLED, SocksProxy, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog (+5 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (27): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+19 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (14): ApprovalService, worktreePathFor(), TemplateService, conflict(), notFound(), HISTORY, profileBundles(), ProfileBundles (+6 more)

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (22): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+14 more)

### Community 67 - "Community 67"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (18): ChatActions, newBody(), turnsToEvents(), ChatService, shorten(), toInfo(), app(), apps (+10 more)

### Community 69 - "Community 69"
Cohesion: 0.13
Nodes (18): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf() (+10 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (19): InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+11 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (5): BundledBinaryIntegrity, RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (19): resolveCwd(), defaultShell(), Env, pathKey(), prependToPath(), createMachine(), killTree(), runShell() (+11 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (25): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), codexLimits() (+17 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (8): AgentToolsService, service(), GraphifyInstaller, SkillCatalog, tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (27): guard(), newTestProxy(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestForgetAccountRemovesIdentityButNotPeerData(), main(), newManager() (+19 more)

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (11): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+3 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff(), parseBranch() (+5 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (11): setup(), WebhookService, WebhookServiceDeps, WebhookPayloadSchema, WebhookSettings, WebhookSettingsSchema, WebhookStatus, WebhookStatusSchema (+3 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (18): chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (19): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, MemoryRelations(), FolderNode, RootNode (+11 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (9): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore, directories, FileQueueStore, FileSchema, hash, token (+1 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 90 - "Community 90"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (22): AgentToolsDeps, fakePython(), ON, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, ChatMessageBody, FolderBody (+14 more)

### Community 92 - "Community 92"
Cohesion: 0.16
Nodes (8): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), ProfileStorePort, inUse(), CreateProfileBody, Profile

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (28): varsFor(), AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, isHttpUrl(), template, CreateSessionBodySchema (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (17): draftOf(), DraftState, useDraft, activeToken(), applyToken(), mentionText(), Token, Props (+9 more)

### Community 95 - "Community 95"
Cohesion: 0.12
Nodes (16): agentMemory(), folderAt(), own(), AgentMemoryTools, findPath(), folderPath(), subtree(), ensurePath() (+8 more)

### Community 96 - "Community 96"
Cohesion: 0.15
Nodes (25): call(), Env, readEnv(), BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran() (+17 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (7): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 98 - "Community 98"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (4): root, AppErrorBoundary, Props, State

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (6): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NetworkStatus

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (14): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+6 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (6): ChatCommandGate, gateOf(), ThermalExecutionGate, TurnSlot, CommandGate, HarnessOptions

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (5): Active, SignInFlows, SignInService, LoginChild, SignInFlow

### Community 108 - "Community 108"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 110 - "Community 110"
Cohesion: 0.19
Nodes (20): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+12 more)

### Community 111 - "Community 111"
Cohesion: 0.17
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+8 more)

### Community 112 - "Community 112"
Cohesion: 0.15
Nodes (16): ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, messagesOf(), fold(), foldMapped() (+8 more)

### Community 113 - "Community 113"
Cohesion: 0.11
Nodes (3): restartDelay(), logStage(), nodeIdentity

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (6): removeProfile(), SessionManager, ProviderStatusInfo, aiClientChatRoutes(), aiClientChatState(), sessionRoutes()

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (4): RtkHooks, service(), TokenSavingService, TokenSavingStatus

### Community 118 - "Community 118"
Cohesion: 0.12
Nodes (12): ActiveBook, decrement(), GateWaiter, nextLane(), DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter() (+4 more)

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 123 - "Community 123"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (9): GitReviewService, aiClientApiRoutes(), aiClientWorkspaceRoutes(), FileQuery, IdParams, TreeQuery, gitRoutes(), id() (+1 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (8): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AuthCli, LoginKind, service(), Props, SignInMethod

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryState, MemoryTree

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (7): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess, FakeProcessPort

### Community 130 - "Community 130"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (8): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf(), liveServices(), ReplyLinks

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (3): applyInput(), PageDriver, PageInfo

### Community 134 - "Community 134"
Cohesion: 0.14
Nodes (3): BrowserPages, BrowserService, BrowserStatus

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (9): buildSnapshot(), SnapshotInput, HostLoad, Limit, OverloadSettings, readTemperature(), ThermalSnapshot, SchedulingGranularity (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (15): isWithin(), stricter(), Actor, OVERLOAD_LIMITS, ceiling(), restoreSettings(), within(), inRange() (+7 more)

### Community 137 - "Community 137"
Cohesion: 0.15
Nodes (10): AGENT_GUIDE, agentGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.16
Nodes (15): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), RISKY, runShell(), shellWaiting() (+7 more)

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (14): AIClientConnection(), copyCurrentToken(), delayed(), reconnect(), refresh(), ClientStatus, LinkStatus, LogEntry (+6 more)

### Community 140 - "Community 140"
Cohesion: 0.12
Nodes (13): socketUrl(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket(), connect() (+5 more)

### Community 142 - "Community 142"
Cohesion: 0.12
Nodes (7): SessionDirectory, ChatSessions, Deps, FakeStore, ForkState, Props, Session

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (7): EligibilityInput, isEligible(), ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 145 - "Community 145"
Cohesion: 0.12
Nodes (17): agentOf(), grants, nodeOf(), nodes, rememberNode(), ApproveBody, AskBody, CodeBody (+9 more)

### Community 146 - "Community 146"
Cohesion: 0.10
Nodes (10): configOptions, send(), update(), [variant, ...args], configOptions, send(), update(), server (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.15
Nodes (14): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, submit(), AndroidBridge (+6 more)

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 149 - "Community 149"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (8): ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell(), options, SqliteExternalExecAudit

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (11): celsius(), fs, hostTemperatureC(), SensorFs, depth(), FileFinder, listProjectFiles(), MAX_FILES (+3 more)

### Community 152 - "Community 152"
Cohesion: 0.20
Nodes (4): ChatOverloadSettings, OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 153 - "Community 153"
Cohesion: 0.12
Nodes (5): opencode, PluginContext, context(), setup(), FakeChild

### Community 154 - "Community 154"
Cohesion: 0.16
Nodes (9): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage() (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (14): install(), errorBody(), extensionOf(), failure(), Method, request(), requestHere(), send() (+6 more)

### Community 157 - "Community 157"
Cohesion: 0.13
Nodes (17): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, ApiError, AuthStatusSchema (+9 more)

### Community 158 - "Community 158"
Cohesion: 0.17
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 159 - "Community 159"
Cohesion: 0.17
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (15): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore (+7 more)

### Community 162 - "Community 162"
Cohesion: 0.18
Nodes (13): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+5 more)

### Community 163 - "Community 163"
Cohesion: 0.13
Nodes (7): MemoryStore, OtpRefused, active(), StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 164 - "Community 164"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 165 - "Community 165"
Cohesion: 0.17
Nodes (11): cutText(), ChatList, ListOptions, ChatPage, pageChat(), PagedMessage, events, reply() (+3 more)

### Community 166 - "Community 166"
Cohesion: 0.13
Nodes (11): ExternalExecResult, ExternalExecRouteDeps, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResultSchema, ExternalBrowserBody, ExternalBrowserBodySchema (+3 more)

### Community 168 - "Community 168"
Cohesion: 0.19
Nodes (13): command(), DEVICE_USAGE, HELP, exists(), installSlashCommands(), Command, fail(), ok() (+5 more)

### Community 170 - "Community 170"
Cohesion: 0.13
Nodes (4): QueryLike, cutRun(), stopAnswer(), McpReloadResult

### Community 171 - "Community 171"
Cohesion: 0.12
Nodes (11): message(), useLoginFlow(), AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema (+3 more)

### Community 172 - "Community 172"
Cohesion: 0.14
Nodes (17): none, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH (+9 more)

### Community 174 - "Community 174"
Cohesion: 0.14
Nodes (3): AuthService, make(), status()

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 176 - "Community 176"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 177 - "Community 177"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 178 - "Community 178"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 179 - "Community 179"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 181 - "Community 181"
Cohesion: 0.25
Nodes (5): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (8): setup(), exportTemplate(), indent(), NOTES, setup(), BUILTIN_IDS, BUILTIN_TEMPLATES, TEMPLATE_SKELETON

### Community 184 - "Community 184"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 186 - "Community 186"
Cohesion: 0.20
Nodes (3): BriefingBook, BriefingSnapshot, BriefingStore

### Community 187 - "Community 187"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 189 - "Community 189"
Cohesion: 0.14
Nodes (11): chatApi, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ForkSessionBody, MemoryRequestSchema, MemoryScopeSchema (+3 more)

### Community 192 - "Community 192"
Cohesion: 0.24
Nodes (4): applyMemoryRequest(), setup(), setupAgents(), memoryAccess()

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (4): PlaywrightEngine, GitOutput, runGit(), workspaceServices()

### Community 197 - "Community 197"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (8): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE, match

### Community 199 - "Community 199"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 201 - "Community 201"
Cohesion: 0.42
Nodes (10): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+2 more)

### Community 202 - "Community 202"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 203 - "Community 203"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 204 - "Community 204"
Cohesion: 0.21
Nodes (4): TemplateServiceDeps, TemplateStorePort, FileTemplateStore, ProfileTemplate

### Community 205 - "Community 205"
Cohesion: 0.24
Nodes (10): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+2 more)

### Community 206 - "Community 206"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 207 - "Community 207"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 208 - "Community 208"
Cohesion: 0.32
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 209 - "Community 209"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 210 - "Community 210"
Cohesion: 0.20
Nodes (8): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingState, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 211 - "Community 211"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 212 - "Community 212"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 214 - "Community 214"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 215 - "Community 215"
Cohesion: 0.17
Nodes (11): CHAT_ID, CHAT_META, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema, OpenChatBody, OpenChatBodySchema (+3 more)

### Community 216 - "Community 216"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 221 - "Community 221"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 222 - "Community 222"
Cohesion: 0.29
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 223 - "Community 223"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 224 - "Community 224"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 225 - "Community 225"
Cohesion: 0.18
Nodes (10): ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResultSchema, McpServerListSchema, McpServerViewSchema (+2 more)

### Community 226 - "Community 226"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 227 - "Community 227"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 228 - "Community 228"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 230 - "Community 230"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 232 - "Community 232"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 234 - "Community 234"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 237 - "Community 237"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 238 - "Community 238"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 239 - "Community 239"
Cohesion: 0.46
Nodes (5): option(), phoneCommand(), phoneHelp(), show(), formatPhoneStorageAccess()

### Community 242 - "Community 242"
Cohesion: 0.43
Nodes (4): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 243 - "Community 243"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 244 - "Community 244"
Cohesion: 0.32
Nodes (6): chatTree(), walk(), list, of(), show(), TreeRow

### Community 245 - "Community 245"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 246 - "Community 246"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 247 - "Community 247"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 250 - "Community 250"
Cohesion: 0.43
Nodes (3): copy(), integrationPrompt(), tailnetSetup

### Community 255 - "Community 255"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 259 - "Community 259"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 262 - "Community 262"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 264 - "Community 264"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 266 - "Community 266"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 267 - "Community 267"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 268 - "Community 268"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 269 - "Community 269"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 271 - "Community 271"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 275 - "Community 275"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-4648`, `RFC-6238` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2212 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 3` to `Community 0`, `Community 1`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 30`, `Community 31`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 50`, `Community 52`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 66`, `Community 68`, `Community 69`, `Community 70`, `Community 72`, `Community 73`, `Community 74`, `Community 76`, `Community 80`, `Community 81`, `Community 82`, `Community 83`, `Community 84`, `Community 85`, `Community 86`, `Community 91`, `Community 92`, `Community 93`, `Community 94`, `Community 96`, `Community 101`, `Community 102`, `Community 103`, `Community 110`, `Community 111`, `Community 112`, `Community 115`, `Community 118`, `Community 119`, `Community 126`, `Community 127`, `Community 132`, `Community 135`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 143`, `Community 145`, `Community 147`, `Community 150`, `Community 151`, `Community 153`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 158`, `Community 160`, `Community 163`, `Community 164`, `Community 165`, `Community 168`, `Community 170`, `Community 177`, `Community 178`, `Community 180`, `Community 181`, `Community 182`, `Community 183`, `Community 187`, `Community 192`, `Community 197`, `Community 199`, `Community 206`, `Community 207`, `Community 209`, `Community 210`, `Community 211`, `Community 212`, `Community 213`, `Community 214`, `Community 219`, `Community 220`, `Community 222`, `Community 227`, `Community 237`, `Community 239`, `Community 240`, `Community 242`, `Community 243`, `Community 244`, `Community 245`, `Community 246`, `Community 247`, `Community 250`, `Community 253`, `Community 255`, `Community 259`, `Community 266`, `Community 267`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03347224089259309 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 32` to `Community 2`, `Community 131`, `Community 5`, `Community 10`, `Community 13`, `Community 17`, `Community 20`, `Community 150`, `Community 25`, `Community 31`, `Community 160`, `Community 35`, `Community 165`, `Community 166`, `Community 167`, `Community 46`, `Community 49`, `Community 178`, `Community 181`, `Community 54`, `Community 59`, `Community 65`, `Community 68`, `Community 69`, `Community 72`, `Community 75`, `Community 205`, `Community 82`, `Community 212`, `Community 218`, `Community 91`, `Community 92`, `Community 95`, `Community 100`, `Community 101`, `Community 107`, `Community 111`, `Community 114`, `Community 125`, `Community 126`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02979016167870657 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 0` to `Community 1`, `Community 4`, `Community 6`, `Community 8`, `Community 9`, `Community 139`, `Community 14`, `Community 15`, `Community 18`, `Community 147`, `Community 23`, `Community 38`, `Community 39`, `Community 43`, `Community 180`, `Community 63`, `Community 66`, `Community 197`, `Community 85`, `Community 94`, `Community 110`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03195415695415695 - nodes in this community are weakly interconnected._