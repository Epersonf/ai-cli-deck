# Graph Report - ai-cli-deck  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7352 nodes · 20921 edges · 237 communities (184 shown, 53 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1007 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `654f602a`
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
- Community 232

## God Nodes (most connected - your core abstractions)
1. `vitest` - 320 edges
2. `useT()` - 264 edges
3. `react` - 162 edges
4. `invalid()` - 120 edges
5. `notFound()` - 109 edges
6. `Container` - 103 edges
7. `Session` - 96 edges
8. `Json` - 93 edges
9. `createHarness()` - 88 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (237 total, 53 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (41): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer() (+33 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (97): fakePython(), ON, MachinePort, ProfileBundles, ProviderStatusInfo, Container, createApp(), LEVELS (+89 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (60): killTree(), locate(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, Permission (+52 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (70): App(), ApprovalsPanel(), MemoryApproval(), show(), OriginTag(), RemoteBadge(), useAndroidBack(), working (+62 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (67): copy(), ChatHeader, Props, ChatPane(), Props, useReportViewing(), ChatState, EMPTY (+59 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (48): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+40 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (48): AgentMemoryTools, Pending, ApprovalService, worktreePathFor(), Origin, planRewind(), RewindPlan, RewindRequest (+40 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (45): ChatViewers, cutText(), liveServices(), ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound (+37 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (34): folders, LuaPluginRecord, local, remote, SLASH_FILES, SlashFile, RawFileEntry, script (+26 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (30): AgentMemoryDeps, SessionDirectory, ChatSessions, LimitProbe, limit, setup(), MemoryService, newSession() (+22 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (52): guardedSink(), AgentSink, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), fakeQuery() (+44 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (49): Dialog, ApprovalsBadge(), useApprovals, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList() (+41 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (26): UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec() (+18 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (25): asLimits(), Limit, LimitBook, LimitStore, ModelBook, ModelState, ModelStore, Entry (+17 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (37): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+29 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (55): AccessView, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+47 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (40): IntegrationsDialog(), EMPTY, McpAddDialog(), McpDialog(), run(), message(), claude, codex (+32 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (27): SecureLink, viaLink(), viaSelf(), Head, Mux, StreamHandler, FakeLink, text() (+19 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (33): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), ModePlates(), OtpActive(), OtpPending() (+25 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (21): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+13 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (21): GitReviewDeps, GitReviewService, GitReviewPort, PlaywrightEngine, ChatFiles, FileReader, GitReviewCli, pathsOf() (+13 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (20): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, dial(), answerQueries(), Beacon (+12 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (26): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+18 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (24): memoryBriefing(), defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryStorePort, NoteHeader, NoteHeaderSchema (+16 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (43): ACCEPT, useChat(), ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props (+35 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (49): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+41 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (38): runSetup(), PluginRuntime, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+30 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (38): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+30 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+10 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (10): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+2 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (26): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+18 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (18): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, Skill (+10 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (10): ChatCompaction, Deps, AgentCapabilities, AgentPort, AgentRun, AgentSpec, RewindResult, FakeAgentPort (+2 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (27): PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, ipv4(), KEPT_LOCAL (+19 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (22): TemplateStorePort, defaultShell(), Env, pathKey(), prependToPath(), dirs, withPlugin(), createProfileService() (+14 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (19): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, runInstallCommand() (+11 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (17): ApprovalDeps, filterEntries(), PortAllocator, PortRange, recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry() (+9 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (11): PermissionAnswer, AntigravityPermissions, AntigravityRun, GrokRun, dirs, input(), runs, setup() (+3 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (20): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginContext, PluginHooks, PluginInstallResult (+12 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (29): draftOf(), DraftState, useDraft, activeToken(), applyToken(), mentionText(), Token, Props (+21 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (18): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+10 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (29): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, ImportPluginDialog(), select(), ImportTemplateDialog(), submit() (+21 more)

### Community 44 - "Community 44"
Cohesion: 0.13
Nodes (28): AgentTools, DeviceActionShape, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool() (+20 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (17): InputChannel, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage() (+9 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (26): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message() (+18 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (26): MemoryExplorer(), Props, MemoryRelations(), briefingUsed(), buildTree(), build(), byName(), byTitle() (+18 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (22): chatReplay(), Origin, events, origin, replayPrompt(), toInfo(), Client, replay() (+14 more)

### Community 49 - "Community 49"
Cohesion: 0.13
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (15): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, shorten() (+7 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (38): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+30 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (16): startWakeSignal(), createAuth(), chatServices(), assertSecureBind(), isLoopbackHost(), LOOPBACK, stringEnv(), TemporaryFileCleaner (+8 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 55 - "Community 55"
Cohesion: 0.13
Nodes (31): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+23 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (6): LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (8): root, AppErrorBoundary, Props, State, host(), trackViewport(), Viewport, ViewportHost

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (17): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request() (+9 more)

### Community 59 - "Community 59"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (36): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+28 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (11): applyMemoryRequest(), PendingSecret, SecretBroker, createMachine(), SecretEnvWriter, setup(), agentSecretTools(), connect() (+3 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (5): agentSkillTools(), createAgentTools(), phone(), self(), shown()

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (24): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+16 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (17): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), profileBundles(), device() (+9 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (6): DeckDiagnostics, DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (15): BoardDeps, Entry, TaskBoard, TasksState, NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, Task (+7 more)

### Community 72 - "Community 72"
Cohesion: 0.14
Nodes (26): OpenChatButton(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), ToolGlyph() (+18 more)

### Community 73 - "Community 73"
Cohesion: 0.13
Nodes (5): ActivityMonitor, DesktopApplication, TrayController, WindowController, electron

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 75 - "Community 75"
Cohesion: 0.13
Nodes (8): Active, SignInFlows, SignInDeps, SignInService, AuthCli, signInRoutes(), idOf(), SignInFlow

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (11): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), ListenerHandlers (+3 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 78 - "Community 78"
Cohesion: 0.13
Nodes (22): SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLocalClient(), isLoopbackAddress(), isLoopbackHostname() (+14 more)

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (6): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (19): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, MessageRow, Props (+11 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (7): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 83 - "Community 83"
Cohesion: 0.17
Nodes (17): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+9 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (18): OtpAccess, OtpAccessDeps, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri() (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.10
Nodes (11): MessageList(), { rowRender }, OlderButton(), Props, show(), Options, Box(), mount() (+3 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (20): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+12 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (8): Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema, ChatOrigin

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 93 - "Community 93"
Cohesion: 0.13
Nodes (18): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), RISKY, runShell(), shellWaiting() (+10 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (10): MemoryBranch(), Props, View, FolderProps, NoteProps, FolderNode, RootNode, Props (+2 more)

### Community 95 - "Community 95"
Cohesion: 0.20
Nodes (19): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+11 more)

### Community 96 - "Community 96"
Cohesion: 0.10
Nodes (13): socketUrl(), getToken(), initToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush() (+5 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (20): ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AGENT_EFFORTS, AGENT_MODES (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 99 - "Community 99"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 100 - "Community 100"
Cohesion: 0.12
Nodes (5): LoginChild, create(), binary(), create(), binary()

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (14): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+6 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (17): none, DeckNameSchema, DEFAULT_PEER_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH (+9 more)

### Community 104 - "Community 104"
Cohesion: 0.16
Nodes (14): claudeCommand(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher (+6 more)

### Community 105 - "Community 105"
Cohesion: 0.10
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 106 - "Community 106"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (5): NetworkService, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus

### Community 110 - "Community 110"
Cohesion: 0.16
Nodes (12): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), wsPeerSocket(), escape(), innerPath() (+4 more)

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (10): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+2 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (17): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, isHttpUrl() (+9 more)

### Community 113 - "Community 113"
Cohesion: 0.17
Nodes (14): FlowStepper(), copy(), KeyForm(), SignInDialog(), refresh(), succeeded(), DialogActions(), Disclosure() (+6 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (12): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), killTree(), runShell(), ShellOptions (+4 more)

### Community 116 - "Community 116"
Cohesion: 0.17
Nodes (8): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), Props, McpServer, McpServerView

### Community 117 - "Community 117"
Cohesion: 0.12
Nodes (6): opencode, LoginKind, LoginSupport, setup(), FakeChild, service()

### Community 118 - "Community 118"
Cohesion: 0.18
Nodes (13): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+5 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (14): exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), FileContent, FileContentSchema, FileEntry (+6 more)

### Community 120 - "Community 120"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 121 - "Community 121"
Cohesion: 0.20
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 123 - "Community 123"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 124 - "Community 124"
Cohesion: 0.11
Nodes (18): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+10 more)

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (17): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+9 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (7): LuaScriptPort, fengari, FengariApi, LuaLibraries, LuaScriptSandbox, LuaState, OpenLibrary

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (10): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor() (+2 more)

### Community 134 - "Community 134"
Cohesion: 0.11
Nodes (14): chatApi, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema (+6 more)

### Community 136 - "Community 136"
Cohesion: 0.16
Nodes (8): LoginThrottle, Window, authRoutes(), tooMany(), app(), enable(), send(), LAN

### Community 137 - "Community 137"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 138 - "Community 138"
Cohesion: 0.12
Nodes (14): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+6 more)

### Community 139 - "Community 139"
Cohesion: 0.15
Nodes (3): QueryLike, cutRun(), stopAnswer()

### Community 140 - "Community 140"
Cohesion: 0.19
Nodes (9): Block, focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Props, Older (+1 more)

### Community 142 - "Community 142"
Cohesion: 0.19
Nodes (12): button(), calls, click(), host, info(), manifest, mount(), ready() (+4 more)

### Community 143 - "Community 143"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 145 - "Community 145"
Cohesion: 0.17
Nodes (3): NetworkServiceDeps, PairingRequests, setup()

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (4): active(), OtpThrottle, setup(), otpKit()

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (8): configOptions, send(), update(), [variant, ...args], args, configOptions, send(), update()

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 150 - "Community 150"
Cohesion: 0.36
Nodes (8): CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow(), OTP

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (11): ImportDialog(), branch(), flip(), MemoryHost(), MemoryPage(), useMemory, useMemoryView(), message() (+3 more)

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (4): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture()

### Community 155 - "Community 155"
Cohesion: 0.27
Nodes (6): AGENT_GUIDE, agentGuide(), claude, codex, codexGuide(), providerCtx

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 159 - "Community 159"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 160 - "Community 160"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 161 - "Community 161"
Cohesion: 0.23
Nodes (11): ApiError, errorBody(), extensionOf(), failure(), Method, requestHere(), send(), sendRaw() (+3 more)

### Community 162 - "Community 162"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 165 - "Community 165"
Cohesion: 0.27
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 166 - "Community 166"
Cohesion: 0.26
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 169 - "Community 169"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 170 - "Community 170"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 171 - "Community 171"
Cohesion: 0.26
Nodes (6): claudeProjectDir(), createClaudeDriver(), claudeRewind(), entryBefore(), restoreFiles(), spec

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 174 - "Community 174"
Cohesion: 0.24
Nodes (5): textEncoding(), isLocalUrl(), LOCAL_HOSTS, parseLocalUrl(), normalizeUrl()

### Community 175 - "Community 175"
Cohesion: 0.35
Nodes (5): agentChatTools(), profile(), relay(), sourceName(), target()

### Community 176 - "Community 176"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 178 - "Community 178"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 179 - "Community 179"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (3): ArchiveBody, ForceQuery, IdParams

### Community 181 - "Community 181"
Cohesion: 0.24
Nodes (8): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery

### Community 182 - "Community 182"
Cohesion: 0.29
Nodes (7): Props, ChatInput, ChatTarget, json(), Made, orchestrationTarget(), Sent

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 185 - "Community 185"
Cohesion: 0.29
Nodes (7): AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand(), stripAuth(), fold(), user

### Community 186 - "Community 186"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 187 - "Community 187"
Cohesion: 0.22
Nodes (8): ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, MemoryScopeSchema, EVENTS_WS_PATH, PushMessageSchema

### Community 189 - "Community 189"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 190 - "Community 190"
Cohesion: 0.28
Nodes (6): fakePython(), ON, service(), fakePython(), OFF, service()

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (6): clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 195 - "Community 195"
Cohesion: 0.31
Nodes (7): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, need(), parseSpot(), runDeviceAction(), terminal()

### Community 197 - "Community 197"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 198 - "Community 198"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 199 - "Community 199"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 202 - "Community 202"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 204 - "Community 204"
Cohesion: 0.29
Nodes (3): electron-updater@^6.7.3, ReleaseUpdater, electron-updater

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (3): DEFAULT_AUTO_COMPACT, parseAutoCompact(), AutoCompactSchema

### Community 210 - "Community 210"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 211 - "Community 211"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 218 - "Community 218"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 224 - "Community 224"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 225 - "Community 225"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 229 - "Community 229"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `host`, `HIGH`, `LOW`, `MEDIUM`, `DECK_HOST` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1977 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 51`, `Community 52`, `Community 53`, `Community 55`, `Community 57`, `Community 61`, `Community 63`, `Community 64`, `Community 66`, `Community 68`, `Community 72`, `Community 74`, `Community 78`, `Community 80`, `Community 82`, `Community 83`, `Community 84`, `Community 88`, `Community 89`, `Community 93`, `Community 95`, `Community 97`, `Community 101`, `Community 104`, `Community 106`, `Community 111`, `Community 112`, `Community 115`, `Community 117`, `Community 118`, `Community 119`, `Community 121`, `Community 123`, `Community 127`, `Community 129`, `Community 130`, `Community 133`, `Community 136`, `Community 137`, `Community 139`, `Community 140`, `Community 142`, `Community 144`, `Community 145`, `Community 146`, `Community 148`, `Community 150`, `Community 154`, `Community 155`, `Community 159`, `Community 160`, `Community 162`, `Community 165`, `Community 166`, `Community 170`, `Community 171`, `Community 174`, `Community 177`, `Community 178`, `Community 181`, `Community 182`, `Community 185`, `Community 190`, `Community 193`, `Community 197`, `Community 198`, `Community 202`, `Community 205`, `Community 207`, `Community 210`, `Community 211`, `Community 220`, `Community 227`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `host`, `HIGH`, `LOW` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.029847238542890717 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 19` to `Community 3`, `Community 4`, `Community 5`, `Community 11`, `Community 15`, `Community 144`, `Community 17`, `Community 150`, `Community 151`, `Community 24`, `Community 25`, `Community 160`, `Community 40`, `Community 43`, `Community 46`, `Community 47`, `Community 177`, `Community 182`, `Community 183`, `Community 68`, `Community 72`, `Community 201`, `Community 80`, `Community 88`, `Community 218`, `Community 93`, `Community 95`, `Community 112`, `Community 113`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03143032535297729 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 11` to `Community 3`, `Community 4`, `Community 5`, `Community 140`, `Community 142`, `Community 15`, `Community 17`, `Community 19`, `Community 150`, `Community 151`, `Community 24`, `Community 25`, `Community 160`, `Community 40`, `Community 43`, `Community 46`, `Community 47`, `Community 177`, `Community 178`, `Community 51`, `Community 57`, `Community 63`, `Community 68`, `Community 197`, `Community 80`, `Community 88`, `Community 93`, `Community 95`, `Community 105`, `Community 112`, `Community 113`, `Community 123`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04973340687626402 - nodes in this community are weakly interconnected._