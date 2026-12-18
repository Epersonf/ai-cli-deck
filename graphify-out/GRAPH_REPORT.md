# Graph Report - ai-cli-deck  (2026-12-18)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7299 nodes · 20869 edges · 228 communities (187 shown, 41 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1003 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5224241`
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
- Community 222
- Community 223

## God Nodes (most connected - your core abstractions)
1. `vitest` - 315 edges
2. `useT()` - 264 edges
3. `react` - 159 edges
4. `Session` - 122 edges
5. `invalid()` - 118 edges
6. `notFound()` - 108 edges
7. `Container` - 102 edges
8. `Json` - 93 edges
9. `createHarness()` - 88 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatRetry` --references--> `ChatRetry`  [EXTRACTED]
  apps/server/src/application/ChatRetry.ts → packages/shared/src/retry.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (228 total, 41 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (105): fakePython(), ON, ReplyLinks, MachinePort, ProviderStatusInfo, Container, createApp(), LEVELS (+97 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (83): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), SendProfileState, BackWindow, handlers, useAndroidBack() (+75 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (25): ChatEdits, ChatRuntime, ChatSender, Deps, ChatSettings, ModelSource, RunState, ChatSnapshot (+17 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (60): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), RemoteBadge(), ConfirmDelete(), Props (+52 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (57): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), exportTemplate(), indent() (+49 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (72): autoCompactId(), autoCompactOptions(), ChatPane(), Props, useReportViewing(), coarse(), Composer, Props (+64 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (40): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelCatalog (+32 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (51): ApprovalService, resolveCwd(), filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, conflict() (+43 more)

### Community 8 - "Community 8"
Cohesion: 0.07
Nodes (38): Entry, AgentConfig, ModelListing, antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission (+30 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (49): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events (+41 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (17): guardedSink(), AgentRun, AgentSink, PermissionAnswer, UserInput, AntigravityMap, AntigravityPermissions, AntigravityRun (+9 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (33): ChatBook, bookWith(), turn(), walkBack(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS (+25 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (51): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, ConfirmHost(), ConfirmRequest (+43 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (29): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory (+21 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (32): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+24 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (43): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList(), useNetwork (+35 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (28): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), service(), BrowserHarnessDeps, BrowserHarnessInstaller (+20 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (29): GitReviewDeps, GitReviewService, GitPort, GitReviewPort, ChatFiles, GitReviewCli, pathsOf(), RESTORE (+21 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (41): established(), loadIdentity(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+33 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (36): jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), forwardHeaders(), HOP (+28 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (46): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+38 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (31): UsageReading, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+23 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (37): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), Pending, claudeCommand(), codexModels() (+29 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (39): AccessSection(), BackToStatic(), AccessView, ModePlates(), ChangeRow(), ChangesPanel(), Props, DiffView() (+31 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (21): AgentSpec, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+13 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (19): PluginContext, agentGuide(), antigravityDriver, create(), binary(), setup(), codexGuide(), create() (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (24): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, Pending, ApprovalDeps (+16 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (43): Attachments(), Props, ToolGlyph(), ToolKind, attachmentImageUrl(), UserMessage(), save(), EntryIcon() (+35 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (17): IdleTimer, InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+9 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+10 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (25): fakeQuery(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), deepseekCredits() (+17 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (20): startWakeSignal(), PortAllocator, PortRange, createAgentPort(), engine(), createOtp(), chatServices(), defaultShell() (+12 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (37): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+29 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (9): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity (+1 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (13): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+5 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (18): RtkHooks, put(), service(), TokenSavingService, runInstallCommand(), env, node(), runRtkCommand() (+10 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (31): draftOf(), DraftState, useDraft, HistoryCursor, nextMode(), shellCommand(), START, stepHistory() (+23 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (28): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, VoiceStatus, Asset, MODEL (+20 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (25): DeviceRequest, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+17 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (34): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, FlowStepper() (+26 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (26): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+18 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (7): ChatRetry, RetryDeps, RetryTask, RetryTimer, runtimeControls(), RunnerDeps, TurnRunner

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (4): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start()

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (7): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore, dirs

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (26): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+18 more)

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (20): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+12 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (17): MessageQueue, Queued, QueueStore, FileSchema, MemoryQueueStore, ACCEPT, attachable(), isAttachable() (+9 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (9): BootReceiver, DeckDiagnostics, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm (+1 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (12): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+4 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (18): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, FolderProps, NoteProps, FolderNode (+10 more)

### Community 54 - "Community 54"
Cohesion: 0.17
Nodes (24): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools(), failure() (+16 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (6): ModelBook, ModelState, ModelStore, modelSource(), FileSchema, JsonModelStore

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (8): NetworkService, NetworkServiceDeps, FoundDeck, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (14): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), ArchiveBody (+6 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (11): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+3 more)

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (9): memoryBriefing(), ImportJob, MemoryDeps, MemoryStorePort, JsonMemoryStore, tree, ImportMemoryBody, MemoryTree (+1 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (34): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+26 more)

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (18): LoginScreen(), Mode, ChatHeader, Props, ChatTasks(), stop(), HeaderPopover(), Props (+10 more)

### Community 70 - "Community 70"
Cohesion: 0.13
Nodes (20): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+12 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (13): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+5 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, memoryServices(), Props, MemoryState (+2 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 75 - "Community 75"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (17): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryRelations(), treeKey() (+9 more)

### Community 77 - "Community 77"
Cohesion: 0.18
Nodes (25): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+17 more)

### Community 78 - "Community 78"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (20): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush(), openEventsSocket() (+12 more)

### Community 80 - "Community 80"
Cohesion: 0.15
Nodes (11): ChatOrchestration, setup(), many(), setup(), setup(), setup(), fakeSessions(), sessionOf() (+3 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (13): fromReplay(), EMPTY, useChat(), useChats, olderBlocks(), runningCount(), TaskEvent, tasksFrom() (+5 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (17): Ask, PairingFlow, PendingAsk, digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal() (+9 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.18
Nodes (19): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+11 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (20): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+12 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (24): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, template, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus (+16 more)

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 93 - "Community 93"
Cohesion: 0.13
Nodes (19): SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLocalClient(), isLoopbackAddress(), isLoopbackHostname() (+11 more)

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (3): LuaPluginRecord, LuaPluginStorePort, FileLuaPluginStore

### Community 95 - "Community 95"
Cohesion: 0.14
Nodes (6): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 96 - "Community 96"
Cohesion: 0.15
Nodes (19): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+11 more)

### Community 97 - "Community 97"
Cohesion: 0.12
Nodes (20): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (10): launcherWith(), state, dirs, AGENT_GUIDE, claude, createBuiltin(), codex, createProviderRegistry() (+2 more)

### Community 99 - "Community 99"
Cohesion: 0.18
Nodes (15): CodeForm(), Props, LiveCode(), OtpActive(), formatCode(), formatSecret(), qrPath(), QUIET (+7 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 101 - "Community 101"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (18): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+10 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (17): none, DeckNameSchema, DEFAULT_PEER_PORT, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema (+9 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (9): LuaScriptPort, fengari, FengariApi, LuaLibraries, LuaScriptSandbox, LuaState, OpenLibrary, connect() (+1 more)

### Community 106 - "Community 106"
Cohesion: 0.24
Nodes (18): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+10 more)

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (3): applyInput(), PageDriver, PageInfo

### Community 110 - "Community 110"
Cohesion: 0.19
Nodes (18): show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), asRecord() (+10 more)

### Community 113 - "Community 113"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (3): playwright-core@^1.64.1, PlaywrightPage, playwright-core

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (3): BrowserPages, BrowserService, BrowserStatus

### Community 116 - "Community 116"
Cohesion: 0.17
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, AgentKind (+1 more)

### Community 117 - "Community 117"
Cohesion: 0.15
Nodes (11): entry(), setup(), WorkspaceService, workspaceRoutes(), FileContentSchema, FileEntry, FileEntrySchema, FindResponseSchema (+3 more)

### Community 118 - "Community 118"
Cohesion: 0.17
Nodes (14): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+6 more)

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (17): runShell(), shellWaiting(), waiting, withShellOutput(), ProviderInstall(), install(), errorBody(), extensionOf() (+9 more)

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (5): ChatViewers, liveServices(), ChatSettle, setup(), ChatWatch

### Community 122 - "Community 122"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 124 - "Community 124"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (5): dial(), LinkPoolDeps, ListenerHandlers, listenForPeers(), wsWire()

### Community 126 - "Community 126"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 127 - "Community 127"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (9): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, CLAUDE_INSTALL, SETUP_SPECS, SetupSpec (+1 more)

### Community 129 - "Community 129"
Cohesion: 0.22
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (12): options(), killTree(), runShell(), ShellOptions, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult (+4 more)

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (8): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), @fastify/websocket

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 133 - "Community 133"
Cohesion: 0.22
Nodes (8): script, stringEnv(), BUILTIN_PLUGIN_ROOT, bundledManifests(), MODULES, testPlugin(), runPluginCommand(), ProviderPluginManifestSchema

### Community 134 - "Community 134"
Cohesion: 0.16
Nodes (9): Env, pathKey(), prependToPath(), Env, findExecutable(), READY, StatusDeps, deps() (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.15
Nodes (8): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 137 - "Community 137"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.18
Nodes (8): PasswordHash, createAuth(), JsonAuthStore, StoredAuthSchema, ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 140 - "Community 140"
Cohesion: 0.11
Nodes (14): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+6 more)

### Community 141 - "Community 141"
Cohesion: 0.23
Nodes (5): OtpAccess, OtpAccessDeps, OtpRefused, OtpSetup, SetAuthModeBody

### Community 142 - "Community 142"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 143 - "Community 143"
Cohesion: 0.22
Nodes (5): agentMemory(), folderAt(), own(), memoryListing(), titles()

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (4): active(), OtpThrottle, setup(), otpKit()

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (5): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (8): configOptions, send(), update(), [variant, ...args], args, configOptions, send(), update()

### Community 148 - "Community 148"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 149 - "Community 149"
Cohesion: 0.27
Nodes (5): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 150 - "Community 150"
Cohesion: 0.16
Nodes (6): LoginThrottle, Window, app(), enable(), send(), LAN

### Community 151 - "Community 151"
Cohesion: 0.13
Nodes (3): ChatOrchestrationDeps, ChatWatchDeps, OrchestrationSessions

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (7): agentChatTools(), relay(), sourceName(), target(), Message, Sessions, SETTINGS

### Community 155 - "Community 155"
Cohesion: 0.20
Nodes (6): MessageList(), { rowRender }, OlderButton(), Props, show(), useStickToBottom()

### Community 158 - "Community 158"
Cohesion: 0.21
Nodes (3): ReleaseUpdater, AuthStatusSchema, electron

### Community 160 - "Community 160"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 161 - "Community 161"
Cohesion: 0.22
Nodes (6): exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 166 - "Community 166"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 167 - "Community 167"
Cohesion: 0.26
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 170 - "Community 170"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 171 - "Community 171"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 173 - "Community 173"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (4): PendingSecret, SecretBroker, agentSecretTools(), SecretDestination

### Community 175 - "Community 175"
Cohesion: 0.29
Nodes (5): runSetup(), PluginRuntime, installPlugin(), removePlugin(), ProviderPlugins

### Community 176 - "Community 176"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 177 - "Community 177"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 179 - "Community 179"
Cohesion: 0.29
Nodes (8): attempt(), DownloadOptions, downloadVerified(), hashFile(), Mismatch, sizeOf(), asset(), sha()

### Community 180 - "Community 180"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 181 - "Community 181"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 182 - "Community 182"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.29
Nodes (3): DEFAULT_AUTO_COMPACT, parseAutoCompact(), utf8Locale()

### Community 186 - "Community 186"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 190 - "Community 190"
Cohesion: 0.22
Nodes (8): ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, MemoryScopeSchema, EVENTS_WS_PATH, PushMessageSchema

### Community 192 - "Community 192"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 195 - "Community 195"
Cohesion: 0.39
Nodes (5): MessageRow, Props, seconds(), messageTime(), stripAuth()

### Community 196 - "Community 196"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 198 - "Community 198"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 199 - "Community 199"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 200 - "Community 200"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 201 - "Community 201"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 202 - "Community 202"
Cohesion: 0.29
Nodes (3): textEncoding(), menu, screen

### Community 204 - "Community 204"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 205 - "Community 205"
Cohesion: 0.47
Nodes (3): AgentCapabilities, RewindResult, FakeAgentPort

### Community 209 - "Community 209"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 210 - "Community 210"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 214 - "Community 214"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 215 - "Community 215"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 216 - "Community 216"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 219 - "Community 219"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4226`, `RFC-4648`, `RFC-6238` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1936 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 14` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 52`, `Community 54`, `Community 55`, `Community 56`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 69`, `Community 70`, `Community 72`, `Community 74`, `Community 75`, `Community 76`, `Community 77`, `Community 80`, `Community 81`, `Community 86`, `Community 88`, `Community 91`, `Community 93`, `Community 96`, `Community 97`, `Community 98`, `Community 99`, `Community 102`, `Community 105`, `Community 106`, `Community 107`, `Community 110`, `Community 116`, `Community 117`, `Community 118`, `Community 119`, `Community 126`, `Community 127`, `Community 128`, `Community 129`, `Community 130`, `Community 131`, `Community 133`, `Community 134`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 142`, `Community 144`, `Community 145`, `Community 146`, `Community 148`, `Community 149`, `Community 150`, `Community 153`, `Community 155`, `Community 160`, `Community 161`, `Community 166`, `Community 167`, `Community 170`, `Community 172`, `Community 174`, `Community 175`, `Community 176`, `Community 177`, `Community 179`, `Community 180`, `Community 181`, `Community 185`, `Community 186`, `Community 195`, `Community 196`, `Community 199`, `Community 200`, `Community 202`, `Community 204`, `Community 209`, `Community 210`, `Community 214`, `Community 218`, `Community 223`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4226` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02800995024875622 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 23` to `Community 1`, `Community 3`, `Community 5`, `Community 137`, `Community 12`, `Community 142`, `Community 15`, `Community 155`, `Community 27`, `Community 33`, `Community 37`, `Community 40`, `Community 41`, `Community 46`, `Community 181`, `Community 187`, `Community 195`, `Community 69`, `Community 70`, `Community 75`, `Community 76`, `Community 99`, `Community 106`, `Community 110`, `Community 119`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03044906900328587 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 12` to `Community 1`, `Community 3`, `Community 5`, `Community 137`, `Community 142`, `Community 15`, `Community 23`, `Community 155`, `Community 27`, `Community 33`, `Community 37`, `Community 40`, `Community 41`, `Community 171`, `Community 172`, `Community 46`, `Community 48`, `Community 181`, `Community 56`, `Community 64`, `Community 195`, `Community 196`, `Community 69`, `Community 75`, `Community 76`, `Community 81`, `Community 99`, `Community 103`, `Community 106`, `Community 110`, `Community 111`, `Community 119`, `Community 126`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03062465450525152 - nodes in this community are weakly interconnected._