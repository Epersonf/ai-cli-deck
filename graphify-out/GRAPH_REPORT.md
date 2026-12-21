# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7521 nodes · 21631 edges · 265 communities (197 shown, 68 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a2c3b256`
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
- Community 248
- Community 249
- Community 250
- Community 251
- Community 266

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
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts

## Import Cycles
- None detected.

## Communities (265 total, 68 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (48): App(), Dialog, ApprovalsPanel(), useApprovals, AppBridge, DeckWindow, useChatNotifications(), UserMessage() (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (44): AgentToolsDeps, fakePython(), ON, GraphifyDeps, removeProfile(), ReplyLinks, put(), SecretBroker (+36 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (55): NoteHeader, NoteHeaderSchema, Props, MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations() (+47 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (57): MemoryApproval(), OriginTag(), Props, SteerDialog(), show(), DevicesDialog(), PairDialog(), Props (+49 more)

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (22): ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), FileList() (+14 more)

### Community 5 - "Community 5"
Cohesion: 0.07
Nodes (29): TitlesState, useChatTitles, IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, groupSessions() (+21 more)

### Community 6 - "Community 6"
Cohesion: 0.12
Nodes (19): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+11 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (40): agentMemory(), folderAt(), own(), AgentMemoryTools, memoryBriefing(), MemoryFolderActions, addFolder(), chain() (+32 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (32): fakePython(), ON, service(), dirs, folders, local, remote, folder() (+24 more)

### Community 9 - "Community 9"
Cohesion: 0.07
Nodes (45): loadIdentity(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+37 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (25): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+17 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (31): SessionDirectory, ChatActionsDeps, existingDir(), newSession(), Origin, ChatWatchDeps, ORCHESTRATION_LIMITS, OrchestrationSessions (+23 more)

### Community 12 - "Community 12"
Cohesion: 0.14
Nodes (7): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), acquireWakeLock(), Props, DesktopUpdate

### Community 13 - "Community 13"
Cohesion: 0.09
Nodes (23): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), addProfile(), ALIASES, configDir(), knownTemplates() (+15 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (42): resolveCwd(), startWakeSignal(), PortAllocator, PortRange, RtkHooksDeps, Target, TARGETS, conflict() (+34 more)

### Community 15 - "Community 15"
Cohesion: 0.23
Nodes (6): CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml()

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (35): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+27 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (39): ChatHeader, Props, ChatTasks(), HeaderPopover(), Props, Markdown, MarkdownContent(), openLink() (+31 more)

### Community 18 - "Community 18"
Cohesion: 0.08
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (36): runSetup(), PluginRuntime, script, centralRecord(), collectEntries(), walk(), Done, dosTime() (+28 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (34): ClientRateLimiter, digest(), safeEqual(), SecurityOptions, aiClientAuthorized(), hash, token, isClientRequest() (+26 more)

### Community 21 - "Community 21"
Cohesion: 0.09
Nodes (14): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+6 more)

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (66): Cache, UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now (+58 more)

### Community 23 - "Community 23"
Cohesion: 0.10
Nodes (7): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, deck(), NetworkStore, NetworkStatus

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (32): FlowStepper(), KeyForm(), button(), calls, click(), host, info(), manifest (+24 more)

### Community 25 - "Community 25"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (29): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+21 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (8): LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, agentPluginTools(), requireService()

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (27): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+19 more)

