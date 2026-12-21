# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7521 nodes · 21628 edges · 268 communities (199 shown, 69 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9264e340`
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
- Community 245
- Community 246
- Community 247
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
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts

## Import Cycles
- None detected.

## Communities (268 total, 69 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (71): App(), Dialog, OriginTag(), AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), ConfirmRequest (+63 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (85): importRequest(), notFound(), machinePath(), Outgoing, readPath(), writePath(), Container, isClientRequest() (+77 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (60): NoteHeader, NoteHeaderSchema, ImportDialog(), branch(), flip(), Props, MemoryBranch(), Props (+52 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (61): ApprovalsPanel(), MemoryApproval(), Permission, Question, QuestionCard(), answerOf(), skip(), submit() (+53 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (59): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+51 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (56): ArchivedChats(), Props, TitlesState, useChatTitles, chatTree(), walk(), list, of() (+48 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (55): ChatHeader, Props, ChatTasks(), stop(), draftOf(), DraftState, useDraft, HeaderPopover() (+47 more)

### Community 7 - "Community 7"
Cohesion: 0.06
Nodes (40): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryBriefing(), MemoryFolderActions, addFolder() (+32 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (32): fakePython(), ON, service(), dirs, Target, TARGETS, JsonAuthStore, StoredAuthSchema (+24 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (46): established(), loadIdentity(), addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg (+38 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (25): resolveCwd(), asLimits(), Limit, LimitBook, LimitStore, limit, setup(), Entry (+17 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (22): ChatSessions, existingDir(), LimitProbe, newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits (+14 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (29): DesktopUpdateService, Launch, startWakeSignal(), createAgentPort(), engine(), createAuth(), createOtp(), assertSecureBind() (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (31): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), TemplateServiceDeps, addProfile(), ALIASES, configDir() (+23 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (39): AgentToolsDeps, fakePython(), ON, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, ErrorKind, invalid() (+31 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (24): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+16 more)

### Community 16 - "Community 16"
Cohesion: 0.11
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (23): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+15 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (15): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow (+7 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (47): runSetup(), AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, PluginRuntime (+39 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (42): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, markClientRequest() (+34 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (25): NetworkHooks, SocksAgent, dial(), TailnetRoute, closers, listen(), proxyTo(), answerQueries() (+17 more)

### Community 22 - "Community 22"
Cohesion: 0.08
Nodes (42): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+34 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (28): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+20 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (37): FlowStepper(), KeyForm(), Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor() (+29 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (10): guardedSink(), PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+2 more)

### Community 26 - "Community 26"
Cohesion: 0.09
Nodes (25): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+17 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (13): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari (+5 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (11): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+3 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (16): Activity, ActivityTracker, clip(), summaryOf(), setup(), ChatViewers, liveServices(), ChatSettle (+8 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (24): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+16 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (28): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), bridge() (+20 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (27): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ReplyLinks, MachinePort, ExternalShellOptions, killTree(), retain() (+19 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+8 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (25): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+17 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (30): Attachments(), Props, ModelFooter(), TodoPanel(), ToolGlyph(), ToolKind, attachmentImageUrl(), UserMessage() (+22 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (20): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+12 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (42): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+34 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (16): UserInput, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+8 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (12): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+4 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (13): reader(), REPLIES, socks5Connect(), SocksProxy, servers, TailnetLinkStatus, TailscaleStatus, NetworkWiringOptions (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (44): killTree(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+36 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (6): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt, ChatMessageOrigin

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (24): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+16 more)

### Community 47 - "Community 47"
Cohesion: 0.13
Nodes (11): ChatBook, ChatSettings, RunState, runtimeControls(), RuntimeDeps, TurnNotice, RunnerDeps, withoutImageData() (+3 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (22): fakeQuery(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels() (+14 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (16): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+8 more)

### Community 50 - "Community 50"
Cohesion: 0.12
Nodes (4): MuseTokenService, MuseTokenStore, FileMuseTokenStore, directories

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (28): useChat(), ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton() (+20 more)

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (11): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+3 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (41): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+33 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (15): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, webhookRoutes(), WebhookPayloadSchema (+7 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (18): filterEntries(), PortAllocator, PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+10 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (36): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (11): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, ImageInput, QueuedMessage (+3 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (18): DeviceRequest, DeviceDeps, deviceRouter(), DeviceRouter, request(), target(), HERE, plain() (+10 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (24): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+16 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (26): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), codexDriver (+18 more)

### Community 68 - "Community 68"
Cohesion: 0.08
Nodes (17): MessageList(), Props, { rowRender }, MessageRow, Props, seconds(), messageTime(), OlderButton() (+9 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (12): setup(), launcherWith(), state, customProfile(), AGENT_GUIDE, agentGuide(), claude, createBuiltin() (+4 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (15): applyMemoryRequest(), PendingSecret, SecretBroker, defaultShell(), Env, pathKey(), prependToPath(), createMachine() (+7 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (18): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+10 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (25): OpenChatButton(), Props, show(), ChatInput, ChatTarget, json(), Made, orchestrationTarget() (+17 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (8): RewindRequest, AgentCapabilities, AgentRun, AgentSink, AgentSpec, RewindResult, FakeAgentPort, FakeRun

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (22): ChatService, shorten(), toInfo(), app(), apps, chatRoutes(), idOf(), IdParams (+14 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (6): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (20): coarse(), Composer, Props, host, Parent(), { rowRender }, textareaSizer, QueueList() (+12 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (40): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+32 more)

### Community 84 - "Community 84"
Cohesion: 0.12
Nodes (12): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 86 - "Community 86"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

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
Cohesion: 0.10
Nodes (13): fromReplay(), EMPTY, config, config, useChats, olderBlocks(), runningCount(), TaskEvent (+5 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (19): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+11 more)

### Community 94 - "Community 94"
Cohesion: 0.10
Nodes (17): removeProfile(), put(), ProviderStatusInfo, registerErrorHandler(), app(), ArchiveBody, ForceQuery, IdParams (+9 more)

### Community 95 - "Community 95"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (10): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, FakeChild (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (6): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (5): applyInput(), asBadRequest(), BrowserService, PageDriver, PageInfo

### Community 102 - "Community 102"
Cohesion: 0.09
Nodes (23): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+15 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 107 - "Community 107"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (21): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, fsDirRoutes(), Query (+13 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (8): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), OpenChatBody

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (11): runRtkCommand(), Env, findExecutable(), ProviderStatusResolver, READY, StatusDeps, deps(), resolver() (+3 more)

### Community 112 - "Community 112"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (20): copyCurrentToken(), install(), StatusSchema, voiceApi, API_BASE, ApiError, errorBody(), extensionOf() (+12 more)

### Community 114 - "Community 114"
Cohesion: 0.18
Nodes (14): applyModes(), AuthChange, SavedModes, secretOf(), hasher, AuthSource, chooseAuthSource(), AuthMode (+6 more)

### Community 115 - "Community 115"
Cohesion: 0.12
Nodes (11): bookWith(), turn(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT (+3 more)

### Community 116 - "Community 116"
Cohesion: 0.15
Nodes (12): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 118 - "Community 118"
Cohesion: 0.22
Nodes (14): newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestNewManagerSetsHealthProbes(), TestPipeCarriesBytesBothWays(), TestPipeClosesWhenThePeerPortIsDown() (+6 more)

### Community 119 - "Community 119"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 120 - "Community 120"
Cohesion: 0.20
Nodes (14): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (12): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+4 more)

### Community 122 - "Community 122"
Cohesion: 0.08
Nodes (35): ChatPane(), Props, useReportViewing(), connectChat(), dispatchMessage(), loadOlder(), retryPending(), sendChat() (+27 more)

### Community 125 - "Community 125"
Cohesion: 0.11
Nodes (19): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+11 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (7): seeded(), setup(), MemoryStorePort, setup(), JsonMemoryStore, fakeMemory(), FakeMemoryStore

### Community 128 - "Community 128"
Cohesion: 0.14
Nodes (11): sink(), dirs, input(), runs, setup(), spec(), dirs, input() (+3 more)

### Community 130 - "Community 130"
Cohesion: 0.16
Nodes (7): TemplateService, setup(), conflict(), TEMPLATE_SKELETON, IdParams, templateRoutes(), TemplateInfo

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (7): OtpRefused, active(), Client, OtpThrottle, setup(), hasher, otpKit()

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 133 - "Community 133"
Cohesion: 0.16
Nodes (5): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 134 - "Community 134"
Cohesion: 0.17
Nodes (14): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), RISKY, runShell(), shellWaiting() (+6 more)

### Community 135 - "Community 135"
Cohesion: 0.20
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 137 - "Community 137"
Cohesion: 0.15
Nodes (6): BrowserHarnessDeps, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (6): PlaywrightEngine, ChatFiles, GitOutput, GitRun, runGit(), workspaceServices()

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (13): canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud(), VoiceToggles(), VoiceStatus, load() (+5 more)

### Community 141 - "Community 141"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 142 - "Community 142"
Cohesion: 0.24
Nodes (12): CodeBar(), submit(), Mode, formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+4 more)

### Community 143 - "Community 143"
Cohesion: 0.18
Nodes (13): ApprovalsBadge(), useApprovals, LoginScreen(), RemoteBadge(), useActiveSession(), LoginStartButton(), Bell(), Props (+5 more)

### Community 144 - "Community 144"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 145 - "Community 145"
Cohesion: 0.15
Nodes (4): GraphifyInstaller, JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (4): AuthDeps, AuthService, make(), status()

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 149 - "Community 149"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 151 - "Community 151"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 152 - "Community 152"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (16): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema, ChangePasswordBody (+8 more)

### Community 154 - "Community 154"
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 155 - "Community 155"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+8 more)

### Community 158 - "Community 158"
Cohesion: 0.19
Nodes (14): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), selfUrl(), jsonCall(), jsonOf() (+6 more)

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (8): CacheWarning, cacheWarning(), now, host, show(), Demo(), useCacheSend(), request()

### Community 160 - "Community 160"
Cohesion: 0.20
Nodes (13): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, AssistantImageEventSchema (+5 more)

### Community 161 - "Community 161"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (16): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+8 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (11): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LOCALES, LocaleState, translateNow() (+3 more)

### Community 170 - "Community 170"
Cohesion: 0.23
Nodes (3): AgentToolsService, service(), tokenSavingWiring()

### Community 171 - "Community 171"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 172 - "Community 172"
Cohesion: 0.21
Nodes (5): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 174 - "Community 174"
Cohesion: 0.19
Nodes (10): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+2 more)

### Community 175 - "Community 175"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.20
Nodes (7): Skill, skillBody(), SkillCatalog, SkillFiles, skillList(), caveman, grill

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 179 - "Community 179"
Cohesion: 0.27
Nodes (6): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, FakeChatReader

### Community 180 - "Community 180"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 182 - "Community 182"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (4): MemoryStore, AuthStorePort, StoredAuth, MemoryAuthStore

### Community 184 - "Community 184"
Cohesion: 0.32
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 186 - "Community 186"
Cohesion: 0.32
Nodes (7): providerRetry(), now, retryClock(), at(), Json, record(), retryTime()

### Community 187 - "Community 187"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 188 - "Community 188"
Cohesion: 0.24
Nodes (8): socketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), PushMessage

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 193 - "Community 193"
Cohesion: 0.31
Nodes (3): TaskService, createTaskService(), setupTasks()

### Community 194 - "Community 194"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 195 - "Community 195"
Cohesion: 0.29
Nodes (4): DeckError, unavailable(), HttpPhoneBridge, phoneFromEnv()

### Community 196 - "Community 196"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.31
Nodes (6): exportTemplate(), indent(), NOTES, parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 200 - "Community 200"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 205 - "Community 205"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (6): clip(), header(), sections(), origin, transcript(), TranscriptOrigin

### Community 209 - "Community 209"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 210 - "Community 210"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (8): Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken(), AuthStatus

### Community 212 - "Community 212"
Cohesion: 0.28
Nodes (5): menu, screen, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 213 - "Community 213"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 218 - "Community 218"
Cohesion: 0.08
Nodes (12): configOptions, send(), update(), args, configOptions, send(), update(), server (+4 more)

### Community 219 - "Community 219"
Cohesion: 0.43
Nodes (3): create(), binary(), setup()

### Community 220 - "Community 220"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 221 - "Community 221"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 222 - "Community 222"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (7): nsis, allowToChangeInstallationDirectory, createDesktopShortcut, createStartMenuShortcut, oneClick, perMachine, shortcutName

### Community 230 - "Community 230"
Cohesion: 0.33
Nodes (6): scripts, build, build:main, build:server, dist:win, typecheck

### Community 232 - "Community 232"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 236 - "Community 236"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 239 - "Community 239"
Cohesion: 0.40
Nodes (3): chatApi, ForkSessionBody, SessionSchema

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
- **35 isolated node(s):** `DEBIAN_FRONTEND`, `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD`, `SHELL`, `VITEST_MAX_WORKERS`, `VITEST_MAX_FORKS` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1886 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **69 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 56`, `Community 57`, `Community 59`, `Community 63`, `Community 64`, `Community 65`, `Community 67`, `Community 68`, `Community 69`, `Community 71`, `Community 72`, `Community 73`, `Community 74`, `Community 76`, `Community 78`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 84`, `Community 85`, `Community 86`, `Community 88`, `Community 91`, `Community 92`, `Community 94`, `Community 95`, `Community 96`, `Community 105`, `Community 108`, `Community 110`, `Community 111`, `Community 114`, `Community 115`, `Community 116`, `Community 117`, `Community 121`, `Community 122`, `Community 127`, `Community 128`, `Community 130`, `Community 131`, `Community 133`, `Community 134`, `Community 135`, `Community 137`, `Community 139`, `Community 140`, `Community 141`, `Community 142`, `Community 143`, `Community 144`, `Community 148`, `Community 151`, `Community 152`, `Community 153`, `Community 159`, `Community 161`, `Community 163`, `Community 166`, `Community 167`, `Community 174`, `Community 175`, `Community 176`, `Community 178`, `Community 186`, `Community 187`, `Community 193`, `Community 194`, `Community 195`, `Community 199`, `Community 207`, `Community 209`, `Community 210`, `Community 212`, `Community 213`, `Community 216`, `Community 218`, `Community 220`, `Community 221`, `Community 232`, `Community 236`, `Community 237`, `Community 249`, `Community 250`?**
  _High betweenness centrality (0.192) - this node is a cross-community bridge._
- **What connects `DEBIAN_FRONTEND`, `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD`, `SHELL` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03680533833802523 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 140`, `Community 142`, `Community 143`, `Community 151`, `Community 24`, `Community 159`, `Community 31`, `Community 36`, `Community 167`, `Community 46`, `Community 52`, `Community 68`, `Community 200`, `Community 74`, `Community 80`, `Community 82`, `Community 211`, `Community 85`, `Community 95`, `Community 120`, `Community 122`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04660615092805853 - nodes in this community are weakly interconnected._
- **Why does `ChatEvent` connect `Community 22` to `Community 8`, `Community 10`, `Community 25`, `Community 26`, `Community 30`, `Community 160`, `Community 164`, `Community 37`, `Community 39`, `Community 40`, `Community 43`, `Community 44`, `Community 173`, `Community 174`, `Community 47`, `Community 175`, `Community 65`, `Community 69`, `Community 75`, `Community 86`, `Community 216`, `Community 91`, `Community 109`, `Community 115`, `Community 116`, `Community 117`, `Community 124`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04085180356366797 - nodes in this community are weakly interconnected._