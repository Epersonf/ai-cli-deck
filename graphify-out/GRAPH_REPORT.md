# Graph Report - ai-cli-deck-3  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7907 nodes · 22718 edges · 266 communities (189 shown, 77 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1182 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e802bbf`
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
- Community 264

## God Nodes (most connected - your core abstractions)
1. `vitest` - 365 edges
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
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (266 total, 77 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (120): fakePython(), ON, toInfo(), SecretBroker, machinePath(), Outgoing, readPath(), writePath() (+112 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (43): ChatBook, bookWith(), turn(), walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS (+35 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (76): copy(), ChatLimitsDialog(), Limits, { global, chat }, copy(), ProfileDialog(), Props, useProfiles (+68 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (85): ChatPane(), Props, useReportViewing(), coarse(), Composer, Props, host, Parent() (+77 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (32): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+24 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (56): UsageReading, killTree(), locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission (+48 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (60): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), OriginTag(), AppBridge (+52 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (53): importRequest(), removeProfile(), PendingSecret, conflict(), DeckError, ErrorKind, forbidden(), invalid() (+45 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (62): openProfile(), focusedBlock(), UserBlock, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+54 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (43): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, AgentMemoryTools, ApprovalNotifier (+35 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (48): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+40 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (70): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), RemoteBadge(), FileViewer(), Props (+62 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (55): BackWindow, handlers, useAndroidBack(), ArchivedChats(), Props, named(), TitlesState, useChatTitles (+47 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (26): SessionDirectory, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory (+18 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (34): AgentLauncher, setup(), launcherWith(), state, talked(), later, talked(), theChat (+26 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (28): fakePython(), ON, service(), dirs, folders, local, remote, SLASH_FILES (+20 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (38): resolveCwd(), startWakeSignal(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+30 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (19): ChatEdits, ChatRuntime, ChatSender, ChatSnapshot, ChatTuning, TuningDeps, MessageQueue, Queued (+11 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (26): AgentToolsDeps, AgentToolsService, service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture(), GraphifyDeps, GraphifyInstaller (+18 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (56): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+48 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (56): MessageOrigin, retryPending(), MessageRow, Props, seconds(), messageTime(), OpenChatButton(), Props (+48 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (40): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+32 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (13): guardedSink(), AgentRun, PermissionAnswer, isAuthFailure(), markAuth(), AntigravityMap, AntigravityPermissions, AntigravityRun (+5 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (43): loadIdentity(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+35 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (34): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps (+26 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (17): ChatCompaction, Deps, AgentCapabilities, AgentPort, AgentSink, AgentSpec, RewindResult, codexArgs() (+9 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (44): ACCEPT, ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton() (+36 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (18): UserInput, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+10 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (21): IdleTimer, InputChannel, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+13 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (34): viaSelf(), forwardHeaders(), HOP, responseHeaders(), inside(), refused(), networks, text() (+26 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (30): DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props, PairingRequestHost(), PeerList(), PeerRow() (+22 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (30): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (41): AUTH_MARKER, isAuthLine(), providerRetry(), now, retryClock(), at(), Json, record() (+33 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (24): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch() (+16 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (34): FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host, info() (+26 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (21): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, runInstallCommand(), tail() (+13 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (20): runSetup(), PluginContext, PluginInstallResult, PluginRuntime, stringEnv(), pluginContext(), agentEnv(), loginEnv() (+12 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (15): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+7 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (41): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+33 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (23): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, HISTORY (+15 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (20): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, digest(), safeEqual(), ipv4(), KEPT_LOCAL (+12 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+7 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (21): claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher (+13 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (28): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, MachinePort, ExternalShellOptions, killTree(), retain(), runExternalShell() (+20 more)

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (15): key, setup(), Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort (+7 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (4): Env, Installer, PersistentDeckConfig, start()

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (21): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, defaultShell(), Env, pathKey() (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.15
Nodes (26): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools(), failure() (+18 more)

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (24): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations() (+16 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (6): LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, ProviderContext, FileBriefingStore

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (18): LoginThrottle, Window, OtpAccess, OtpAccessDeps, OtpRefused, secondsLeft(), clientKey(), authRoutes() (+10 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (30): ClientRateLimiter, SecurityOptions, aiClientAuthorized(), hash, token, markClientRequest(), FORWARDED, hostnameOf() (+22 more)

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (13): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), ProfileStorePort, BUILTIN_IDS, BUILTIN_TEMPLATES (+5 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (19): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+11 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (11): memoryBriefing(), MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props (+3 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (13): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+5 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (11): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession (+3 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (12): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+4 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (18): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, deviceRouter(), DeviceRouter (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.11
Nodes (21): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+13 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (6): MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryMarkdownCodec, MemoryTree, MemoryTreeSchema

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (27): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+19 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (27): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+19 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (10): BundledBinaryIntegrity, PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, BundledBinaryIntegrityTest (+2 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (20): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), mcpServerRoutes(), Props, ActiveIntegration (+12 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (11): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+3 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (11): filterEntries(), PortAllocator, PortRange, QueueStore, SessionManagerDeps, ChatLogPort, FileQueueStore, FileSchema (+3 more)

### Community 77 - "Community 77"
Cohesion: 0.10
Nodes (15): fakeQuery(), sink(), claude(), dirs, input(), runs, setup(), spec() (+7 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 80 - "Community 80"
Cohesion: 0.12
Nodes (3): appendLog(), DeckNotification, DeckService

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, setup() (+3 more)

### Community 83 - "Community 83"
Cohesion: 0.14
Nodes (5): turn(), ThermalExecutionGate, Waiter, thermalRoutes(), registerOverloadTools()

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (20): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+12 more)

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 87 - "Community 87"
Cohesion: 0.13
Nodes (17): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+9 more)

### Community 88 - "Community 88"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (21): CodexBin, resolveCodex(), codexCapabilities(), codexDriver, codexLimits(), codexUsage(), Json, num() (+13 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (7): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (20): IdParams, memoryRoutes(), RelatedQuery, app(), TreeQuery, eventsSocket(), toPush(), EventsHandlers (+12 more)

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
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 96 - "Community 96"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 97 - "Community 97"
Cohesion: 0.19
Nodes (20): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (13): ChatParams, ChatParamsSchema, toConfigPatch(), agentChatTools(), profile(), relay(), sourceName(), target() (+5 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (13): ReplyLinks, put(), registerErrorHandler(), setup(), phoneRoutes(), phone(), app(), servers (+5 more)

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (7): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (16): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+8 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 104 - "Community 104"
Cohesion: 0.13
Nodes (13): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+5 more)

### Community 105 - "Community 105"
Cohesion: 0.12
Nodes (12): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, NoteProps, FolderNode, RootNode, Props (+4 more)

### Community 106 - "Community 106"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 109 - "Community 109"
Cohesion: 0.18
Nodes (10): setup(), many(), setup(), ChatWatch, setup(), fakeSessions(), sessionOf(), chats (+2 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.19
Nodes (18): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+10 more)

### Community 112 - "Community 112"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.22
Nodes (18): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+10 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (17): briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders() (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.19
Nodes (14): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+6 more)

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (7): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), acquireWakeLock(), Props, DesktopUpdate

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (18): ProfilesState, AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema (+10 more)

### Community 122 - "Community 122"
Cohesion: 0.19
Nodes (7): applyMemoryRequest(), createMachine(), SecretEnvWriter, setup(), connect(), setupAgents(), memoryAccess()

### Community 123 - "Community 123"
Cohesion: 0.16
Nodes (16): DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter(), SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS, SchedulingAlgorithm, ChatOverloadSettings (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 126 - "Community 126"
Cohesion: 0.15
Nodes (15): EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema, AGENT_EFFORTS, AGENT_MODES (+7 more)

### Community 127 - "Community 127"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 128 - "Community 128"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 130 - "Community 130"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 131 - "Community 131"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 132 - "Community 132"
Cohesion: 0.21
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 133 - "Community 133"
Cohesion: 0.18
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 134 - "Community 134"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 138 - "Community 138"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (8): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 141 - "Community 141"
Cohesion: 0.13
Nodes (11): AIClientConnection(), copy(), copyCurrentToken(), delayed(), reconnect(), refresh(), ConnectionView, connectionView() (+3 more)

### Community 143 - "Community 143"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 144 - "Community 144"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 146 - "Community 146"
Cohesion: 0.12
Nodes (16): DeckNameSchema, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+8 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 148 - "Community 148"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (3): ChatFinder, ChatOrchestration, ChatOrchestrationDeps

### Community 151 - "Community 151"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 154 - "Community 154"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 155 - "Community 155"
Cohesion: 0.19
Nodes (11): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), FileSchema (+3 more)

### Community 156 - "Community 156"
Cohesion: 0.23
Nodes (13): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), stepOf(), SECRET (+5 more)

### Community 157 - "Community 157"
Cohesion: 0.23
Nodes (10): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments(), Props (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 160 - "Community 160"
Cohesion: 0.13
Nodes (3): ChatFinderDeps, ChatWatchDeps, OrchestrationSessions

### Community 162 - "Community 162"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 163 - "Community 163"
Cohesion: 0.12
Nodes (10): Props, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.29
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 169 - "Community 169"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 170 - "Community 170"
Cohesion: 0.30
Nodes (9): fold(), foldMapped(), matchesQuery(), wordsOf(), DeepLimits, DeepMatch, deepSearch(), excerptOf() (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 174 - "Community 174"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 175 - "Community 175"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 177 - "Community 177"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 180 - "Community 180"
Cohesion: 0.19
Nodes (5): fengari, FengariApi, LuaScriptSandbox, LuaState, OpenLibrary

### Community 183 - "Community 183"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 184 - "Community 184"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.31
Nodes (6): PasswordHash, createAuth(), ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 188 - "Community 188"
Cohesion: 0.25
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 189 - "Community 189"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 191 - "Community 191"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.24
Nodes (4): MemoryStore, StoredAuth, JsonAuthStore, StoredAuthSchema

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (7): ChatList, ChatSummary, DeepFound, DeepList, ListOptions, DeepResult, ORCHESTRATION_LIMITS

### Community 194 - "Community 194"
Cohesion: 0.27
Nodes (4): active(), hasher, MemoryAuthStore, otpKit()

### Community 196 - "Community 196"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 199 - "Community 199"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 200 - "Community 200"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 201 - "Community 201"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 202 - "Community 202"
Cohesion: 0.36
Nodes (4): PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort

### Community 204 - "Community 204"
Cohesion: 0.31
Nodes (8): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal()

### Community 206 - "Community 206"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 207 - "Community 207"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 208 - "Community 208"
Cohesion: 0.32
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 211 - "Community 211"
Cohesion: 0.43
Nodes (5): codexModels(), configModel(), parseCatalog(), Row, RunCodex

### Community 212 - "Community 212"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 214 - "Community 214"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 215 - "Community 215"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 218 - "Community 218"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 220 - "Community 220"
Cohesion: 0.40
Nodes (3): ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent()

### Community 226 - "Community 226"
Cohesion: 0.50
Nodes (3): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompactSchema

### Community 229 - "Community 229"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 232 - "Community 232"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 233 - "Community 233"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 234 - "Community 234"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 236 - "Community 236"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 241 - "Community 241"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `DECK_HOST` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1973 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **77 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 15` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 72`, `Community 74`, `Community 76`, `Community 77`, `Community 82`, `Community 83`, `Community 84`, `Community 85`, `Community 87`, `Community 89`, `Community 90`, `Community 91`, `Community 97`, `Community 99`, `Community 101`, `Community 102`, `Community 104`, `Community 109`, `Community 110`, `Community 113`, `Community 114`, `Community 117`, `Community 118`, `Community 122`, `Community 123`, `Community 126`, `Community 130`, `Community 131`, `Community 132`, `Community 134`, `Community 138`, `Community 140`, `Community 141`, `Community 144`, `Community 145`, `Community 146`, `Community 148`, `Community 151`, `Community 154`, `Community 156`, `Community 157`, `Community 162`, `Community 168`, `Community 169`, `Community 170`, `Community 173`, `Community 174`, `Community 175`, `Community 180`, `Community 183`, `Community 190`, `Community 194`, `Community 206`, `Community 211`, `Community 212`, `Community 214`, `Community 215`, `Community 218`, `Community 226`, `Community 230`, `Community 232`, `Community 239`, `Community 243`, `Community 247`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03225616921269095 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 19` to `Community 2`, `Community 3`, `Community 6`, `Community 8`, `Community 10`, `Community 11`, `Community 12`, `Community 141`, `Community 20`, `Community 21`, `Community 151`, `Community 26`, `Community 157`, `Community 30`, `Community 35`, `Community 173`, `Community 174`, `Community 50`, `Community 66`, `Community 196`, `Community 213`, `Community 87`, `Community 97`, `Community 101`, `Community 114`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.024680540343190945 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 8` to `Community 129`, `Community 130`, `Community 2`, `Community 3`, `Community 131`, `Community 6`, `Community 10`, `Community 11`, `Community 12`, `Community 19`, `Community 20`, `Community 21`, `Community 151`, `Community 26`, `Community 157`, `Community 30`, `Community 162`, `Community 35`, `Community 173`, `Community 50`, `Community 52`, `Community 190`, `Community 66`, `Community 206`, `Community 87`, `Community 97`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03311118163545964 - nodes in this community are weakly interconnected._