### Community 31 - "Community 31"
Cohesion: 0.11
Nodes (16): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+8 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (33): jsonCall(), jsonOf(), parse(), text(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget() (+25 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (24): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell() (+16 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (10): batteryName(), BatteryRule, checkBattery(), BoardDeps, Entry, TaskBoard, TaskService, setupTasks() (+2 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (25): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+17 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (32): toInfo(), notFound(), agentSkillTools(), sessionOf(), aiClientChatRoutes(), CreateBody, DecisionBody, IdParams (+24 more)

### Community 37 - "Community 37"
Cohesion: 0.21
Nodes (15): ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold(), foldMapped(), matchesQuery() (+7 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (42): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+34 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (32): AgentConfig, AgentSpec, UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect() (+24 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (40): testPlugin(), createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes() (+32 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.11
Nodes (17): assertSecureBind(), isLoopbackHost(), LOOPBACK, TailnetLinkStatus, TailscaleStatus, ipv4(), KEPT_LOCAL, keptLocal() (+9 more)

### Community 43 - "Community 43"
Cohesion: 0.05
Nodes (55): AgentSink, killTree(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityPermissions, Permission (+47 more)

### Community 44 - "Community 44"
Cohesion: 0.03
Nodes (42): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, ChatRetry, planRewind(), ChatRuntime (+34 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 46 - "Community 46"
Cohesion: 0.10
Nodes (21): fold(), searchTools(), ToolEntry, ToolGroup, ToolProgress, ToolRow(), OFF, open() (+13 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (18): claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), ClaudeUsageAnswer, createClaudeDriver() (+10 more)

### Community 49 - "Community 49"
Cohesion: 0.04
Nodes (40): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+32 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (18): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+10 more)

### Community 52 - "Community 52"
Cohesion: 0.15
Nodes (18): MicButton(), recordable(), canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud(), VoiceToggles() (+10 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (14): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+6 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (41): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+33 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (19): forbidden(), FilesPort, RawFileEntry, FileReader, kindOf(), depth(), FileFinder, listProjectFiles() (+11 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (24): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, BackWindow, handlers, useAndroidBack(), sessionRange() (+16 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (6): agentMetaTools(), internal(), createAgentTools(), phone(), self(), shown()

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (36): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (17): DeviceDeps, deviceRouter(), DeviceRouter, request(), target(), HERE, plain(), Target (+9 more)

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (9): Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema, ChatOrigin (+1 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (29): ChatPane(), Props, useReportViewing(), stop(), connectChat(), dispatchMessage(), loadOlder(), retryPending() (+21 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (35): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+27 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 67 - "Community 67"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 68 - "Community 68"
Cohesion: 0.38
Nodes (3): OlderButton(), Props, show()

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 71 - "Community 71"
Cohesion: 0.21
Nodes (5): customProfile(), claude, createBuiltin(), codex, PROVIDERS

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (16): DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH (+8 more)

### Community 73 - "Community 73"
Cohesion: 0.17
Nodes (7): pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin(), withPlugin()

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (28): MessageRow, Props, seconds(), messageTime(), OpenChatButton(), show(), ChatInput, json() (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.05
Nodes (23): AgentRun, PermissionAnswer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+15 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (21): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps, ChatSessions (+13 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.17
Nodes (3): BrowserPages, BrowserService, BrowserStatus

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (20): key, setup(), Ask, PairingFlow, Open, PairingRequests, setup(), merge() (+12 more)

### Community 80 - "Community 80"
Cohesion: 0.14
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (27): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools() (+19 more)

### Community 84 - "Community 84"
Cohesion: 0.14
Nodes (10): GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ() (+2 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (4): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore, directories

### Community 86 - "Community 86"
Cohesion: 0.20
Nodes (9): setup(), many(), setup(), setup(), setup(), fakeSessions(), sessionOf(), chats (+1 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (23): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+15 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 90 - "Community 90"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (21): fromReplay(), CacheWarning, cacheWarning(), now, EMPTY, config, config, useChats (+13 more)

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 94 - "Community 94"
Cohesion: 0.16
Nodes (14): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+6 more)

### Community 95 - "Community 95"
Cohesion: 0.25
Nodes (17): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+9 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (17): install(), chatApi, errorBody(), extensionOf(), failure(), Method, request(), requestHere() (+9 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (25): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+17 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.15
Nodes (9): TemplateService, setup(), HISTORY, profileBundles(), walk(), TEMPLATE_SKELETON, IdParams, templateRoutes() (+1 more)

### Community 107 - "Community 107"
Cohesion: 0.23
Nodes (24): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+16 more)

### Community 108 - "Community 108"
Cohesion: 0.20
Nodes (9): AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema (+1 more)

### Community 109 - "Community 109"
Cohesion: 0.33
Nodes (6): clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 110 - "Community 110"
Cohesion: 0.09
Nodes (22): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), mcpServerRoutes(), NameParams, Params (+14 more)

### Community 111 - "Community 111"
Cohesion: 0.08
Nodes (18): terminalIo, runRtkCommand(), dirs, createProfileService(), Deps, ensureHome(), Env, findExecutable() (+10 more)

### Community 112 - "Community 112"
Cohesion: 0.08
Nodes (23): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.07
Nodes (34): AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer(), Props, TextBody(), AIClientConnection() (+26 more)

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (17): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+9 more)

### Community 115 - "Community 115"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (14): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+6 more)

### Community 117 - "Community 117"
Cohesion: 0.19
Nodes (8): GitReviewService, aiClientApiRoutes(), aiClientWorkspaceRoutes(), FileQuery, IdParams, TreeQuery, gitRoutes(), id()

### Community 118 - "Community 118"
Cohesion: 0.21
Nodes (16): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestNewManagerSetsHealthProbes() (+8 more)

### Community 119 - "Community 119"
Cohesion: 0.11
Nodes (7): create(), command(), create(), binary(), create(), binary(), env()

### Community 120 - "Community 120"
Cohesion: 0.23
Nodes (11): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+3 more)

### Community 121 - "Community 121"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 122 - "Community 122"
Cohesion: 0.11
Nodes (19): coarse(), Composer, Props, host, Parent(), { rowRender }, textareaSizer, QueueList() (+11 more)

### Community 125 - "Community 125"
Cohesion: 0.11
Nodes (19): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+11 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (6): SecretEnvWriter, LuaScriptSandbox, setup(), connect(), setupAgents(), memoryAccess()

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 129 - "Community 129"
Cohesion: 0.08
Nodes (8): ChatCompaction, Deps, AgentCapabilities, AgentPort, RewindResult, FakeAgentPort, AgentKind, Effort

### Community 130 - "Community 130"
Cohesion: 0.26
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 131 - "Community 131"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 132 - "Community 132"
Cohesion: 0.07
Nodes (14): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, SignInFlows, SignInDeps, SignInService, Provider, AuthCli (+6 more)

### Community 133 - "Community 133"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 134 - "Community 134"
Cohesion: 0.19
Nodes (13): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.20
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 137 - "Community 137"
Cohesion: 0.07
Nodes (11): BrowserHarnessDeps, BrowserHarnessInstaller, fixture(), GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, InstallProgressTracker, PlannedStep (+3 more)

### Community 138 - "Community 138"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (14): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery, IdParams (+6 more)

### Community 141 - "Community 141"
Cohesion: 0.31
Nodes (10): LiveCode(), CodeBar(), Mode, formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 142 - "Community 142"
Cohesion: 0.23
Nodes (6): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 143 - "Community 143"
Cohesion: 0.27
Nodes (5): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 144 - "Community 144"
Cohesion: 0.07
Nodes (35): LoginScreen(), mainAction(), Props, SendButton(), show(), clampRatio(), DEFAULT_LAYOUT, LayoutPref (+27 more)

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (4): JsonAgentToolsStore, times, AgentToolsSettings, AgentToolsStatus

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (3): AuthService, make(), WrongPasswordError

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (8): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey

### Community 148 - "Community 148"
Cohesion: 0.26
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 149 - "Community 149"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 151 - "Community 151"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 152 - "Community 152"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 153 - "Community 153"
Cohesion: 0.12
Nodes (18): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, ApiError (+10 more)

### Community 154 - "Community 154"
Cohesion: 0.43
Nodes (3): PasswordHash, PasswordHasherPort, ScryptHasher

### Community 158 - "Community 158"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 159 - "Community 159"
Cohesion: 0.23
Nodes (9): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run(), AGENT_EFFORTS (+1 more)

### Community 160 - "Community 160"
Cohesion: 0.07
Nodes (36): AgentFeaturesSchema, AgentKindSchema, AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+28 more)

### Community 161 - "Community 161"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (9): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.05
Nodes (22): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+14 more)

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (16): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+8 more)

### Community 166 - "Community 166"
Cohesion: 0.18
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (8): PREFS, BatteryManager, inApk(), isSaving(), load(), SaverPref, SaverState, useSaver

### Community 171 - "Community 171"
Cohesion: 0.30
Nodes (4): ChatEntry, ChatReader, ChatTurn, FakeChatReader

### Community 172 - "Community 172"
Cohesion: 0.27
Nodes (4): deepseekCredits(), create(), create(), binary()

### Community 174 - "Community 174"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 175 - "Community 175"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.20
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 179 - "Community 179"
Cohesion: 0.27
Nodes (10): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 181 - "Community 181"
Cohesion: 0.13
Nodes (5): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginHooks, UsageCredit

### Community 182 - "Community 182"
Cohesion: 0.38
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 183 - "Community 183"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 185 - "Community 185"
Cohesion: 0.36
Nodes (6): Entry, ModelListing, endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 187 - "Community 187"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 188 - "Community 188"
Cohesion: 0.08
Nodes (23): copyCurrentToken(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush() (+15 more)

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 194 - "Community 194"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 196 - "Community 196"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 197 - "Community 197"
Cohesion: 0.31
Nodes (3): ChatFilesPort, ChatFiles, GitRun

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.13
Nodes (11): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, parseJsonc(), removeTrailingCommas() (+3 more)

### Community 200 - "Community 200"
Cohesion: 0.05
Nodes (40): ApprovalsBadge(), FocusState, useMessageFocus, Props, ChatTarget, RemoteBadge(), onActivity(), working (+32 more)

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 205 - "Community 205"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 208 - "Community 208"
Cohesion: 0.10
Nodes (13): autoCompactId(), autoCompactOptions(), STEPS, useChat(), ComposerRow(), Props, OptionsToggle(), RISKY (+5 more)

### Community 209 - "Community 209"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 212 - "Community 212"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 213 - "Community 213"
Cohesion: 0.29
Nodes (6): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStatusSchema

### Community 214 - "Community 214"
Cohesion: 0.15
Nodes (5): fengari, FengariApi, LuaLibraries, LuaState, OpenLibrary

### Community 217 - "Community 217"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 218 - "Community 218"
Cohesion: 0.10
Nodes (10): configOptions, send(), update(), args, configOptions, send(), update(), server (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.09
Nodes (12): opencode, PluginAuthentication, PluginContext, PluginInstallResult, LoginChild, antigravityDriver, create(), binary() (+4 more)

### Community 221 - "Community 221"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 222 - "Community 222"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (7): nsis, allowToChangeInstallationDirectory, createDesktopShortcut, createStartMenuShortcut, oneClick, perMachine, shortcutName

### Community 226 - "Community 226"
Cohesion: 0.06
Nodes (46): Attachments(), Props, ModelFooter(), TodoPanel(), ToolGlyph(), ToolKind, attachmentImageUrl(), EntryIcon() (+38 more)

### Community 230 - "Community 230"
Cohesion: 0.33
Nodes (6): scripts, build, build:main, build:server, dist:win, typecheck

### Community 232 - "Community 232"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 236 - "Community 236"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 237 - "Community 237"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 238 - "Community 238"
Cohesion: 0.50
Nodes (3): ImportDialog(), branch(), flip()

### Community 239 - "Community 239"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 241 - "Community 241"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 242 - "Community 242"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 248 - "Community 248"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **35 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1883 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 27`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 56`, `Community 57`, `Community 59`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 67`, `Community 68`, `Community 69`, `Community 71`, `Community 74`, `Community 75`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 84`, `Community 85`, `Community 86`, `Community 88`, `Community 91`, `Community 92`, `Community 95`, `Community 105`, `Community 109`, `Community 111`, `Community 113`, `Community 114`, `Community 115`, `Community 116`, `Community 122`, `Community 127`, `Community 128`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 134`, `Community 135`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 141`, `Community 143`, `Community 144`, `Community 145`, `Community 147`, `Community 151`, `Community 152`, `Community 153`, `Community 159`, `Community 161`, `Community 163`, `Community 164`, `Community 166`, `Community 167`, `Community 174`, `Community 175`, `Community 178`, `Community 180`, `Community 182`, `Community 183`, `Community 185`, `Community 187`, `Community 194`, `Community 199`, `Community 200`, `Community 208`, `Community 209`, `Community 212`, `Community 213`, `Community 219`, `Community 221`, `Community 226`, `Community 228`, `Community 232`, `Community 236`, `Community 249`, `Community 250`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.050917336631622345 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 134`, `Community 141`, `Community 144`, `Community 17`, `Community 151`, `Community 24`, `Community 31`, `Community 167`, `Community 46`, `Community 179`, `Community 52`, `Community 182`, `Community 57`, `Community 63`, `Community 65`, `Community 68`, `Community 200`, `Community 74`, `Community 208`, `Community 82`, `Community 91`, `Community 94`, `Community 95`, `Community 226`, `Community 237`, `Community 238`, `Community 113`, `Community 120`, `Community 122`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.0545308740978348 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 2`, `Community 3`, `Community 4`, `Community 133`, `Community 6`, `Community 5`, `Community 138`, `Community 139`, `Community 141`, `Community 144`, `Community 17`, `Community 151`, `Community 24`, `Community 31`, `Community 46`, `Community 178`, `Community 179`, `Community 52`, `Community 182`, `Community 57`, `Community 59`, `Community 187`, `Community 63`, `Community 64`, `Community 65`, `Community 68`, `Community 200`, `Community 74`, `Community 208`, `Community 209`, `Community 82`, `Community 91`, `Community 94`, `Community 95`, `Community 226`, `Community 113`, `Community 115`, `Community 120`, `Community 122`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.049062049062049064 - nodes in this community are weakly interconnected._