# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7520 nodes · 21628 edges · 261 communities (191 shown, 70 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2dfc008c`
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
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 240
- Community 241
- Community 242
- Community 243
- Community 245
- Community 248
- Community 249
- Community 250
- Community 251
- Community 266

## God Nodes (most connected - your core abstractions)
1. `vitest` - 341 edges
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
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (261 total, 70 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (63): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList(), useNetwork (+55 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (143): fakePython(), ON, LoginThrottle, Window, checkWav(), VoicePort, ProviderStatusInfo, Container (+135 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (38): RelatedMemory, MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, briefingUsed() (+30 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (43): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), ImportDialog(), branch(), flip() (+35 more)

### Community 4 - "Community 4"
Cohesion: 0.06
Nodes (26): ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), FileList() (+18 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (45): SendProfileState, useSendProfile, BackWindow, handlers, useAndroidBack(), treeKey(), useMemory, EMPTY (+37 more)

### Community 6 - "Community 6"
Cohesion: 0.10
Nodes (24): copy(), draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf() (+16 more)

### Community 7 - "Community 7"
Cohesion: 0.13
Nodes (22): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+14 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (51): AgentToolsDeps, fakePython(), ON, service(), dirs, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS (+43 more)

### Community 9 - "Community 9"
Cohesion: 0.07
Nodes (46): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), addrOf() (+38 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (39): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+31 more)

### Community 11 - "Community 11"
Cohesion: 0.17
Nodes (5): SessionEdits, size(), withMeta(), SessionRegistry, META_LIMITS

### Community 12 - "Community 12"
Cohesion: 0.08
Nodes (18): DesktopUpdateService, Launch, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand() (+10 more)

### Community 13 - "Community 13"
Cohesion: 0.18
Nodes (8): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), ProfileStorePort, CreateProfileBody, Profile, profileIdFor()

### Community 14 - "Community 14"
Cohesion: 0.10
Nodes (26): AUTH_MARKER, isAuthFailure(), markAuth(), codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), eventForTurn(), execItem() (+18 more)

### Community 15 - "Community 15"
Cohesion: 0.15
Nodes (6): config, connect(), spec(), CodexAppServerError, CodexAppServerProcess, isMissingThread()

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 17 - "Community 17"
Cohesion: 0.17
Nodes (18): antigravityAuth(), jsonList(), antigravityPromptUsage(), num(), obj(), str(), todoEvents(), grokAuth() (+10 more)

