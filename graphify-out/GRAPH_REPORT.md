# Graph Report - ai-cli-deck  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7343 nodes · 20905 edges · 258 communities (197 shown, 61 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1007 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f8a2555`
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
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253

## God Nodes (most connected - your core abstractions)
1. `vitest` - 319 edges
2. `useT()` - 264 edges
3. `react` - 160 edges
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
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `AgentToolsService` --references--> `AgentToolsSettings`  [EXTRACTED]
  apps/server/src/application/AgentToolsService.ts → packages/shared/src/tokenSaving.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `TemplateService` --references--> `ProfileTemplate`  [EXTRACTED]
  apps/server/src/application/TemplateService.ts → packages/shared/src/template.ts

## Import Cycles
- None detected.

## Communities (258 total, 61 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (42): ChatBook, bookWith(), turn(), walkBack(), ChatCompaction, ChatEdits, closeDangling(), KEEP_EVENTS (+34 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (65): AgentConfig, AgentSpec, UsageReading, UserInput, jsonList(), AcpResponder, Permission, antigravityPromptUsage() (+57 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (74): useAndroidBack(), ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer() (+66 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (74): ChatHeader, Props, ChatPane(), Props, useReportViewing(), ChatState, EMPTY, config (+66 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (54): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList(), useNetwork (+46 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (47): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+39 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (42): fakePython(), ON, ReplyLinks, put(), StorageInspector, MachinePort, ProfileBundles, ProviderStatusInfo (+34 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (57): copy(), draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props (+49 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (15): guardedSink(), Controls, AgentCapabilities, AgentRun, AgentSink, PermissionAnswer, RewindResult, AntigravityMap (+7 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (52): Props, SendChoice, SteerDialog(), show(), IntegrationsDialog(), LanguageSection(), EMPTY, McpAddDialog() (+44 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (33): TemplateServiceDeps, runSetup(), AccountLimit, ChatSupport, TemplateStorePort, Provider, ProviderUsageSnapshot, PluginContext (+25 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (63): resolveCwd(), importRequest(), notFound(), machinePath(), Outgoing, readPath(), writePath(), createApp() (+55 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (46): AgentToolsDeps, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, PluginInfo, FileSchema, McpSdkConfig, OtpRefused (+38 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (36): fakePython(), ON, service(), dirs, folders, RawFileEntry, JsonAuthStore, StoredAuthSchema (+28 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (32): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+24 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (50): Client, AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates() (+42 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (50): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+42 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (49): ACCEPT, ComposerRow(), MicButton(), recordable(), mainAction(), SendButton(), show(), canSpeak() (+41 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (31): GitReviewDeps, GitReviewService, GitPort, GitReviewPort, ChatFiles, chatServices(), GitReviewCli, pathsOf() (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (52): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+44 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (29): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+21 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (26): Activity, ActivityTracker, clip(), summaryOf(), setup(), Pending, ApprovalDeps, setup() (+18 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (39): DeviceRequest, viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), inside(), refused() (+31 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (16): ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), RtkHooksDeps, Target (+8 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (19): existingDir(), filterEntries(), PortAllocator, PortRange, recoverDirectory(), SessionManagerDeps, IGNORED, MAX_FILE_BYTES (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (30): createAgentPort(), engine(), createAuth(), createOtp(), assertSecureBind(), isLoopbackHost(), LOOPBACK, loadConfig() (+22 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (45): ModelFooter(), ToolGlyph(), ToolKind, KINDS, KeyForm(), button(), calls, click() (+37 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (31): jsonCall(), jsonOf(), parse(), text(), DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape (+23 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (23): Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (27): registerNewProfile(), ProfileService, ProfileServiceDeps, removeProfile(), customProfile(), TemplateService, setup(), ProfileStorePort (+19 more)

