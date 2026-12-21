# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7510 nodes · 21587 edges · 255 communities (192 shown, 63 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1101 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `693f0cfd`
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
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 253

## God Nodes (most connected - your core abstractions)
1. `vitest` - 342 edges
2. `useT()` - 268 edges
3. `react` - 167 edges
4. `Session` - 131 edges
5. `invalid()` - 126 edges
6. `Container` - 117 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `ChatEvent` - 91 edges
10. `createHarness()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (255 total, 63 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (99): fromReplay(), CacheWarning, cacheWarning(), now, ChatHeader, Props, ChatPane(), Props (+91 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (73): draftOf(), useDraft, AndroidBridge, downloadImage(), ImageCard(), Props, ModelFooter(), useDraftText() (+65 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (69): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), OriginTag() (+61 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (74): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+66 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (60): Props, SteerDialog(), show(), DevicesDialog(), NearbyList(), PairDialog(), Props, SharingSection() (+52 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (38): ON, dirs, folders, FolderSizer, StorageEntry, StorageReport, python, dirs (+30 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (27): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+19 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (60): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+52 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (36): AgentToolsDeps, AgentToolsService, fakePython(), service(), service(), BrowserHarnessDeps, BrowserHarnessInstaller, fixture() (+28 more)

### Community 9 - "Community 9"
Cohesion: 0.08
Nodes (34): locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending (+26 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (27): AgentCapabilities, AgentConfig, AgentRun, AgentSpec, RewindResult, UserInput, IdleTimer, AppServer (+19 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (22): SessionDirectory, RuntimeFactory, SessionEdits, SessionManager, size(), withMeta(), Runtime, SessionRegistry (+14 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (39): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+31 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (28): ChatService, ChatServiceDeps, shorten(), RtkHooksDeps, Target, TARGETS, AccountLimit, AgentPort (+20 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (38): ChatViewers, ReplyLinks, put(), MachinePort, ProfileBundles, ProviderStatusInfo, Container, registerErrorHandler() (+30 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (51): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+43 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (27): DesktopUpdateService, Launch, startWakeSignal(), createAgentPort(), engine(), createAuth(), chatServices(), assertSecureBind() (+19 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (21): InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+13 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (26): filterEntries(), PortAllocator, PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+18 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (11): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+3 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (39): runSetup(), PluginRuntime, script, centralRecord(), collectEntries(), walk(), Done, dosTime() (+31 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (31): TitlesState, useChatTitles, chatTree(), walk(), list, of(), show(), forkChoices() (+23 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (11): ChatBook, bookWith(), turn(), walkBack(), chatSink(), SinkHost, ChatTuning, TuningDeps (+3 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (33): guardedSink(), AgentSink, sink(), claude(), feed(), assistantEvents(), Block, outputText() (+25 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (26): killTree(), codexGuide(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs(), isProot() (+18 more)

### Community 26 - "Community 26"
Cohesion: 0.09
Nodes (25): setup(), setup(), talked(), later, talked(), theChat, Queue, setup() (+17 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (19): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+11 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (15): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+7 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (16): ChatRetry, ModelSource, RunState, RetryDeps, RetryPersistence, retryPlan(), now, usage (+8 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (27): GitReviewDeps, ChatFilesPort, GitReviewPort, ChatFiles, GitReviewCli, pathsOf(), RESTORE, GitOutput (+19 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (40): Attachments(), Props, ToolGlyph(), ToolKind, attachmentImageUrl(), EntryIcon(), KINDS, Tool() (+32 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (28): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, TEMPLATE_SKELETON (+20 more)

### Community 33 - "Community 33"
Cohesion: 0.11
Nodes (35): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+27 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (37): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+29 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (21): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+13 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (38): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), SendButton(), show(), canSpeak() (+30 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (31): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), bridge(), PeerSocket, Headers (+23 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (26): cutText(), ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, messagesOf(), pageChat() (+18 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (27): MessageOrigin, Props, useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SendProfileHost() (+19 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (7): PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun, PermissionMode

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (17): liveServices(), ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup() (+9 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (19): AgentMemoryDeps, AgentMemoryTools, Pending, ApprovalDeps, ApprovalService, worktreePathFor(), existingDir(), recoverDirectory() (+11 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (33): MuseRateLimiter, digest(), safeEqual(), SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+25 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (27): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), newSession() (+19 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (28): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations() (+20 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (5): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (17): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), ProfileStorePort, BUILTIN_IDS, BUILTIN_TEMPLATES (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.10
Nodes (23): UsageReading, fakeQuery(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+15 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (14): Activity, ActivityTracker, clip(), summaryOf(), setup(), ChatSettle, State, setup() (+6 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (12): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+4 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (12): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+4 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (28): TailnetLinkStatus, TailscaleStatus, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+20 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (12): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+4 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (32): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), backspace(), BoxEdit, DIGITS (+24 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (24): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+16 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (27): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+19 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (22): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+14 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (20): resolveCwd(), PendingSecret, SecretBroker, defaultShell(), Env, pathKey(), prependToPath(), createMachine() (+12 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (19): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf() (+11 more)

### Community 65 - "Community 65"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (32): toInfo(), parseWith(), tools(), agentDeviceRoutes(), sessionOf(), agentMemoryRoutes(), memory(), chatRoutes() (+24 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+9 more)

### Community 68 - "Community 68"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (13): RtkHooks, service(), TokenSavingService, JsonTokenSavingStore, AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody (+5 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (30): AIClientConnection(), copy(), copyCurrentToken(), ClientStatus, LinkStatus, integrationPrompt(), install(), StatusSchema (+22 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (17): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+9 more)

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (4): ChatSettings, RunnerDeps, TurnRunner, McpReloadResult

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (6): LuaPlugins, PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore

### Community 77 - "Community 77"
Cohesion: 0.05
Nodes (34): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+26 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (26): fakePython(), ON, createApp(), LEVELS, logLevel(), serveStatic(), apps, agentRoutes() (+18 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (25): approvalRoutes(), DecisionBody, IdParams, ListQuery, TargetBody, IdParams, RelatedQuery, TreeQuery (+17 more)

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (13): PlaywrightEngine, configOptions, send(), update(), args, configOptions, send(), update() (+5 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (17): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+9 more)

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (15): agentMemory(), folderAt(), own(), findPath(), folderPath(), subtree(), ensurePath(), importInto() (+7 more)

### Community 86 - "Community 86"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 87 - "Community 87"
Cohesion: 0.12
Nodes (8): compactOpenCode(), OpenCodeConfig, values(), opencodeDriver, OpenCodeRpc, Pending, OpenCodeSession, opencodeModels()

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 89 - "Community 89"
Cohesion: 0.10
Nodes (15): RelatedMemory, NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, NoteProps, FolderNode (+7 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (14): createProfileService(), Deps, ensureHome(), Env, findExecutable(), ProviderStatusResolver, READY, StatusDeps (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (20): notFound(), machinePath(), Outgoing, readPath(), writePath(), isMuseRequest(), requests, fileRoutes() (+12 more)

### Community 92 - "Community 92"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 94 - "Community 94"
Cohesion: 0.10
Nodes (16): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+8 more)

### Community 95 - "Community 95"
Cohesion: 0.11
Nodes (14): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+6 more)

### Community 96 - "Community 96"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 97 - "Community 97"
Cohesion: 0.15
Nodes (18): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+10 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (6): MemoryEmbeddingPort, MemoryRagService, TestEmbedder, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (15): invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view(), Message (+7 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (17): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), tunnelRequest() (+9 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (14): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+6 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (12): AuthDeps, hasher, MemoryStore, AuthStorePort, PasswordHash, PasswordHasherPort, StoredAuth, JsonAuthStore (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (14): LoginThrottle, Window, clientKey(), isLocalClient(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes() (+6 more)

### Community 111 - "Community 111"
Cohesion: 0.14
Nodes (5): Active, SignInFlows, SignInService, createSignIn(), SignInFlow

### Community 112 - "Community 112"
Cohesion: 0.15
Nodes (5): PluginContext, create(), command(), create(), binary()

### Community 113 - "Community 113"
Cohesion: 0.11
Nodes (20): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, fsDirRoutes(), Query (+12 more)

### Community 115 - "Community 115"
Cohesion: 0.11
Nodes (13): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (8): launcherWith(), state, customProfile(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 119 - "Community 119"
Cohesion: 0.13
Nodes (10): ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+2 more)

### Community 120 - "Community 120"
Cohesion: 0.15
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (15): GitPort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), Deps, FileContentSchema (+7 more)

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (15): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHealthCauseTracksListenerAndProxy(), TestHelperFailureIsVisibleAndClearsReadiness(), TestPipeCarriesBytesBothWays() (+7 more)

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 128 - "Community 128"
Cohesion: 0.18
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, service()

### Community 129 - "Community 129"
Cohesion: 0.19
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (15): AutoCompactSchema, ChatConfigSchema, Effort, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+7 more)

### Community 133 - "Community 133"
Cohesion: 0.18
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (5): ProcessHandle, ProcessSpec, killTree(), FakeProcess, FakeProcessPort

### Community 136 - "Community 136"
Cohesion: 0.14
Nodes (14): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+6 more)

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (13): Props, button(), calls, click(), host, info(), manifest, mount() (+5 more)

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (5): createDeviceTools(), terminal(), peer(), setup(), text()

### Community 141 - "Community 141"
Cohesion: 0.20
Nodes (14): briefingUsed(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders(), walk() (+6 more)

### Community 142 - "Community 142"
Cohesion: 0.12
Nodes (14): chatApi, AgentFeaturesSchema, ForkSessionBody, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderStatus, ProviderStatusSchema (+6 more)

### Community 143 - "Community 143"
Cohesion: 0.15
Nodes (3): MuseTokenService, MuseTokenStore, FileMuseTokenStore

### Community 144 - "Community 144"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (4): QueueStore, FileQueueStore, MemoryQueueStore, QueuedMessage

### Community 146 - "Community 146"
Cohesion: 0.22
Nodes (11): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+3 more)

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (12): ExternalCommandRunner, externalExecRoutes(), makeApp(), servers, IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBodySchema (+4 more)

### Community 152 - "Community 152"
Cohesion: 0.19
Nodes (5): VoiceStatus, engine(), settled(), WhisperEngine, whisperLang()

### Community 153 - "Community 153"
Cohesion: 0.13
Nodes (3): context(), FakeChild, ProviderInfoSchema

### Community 154 - "Community 154"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 155 - "Community 155"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 156 - "Community 156"
Cohesion: 0.23
Nodes (4): applyMemoryRequest(), setup(), setupAgents(), memoryAccess()

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 160 - "Community 160"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 161 - "Community 161"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 164 - "Community 164"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 167 - "Community 167"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 168 - "Community 168"
Cohesion: 0.29
Nodes (9): applyModes(), AuthChange, SavedModes, secretOf(), AuthSource, chooseAuthSource(), AuthMode, DEFAULT_PASSWORD (+1 more)

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 170 - "Community 170"
Cohesion: 0.24
Nodes (5): claudeCommand(), deepseekCredits(), create(), create(), binary()

### Community 171 - "Community 171"
Cohesion: 0.28
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 174 - "Community 174"
Cohesion: 0.23
Nodes (5): seeded(), setup(), setup(), fakeMemory(), FakeMemoryStore

### Community 176 - "Community 176"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 178 - "Community 178"
Cohesion: 0.17
Nodes (11): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, MIN_PASSWORD_LENGTH (+3 more)

### Community 179 - "Community 179"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 182 - "Community 182"
Cohesion: 0.31
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 183 - "Community 183"
Cohesion: 0.31
Nodes (5): agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand()

### Community 184 - "Community 184"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 185 - "Community 185"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 186 - "Community 186"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 187 - "Community 187"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 188 - "Community 188"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 190 - "Community 190"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 191 - "Community 191"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 193 - "Community 193"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 194 - "Community 194"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 195 - "Community 195"
Cohesion: 0.39
Nodes (3): create(), binary(), setup()

### Community 198 - "Community 198"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 199 - "Community 199"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 200 - "Community 200"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 201 - "Community 201"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 202 - "Community 202"
Cohesion: 0.29
Nodes (3): OtpRefused, active(), otpKit()

### Community 203 - "Community 203"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 205 - "Community 205"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 206 - "Community 206"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 213 - "Community 213"
Cohesion: 0.60
Nodes (4): firstText(), opencodeAccounts(), opencodeAuth(), v2

### Community 219 - "Community 219"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 222 - "Community 222"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 223 - "Community 223"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 224 - "Community 224"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 225 - "Community 225"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 230 - "Community 230"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **35 isolated node(s):** `host`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1893 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **63 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 43`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 51`, `Community 52`, `Community 54`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 69`, `Community 71`, `Community 73`, `Community 78`, `Community 79`, `Community 81`, `Community 82`, `Community 86`, `Community 90`, `Community 91`, `Community 94`, `Community 96`, `Community 97`, `Community 98`, `Community 105`, `Community 109`, `Community 110`, `Community 113`, `Community 115`, `Community 116`, `Community 118`, `Community 119`, `Community 120`, `Community 121`, `Community 125`, `Community 128`, `Community 129`, `Community 130`, `Community 136`, `Community 137`, `Community 140`, `Community 141`, `Community 143`, `Community 144`, `Community 147`, `Community 149`, `Community 150`, `Community 151`, `Community 153`, `Community 155`, `Community 156`, `Community 157`, `Community 161`, `Community 164`, `Community 165`, `Community 171`, `Community 172`, `Community 174`, `Community 176`, `Community 177`, `Community 181`, `Community 182`, `Community 183`, `Community 185`, `Community 187`, `Community 190`, `Community 195`, `Community 198`, `Community 199`, `Community 202`, `Community 203`, `Community 205`, `Community 206`, `Community 213`, `Community 220`, `Community 222`, `Community 228`, `Community 233`, `Community 237`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **What connects `host`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02783528870485392 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 4` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 7`, `Community 137`, `Community 147`, `Community 22`, `Community 31`, `Community 36`, `Community 165`, `Community 40`, `Community 48`, `Community 59`, `Community 188`, `Community 60`, `Community 62`, `Community 71`, `Community 204`, `Community 95`, `Community 96`, `Community 97`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03400291774211649 - nodes in this community are weakly interconnected._
- **Why does `create()` connect `Community 195` to `Community 112`, `Community 183`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.037110980622431004 - nodes in this community are weakly interconnected._