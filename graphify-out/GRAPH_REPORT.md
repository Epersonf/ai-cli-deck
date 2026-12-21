# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7421 nodes · 21185 edges · 234 communities (183 shown, 51 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1030 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `398b4c36`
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
- Community 227
- Community 228
- Community 229

## God Nodes (most connected - your core abstractions)
1. `vitest` - 331 edges
2. `useT()` - 266 edges
3. `react` - 167 edges
4. `invalid()` - 126 edges
5. `Container` - 113 edges
6. `notFound()` - 113 edges
7. `Session` - 96 edges
8. `Json` - 93 edges
9. `createHarness()` - 88 edges
10. `parseWith()` - 83 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `UsageMeter` --references--> `UsageHistory`  [EXTRACTED]
  apps/server/src/application/UsageMeter.ts → packages/shared/src/usage.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (234 total, 51 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (115): ChatSessions, App(), ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), ChatHeader, OriginTag() (+107 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (86): Entry, AndroidBridge, downloadImage(), ImageCard(), Props, Props, SteerDialog(), show() (+78 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (87): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+79 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (59): LoginThrottle, Window, ReplyLinks, put(), service(), SecretBroker, TokenSavingService, DeviceRequest (+51 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (67): autoCompactId(), autoCompactOptions(), STEPS, CacheWarning, cacheWarning(), now, ChatPane(), Props (+59 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (52): Target, TARGETS, runSetup(), PluginContext, PluginInstallResult, PluginRuntime, script, stringEnv() (+44 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (46): Dialog, MessageOrigin, AppBridge, DeckWindow, useChatNotifications(), Props, NearbyList(), useNetwork (+38 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (46): importRequest(), PendingSecret, ErrorKind, invalid(), notFound(), STATUS, WrongPasswordError, FileReader (+38 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (29): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), service(), BrowserHarnessDeps, BrowserHarnessInstaller (+21 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (33): ChatServiceDeps, Entry, AccountLimit, ChatReader, ChatSupport, AgentSetup, ModelListing, Provider (+25 more)

### Community 10 - "Community 10"
Cohesion: 0.07
Nodes (30): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+22 more)

### Community 11 - "Community 11"
Cohesion: 0.09
Nodes (30): AgentConfig, locate(), jsonList(), antigravityCommand(), antigravityPromptUsage(), antigravityUsageUpdate(), num(), obj() (+22 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (29): SecureLink, viaLink(), viaSelf(), Head, Mux, StreamHandler, FakeLink, bridge() (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (48): fakePython(), ON, createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes() (+40 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (25): startWakeSignal(), MuseTokenService, MuseTokenStore, createAgentPort(), engine(), createAuth(), createOtp(), JsonAuthStore (+17 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, removeProfile(), customProfile(), exportTemplate(), indent(), NOTES (+24 more)

### Community 16 - "Community 16"
Cohesion: 0.08
Nodes (42): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+34 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (47): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+39 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (48): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+40 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (43): Attachments(), Props, ToolGlyph(), attachmentImageUrl(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs (+35 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (40): MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, briefingUsed(), buildTree() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (32): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, shorten() (+24 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (42): peerIdOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+34 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (25): filterEntries(), PortAllocator, PortRange, SessionManagerDeps, IGNORED, MAX_FILE_BYTES, entry(), setup() (+17 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (16): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari (+8 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (19): antigravityAuth(), AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (30): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence(), FolderSizer (+22 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (25): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+17 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (42): resolveCwd(), MuseRateLimiter, machinePath(), Outgoing, readPath(), writePath(), SecurityOptions, FORWARDED (+34 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (20): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+12 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (11): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+3 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (25): AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem(), itemType (+17 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (22): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+14 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (17): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+9 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (18): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+10 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (29): killTree(), CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml(), CodexBin, resolveCodex() (+21 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (17): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+9 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (31): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, ModelFooter(), isTop() (+23 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (31): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, Props (+23 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (23): bookWith(), turn(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT (+15 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (14): AgentCapabilities, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, AntigravityPermissions, AskOptions (+6 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (22): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+14 more)

### Community 47 - "Community 47"
Cohesion: 0.11
Nodes (12): ChatBook, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice, RunnerDeps (+4 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (21): terminalIo, ProviderRegistry, runInstallCommand(), env, node(), runRtkCommand(), dirs, createProfileService() (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (16): UserInput, AppServer, CodexAppServerConnection, config, connect(), spec(), codexAppServerInput(), CodexAppServerError (+8 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (28): reason(), open(), STATUS, WebhookDialog(), test(), ProviderInstall(), install(), chatApi (+20 more)

### Community 51 - "Community 51"
Cohesion: 0.13
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (25): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), mcpServerRoutes() (+17 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (7): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryMarkdownCodec, MemoryTree, MemoryTreeSchema

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (5): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (11): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Cache (+3 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 64 - "Community 64"
Cohesion: 0.12
Nodes (12): ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), setup(), setup(), fakeSessions() (+4 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (18): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), loadIdentity() (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (9): opencode, SignInDeps, AuthCli, LoginChild, LoginKind, context(), setup(), FakeChild (+1 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (17): fakeQuery(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher (+9 more)

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.11
Nodes (20): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+12 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (12): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), ListenerHandlers (+4 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (10): RtkHooks, RtkHooksDeps, JsonTokenSavingStore, AgentToolsSettingsSchema, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingState (+2 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (20): fold(), searchTools(), ToolEntry, ToolGroup, ToolRow(), OFF, open(), RTK (+12 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (34): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+26 more)

### Community 75 - "Community 75"
Cohesion: 0.14
Nodes (4): SessionEdits, SessionManager, SessionRegistry, tasksTerminal()

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (20): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+12 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (6): DeckDiagnostics, DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (15): setup(), TemplateServiceDeps, addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues() (+7 more)

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (17): draftOf(), DraftState, useDraft, activeToken(), applyToken(), mentionText(), Token, Props (+9 more)

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (4): playwright-core@^1.64.1, PlaywrightEngine, PlaywrightPage, playwright-core

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (5): ModelBook, modelSource(), FactoryDeps, RuntimeFactory, sessionRetry()

### Community 90 - "Community 90"
Cohesion: 0.14
Nodes (14): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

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
Cohesion: 0.12
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 99 - "Community 99"
Cohesion: 0.20
Nodes (20): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+12 more)

### Community 100 - "Community 100"
Cohesion: 0.12
Nodes (19): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+11 more)

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 102 - "Community 102"
Cohesion: 0.16
Nodes (6): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (11): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage() (+3 more)

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (11): existingDir(), newSession(), Origin, recoverDirectory(), CreateOptions, size(), withMeta(), Runtime (+3 more)

### Community 107 - "Community 107"
Cohesion: 0.21
Nodes (17): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+9 more)

### Community 108 - "Community 108"
Cohesion: 0.19
Nodes (13): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+5 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (10): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), SocketHandlers (+2 more)

### Community 112 - "Community 112"
Cohesion: 0.14
Nodes (10): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+2 more)

### Community 113 - "Community 113"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (11): defaultShell(), Env, pathKey(), prependToPath(), createMachine(), killTree(), runShell(), ShellOptions (+3 more)

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (10): GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ(), Props (+2 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.14
Nodes (6): GitReviewDeps, GitReviewService, GitReviewPort, gitRoutes(), id(), GitReview

### Community 120 - "Community 120"
Cohesion: 0.08
Nodes (16): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+8 more)

### Community 121 - "Community 121"
Cohesion: 0.14
Nodes (16): LoginScreen(), submit(), Mode, Props, ChatTasks(), stop(), ChatTask, runningCount() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatus (+9 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (15): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+7 more)

### Community 124 - "Community 124"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 125 - "Community 125"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 126 - "Community 126"
Cohesion: 0.12
Nodes (17): socketUrl(), sessionSocketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url() (+9 more)

### Community 127 - "Community 127"
Cohesion: 0.14
Nodes (9): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles() (+1 more)

### Community 128 - "Community 128"
Cohesion: 0.14
Nodes (7): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate, DesktopUpdateSchema

### Community 129 - "Community 129"
Cohesion: 0.17
Nodes (10): AGENT_GUIDE, agentGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create() (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (9): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (5): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage

### Community 134 - "Community 134"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 135 - "Community 135"
Cohesion: 0.11
Nodes (17): ChatConfigSchema, ImageInputSchema, PartialSchema, PermissionModeSchema, ClientMessage, ClientMessageSchema, parseClientMessage(), ServerMessage (+9 more)

### Community 138 - "Community 138"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 140 - "Community 140"
Cohesion: 0.19
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (4): create(), binary(), create(), binary()

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (16): varsFor(), AgentKindSchema, isHttpUrl(), template, ImportTemplateBodySchema, ProfileTemplateSchema, TemplateField, TemplateFieldSchema (+8 more)

### Community 143 - "Community 143"
Cohesion: 0.23
Nodes (10): en, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (10): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), copy(), toast(), ToastHost() (+2 more)

### Community 145 - "Community 145"
Cohesion: 0.15
Nodes (4): ModelState, ModelStore, FileSchema, JsonModelStore

### Community 146 - "Community 146"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.15
Nodes (5): ChatEntry, ChatTurn, FakeChatReader, FakeStore, FakeSystem

### Community 148 - "Community 148"
Cohesion: 0.20
Nodes (7): ChatFilesPort, ChatFiles, chatServices(), GitOutput, GitRun, runGit(), workspaceServices()

### Community 149 - "Community 149"
Cohesion: 0.20
Nodes (8): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), TOKEN_HEADER

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (8): configOptions, send(), update(), [variant, ...args], args, configOptions, send(), update()

### Community 152 - "Community 152"
Cohesion: 0.15
Nodes (9): Props, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod (+1 more)

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (3): ChatWatchDeps, ORCHESTRATION_LIMITS, OrchestrationSessions

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.13
Nodes (8): ImportBody, ListQuery, NoteParams, Params, WriteBody, IdParams, RelatedQuery, TreeQuery

### Community 158 - "Community 158"
Cohesion: 0.14
Nodes (13): AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+5 more)

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (3): ReleaseUpdater, AuthStatusSchema, electron

### Community 162 - "Community 162"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.26
Nodes (5): DeckError, forbidden(), unavailable(), HttpPhoneBridge, phoneFromEnv()

### Community 168 - "Community 168"
Cohesion: 0.26
Nodes (3): UsageHistoryStore, FileUsageHistoryStore, UsageHistory

### Community 169 - "Community 169"
Cohesion: 0.21
Nodes (8): NoteHeader, NoteHeaderSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 170 - "Community 170"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 171 - "Community 171"
Cohesion: 0.26
Nodes (9): ModelChoiceSchema, QueuedMessageSchema, AssistantImageEventSchema, ChatEvent, ChatEventSchema, ChatMessageOrigin, ChatMessageOriginSchema, ChatRetrySchema (+1 more)

### Community 173 - "Community 173"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 174 - "Community 174"
Cohesion: 0.23
Nodes (3): ChatViewers, liveServices(), ChatWatch

### Community 175 - "Community 175"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 176 - "Community 176"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 179 - "Community 179"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 180 - "Community 180"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 182 - "Community 182"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 186 - "Community 186"
Cohesion: 0.27
Nodes (6): RetryBanner(), action(), host, show(), state, useNow()

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 191 - "Community 191"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 196 - "Community 196"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 197 - "Community 197"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 198 - "Community 198"
Cohesion: 0.22
Nodes (8): FileContent, FileContentSchema, FileEntry, FileEntrySchema, FindResponseSchema, GitStatusSchema, TreeResponse, TreeResponseSchema

### Community 200 - "Community 200"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 202 - "Community 202"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 206 - "Community 206"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 207 - "Community 207"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 208 - "Community 208"
Cohesion: 0.40
Nodes (3): digest(), safeEqual(), tokensMatch()

### Community 216 - "Community 216"
Cohesion: 0.70
Nodes (5): PasswordSection(), apply(), load(), remove(), submit()

### Community 218 - "Community 218"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 219 - "Community 219"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 220 - "Community 220"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 224 - "Community 224"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `HIGH`, `LOW`, `MEDIUM`, `DECK_HOST` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1996 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 10` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 26`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 64`, `Community 66`, `Community 67`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 73`, `Community 76`, `Community 77`, `Community 83`, `Community 84`, `Community 85`, `Community 90`, `Community 91`, `Community 97`, `Community 98`, `Community 99`, `Community 100`, `Community 101`, `Community 103`, `Community 107`, `Community 109`, `Community 112`, `Community 114`, `Community 115`, `Community 117`, `Community 121`, `Community 122`, `Community 128`, `Community 129`, `Community 130`, `Community 134`, `Community 135`, `Community 138`, `Community 139`, `Community 142`, `Community 144`, `Community 146`, `Community 152`, `Community 155`, `Community 162`, `Community 166`, `Community 175`, `Community 177`, `Community 178`, `Community 179`, `Community 184`, `Community 185`, `Community 186`, `Community 196`, `Community 197`, `Community 200`, `Community 202`, `Community 206`, `Community 207`, `Community 218`, `Community 227`, `Community 229`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `HIGH`, `LOW` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02402303578774167 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 2`, `Community 4`, `Community 6`, `Community 144`, `Community 146`, `Community 19`, `Community 18`, `Community 20`, `Community 42`, `Community 43`, `Community 50`, `Community 186`, `Community 187`, `Community 201`, `Community 73`, `Community 77`, `Community 85`, `Community 216`, `Community 97`, `Community 99`, `Community 108`, `Community 121`, `Community 123`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02612289887021218 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 0`, `Community 2`, `Community 4`, `Community 6`, `Community 134`, `Community 144`, `Community 146`, `Community 18`, `Community 19`, `Community 20`, `Community 42`, `Community 43`, `Community 175`, `Community 50`, `Community 179`, `Community 186`, `Community 58`, `Community 62`, `Community 196`, `Community 71`, `Community 73`, `Community 77`, `Community 85`, `Community 97`, `Community 99`, `Community 100`, `Community 108`, `Community 116`, `Community 121`, `Community 123`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.027192552670259676 - nodes in this community are weakly interconnected._