### Community 31 - "Community 31"
Cohesion: 0.10
Nodes (34): AgentTools, DeviceTools, OrchestrationDeps, OrchestrationTools, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool() (+26 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (35): MemoryBranch(), Props, View, DRAG_TYPE, briefingUsed(), buildTree(), build(), byName() (+27 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (31): LoginThrottle, Window, WrongPasswordError, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost() (+23 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (39): MessageRow, Props, seconds(), messageTime(), OpenChatButton(), Props, show(), ChatInput (+31 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (19): IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+11 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+4 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (13): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+5 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (21): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, DeckNameSchema, DEFAULT_PEER_PORT, DISCOVERY_PORT, NearbyDeck (+13 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (24): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message() (+16 more)

### Community 41 - "Community 41"
Cohesion: 0.10
Nodes (7): RuntimeFactory, SessionEdits, SessionManager, withMeta(), SessionRegistry, sessionRetry(), tasksTerminal()

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (23): applyMemoryRequest(), SecretBroker, defaultShell(), Env, pathKey(), prependToPath(), createMachine(), killTree() (+15 more)

### Community 43 - "Community 43"
Cohesion: 0.10
Nodes (12): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+4 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (14): ModelSource, Entry, ModelListing, compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc (+6 more)

### Community 45 - "Community 45"
Cohesion: 0.13
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (15): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles() (+7 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (12): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+4 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (6): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (13): SessionDirectory, ChatSessions, newSession(), Origin, ChatWatchDeps, OrchestrationSessions, CreateOptions, FakeStore (+5 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (29): script, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+21 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (26): b64(), bytesOf(), hangUp(), inbox(), Msg, askPairing(), Me, nameOf() (+18 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (27): runShell(), shellWaiting(), waiting, withShellOutput(), install(), API_BASE, socketUrl(), ApiError (+19 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (20): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.11
Nodes (15): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), CodexAppServerProcess, codexArgs(), codexConfigArgs() (+7 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 59 - "Community 59"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (22): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+14 more)

### Community 61 - "Community 61"
Cohesion: 0.12
Nodes (14): ChatViewers, liveServices(), ChatOrchestration, setup(), many(), setup(), ChatWatch, setup() (+6 more)

### Community 62 - "Community 62"
Cohesion: 0.13
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+24 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (14): terminalIo, runRtkCommand(), dirs, Env, findExecutable(), ProviderStatusResolver, READY, realStatusDeps() (+6 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (6): DeckDiagnostics, DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 72 - "Community 72"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 73 - "Community 73"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 75 - "Community 75"
Cohesion: 0.12
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 76 - "Community 76"
Cohesion: 0.13
Nodes (6): RtkHooks, service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (4): CodexAppServerRun, CodexAppServerRunControl, CodexAppServerSteering, rollout

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (25): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, template, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema (+17 more)

### Community 83 - "Community 83"
Cohesion: 0.10
Nodes (13): utf8Locale(), CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+5 more)

### Community 84 - "Community 84"
Cohesion: 0.18
Nodes (18): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (11): ChatService, ChatServiceDeps, shorten(), toInfo(), ChatEntry, ChatReader, IdParams, ListQuery (+3 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (16): setup(), chatSupport(), defaultChatHome(), BUILTIN_IDS, BUILTIN_TEMPLATES, read(), readLegacyKey(), readSecret() (+8 more)

### Community 89 - "Community 89"
Cohesion: 0.16
Nodes (16): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+8 more)

### Community 90 - "Community 90"
Cohesion: 0.13
Nodes (6): memoryBriefing(), MemoryDeps, MemoryStorePort, JsonMemoryStore, FakeMemoryStore, MemoryTree

### Community 91 - "Community 91"
Cohesion: 0.14
Nodes (12): fakeQuery(), sink(), claudeProjectDir(), spec, ClaudeUsageAnswer, createClaudeDriver(), QueryFn, spec (+4 more)

### Community 92 - "Community 92"
Cohesion: 0.17
Nodes (15): ephemeralKey(), publicOf(), rawOf(), SigningKey, SPKI, verifySignature(), acceptLink(), deriveKeys() (+7 more)

### Community 93 - "Community 93"
Cohesion: 0.14
Nodes (11): claudeCommand(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), deepseekCredits(), create() (+3 more)

### Community 94 - "Community 94"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 95 - "Community 95"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (5): antigravityAuth(), AntigravityConfig, AntigravityRpc, Pending, AntigravitySession

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (13): DEFAULT_AUTO_COMPACT, parseAutoCompact(), autoCompactId(), autoCompactOptions(), STEPS, ModeModelBar(), BarState, initial() (+5 more)

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (8): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), ChatFilesPort, ChatTurn, FakeChatFiles

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (16): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+8 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 104 - "Community 104"
Cohesion: 0.13
Nodes (16): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+8 more)

### Community 105 - "Community 105"
Cohesion: 0.19
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AuthCli, LoginKind, SignInFlow (+1 more)

### Community 106 - "Community 106"
Cohesion: 0.16
Nodes (3): LuaPlugins, LuaPluginRecord, LuaPluginStorePort

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (14): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+6 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (5): ListenerHandlers, listenForPeers(), Wire, wsWire(), ws

### Community 110 - "Community 110"
Cohesion: 0.18
Nodes (11): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+3 more)

### Community 111 - "Community 111"
Cohesion: 0.29
Nodes (16): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+8 more)

### Community 112 - "Community 112"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 113 - "Community 113"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (7): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate, DesktopUpdateSchema

### Community 116 - "Community 116"
Cohesion: 0.17
Nodes (5): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage

### Community 117 - "Community 117"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (17): ChatConfigSchema, ImageInputSchema, PartialSchema, ClientMessage, ClientMessageSchema, parseClientMessage(), ServerMessage, ServerMessageSchema (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.13
Nodes (11): ImportJob, NoteHeader, NoteHeaderSchema, CreateMemoryBody, CreateMemoryFolderBodySchema, ImportMemoryBody, ImportMemoryBodySchema, MemoryEntrySchema (+3 more)

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 123 - "Community 123"
Cohesion: 0.19
Nodes (6): McpServers, toSdk(), view(), Props, McpServer, McpServerView

### Community 124 - "Community 124"
Cohesion: 0.11
Nodes (4): context(), setup(), FakeChild, service()

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 127 - "Community 127"
Cohesion: 0.20
Nodes (4): AgentToolsService, service(), SkillCatalog, tokenSavingWiring()

### Community 129 - "Community 129"
Cohesion: 0.20
Nodes (10): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), useActiveSession(), Bell(), Props (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.15
Nodes (3): AuthService, make(), status()

### Community 132 - "Community 132"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.27
Nodes (4): asBadRequest(), BrowserPages, BrowserService, PageInfo

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (3): Deps, AgentSetup, AgentKind

### Community 136 - "Community 136"
Cohesion: 0.20
Nodes (3): MemoryEmbedder, reject(), RESPONSE

### Community 137 - "Community 137"
Cohesion: 0.21
Nodes (7): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), @fastify/websocket

### Community 138 - "Community 138"
Cohesion: 0.15
Nodes (3): QueryLike, cutRun(), stopAnswer()

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (13): chatApi, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema, OpenChatBody (+5 more)

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (4): active(), OtpThrottle, setup(), otpKit()

### Community 143 - "Community 143"
Cohesion: 0.24
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 144 - "Community 144"
Cohesion: 0.23
Nodes (8): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 145 - "Community 145"
Cohesion: 0.23
Nodes (10): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments(), Props (+2 more)

### Community 146 - "Community 146"
Cohesion: 0.20
Nodes (10): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), RISKY, useShortcuts(), onKey() (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (13): local, remote, ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema, IntegrationStateSchema, McpNameSchema, McpReloadResultSchema (+5 more)

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 151 - "Community 151"
Cohesion: 0.19
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 152 - "Community 152"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (10): EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, MemoryScopeSchema, EVENTS_WS_PATH (+2 more)

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (3): ReleaseUpdater, AuthStatusSchema, electron

### Community 157 - "Community 157"
Cohesion: 0.27
Nodes (3): ApprovalService, ApprovalsState, ApprovalRequest

### Community 158 - "Community 158"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 159 - "Community 159"
Cohesion: 0.20
Nodes (6): LuaScriptPort, fengari, FengariApi, LuaScriptSandbox, LuaState, OpenLibrary

### Community 161 - "Community 161"
Cohesion: 0.20
Nodes (9): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, request() (+1 more)

### Community 163 - "Community 163"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 164 - "Community 164"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (8): AuthInfoSchema, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema, StartSignInBodySchema

### Community 167 - "Community 167"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 169 - "Community 169"
Cohesion: 0.32
Nodes (4): BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 171 - "Community 171"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 173 - "Community 173"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 174 - "Community 174"
Cohesion: 0.26
Nodes (9): ModelChoiceSchema, QueuedMessageSchema, AssistantImageEventSchema, ChatEvent, ChatEventSchema, ChatMessageOrigin, ChatMessageOriginSchema, ChatRetrySchema (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 177 - "Community 177"
Cohesion: 0.18
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 178 - "Community 178"
Cohesion: 0.32
Nodes (4): ChatActions, newBody(), chatRoutes(), idOf()

### Community 179 - "Community 179"
Cohesion: 0.32
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 180 - "Community 180"
Cohesion: 0.23
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 181 - "Community 181"
Cohesion: 0.27
Nodes (5): Block, MessageList(), Props, { rowRender }, useStickToBottom()

### Community 182 - "Community 182"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 183 - "Community 183"
Cohesion: 0.27
Nodes (3): JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 185 - "Community 185"
Cohesion: 0.25
Nodes (4): size(), Runtime, withSharedCwd(), CHAT_META

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 188 - "Community 188"
Cohesion: 0.40
Nodes (7): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits()

### Community 189 - "Community 189"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 191 - "Community 191"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 192 - "Community 192"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 194 - "Community 194"
Cohesion: 0.31
Nodes (6): exportTemplate(), indent(), NOTES, parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 195 - "Community 195"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 196 - "Community 196"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 198 - "Community 198"
Cohesion: 0.29
Nodes (7): AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand(), stripAuth(), fold(), user

### Community 199 - "Community 199"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 201 - "Community 201"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 203 - "Community 203"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 206 - "Community 206"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 207 - "Community 207"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 208 - "Community 208"
Cohesion: 0.22
Nodes (8): ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBodySchema, RFC-4648

### Community 209 - "Community 209"
Cohesion: 0.22
Nodes (8): FileContent, FileContentSchema, FileEntry, FileEntrySchema, FindResponseSchema, GitStatusSchema, TreeResponse, TreeResponseSchema

### Community 213 - "Community 213"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 215 - "Community 215"
Cohesion: 0.43
Nodes (6): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpServerInput

### Community 216 - "Community 216"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 217 - "Community 217"
Cohesion: 0.29
Nodes (6): AgentToolsSettingsSchema, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 218 - "Community 218"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 220 - "Community 220"
Cohesion: 0.38
Nodes (3): OlderButton(), Props, show()

### Community 221 - "Community 221"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 225 - "Community 225"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 229 - "Community 229"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 230 - "Community 230"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 236 - "Community 236"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 237 - "Community 237"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 238 - "Community 238"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 239 - "Community 239"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 241 - "Community 241"
Cohesion: 0.67
Nodes (3): Attachment, MessageOrigin, Props

### Community 246 - "Community 246"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-6238`, `RFC-4226`, `RFC-4648`, `RFC-6238`, `HIGH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1971 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 14` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 38`, `Community 42`, `Community 43`, `Community 47`, `Community 51`, `Community 52`, `Community 53`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 68`, `Community 72`, `Community 75`, `Community 79`, `Community 82`, `Community 83`, `Community 84`, `Community 88`, `Community 89`, `Community 90`, `Community 91`, `Community 92`, `Community 93`, `Community 98`, `Community 100`, `Community 104`, `Community 105`, `Community 110`, `Community 111`, `Community 115`, `Community 117`, `Community 118`, `Community 121`, `Community 122`, `Community 124`, `Community 130`, `Community 132`, `Community 137`, `Community 138`, `Community 140`, `Community 142`, `Community 143`, `Community 144`, `Community 145`, `Community 146`, `Community 147`, `Community 148`, `Community 149`, `Community 151`, `Community 152`, `Community 158`, `Community 159`, `Community 161`, `Community 164`, `Community 165`, `Community 167`, `Community 169`, `Community 171`, `Community 172`, `Community 180`, `Community 181`, `Community 186`, `Community 188`, `Community 189`, `Community 190`, `Community 191`, `Community 194`, `Community 195`, `Community 198`, `Community 206`, `Community 207`, `Community 213`, `Community 215`, `Community 216`, `Community 217`, `Community 219`, `Community 220`, `Community 221`, `Community 225`, `Community 229`, `Community 230`, `Community 236`, `Community 243`, `Community 249`, `Community 253`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4226`, `RFC-4648` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02829295460874408 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 12` to `Community 0`, `Community 133`, `Community 134`, `Community 6`, `Community 11`, `Community 13`, `Community 16`, `Community 19`, `Community 25`, `Community 28`, `Community 30`, `Community 31`, `Community 33`, `Community 39`, `Community 169`, `Community 41`, `Community 42`, `Community 46`, `Community 48`, `Community 178`, `Community 54`, `Community 56`, `Community 185`, `Community 61`, `Community 202`, `Community 83`, `Community 84`, `Community 90`, `Community 101`, `Community 104`, `Community 105`, `Community 106`, `Community 107`, `Community 120`, `Community 122`, `Community 127`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04847682119205298 - nodes in this community are weakly interconnected._
- **Why does `ServerHost` connect `Community 156` to `Community 113`, `Community 155`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03436220157826391 - nodes in this community are weakly interconnected._