### Community 18 - "Community 18"
Cohesion: 0.08
Nodes (11): MemoryEmbeddingPort, MemoryRagService, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort (+3 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (53): TemplateService, TemplateServiceDeps, setup(), runSetup(), TemplateStorePort, PluginRuntime, script, stringEnv() (+45 more)

### Community 20 - "Community 20"
Cohesion: 0.11
Nodes (26): ClientRateLimiter, SecurityOptions, aiClientAuthorized(), hash, token, markClientRequest(), FORWARDED, hostnameOf() (+18 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (27): NetworkHooks, SocksAgent, dial(), TailnetRoute, closers, listen(), proxyTo(), answerQueries() (+19 more)

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (63): PermissionAnswer, UsageReading, isAuthLine(), providerRetry(), now, retryClock(), at(), Json (+55 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (18): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, ipv4(), KEPT_LOCAL, keptLocal(), machineName() (+10 more)

### Community 24 - "Community 24"
Cohesion: 0.04
Nodes (64): AccessView, Attachments(), Props, ToolGlyph(), ToolKind, attachmentImageUrl(), ConfirmDelete(), Props (+56 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (6): AgentRun, AntigravityMap, AntigravityRun, antigravityUsageUpdate(), GrokRun, OpenCodeRun

### Community 26 - "Community 26"
Cohesion: 0.09
Nodes (25): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+17 more)

### Community 27 - "Community 27"
Cohesion: 0.16
Nodes (22): call(), Env, readEnv(), csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show() (+14 more)

### Community 28 - "Community 28"
Cohesion: 0.04
Nodes (31): startWakeSignal(), LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, applyMemoryRequest(), PortAllocator (+23 more)

### Community 29 - "Community 29"
Cohesion: 0.11
Nodes (4): AgentLauncher, LauncherDeps, BriefingBook, ProviderContext

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (20): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+12 more)

### Community 31 - "Community 31"
Cohesion: 0.14
Nodes (13): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message() (+5 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (30): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), bridge(), PeerSocket (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.11
Nodes (16): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, SqliteExternalExecAudit, ExternalExecRouteDeps, externalExecRoutes(), makeApp() (+8 more)

### Community 34 - "Community 34"
Cohesion: 0.18
Nodes (4): Entry, TaskBoard, TasksState, Task

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (26): MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE (+18 more)

### Community 36 - "Community 36"
Cohesion: 0.25
Nodes (10): Block, ChatState, Props, TodoPanel(), doneCount(), record(), stateOf(), Todo (+2 more)

### Community 37 - "Community 37"
Cohesion: 0.14
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (42): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+34 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (18): AgentConfig, UserInput, IdleTimer, AppServer, CodexAppServerConnection, codexAppServerInput(), AppTurn, codexAppServerUsage() (+10 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (14): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+6 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.10
Nodes (13): reader(), REPLIES, socks5Connect(), SocksProxy, servers, TailnetLinkStatus, TailscaleStatus, NetworkWiringOptions (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (12): AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer, Json (+4 more)

### Community 44 - "Community 44"
Cohesion: 0.03
Nodes (16): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, ChatRuntime, ChatSender, Deps (+8 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (25): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+17 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (27): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+19 more)

### Community 49 - "Community 49"
Cohesion: 0.04
Nodes (41): AgentMemoryDeps, AgentMemoryTools, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup() (+33 more)

### Community 50 - "Community 50"
Cohesion: 0.24
Nodes (4): BriefingSnapshot, BriefingStore, FileBriefingStore, dirs

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (49): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+41 more)

### Community 53 - "Community 53"
Cohesion: 0.11
Nodes (9): SecureLink, Head, Mux, StreamHandler, FakeLink, text(), tunnelRequest(), show() (+1 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (41): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+33 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 56 - "Community 56"
Cohesion: 0.16
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 57 - "Community 57"
Cohesion: 0.19
Nodes (12): command(), HELP, exists(), installSlashCommands(), deck, fail(), ok(), parseArgs() (+4 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (12): agentChatTools(), profile(), relay(), sourceName(), target(), view(), agentPluginTools(), requireService() (+4 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (36): dependencies, dompurify@^3.4.17, marked@^18.2.0, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies, playwright-core@^1.66.1 (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 61 - "Community 61"
Cohesion: 0.16
Nodes (5): createDeviceTools(), terminal(), peer(), setup(), text()

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (11): MessageQueue, Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, ImageInput, QueuedMessage (+3 more)

### Community 63 - "Community 63"
Cohesion: 0.13
Nodes (17): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+9 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 65 - "Community 65"
Cohesion: 0.22
Nodes (13): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+5 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 67 - "Community 67"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 68 - "Community 68"
Cohesion: 0.20
Nodes (6): MessageList(), { rowRender }, OlderButton(), Props, show(), useStickToBottom()

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (13): launcherWith(), state, dirs, AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex (+5 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (16): DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema, PAIR_CODE_LENGTH, PairCodeBodySchema (+8 more)

### Community 73 - "Community 73"
Cohesion: 0.07
Nodes (28): pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin(), killTree(), locate() (+20 more)

### Community 74 - "Community 74"
Cohesion: 0.05
Nodes (49): retryPending(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, MessageRow (+41 more)

### Community 75 - "Community 75"
Cohesion: 0.14
Nodes (6): AgentSink, AgentSpec, AntigravityPermissions, compactOpenCode(), OpenCodeSession, FakeAgentPort

### Community 76 - "Community 76"
Cohesion: 0.08
Nodes (23): ChatActions, newBody(), ChatService, shorten(), toInfo(), Message, Providers, Sessions (+15 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (11): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+3 more)

### Community 79 - "Community 79"
Cohesion: 0.09
Nodes (15): key, setup(), Ask, PairingFlow, merge(), PeerBook, NetworkState, NetworkStorePort (+7 more)

### Community 81 - "Community 81"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (46): ErrorKind, STATUS, WrongPasswordError, agentMetaTools(), internal(), agentSecretTools(), SecretDestination, AgentDeps (+38 more)

### Community 84 - "Community 84"
Cohesion: 0.04
Nodes (37): existingDir(), filterEntries(), GitReviewDeps, GitReviewService, recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry() (+29 more)

### Community 85 - "Community 85"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 86 - "Community 86"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 88 - "Community 88"
Cohesion: 0.19
Nodes (13): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+5 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 90 - "Community 90"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (14): fromReplay(), EMPTY, config, useChat(), useChats, olderBlocks(), runningCount(), TaskEvent (+6 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (10): ChatSocket, sessionSocketUrl(), SocketHandlers, AGENT_PATH, API_PREFIX, DEFAULT_PORT_RANGE, DEFAULT_SERVER_PORT, TOKEN_QUERY (+2 more)

### Community 94 - "Community 94"
Cohesion: 0.16
Nodes (15): varsFor(), CreateProfileBodySchema, isHttpUrl(), ProfileBundleSchema, ProfileSchema, RenameProfileBodySchema, SetProfileSecretBodySchema, template (+7 more)

### Community 95 - "Community 95"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 96 - "Community 96"
Cohesion: 0.17
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, service() (+1 more)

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
Cohesion: 0.15
Nodes (8): OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, modelListing(), opencodeBinary(), opencodeModels()

### Community 101 - "Community 101"
Cohesion: 0.20
Nodes (3): MemoryEmbedder, reject(), RESPONSE

### Community 102 - "Community 102"
Cohesion: 0.16
Nodes (14): NoteHeader, NoteHeaderSchema, IdParams, RelatedQuery, TreeQuery, CreateMemoryBody, CreateMemoryBodySchema, CreateMemoryFolderBodySchema (+6 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.26
Nodes (8): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore

### Community 107 - "Community 107"
Cohesion: 0.12
Nodes (32): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected() (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (14): Props, message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema (+6 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (25): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events, origin (+17 more)

### Community 110 - "Community 110"
Cohesion: 0.17
Nodes (10): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), McpServer (+2 more)

### Community 111 - "Community 111"
Cohesion: 0.07
Nodes (23): resolveCwd(), defaultShell(), Env, pathKey(), prependToPath(), machinePath(), Outgoing, readPath() (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (14): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+6 more)

### Community 113 - "Community 113"
Cohesion: 0.04
Nodes (56): AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), FileViewer(), Props, TextBody() (+48 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (15): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), AuthSource (+7 more)

### Community 115 - "Community 115"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 116 - "Community 116"
Cohesion: 0.20
Nodes (9): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), parseClientMessage(), ServerMessage (+1 more)

### Community 118 - "Community 118"
Cohesion: 0.21
Nodes (16): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestNewManagerSetsHealthProbes() (+8 more)

### Community 119 - "Community 119"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 120 - "Community 120"
Cohesion: 0.07
Nodes (51): qrcode@^1.5.4, AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), ModePlates(), OtpActive() (+43 more)

### Community 121 - "Community 121"
Cohesion: 0.05
Nodes (41): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+33 more)

### Community 122 - "Community 122"
Cohesion: 0.04
Nodes (71): ChatPane(), Props, useReportViewing(), coarse(), Composer, Props, host, Parent() (+63 more)

### Community 125 - "Community 125"
Cohesion: 0.11
Nodes (19): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+11 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 127 - "Community 127"
Cohesion: 0.11
Nodes (8): memoryBriefing(), ImportJob, MemoryDeps, MemoryStorePort, JsonMemoryStore, ImportMemoryBody, MemoryTree, MemoryTreeSchema

### Community 128 - "Community 128"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 130 - "Community 130"
Cohesion: 0.29
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 132 - "Community 132"
Cohesion: 0.16
Nodes (5): Active, SignInFlows, SignInService, createSignIn(), SignInFlow

### Community 133 - "Community 133"
Cohesion: 0.31
Nodes (5): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder

### Community 134 - "Community 134"
Cohesion: 0.22
Nodes (3): BoardDeps, TaskDeps, options()

### Community 135 - "Community 135"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.27
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 138 - "Community 138"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 140 - "Community 140"
Cohesion: 0.18
Nodes (10): NotifyIdleBodySchema, RunTaskBodySchema, StartTaskBodySchema, TaskKind, TaskKindSchema, TaskLogSchema, TaskSchema, TaskStatus (+2 more)

### Community 142 - "Community 142"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 143 - "Community 143"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (3): JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 146 - "Community 146"
Cohesion: 0.15
Nodes (4): AuthService, digest(), safeEqual(), status()

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 149 - "Community 149"
Cohesion: 0.12
Nodes (6): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess

### Community 151 - "Community 151"
Cohesion: 0.28
Nodes (3): Props, MemoryState, MemoryScope

### Community 152 - "Community 152"
Cohesion: 0.11
Nodes (17): save(), Props, mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema (+9 more)

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (8): ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, OtpSetupSchema, SetAuthModeBody, SetAuthModeBodySchema, RFC-4648

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (5): createAuth(), ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 155 - "Community 155"
Cohesion: 0.13
Nodes (15): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema (+7 more)

### Community 159 - "Community 159"
Cohesion: 0.43
Nodes (4): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 160 - "Community 160"
Cohesion: 0.08
Nodes (28): DEFAULT_AUTO_COMPACT, parseAutoCompact(), utf8Locale(), AutoCompactSchema, ChatConfigSchema, Effort, EffortSchema, ImageInputSchema (+20 more)

### Community 161 - "Community 161"
Cohesion: 0.13
Nodes (18): OtpAccess, OtpAccessDeps, OtpRefused, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret() (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.08
Nodes (14): AgentToolsService, service(), RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService (+6 more)

### Community 163 - "Community 163"
Cohesion: 0.18
Nodes (9): PluginContext, firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary() (+1 more)

### Community 164 - "Community 164"
Cohesion: 0.05
Nodes (9): AgentCapabilities, RewindResult, ChatWindow, chat, ChatLogPort, FakeChatLog, HarnessOptions, ChatsState (+1 more)

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (16): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+8 more)

### Community 166 - "Community 166"
Cohesion: 0.15
Nodes (9): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), TurnNotifier (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.43
Nodes (5): codexModels(), configModel(), parseCatalog(), Row, RunCodex

### Community 171 - "Community 171"
Cohesion: 0.32
Nodes (6): chatTree(), walk(), list, of(), show(), TreeRow

### Community 172 - "Community 172"
Cohesion: 0.32
Nodes (5): AUTH_PREFIX, authFailed(), isAuthText(), fold(), user

### Community 174 - "Community 174"
Cohesion: 0.38
Nodes (4): Skill, skillList(), caveman, grill

### Community 175 - "Community 175"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.32
Nodes (3): skillBody(), SkillCatalog, SkillFiles

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 179 - "Community 179"
Cohesion: 0.43
Nodes (5): ExternalShellOptions, killTree(), retain(), runExternalShell(), options

### Community 180 - "Community 180"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 182 - "Community 182"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 183 - "Community 183"
Cohesion: 0.13
Nodes (9): MemoryStore, active(), AuthStorePort, StoredAuth, JsonAuthStore, StoredAuthSchema, hasher, MemoryAuthStore (+1 more)

### Community 187 - "Community 187"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 188 - "Community 188"
Cohesion: 0.13
Nodes (15): socketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), ApprovalDecisionSchema (+7 more)

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 193 - "Community 193"
Cohesion: 0.36
Nodes (3): TaskService, createTaskService(), setupTasks()

### Community 194 - "Community 194"
Cohesion: 0.25
Nodes (5): npmHelp(), SetupIo, setupProvider(), claude, terminalIo

### Community 196 - "Community 196"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 198 - "Community 198"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.19
Nodes (9): setup(), exportTemplate(), indent(), NOTES, BUILTIN_IDS, BUILTIN_TEMPLATES, parseJsonc(), removeTrailingCommas() (+1 more)

### Community 200 - "Community 200"
Cohesion: 0.04
Nodes (65): ChatHeader, Props, ChatTasks(), stop(), HeaderPopover(), Props, OriginTag(), ChatTask (+57 more)

### Community 201 - "Community 201"
Cohesion: 0.06
Nodes (11): SessionDirectory, ChatSessions, SessionStorePort, JsonSessionStore, FakeStore, ForkState, Props, SessionsState (+3 more)

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 205 - "Community 205"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 207 - "Community 207"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 209 - "Community 209"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 210 - "Community 210"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 212 - "Community 212"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 213 - "Community 213"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 218 - "Community 218"
Cohesion: 0.10
Nodes (10): configOptions, send(), update(), args, configOptions, send(), update(), server (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.11
Nodes (6): context(), create(), binary(), setup(), FakeChild, ProviderInfoSchema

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
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 27`, `Community 28`, `Community 30`, `Community 32`, `Community 33`, `Community 35`, `Community 36`, `Community 37`, `Community 40`, `Community 42`, `Community 44`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 57`, `Community 59`, `Community 61`, `Community 64`, `Community 65`, `Community 67`, `Community 68`, `Community 69`, `Community 71`, `Community 72`, `Community 73`, `Community 74`, `Community 78`, `Community 79`, `Community 80`, `Community 82`, `Community 83`, `Community 84`, `Community 85`, `Community 86`, `Community 88`, `Community 91`, `Community 94`, `Community 95`, `Community 96`, `Community 105`, `Community 107`, `Community 109`, `Community 110`, `Community 111`, `Community 113`, `Community 114`, `Community 115`, `Community 116`, `Community 120`, `Community 121`, `Community 122`, `Community 127`, `Community 128`, `Community 130`, `Community 131`, `Community 135`, `Community 137`, `Community 138`, `Community 139`, `Community 143`, `Community 144`, `Community 147`, `Community 148`, `Community 152`, `Community 159`, `Community 160`, `Community 161`, `Community 162`, `Community 163`, `Community 164`, `Community 166`, `Community 167`, `Community 171`, `Community 172`, `Community 174`, `Community 175`, `Community 178`, `Community 179`, `Community 182`, `Community 183`, `Community 184`, `Community 187`, `Community 194`, `Community 195`, `Community 199`, `Community 200`, `Community 207`, `Community 209`, `Community 210`, `Community 212`, `Community 213`, `Community 216`, `Community 219`, `Community 221`, `Community 226`, `Community 232`, `Community 236`, `Community 249`, `Community 250`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.041999729034006235 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 120` to `Community 0`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 24`, `Community 31`, `Community 36`, `Community 170`, `Community 46`, `Community 52`, `Community 68`, `Community 200`, `Community 74`, `Community 82`, `Community 210`, `Community 95`, `Community 113`, `Community 121`, `Community 122`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.027099311701081614 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 138`, `Community 139`, `Community 144`, `Community 24`, `Community 31`, `Community 36`, `Community 46`, `Community 178`, `Community 52`, `Community 182`, `Community 187`, `Community 59`, `Community 64`, `Community 68`, `Community 200`, `Community 74`, `Community 209`, `Community 82`, `Community 91`, `Community 95`, `Community 108`, `Community 113`, `Community 115`, `Community 120`, `Community 121`, `Community 122`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07341269841269842 - nodes in this community are weakly interconnected._